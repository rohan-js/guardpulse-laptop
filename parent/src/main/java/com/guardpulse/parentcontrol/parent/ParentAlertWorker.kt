package com.guardpulse.parentcontrol.parent

import android.content.Context
import android.content.SharedPreferences
import androidx.work.Constraints
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.NetworkType
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import com.google.android.gms.tasks.Tasks
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.FirebaseRuntime
import com.guardpulse.parentcontrol.shared.PolicyConstants
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.withContext
import java.util.concurrent.TimeUnit

/**
 * Spark-free-tier-compatible background alert checker powered by WorkManager.
 *
 * Replaces the old `dataSync` foreground service (which hits Android 15/16's
 * 6-hour FGS timeout cliff). Runs periodically every 15 minutes when connected,
 * checks paired devices for pending unlock requests, tamper events, and
 * offline/stale devices, and persists seen IDs in [SharedPreferences] so alerts
 * never duplicate or crash.
 */
class ParentAlertWorker(
    appContext: Context,
    params: WorkerParameters
) : CoroutineWorker(appContext, params) {

    override suspend fun doWork(): Result = withContext(Dispatchers.IO) {
        val status = FirebaseRuntime.initialize(applicationContext)
        if (!status.configured) return@withContext Result.success()

        val uid = runCatching { FirebaseAuth.getInstance().currentUser?.uid }.getOrNull()
            ?: return@withContext Result.success()

        ensureChannel(applicationContext)
        val prefs = prefs(applicationContext)
        val db = runCatching { FirebaseDatabase.getInstance().reference }.getOrNull()
            ?: return@withContext Result.retry()

        return@withContext runCatching {
            val devicesSnapshot = Tasks.await(
                db.child(FirebasePaths.userDevices(uid)).get(),
                FETCH_TIMEOUT_SECONDS,
                TimeUnit.SECONDS
            )
            val now = System.currentTimeMillis()
            val activeDeviceIds = mutableSetOf<String>()

            for (deviceNode in devicesSnapshot.children) {
                val deviceId = deviceNode.child("deviceId").getValue(String::class.java)
                    ?: deviceNode.key
                    ?: continue
                activeDeviceIds += deviceId

                val label = deviceNode.child("label").getValue(String::class.java) ?: deviceId
                val online = deviceNode.child("online").getValue(Boolean::class.java) ?: false
                val lastSeen = deviceNode.child("lastSeen").getValue(Long::class.java)
                val stoppedBy = deviceNode.child("stoppedBy").getValue(String::class.java)

                checkOfflineAlert(prefs, deviceId, label, online, lastSeen, stoppedBy, now)
                checkUnlockRequests(db, prefs, deviceId, label.ifBlank { deviceId }, now)
                checkTamperEvents(db, prefs, deviceId, label.ifBlank { deviceId })
            }

            // Clean up notified offline markers for removed devices.
            val prevOffline = prefs.getStringSet(KEY_NOTIFIED_OFFLINE, emptySet())?.toSet().orEmpty()
            val prunedOffline = prevOffline.intersect(activeDeviceIds)
            if (prunedOffline != prevOffline) {
                prefs.edit().putStringSet(KEY_NOTIFIED_OFFLINE, prunedOffline).apply()
            }

            Result.success()
        }.getOrElse {
            Result.retry()
        }
    }

    private fun checkOfflineAlert(
        prefs: SharedPreferences,
        deviceId: String,
        label: String,
        online: Boolean,
        lastSeen: Long?,
        stoppedBy: String?,
        now: Long
    ) {
        val notified = prefs.getStringSet(KEY_NOTIFIED_OFFLINE, emptySet())?.toMutableSet()
            ?: mutableSetOf()
        val byPin = stoppedBy == "parentPin"
        val stale = !online && lastSeen != null && (now - lastSeen > STALE_THRESHOLD_MS)
        val stopped = !online && lastSeen != null && byPin
        val dark = !online && lastSeen != null && !byPin && stale

        if ((stopped || dark) && deviceId !in notified) {
            val severity = if (byPin) OfflineSeverity.StoppedByPin else OfflineSeverity.StoppedRed
            notifyOffline(
                context = applicationContext,
                deviceLabel = label.ifBlank { deviceId },
                severity = severity,
                lastSeen = lastSeen,
                deviceId = deviceId
            )
            notified += deviceId
            prefs.edit().putStringSet(KEY_NOTIFIED_OFFLINE, notified).apply()
        } else if (online && deviceId in notified) {
            notified -= deviceId
            prefs.edit().putStringSet(KEY_NOTIFIED_OFFLINE, notified).apply()
        }
    }

    private fun checkUnlockRequests(
        db: com.google.firebase.database.DatabaseReference,
        prefs: SharedPreferences,
        deviceId: String,
        deviceLabel: String,
        now: Long
    ) {
        val snapshot = runCatching {
            Tasks.await(
                db.child(FirebasePaths.deviceUnlockRequests(deviceId))
                    .orderByChild("createdAt")
                    .limitToLast(20)
                    .get(),
                FETCH_TIMEOUT_SECONDS,
                TimeUnit.SECONDS
            )
        }.getOrNull() ?: return

        val requests = snapshot.children.mapNotNull { child ->
            val requestId = child.child("requestId").getValue(String::class.java)
                ?: child.key
                ?: return@mapNotNull null
            UnlockRequest(
                requestId = requestId,
                packageName = child.child("packageName").getValue(String::class.java) ?: "",
                reason = child.child("reason").getValue(String::class.java) ?: "",
                status = child.child("status").getValue(String::class.java) ?: "",
                createdAt = child.child("createdAt").getValue(Long::class.java),
                expiresAt = child.child("expiresAt").getValue(Long::class.java),
                updatedAt = child.child("updatedAt").getValue(Long::class.java),
                approvalType = child.child("approvalType").getValue(String::class.java),
                approvalDurationMs = child.child("approvalDurationMs").getValue(Long::class.java),
                tvApplyStatus = child.child("tvApplyStatus").getValue(String::class.java),
                tvAppliedAt = child.child("tvAppliedAt").getValue(Long::class.java),
                note = child.child("note").getValue(String::class.java)
            )
        }

        val initKey = "unlock_init_$deviceId"
        val seenKey = "seen_unlock_$deviceId"
        val initialized = prefs.getBoolean(initKey, false)
        val seen = prefs.getStringSet(seenKey, emptySet())?.toMutableSet() ?: mutableSetOf()

        if (initialized) {
            requests.filter {
                it.status == PolicyConstants.UNLOCK_PENDING &&
                    (it.expiresAt ?: Long.MAX_VALUE) > now &&
                    it.requestId !in seen
            }.forEach { request ->
                notifyUnlockRequest(applicationContext, request, deviceId = deviceId, deviceLabel = deviceLabel)
            }
        }

        seen.addAll(requests.map { it.requestId })
        prefs.edit()
            .putBoolean(initKey, true)
            .putStringSet(seenKey, trimSeen(seen))
            .apply()
    }

    private fun checkTamperEvents(
        db: com.google.firebase.database.DatabaseReference,
        prefs: SharedPreferences,
        deviceId: String,
        deviceLabel: String
    ) {
        val snapshot = runCatching {
            Tasks.await(
                db.child(FirebasePaths.deviceTamperEvents(deviceId))
                    .orderByChild("createdAt")
                    .limitToLast(20)
                    .get(),
                FETCH_TIMEOUT_SECONDS,
                TimeUnit.SECONDS
            )
        }.getOrNull() ?: return

        val events = snapshot.children.mapNotNull { child ->
            TamperEvent(
                eventId = child.key ?: return@mapNotNull null,
                type = child.child("type").getValue(String::class.java) ?: "",
                message = child.child("message").getValue(String::class.java),
                createdAt = child.child("createdAt").getValue(Long::class.java)
            )
        }

        val initKey = "tamper_init_$deviceId"
        val seenKey = "seen_tamper_$deviceId"
        val initialized = prefs.getBoolean(initKey, false)
        val seen = prefs.getStringSet(seenKey, emptySet())?.toMutableSet() ?: mutableSetOf()

        if (initialized) {
            events.filter { it.eventId !in seen }.forEach { event ->
                notifyTamper(applicationContext, event, deviceId = deviceId, deviceLabel = deviceLabel)
            }
        }

        seen.addAll(events.map { it.eventId })
        prefs.edit()
            .putBoolean(initKey, true)
            .putStringSet(seenKey, trimSeen(seen))
            .apply()
    }

    private fun trimSeen(seen: Set<String>): Set<String> {
        if (seen.size <= MAX_SEEN_IDS) return seen
        return seen.toList().takeLast(MAX_SEEN_IDS).toSet()
    }

    companion object {
        const val WORK_NAME = "guardpulse_parent_alert_worker"
        private const val PREFS_NAME = "parent_alert_worker"
        private const val KEY_ENABLED = "enabled"
        private const val KEY_NOTIFIED_OFFLINE = "notified_offline_devices"
        private const val FETCH_TIMEOUT_SECONDS = 20L
        private const val STALE_THRESHOLD_MS = 24 * 60 * 60 * 1000L
        private const val MAX_SEEN_IDS = 100

        private val _isEnabledFlow = MutableStateFlow(false)
        val isEnabledFlow: StateFlow<Boolean> = _isEnabledFlow.asStateFlow()

        private fun prefs(context: Context): SharedPreferences =
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

        fun isEnabled(context: Context): Boolean = prefs(context).getBoolean(KEY_ENABLED, false)

        fun syncState(context: Context) {
            val enabled = isEnabled(context)
            _isEnabledFlow.value = enabled
            if (enabled) {
                schedule(context)
            }
        }

        fun start(context: Context) {
            ensureChannel(context)
            prefs(context).edit().putBoolean(KEY_ENABLED, true).apply()
            _isEnabledFlow.value = true
            schedule(context)
        }

        fun stop(context: Context) {
            prefs(context).edit().putBoolean(KEY_ENABLED, false).apply()
            _isEnabledFlow.value = false
            WorkManager.getInstance(context).cancelUniqueWork(WORK_NAME)
        }

        fun clearSeenIds(context: Context) {
            prefs(context).edit().clear().apply()
            _isEnabledFlow.value = false
            WorkManager.getInstance(context).cancelUniqueWork(WORK_NAME)
        }

        private fun schedule(context: Context) {
            val constraints = Constraints.Builder()
                .setRequiredNetworkType(NetworkType.CONNECTED)
                .build()
            val request = PeriodicWorkRequestBuilder<ParentAlertWorker>(15, TimeUnit.MINUTES)
                .setConstraints(constraints)
                .build()
            WorkManager.getInstance(context).enqueueUniquePeriodicWork(
                WORK_NAME,
                ExistingPeriodicWorkPolicy.UPDATE,
                request
            )
        }
    }
}
