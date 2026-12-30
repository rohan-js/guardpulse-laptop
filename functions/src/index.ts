import { getApp, initializeApp } from "firebase-admin/app";
import { getDatabase } from "firebase-admin/database";
import { getMessaging } from "firebase-admin/messaging";
import { logger } from "firebase-functions";
import { onValueCreated } from "firebase-functions/v2/database";
import { onSchedule } from "firebase-functions/v2/scheduler";

initializeApp();

const REGION = "asia-southeast1";
const RETENTION_DAYS = 30;
const MS_PER_DAY = 86_400_000;

interface UnlockRequestPayload {
  requestId?: string;
  packageName?: string;
  reason?: string;
  status?: string;
  createdAt?: number;
  note?: string;
}

interface TamperEventPayload {
  eventId?: string;
  type?: string;
  message?: string;
  createdAt?: number;
}

interface FcmTokenEntry {
  uid: string;
  tokenId: string;
  token: string;
}

async function getOwnerFcmTokens(deviceId: string): Promise<FcmTokenEntry[]> {
  const db = getDatabase();
  const deviceSnap = await db.ref(`devices/${deviceId}/meta/ownerUid`).get();
  const ownerUid = deviceSnap.val() as string | null;
  if (!ownerUid) {
    return [];
  }

  const coOwnersSnap = await db.ref(`devices/${deviceId}/coOwners`).get();
  const coOwners = (coOwnersSnap.val() as Record<string, boolean> | null) ?? {};
  const uids = new Set<string>([ownerUid, ...Object.keys(coOwners).filter((k) => coOwners[k])]);

  const seenTokens = new Set<string>();
  const entries: FcmTokenEntry[] = [];
  await Promise.all(
    Array.from(uids).map(async (uid) => {
      const snap = await db.ref(`users/${uid}/pushTokens`).get();
      const map = (snap.val() as Record<string, unknown> | null) ?? {};
      for (const [tokenId, entry] of Object.entries(map)) {
        if (entry && typeof entry === "object" && "token" in entry) {
          const token = (entry as { token?: unknown }).token;
          if (typeof token === "string" && token.length > 10 && !seenTokens.has(token)) {
            seenTokens.add(token);
            entries.push({ uid, tokenId, token });
          }
        }
      }
    }),
  );

  return entries;
}

async function sendMulticastAlert(
  deviceId: string,
  title: string,
  body: string,
  data: Record<string, string>,
): Promise<void> {
  const entries = await getOwnerFcmTokens(deviceId);
  if (entries.length === 0) {
    logger.info("No FCM tokens registered for device", { deviceId, title });
    return;
  }

  const tokens = entries.map((e) => e.token);
  const response = await getMessaging().sendEachForMulticast({
    tokens,
    notification: { title, body },
    data: { deviceId, ...data },
    android: { priority: "high" },
  });

  if (response.failureCount > 0) {
    const pruneUpdates: Record<string, null> = {};
    response.responses.forEach((res, idx) => {
      const code = res.error?.code;
      if (
        code === "messaging/registration-token-not-registered" ||
        code === "messaging/invalid-registration-token"
      ) {
        const entry = entries[idx];
        pruneUpdates[`users/${entry.uid}/pushTokens/${entry.tokenId}`] = null;
      }
    });

    if (Object.keys(pruneUpdates).length > 0) {
      await getDatabase().ref().update(pruneUpdates);
      logger.info("Pruned unregistered FCM tokens", {
        deviceId,
        prunedCount: Object.keys(pruneUpdates).length,
      });
    }

    logger.warn("Some FCM notifications failed", {
      deviceId,
      successCount: response.successCount,
      failureCount: response.failureCount,
    });
  }
}

async function listDeviceIdsShallow(): Promise<string[]> {
  const app = getApp();
  const dbUrl = (app.options.databaseURL || "").replace(/\/+$/, "");
  if (!dbUrl) {
    throw new Error("Database URL is not configured on Firebase Admin app.");
  }
  const credential = app.options.credential;
  const headers: Record<string, string> = {};
  if (credential) {
    const accessToken = await credential.getAccessToken();
    headers.Authorization = `Bearer ${accessToken.access_token}`;
  }
  const res = await fetch(`${dbUrl}/devices.json?shallow=true`, { headers });
  if (!res.ok) {
    throw new Error(`Shallow device enumeration failed: HTTP ${res.status}`);
  }
  const body = (await res.json()) as Record<string, boolean> | null;
  return body && typeof body === "object" ? Object.keys(body) : [];
}

export const onUnlockRequestCreated = onValueCreated(
  {
    region: REGION,
    ref: "/devices/{deviceId}/unlockRequests/{requestId}",
  },
  async (event) => {
    const { deviceId, requestId } = event.params;
    const payload = (event.data.val() as UnlockRequestPayload | null) ?? {};
    const target = payload.packageName || "an app";
    const reason = payload.reason ? ` (${payload.reason})` : "";

    await sendMulticastAlert(
      deviceId,
      "Unlock Request",
      `Request to unlock ${target}${reason}`,
      {
        kind: "unlockRequest",
        requestId,
        target,
        status: payload.status || "pending",
      },
    );
  },
);

export const onTamperEventCreated = onValueCreated(
  {
    region: REGION,
    ref: "/devices/{deviceId}/tamperEvents/{eventId}",
  },
  async (event) => {
    const { deviceId, eventId } = event.params;
    const payload = (event.data.val() as TamperEventPayload | null) ?? {};
    const eventType = payload.type || "unknown";
    const detail = payload.message ? `: ${payload.message}` : "";

    await sendMulticastAlert(
      deviceId,
      "GuardPulse Tamper Alert",
      `Tamper event (${eventType})${detail}`,
      {
        kind: "tamperEvent",
        eventId,
        eventType,
      },
    );
  },
);

export const nightlyRetentionAndRollup = onSchedule(
  {
    region: REGION,
    schedule: "0 3 * * *",
    timeZone: "UTC",
  },
  async () => {
    const db = getDatabase();
    const cutoffMs = Date.now() - RETENTION_DAYS * MS_PER_DAY;
    const deviceIds = await listDeviceIdsShallow();

    let prunedEvents = 0;
    let rolledUpDevices = 0;

    for (const deviceId of deviceIds) {
      const updates: Record<string, null | number> = {};

      // Prune stale tamperEvents older than RETENTION_DAYS using indexed query.
      const tamperSnap = await db
        .ref(`devices/${deviceId}/tamperEvents`)
        .orderByChild("createdAt")
        .endAt(cutoffMs)
        .get();
      const tamperMap = (tamperSnap.val() as Record<string, TamperEventPayload | null> | null) ?? {};
      for (const [id, ev] of Object.entries(tamperMap)) {
        if (ev && typeof ev.createdAt === "number" && ev.createdAt < cutoffMs) {
          updates[`devices/${deviceId}/tamperEvents/${id}`] = null;
          prunedEvents++;
        }
      }

      // Prune stale unlockRequests older than RETENTION_DAYS using indexed query.
      const unlockSnap = await db
        .ref(`devices/${deviceId}/unlockRequests`)
        .orderByChild("createdAt")
        .endAt(cutoffMs)
        .get();
      const unlockMap = (unlockSnap.val() as Record<string, UnlockRequestPayload | null> | null) ?? {};
      for (const [id, req] of Object.entries(unlockMap)) {
        if (req && typeof req.createdAt === "number" && req.createdAt < cutoffMs) {
          updates[`devices/${deviceId}/unlockRequests/${id}`] = null;
          prunedEvents++;
        }
      }

      // Record nightly rollup timestamp (extend here for BigQuery / aggregate stats).
      updates[`devices/${deviceId}/state/lastRollupAt`] = Date.now();
      await db.ref().update(updates);
      rolledUpDevices++;
    }

    logger.info("Nightly retention and rollup complete", {
      rolledUpDevices,
      prunedEvents,
      retentionDays: RETENTION_DAYS,
    });
  },
);
