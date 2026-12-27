import { initializeApp } from "firebase-admin/app";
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
  appName?: string;
  exePath?: string;
  reason?: string;
  requestedAt?: number;
  minutesRequested?: number;
}

interface TamperEventPayload {
  type?: string;
  detail?: string;
  severity?: string;
  timestamp?: number;
}

async function getOwnerFcmTokens(deviceId: string): Promise<string[]> {
  const db = getDatabase();
  const deviceSnap = await db.ref(`devices/${deviceId}/ownerUid`).get();
  const ownerUid = deviceSnap.val() as string | null;
  if (!ownerUid) {
    return [];
  }

  const coOwnersSnap = await db.ref(`devices/${deviceId}/coOwners`).get();
  const coOwners = (coOwnersSnap.val() as Record<string, boolean> | null) ?? {};
  const uids = new Set<string>([ownerUid, ...Object.keys(coOwners).filter((k) => coOwners[k])]);

  const tokenSet = new Set<string>();
  await Promise.all(
    Array.from(uids).map(async (uid) => {
      const snap = await db.ref(`users/${uid}/fcmTokens`).get();
      const map = (snap.val() as Record<string, unknown> | null) ?? {};
      for (const [token, active] of Object.entries(map)) {
        if (active && token.length > 10) {
          tokenSet.add(token);
        }
      }
    }),
  );

  return Array.from(tokenSet);
}

async function sendMulticastAlert(
  deviceId: string,
  title: string,
  body: string,
  data: Record<string, string>,
): Promise<void> {
  const tokens = await getOwnerFcmTokens(deviceId);
  if (tokens.length === 0) {
    logger.info("No FCM tokens registered for device", { deviceId, title });
    return;
  }

  const response = await getMessaging().sendEachForMulticast({
    tokens,
    notification: { title, body },
    data: { deviceId, ...data },
    android: { priority: "high" },
  });

  if (response.failureCount > 0) {
    logger.warn("Some FCM notifications failed", {
      deviceId,
      successCount: response.successCount,
      failureCount: response.failureCount,
    });
  }
}

export const onUnlockRequestCreated = onValueCreated(
  {
    region: REGION,
    ref: "/devices/{deviceId}/unlockRequests/{requestId}",
  },
  async (event) => {
    const { deviceId, requestId } = event.params;
    const payload = (event.data.val() as UnlockRequestPayload | null) ?? {};
    const target = payload.appName || payload.exePath || "an app";
    const minutes = payload.minutesRequested ? ` (${payload.minutesRequested}m)` : "";

    await sendMulticastAlert(
      deviceId,
      "Unlock Request",
      `Request to unlock ${target}${minutes}`,
      {
        kind: "unlockRequest",
        requestId,
        target,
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
    const detail = payload.detail ? `: ${payload.detail}` : "";

    await sendMulticastAlert(
      deviceId,
      "GuardPulse Tamper Alert",
      `Tamper event (${eventType})${detail}`,
      {
        kind: "tamperEvent",
        eventId,
        eventType,
        severity: payload.severity || "high",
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
    const devicesSnap = await db.ref("devices").get();
    const devices = (devicesSnap.val() as Record<string, unknown> | null) ?? {};

    let prunedEvents = 0;
    let rolledUpDevices = 0;

    for (const deviceId of Object.keys(devices)) {
      const updates: Record<string, null | number> = {};

      // Prune stale tamperEvents older than RETENTION_DAYS.
      const tamperSnap = await db.ref(`devices/${deviceId}/tamperEvents`).get();
      const tamperMap = (tamperSnap.val() as Record<string, TamperEventPayload> | null) ?? {};
      for (const [id, ev] of Object.entries(tamperMap)) {
        if (typeof ev.timestamp === "number" && ev.timestamp < cutoffMs) {
          updates[`devices/${deviceId}/tamperEvents/${id}`] = null;
          prunedEvents++;
        }
      }

      // Prune stale unlockRequests older than RETENTION_DAYS.
      const unlockSnap = await db.ref(`devices/${deviceId}/unlockRequests`).get();
      const unlockMap = (unlockSnap.val() as Record<string, UnlockRequestPayload> | null) ?? {};
      for (const [id, req] of Object.entries(unlockMap)) {
        if (typeof req.requestedAt === "number" && req.requestedAt < cutoffMs) {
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
