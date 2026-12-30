"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nightlyRetentionAndRollup = exports.onTamperEventCreated = exports.onUnlockRequestCreated = void 0;
const app_1 = require("firebase-admin/app");
const database_1 = require("firebase-admin/database");
const messaging_1 = require("firebase-admin/messaging");
const firebase_functions_1 = require("firebase-functions");
const database_2 = require("firebase-functions/v2/database");
const scheduler_1 = require("firebase-functions/v2/scheduler");
(0, app_1.initializeApp)();
const REGION = "asia-southeast1";
const RETENTION_DAYS = 30;
const MS_PER_DAY = 86_400_000;
async function getOwnerFcmTokens(deviceId) {
    const db = (0, database_1.getDatabase)();
    const deviceSnap = await db.ref(`devices/${deviceId}/meta/ownerUid`).get();
    const ownerUid = deviceSnap.val();
    if (!ownerUid) {
        return [];
    }
    const coOwnersSnap = await db.ref(`devices/${deviceId}/coOwners`).get();
    const coOwners = coOwnersSnap.val() ?? {};
    const uids = new Set([ownerUid, ...Object.keys(coOwners).filter((k) => coOwners[k])]);
    const seenTokens = new Set();
    const entries = [];
    await Promise.all(Array.from(uids).map(async (uid) => {
        const snap = await db.ref(`users/${uid}/pushTokens`).get();
        const map = snap.val() ?? {};
        for (const [tokenId, entry] of Object.entries(map)) {
            if (entry && typeof entry === "object" && "token" in entry) {
                const token = entry.token;
                if (typeof token === "string" && token.length > 10 && !seenTokens.has(token)) {
                    seenTokens.add(token);
                    entries.push({ uid, tokenId, token });
                }
            }
        }
    }));
    return entries;
}
async function sendMulticastAlert(deviceId, title, body, data) {
    const entries = await getOwnerFcmTokens(deviceId);
    if (entries.length === 0) {
        firebase_functions_1.logger.info("No FCM tokens registered for device", { deviceId, title });
        return;
    }
    const tokens = entries.map((e) => e.token);
    const response = await (0, messaging_1.getMessaging)().sendEachForMulticast({
        tokens,
        notification: { title, body },
        data: { deviceId, ...data },
        android: { priority: "high" },
    });
    if (response.failureCount > 0) {
        const pruneUpdates = {};
        response.responses.forEach((res, idx) => {
            const code = res.error?.code;
            if (code === "messaging/registration-token-not-registered" ||
                code === "messaging/invalid-registration-token") {
                const entry = entries[idx];
                pruneUpdates[`users/${entry.uid}/pushTokens/${entry.tokenId}`] = null;
            }
        });
        if (Object.keys(pruneUpdates).length > 0) {
            await (0, database_1.getDatabase)().ref().update(pruneUpdates);
            firebase_functions_1.logger.info("Pruned unregistered FCM tokens", {
                deviceId,
                prunedCount: Object.keys(pruneUpdates).length,
            });
        }
        firebase_functions_1.logger.warn("Some FCM notifications failed", {
            deviceId,
            successCount: response.successCount,
            failureCount: response.failureCount,
        });
    }
}
async function listDeviceIdsShallow() {
    const app = (0, app_1.getApp)();
    const dbUrl = (app.options.databaseURL || "").replace(/\/+$/, "");
    if (!dbUrl) {
        throw new Error("Database URL is not configured on Firebase Admin app.");
    }
    const credential = app.options.credential;
    const headers = {};
    if (credential) {
        const accessToken = await credential.getAccessToken();
        headers.Authorization = `Bearer ${accessToken.access_token}`;
    }
    const res = await fetch(`${dbUrl}/devices.json?shallow=true`, { headers });
    if (!res.ok) {
        throw new Error(`Shallow device enumeration failed: HTTP ${res.status}`);
    }
    const body = (await res.json());
    return body && typeof body === "object" ? Object.keys(body) : [];
}
exports.onUnlockRequestCreated = (0, database_2.onValueCreated)({
    region: REGION,
    ref: "/devices/{deviceId}/unlockRequests/{requestId}",
}, async (event) => {
    const { deviceId, requestId } = event.params;
    const payload = event.data.val() ?? {};
    const target = payload.packageName || "an app";
    const reason = payload.reason ? ` (${payload.reason})` : "";
    await sendMulticastAlert(deviceId, "Unlock Request", `Request to unlock ${target}${reason}`, {
        kind: "unlockRequest",
        requestId,
        target,
        status: payload.status || "pending",
    });
});
exports.onTamperEventCreated = (0, database_2.onValueCreated)({
    region: REGION,
    ref: "/devices/{deviceId}/tamperEvents/{eventId}",
}, async (event) => {
    const { deviceId, eventId } = event.params;
    const payload = event.data.val() ?? {};
    const eventType = payload.type || "unknown";
    const detail = payload.message ? `: ${payload.message}` : "";
    await sendMulticastAlert(deviceId, "GuardPulse Tamper Alert", `Tamper event (${eventType})${detail}`, {
        kind: "tamperEvent",
        eventId,
        eventType,
    });
});
exports.nightlyRetentionAndRollup = (0, scheduler_1.onSchedule)({
    region: REGION,
    schedule: "0 3 * * *",
    timeZone: "UTC",
}, async () => {
    const db = (0, database_1.getDatabase)();
    const cutoffMs = Date.now() - RETENTION_DAYS * MS_PER_DAY;
    const deviceIds = await listDeviceIdsShallow();
    let prunedEvents = 0;
    let rolledUpDevices = 0;
    for (const deviceId of deviceIds) {
        const updates = {};
        // Prune stale tamperEvents older than RETENTION_DAYS using indexed query.
        const tamperSnap = await db
            .ref(`devices/${deviceId}/tamperEvents`)
            .orderByChild("createdAt")
            .endAt(cutoffMs)
            .get();
        const tamperMap = tamperSnap.val() ?? {};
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
        const unlockMap = unlockSnap.val() ?? {};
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
    firebase_functions_1.logger.info("Nightly retention and rollup complete", {
        rolledUpDevices,
        prunedEvents,
        retentionDays: RETENTION_DAYS,
    });
});
//# sourceMappingURL=index.js.map