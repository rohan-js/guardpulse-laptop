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
    const tokenSet = new Set();
    await Promise.all(Array.from(uids).map(async (uid) => {
        const snap = await db.ref(`users/${uid}/pushTokens`).get();
        const map = snap.val() ?? {};
        for (const entry of Object.values(map)) {
            if (entry && typeof entry === "object" && "token" in entry) {
                const token = entry.token;
                if (typeof token === "string" && token.length > 10) {
                    tokenSet.add(token);
                }
            }
        }
    }));
    return Array.from(tokenSet);
}
async function sendMulticastAlert(deviceId, title, body, data) {
    const tokens = await getOwnerFcmTokens(deviceId);
    if (tokens.length === 0) {
        firebase_functions_1.logger.info("No FCM tokens registered for device", { deviceId, title });
        return;
    }
    const response = await (0, messaging_1.getMessaging)().sendEachForMulticast({
        tokens,
        notification: { title, body },
        data: { deviceId, ...data },
        android: { priority: "high" },
    });
    if (response.failureCount > 0) {
        firebase_functions_1.logger.warn("Some FCM notifications failed", {
            deviceId,
            successCount: response.successCount,
            failureCount: response.failureCount,
        });
    }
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
    const devicesSnap = await db.ref("devices").get();
    const devices = devicesSnap.val() ?? {};
    let prunedEvents = 0;
    let rolledUpDevices = 0;
    for (const deviceId of Object.keys(devices)) {
        const updates = {};
        // Prune stale tamperEvents older than RETENTION_DAYS.
        const tamperSnap = await db.ref(`devices/${deviceId}/tamperEvents`).get();
        const tamperMap = tamperSnap.val() ?? {};
        for (const [id, ev] of Object.entries(tamperMap)) {
            if (typeof ev.createdAt === "number" && ev.createdAt < cutoffMs) {
                updates[`devices/${deviceId}/tamperEvents/${id}`] = null;
                prunedEvents++;
            }
        }
        // Prune stale unlockRequests older than RETENTION_DAYS.
        const unlockSnap = await db.ref(`devices/${deviceId}/unlockRequests`).get();
        const unlockMap = unlockSnap.val() ?? {};
        for (const [id, req] of Object.entries(unlockMap)) {
            if (typeof req.createdAt === "number" && req.createdAt < cutoffMs) {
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