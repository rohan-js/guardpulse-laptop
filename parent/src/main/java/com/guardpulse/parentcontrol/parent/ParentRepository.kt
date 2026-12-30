package com.guardpulse.parentcontrol.parent

import android.os.Handler
import android.os.Looper
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.DatabaseReference
import com.google.firebase.database.ServerValue
import com.guardpulse.parentcontrol.shared.ControlAutoModeRule
import com.guardpulse.parentcontrol.shared.ControlBonusGrants
import com.guardpulse.parentcontrol.shared.ControlContentFilter
import com.guardpulse.parentcontrol.shared.ControlGuardFlags
import com.guardpulse.parentcontrol.shared.ControlInstantLock
import com.guardpulse.parentcontrol.shared.ControlPin
import com.guardpulse.parentcontrol.shared.ControlSchedule
import com.guardpulse.parentcontrol.shared.ControlSiteRule
import com.guardpulse.parentcontrol.shared.ControlSnapshotV2
import com.guardpulse.parentcontrol.shared.ControlStrictFocus
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.FirebaseServerClock
import com.guardpulse.parentcontrol.shared.PackageKeys
import com.guardpulse.parentcontrol.shared.PinHasher
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.lowercaseHostOnly
import java.time.LocalDate

internal fun encodedPolicyValues(
    policies: Map<String, ParentPolicy>,
    valueFactory: (String, ParentPolicy) -> Map<String, Any?>
): Map<String, Map<String, Any?>> = policies.map { (packageName, policy) ->
    PackageKeys.encode(packageName) to valueFactory(packageName, policy)
}.toMap()

internal fun buildAddCoOwnerUpdates(
    deviceId: String,
    coOwnerUid: String,
    deviceLabel: String? = null
): Map<String, Any?> {
    val trimmedUid = coOwnerUid.trim()
    val effectiveLabel = deviceLabel?.trim()?.takeIf { it.isNotBlank() } ?: deviceId
    return mapOf(
        "${FirebasePaths.deviceCoOwners(deviceId)}/$trimmedUid" to true,
        FirebasePaths.userDevice(trimmedUid, deviceId) to mapOf(
            "deviceId" to deviceId,
            "label" to effectiveLabel,
            "pairedAt" to ServerValue.TIMESTAMP
        )
    )
}

internal fun buildRemoveCoOwnerUpdates(
    deviceId: String,
    coOwnerUid: String
): Map<String, Any?> {
    val trimmedUid = coOwnerUid.trim()
    return mapOf(
        "${FirebasePaths.deviceCoOwners(deviceId)}/$trimmedUid" to null,
        FirebasePaths.userDevice(trimmedUid, deviceId) to null
    )
}

internal fun validateMessageText(rawText: String): String? {
    val trimmed = rawText.trim()
    if (trimmed.isEmpty()) return "Message cannot be empty"
    if (trimmed.length > 500) return "Message must be 500 characters or fewer"
    return null
}

internal fun buildMessagePayload(
    messageId: String,
    text: String,
    uid: String
): Map<String, Any?> = mapOf(
    "messageId" to messageId,
    "text" to text.trim(),
    "createdAt" to ServerValue.TIMESTAMP,
    "sentBy" to uid
)

internal fun buildBonusPayload(
    bonus: ControlBonusGrants,
    nowMs: Long
): Map<String, Any?> {
    val dayKey = bonus.dayKey?.takeIf { it.isNotBlank() }
        ?: java.time.Instant.ofEpochMilli(nowMs).atZone(java.time.ZoneOffset.UTC).toLocalDate().toString()
    val encodedAppBonuses = bonus.appBonusMinutes
        ?.mapValues { (_, minutes) -> minutes.coerceIn(0, 1440) }
        ?.filterValues { it > 0 }
        ?.mapKeys { PackageKeys.encode(it.key) }
        ?.takeIf { it.isNotEmpty() }
    return buildMap {
        put("deviceBonusMinutes", bonus.deviceBonusMinutes.coerceIn(0, 1440))
        put("dayKey", dayKey)
        encodedAppBonuses?.let { put("appBonusMinutes", it) }
    }
}

internal fun validateUnlockUpdate(
    status: String,
    approvalType: String?,
    approvalDurationMs: Long?
): String? {
    if (status == PolicyConstants.UNLOCK_APPROVED &&
        approvalType == PolicyConstants.UNLOCK_APPROVAL_ONE_VISIT &&
        approvalDurationMs != null
    ) {
        return "One-visit approvals cannot specify a duration"
    }
    if (approvalDurationMs != null &&
        approvalDurationMs != PolicyConstants.UNLOCK_15_MINUTES_MS &&
        approvalDurationMs != PolicyConstants.UNLOCK_30_MINUTES_MS
    ) {
        return "Approval duration must be 15 or 30 minutes"
    }
    return null
}

internal fun buildDeleteAccountUpdates(
    uid: String,
    devices: List<ParentDevice>,
    commandIdProvider: (String) -> String?
): Map<String, Any?> {
    val updates = mutableMapOf<String, Any?>()
    devices.forEach { device ->
        updates[FirebasePaths.userDevice(uid, device.deviceId)] = null
        val cmdId = commandIdProvider(device.deviceId)
        if (cmdId != null) {
            updates["${FirebasePaths.deviceCommands(device.deviceId)}/$cmdId"] = mapOf(
                "type" to PolicyConstants.COMMAND_UNPAIR,
                "requestedBy" to uid,
                "createdAt" to ServerValue.TIMESTAMP,
                "ttlMs" to PolicyConstants.commandTtlMs(PolicyConstants.COMMAND_UNPAIR),
                "status" to PolicyConstants.COMMAND_PENDING
            )
        }
    }
    return updates
}

/** Phone-owned registry node of every custom site ever added (read by the card, never by the laptop). */
internal fun deviceCustomSitesPath(deviceId: String) = FirebasePaths.deviceCustomSitesPath(deviceId)

class ParentRepository(
    private val database: DatabaseReference,
    private val auth: FirebaseAuth = FirebaseAuth.getInstance(),
    private val serverClock: FirebaseServerClock = FirebaseServerClock(),
    private val isPhoneConnected: () -> Boolean = { true }
) {
    private data class QueuedWrite(
        val onError: (String) -> Unit,
        val run: (generation: Long) -> Unit
    )

    private val mainHandler = Handler(Looper.getMainLooper())
    private val controlWriteQueue = ArrayDeque<QueuedWrite>()
    private var controlWriteInFlight = false
    private var controlWriteGeneration = 0L
    private var activeTimeoutRunnable: Runnable? = null

    fun clearQueue() {
        controlWriteGeneration++
        activeTimeoutRunnable?.let { mainHandler.removeCallbacks(it) }
        activeTimeoutRunnable = null
        controlWriteInFlight = false
        val discarded = controlWriteQueue.toList()
        controlWriteQueue.clear()
        discarded.forEach { it.onError("Cancelled: device changed") }
    }

    fun onConnectionChanged(connected: Boolean) {
        if (!connected && controlWriteInFlight) {
            releaseInFlight(controlWriteGeneration)
        } else if (connected && !controlWriteInFlight && controlWriteQueue.isNotEmpty()) {
            startNextControlWrite()
        }
    }

    init {
        serverClock.start()
    }

    fun createPairRequest(
        deviceId: String,
        secret: String?,
        manualCode: String,
        onSuccess: (String) -> Unit,
        onError: (String) -> Unit
    ) {
        val uid = requireUid(onError) ?: return
        val cleanDeviceId = deviceId.trim()
        if (cleanDeviceId.isEmpty() || !PAIR_DEVICE_ID_REGEX.matches(cleanDeviceId)) {
            onError("Invalid device ID format")
            return
        }
        val cleanCode = manualCode.trim()
        if (secret.isNullOrBlank() && !cleanCode.matches(Regex("^\\d{6}$"))) {
            onError("Enter a valid 6-digit pairing code or scan the QR code")
            return
        }
        val ref = runCatching { database.child(FirebasePaths.pairRequests(cleanDeviceId)).push() }
            .getOrElse { return onError(it.message ?: "Invalid device ID") }
        val requestId = ref.key ?: return onError("Could not create pair request")
        ref.setValue(
            mapOf(
                "parentUid" to uid,
                "secret" to secret,
                "code" to cleanCode.ifBlank { null },
                "createdAt" to ServerValue.TIMESTAMP,
                "expiresAt" to serverClock.now() + PolicyConstants.PAIRING_TTL_MS,
                "status" to PolicyConstants.COMMAND_PENDING
            )
        ).addOnSuccessListener { onSuccess(requestId) }
            .addOnFailureListener { onError(it.message ?: "Pair request failed") }
    }

    fun seedControlV2(
        deviceId: String,
        policies: Map<String, ParentPolicy>,
        modes: List<ParentMode>,
        activeMode: ActiveMode,
        safeMode: SafeModeState,
        pin: ControlPin?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit,
        existingControl: ControlSnapshotV2? = null
    ) {
        val uid = requireUid(onError) ?: return
        enqueueControlWrite(onError) { generation ->
            val revisionId = newRevisionId(deviceId)
            val control = buildMap<String, Any?> {
                put("schemaVersion", PolicyConstants.SYNC_PROTOCOL_VERSION)
                put("revisionId", revisionId)
                put("updatedAt", ServerValue.TIMESTAMP)
                put("updatedBy", uid)
                put("apps", encodedPolicyValues(policies, ::appPolicyValue))
                put("modes", modes.associate { mode -> mode.modeId to modeValue(mode) })
                put("activeMode", activeMode.modeId?.let {
                    mapOf(
                        "modeId" to it,
                        "modeName" to activeMode.modeName,
                        "activatedAt" to activeMode.activatedAt
                    )
                })
                put("safeMode", mapOf(
                    "enabled" to safeMode.enabled,
                    "until" to (safeMode.until ?: 0L),
                    "startedAt" to safeMode.startedAt,
                    "startedBy" to safeMode.startedBy
                ))
                put("pin", pin?.let {
                    mapOf(
                        "salt" to it.salt,
                        "hash" to it.hash,
                        "version" to it.version,
                        "algorithm" to it.algorithm,
                        "iterations" to it.iterations,
                        "updatedAt" to it.updatedAt
                    )
                })
                existingControl?.schedule?.let { put("schedule", it.toFirebaseMap()) }
                existingControl?.budget?.let { put("budget", it.toFirebaseMap()) }
                existingControl?.contentFilter?.let { put("contentFilter", it.toFirebaseMap()) }
                existingControl?.allowlist?.let { put("allowlist", it.toFirebaseMap()) }
                existingControl?.customBlockedDomains?.let { put("customBlockedDomains", it.domains) }
                existingControl?.exemptAdmins?.let { put("exemptAdmins", it.toFirebaseMap()) }
                existingControl?.disableTaskManager?.let { put("disableTaskManager", it.toFirebaseMap()) }
                existingControl?.autoModes?.let { put("autoModes", it.map { r -> r.toFirebaseMap() }) }
                existingControl?.siteRules?.let { rules ->
                    put(
                        "siteRules",
                        rules.mapKeys { PackageKeys.encode(it.key) }
                            .mapValues { it.value.toFirebaseMap() }
                    )
                }
                existingControl?.strictFocus?.let { put("strictFocus", it.toFirebaseMap()) }
                existingControl?.instantLock?.let { put("instantLock", it.toFirebaseMap()) }
                existingControl?.guardFlags?.let { put("guardFlags", it.toFirebaseMap()) }
                existingControl?.bonus?.let { put("bonus", it.toFirebaseMap()) }
            }
            val updates = mutableMapOf<String, Any?>(FirebasePaths.deviceControlV2(deviceId) to control)
            addDesiredRevision(updates, deviceId, revisionId, PolicyConstants.REVISION_MIGRATION, "control", uid)
            database.updateChildren(updates).finishQueuedWrite(generation, onSuccess, onError, "Control migration failed")
        }
    }

    fun updatePolicy(
        deviceId: String,
        packageName: String,
        policy: ParentPolicy,
        onSuccess: () -> Unit,
        onError: (String) -> Unit,
        onRevisionId: ((String) -> Unit)? = null
    ) {
        val value = appPolicyValue(packageName, policy)
        controlUpdate(deviceId, PolicyConstants.REVISION_APP_POLICY, packageName, onSuccess, onError, onRevisionId) { updates ->
            updates[FirebasePaths.devicePolicyApp(deviceId, packageName)] = value
            updates[FirebasePaths.deviceControlV2App(deviceId, packageName)] = value
        }
    }

    fun setPin(
        deviceId: String,
        pin: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val hash = PinHasher.create(pin)
        val value = mapOf(
            "salt" to hash.salt,
            "hash" to hash.hash,
            "version" to hash.version,
            "algorithm" to hash.algorithm,
            "iterations" to hash.iterations,
            "updatedAt" to ServerValue.TIMESTAMP,
            "updatedBy" to auth.currentUser?.uid
        )
        controlUpdate(deviceId, PolicyConstants.REVISION_PIN, "pin", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceSecurityPin(deviceId)] = value
            updates[FirebasePaths.deviceControlV2Pin(deviceId)] = value
        }
    }

    /** Whole-device daily screen-time budget, 1..1440 minutes; null removes it. */
    fun updateBudget(
        deviceId: String,
        dailyLimitMinutes: Int?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        if (dailyLimitMinutes != null && dailyLimitMinutes !in 1..1440) {
            onError("Daily budget must be 1..1440 minutes")
            return
        }
        controlUpdate(deviceId, PolicyConstants.REVISION_BUDGET, "budget", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2Budget(deviceId)] = dailyLimitMinutes?.let {
                mapOf("dailyLimitMinutes" to it)
            }
        }
    }

    /** Allowlist mode: only inventoried/system apps may run. */
    fun updateAllowlist(
        deviceId: String,
        enabled: Boolean,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_ALLOWLIST, "allowlist", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2Allowlist(deviceId)] = mapOf("enabled" to enabled)
        }
    }

    /** Exempt Windows Administrator accounts from app locks. */
    fun updateExemptAdmins(
        deviceId: String,
        enabled: Boolean,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_EXEMPT_ADMINS, "exemptAdmins", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2ExemptAdmins(deviceId)] = mapOf("enabled" to enabled)
        }
    }

    /** Disable Windows Task Manager for non-admin accounts via user policy. */
    fun updateDisableTaskManager(
        deviceId: String,
        enabled: Boolean,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_DISABLE_TASK_MANAGER, "disableTaskManager", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2DisableTaskManager(deviceId)] = mapOf("enabled" to enabled)
        }
    }

    /** Allowed-hours schedule; null clears it. */
    fun updateSchedule(
        deviceId: String,
        schedule: ControlSchedule?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        if (schedule != null && (schedule.startMinute !in 0..1439 || schedule.endMinute !in 0..1439)) {
            onError("Schedule minutes must be 0..1439")
            return
        }
        val windowsValid = schedule?.weeklyWindows?.values?.flatten()?.all {
            it.startMinute in 0..1439 && it.endMinute in 0..1439
        } ?: true
        if (!windowsValid) {
            onError("Weekly window minutes must be 0..1439")
            return
        }
        controlUpdate(deviceId, PolicyConstants.REVISION_SCHEDULE, "schedule", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2Schedule(deviceId)] = schedule?.toFirebaseMap()
        }
    }

    /** Auto-scheduled mode rules; null or empty clears them. */
    fun updateAutoModes(
        deviceId: String,
        rules: List<ControlAutoModeRule>?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val valid = rules?.all {
            it.modeId.isNotBlank() &&
                it.days.isNotEmpty() &&
                it.startMinute in 0..1439 &&
                it.endMinute in 0..1439 &&
                it.startMinute != it.endMinute
        } ?: true
        if (!valid) {
            onError("Invalid auto-mode rule (start and end times must differ)")
            return
        }
        controlUpdate(deviceId, PolicyConstants.REVISION_AUTO_MODES, "autoModes", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2AutoModes(deviceId)] =
                rules?.takeIf { it.isNotEmpty() }?.map { it.toFirebaseMap() }
        }
    }

    /** Per-website time limits and schedules; null or empty clears them. */
    fun updateSiteRules(
        deviceId: String,
        rules: Map<String, ControlSiteRule>?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val valid = rules?.values?.all { rule ->
            rule.domain.isNotBlank() &&
                (rule.dailyLimitMinutes == null || rule.dailyLimitMinutes in 1..1440) &&
                (rule.startMinute == null || rule.startMinute in 0..1439) &&
                (rule.endMinute == null || rule.endMinute in 0..1439)
        } ?: true
        if (!valid) {
            onError("Invalid site rule")
            return
        }
        controlUpdate(deviceId, PolicyConstants.REVISION_SITE_RULES, "siteRules", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2SiteRules(deviceId)] = rules
                ?.takeIf { it.isNotEmpty() }
                ?.mapKeys { PackageKeys.encode(it.key) }
                ?.mapValues { it.value.toFirebaseMap() }
        }
    }

    /** Strict focus lock; null clears it. */
    fun updateStrictFocus(
        deviceId: String,
        strictFocus: ControlStrictFocus?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_STRICT_FOCUS, "strictFocus", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2StrictFocus(deviceId)] = strictFocus?.toFirebaseMap()
        }
    }

    /** Instant whole-device pause/lock; null clears it. */
    fun setInstantLock(
        deviceId: String,
        instantLock: ControlInstantLock?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_INSTANT_LOCK, "instantLock", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2InstantLock(deviceId)] = instantLock?.toFirebaseMap()
        }
    }

    /** Publish this parent's X25519 public key for E2EE screen snapshots. */
    fun publishE2eePublicKey(
        deviceId: String,
        uid: String,
        publicKeyBase64Url: String,
        onSuccess: () -> Unit = {},
        onError: (String) -> Unit = {}
    ) {
        database.child("${FirebasePaths.deviceE2eeKeys(deviceId)}/$uid")
            .setValue(publicKeyBase64Url)
            .complete(onSuccess, onError, "Could not publish encryption key")
    }

    /** Guard hardening & productivity flags; null clears them. */
    fun updateGuardFlags(
        deviceId: String,
        guardFlags: ControlGuardFlags?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        if (guardFlags != null && guardFlags.pomodoroMinutes !in 0..240) {
            onError("Pomodoro minutes must be 0..240")
            return
        }
        controlUpdate(deviceId, PolicyConstants.REVISION_GUARD_FLAGS, "guardFlags", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2GuardFlags(deviceId)] = guardFlags?.toFirebaseMap()
        }
    }

    /** Grants same-day bonus minutes to an app (when [appKey] is non-null) or the whole device budget. */
    fun grantBonus(
        deviceId: String,
        currentBonus: ControlBonusGrants?,
        appKey: String?,
        minutes: Int,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        if (minutes !in 1..1440) {
            onError("Bonus minutes must be 1..1440")
            return
        }
        val todayKey = LocalDate.now().toString()
        val sameDay = currentBonus != null && (currentBonus.dayKey == null || currentBonus.dayKey == todayKey)
        val baseDevice = if (sameDay) currentBonus?.deviceBonusMinutes ?: 0 else 0
        val baseApps = if (sameDay) currentBonus?.appBonusMinutes.orEmpty().toMutableMap() else mutableMapOf()
        val updated = if (appKey.isNullOrBlank()) {
            ControlBonusGrants(
                deviceBonusMinutes = (baseDevice + minutes).coerceAtMost(1440),
                appBonusMinutes = baseApps.takeIf { it.isNotEmpty() },
                dayKey = todayKey
            )
        } else {
            baseApps[appKey] = ((baseApps[appKey] ?: 0) + minutes).coerceAtMost(1440)
            ControlBonusGrants(
                deviceBonusMinutes = baseDevice,
                appBonusMinutes = baseApps,
                dayKey = todayKey
            )
        }
        controlUpdate(
            deviceId,
            PolicyConstants.REVISION_BONUS,
            appKey ?: "device",
            onSuccess,
            onError
        ) { updates ->
            updates[FirebasePaths.deviceControlV2Bonus(deviceId)] = updated.toFirebaseMap()
        }
    }

    /** Clears all bonus minutes for the device and apps. */
    fun resetBonus(
        deviceId: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(
            deviceId,
            PolicyConstants.REVISION_BONUS,
            "reset",
            onSuccess,
            onError
        ) { updates ->
            updates[FirebasePaths.deviceControlV2Bonus(deviceId)] = null
        }
    }

    /** Content filter categories (social, gambling, adult, gaming); null clears it. */
    fun updateContentFilter(
        deviceId: String,
        filter: ControlContentFilter?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_CONTENT_FILTER, "contentFilter", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2ContentFilter(deviceId)] = filter?.toFirebaseMap()
        }
    }

    /**
     * Custom blocked domains (hosts-file): e.g. youtube.com. Empty clears it.
     * [registry] is the phone-owned list of every custom site ever added, blocked or
     * not (devices/{id}/customSites) — it lands in the SAME atomic updateChildren as
     * the enforcement write so a site can never be half-remembered: blocked-but-
     * unregistered or registered-but-unsynced.
     */
    fun updateCustomBlockedDomains(
        deviceId: String,
        domains: List<String>,
        registry: List<String>? = null,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val distinct = domains.map { lowercaseHostOnly(it) }.filter { it.isNotBlank() }.distinct()
        if (distinct.size > 100) {
            onError("Too many domains (max 100)")
            return
        }
        val registryDistinct = registry
            ?.map { lowercaseHostOnly(it) }
            ?.filter { it.isNotBlank() }
            ?.distinct()
            .orEmpty()
        if (registryDistinct.size > 100) {
            onError("Too many sites tracked (max 100)")
            return
        }
        controlUpdate(deviceId, PolicyConstants.REVISION_CUSTOM_DOMAINS, "customBlockedDomains", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceControlV2CustomBlockedDomains(deviceId)] = if (distinct.isEmpty()) null else distinct
            if (registry != null) {
                updates[deviceCustomSitesPath(deviceId)] = registryDistinct.takeIf { it.isNotEmpty() }
            }
        }
    }

    fun updateUnlock(
        deviceId: String,
        request: UnlockRequest,
        status: String,
        approvalType: String? = null,
        approvalDurationMs: Long? = null,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        validateUnlockUpdate(status, approvalType, approvalDurationMs)?.let {
            onError(it)
            return
        }
        val value = mutableMapOf<String, Any?>(
            "status" to status,
            "updatedAt" to ServerValue.TIMESTAMP,
            "updatedBy" to auth.currentUser?.uid
        )
        if (approvalType != null) value["approvalType"] = approvalType
        if (approvalDurationMs != null) value["approvalDurationMs"] = approvalDurationMs
        database.child(FirebasePaths.deviceUnlockRequest(deviceId, request.requestId))
            .updateChildren(value)
            .complete(onSuccess, onError, "Unlock update failed")
    }

    fun createMode(
        deviceId: String,
        name: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val modeId = database.child(FirebasePaths.devicePolicyModes(deviceId)).push().key ?: run {
            onError("Could not create mode")
            return
        }
        val value = mapOf(
            "modeId" to modeId,
            "name" to name,
            "createdAt" to ServerValue.TIMESTAMP,
            "updatedAt" to ServerValue.TIMESTAMP,
            "updatedBy" to auth.currentUser?.uid
        )
        controlUpdate(deviceId, PolicyConstants.REVISION_MODE_CREATE, modeId, onSuccess, onError) { updates ->
            updates[FirebasePaths.devicePolicyMode(deviceId, modeId)] = value
            updates[FirebasePaths.deviceControlV2Mode(deviceId, modeId)] = value
        }
    }

    fun updateModeName(
        deviceId: String,
        modeId: String,
        name: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_MODE_UPDATE, modeId, onSuccess, onError) { updates ->
            listOf(
                FirebasePaths.devicePolicyMode(deviceId, modeId),
                FirebasePaths.deviceControlV2Mode(deviceId, modeId)
            ).forEach { path ->
                updates["$path/name"] = name
                updates["$path/updatedAt"] = ServerValue.TIMESTAMP
                updates["$path/updatedBy"] = auth.currentUser?.uid
            }
        }
    }

    fun updateModePolicy(
        deviceId: String,
        modeId: String,
        packageName: String,
        policy: ParentPolicy,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val value = appPolicyValue(packageName, policy)
        controlUpdate(deviceId, PolicyConstants.REVISION_MODE_POLICY, "$modeId:$packageName", onSuccess, onError) { updates ->
            updates[FirebasePaths.devicePolicyModeApp(deviceId, modeId, packageName)] = value
            updates[FirebasePaths.deviceControlV2ModeApp(deviceId, modeId, packageName)] = value
        }
    }

    fun deleteMode(
        deviceId: String,
        modeId: String,
        activeModeId: String?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        controlUpdate(deviceId, PolicyConstants.REVISION_MODE_DELETE, modeId, onSuccess, onError) { updates ->
            updates[FirebasePaths.devicePolicyMode(deviceId, modeId)] = null
            updates[FirebasePaths.deviceControlV2Mode(deviceId, modeId)] = null
            if (activeModeId == modeId) {
                updates[FirebasePaths.devicePolicyActiveMode(deviceId)] = null
                updates[FirebasePaths.deviceControlV2ActiveMode(deviceId)] = null
            }
        }
    }

    fun setActiveMode(
        deviceId: String,
        mode: ParentMode?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val value = mode?.let {
            mapOf(
                "modeId" to it.modeId,
                "modeName" to it.name,
                "activatedAt" to ServerValue.TIMESTAMP,
                "updatedBy" to auth.currentUser?.uid
            )
        }
        controlUpdate(deviceId, PolicyConstants.REVISION_ACTIVE_MODE, mode?.modeId ?: "none", onSuccess, onError) { updates ->
            updates[FirebasePaths.devicePolicyActiveMode(deviceId)] = value
            updates[FirebasePaths.deviceControlV2ActiveMode(deviceId)] = value
        }
    }

    fun startSafeMode(
        deviceId: String,
        durationMinutes: Int,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val durationMs = durationMinutes.coerceIn(1, 1440) * 60_000L
        val startedAt = serverClock.now()
        val until = startedAt + durationMs
        if (until <= startedAt || until - startedAt > 86_400_000L) {
            onError("Safe Mode window must be 1 minute to 24 hours")
            return
        }
        val value = mapOf(
            "enabled" to true,
            "until" to until,
            "startedAt" to ServerValue.TIMESTAMP,
            "startedBy" to auth.currentUser?.uid
        )
        controlUpdate(deviceId, PolicyConstants.REVISION_SAFE_MODE, "enabled", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceSecuritySafeMode(deviceId)] = value
            updates[FirebasePaths.deviceControlV2SafeMode(deviceId)] = value
        }
    }

    fun stopSafeMode(
        deviceId: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val value = mapOf(
            "enabled" to false,
            "until" to 0L,
            "updatedAt" to ServerValue.TIMESTAMP,
            "updatedBy" to auth.currentUser?.uid
        )
        controlUpdate(deviceId, PolicyConstants.REVISION_SAFE_MODE, "disabled", onSuccess, onError) { updates ->
            updates[FirebasePaths.deviceSecuritySafeMode(deviceId)] = value
            updates[FirebasePaths.deviceControlV2SafeMode(deviceId)] = value
        }
    }

    fun sendCommand(
        deviceId: String,
        type: String,
        packageName: String?,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val uid = requireUid(onError) ?: return
        val value = mutableMapOf<String, Any?>(
            "type" to type,
            "requestedBy" to uid,
            "createdAt" to ServerValue.TIMESTAMP,
            "ttlMs" to PolicyConstants.commandTtlMs(type),
            "status" to PolicyConstants.COMMAND_PENDING
        )
        if (packageName != null) value["packageName"] = packageName
        database.child(FirebasePaths.deviceCommands(deviceId)).push().setValue(value)
            .complete(onSuccess, onError, "Command failed")
    }

    fun requestDiagnosticsLogs(
        deviceId: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        sendCommand(
            deviceId,
            PolicyConstants.COMMAND_FETCH_LOGS,
            packageName = null,
            onSuccess = onSuccess,
            onError = onError
        )
    }

    fun checkUpdate(
        deviceId: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        sendCommand(
            deviceId,
            PolicyConstants.COMMAND_CHECK_UPDATE,
            packageName = null,
            onSuccess = onSuccess,
            onError = onError
        )
    }

    fun captureSnapshot(
        deviceId: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        sendCommand(
            deviceId,
            PolicyConstants.COMMAND_CAPTURE_SNAPSHOT,
            packageName = null,
            onSuccess = onSuccess,
            onError = onError
        )
    }

    fun clearSnapshot(
        deviceId: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        requireUid(onError) ?: return
        database.child(FirebasePaths.deviceDiagnosticsSnapshot(deviceId))
            .removeValue()
            .complete(onSuccess, onError, "Clear snapshot failed")
    }

    fun addCoOwner(
        deviceId: String,
        coOwnerUid: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit,
        deviceLabel: String? = null
    ) {
        requireUid(onError) ?: return
        val trimmed = coOwnerUid.trim()
        if (trimmed.isEmpty() || trimmed.length > 128) {
            onError("Enter a valid parent UID")
            return
        }
        val effectiveLabel = deviceLabel?.trim()?.takeIf { it.isNotBlank() } ?: deviceId
        val coOwnerRef = database.child("${FirebasePaths.deviceCoOwners(deviceId)}/$trimmed")
        // Two-step write: RTDB rules require coOwners/{uid} to exist before users/{uid}/devices/{id} is written.
        coOwnerRef.setValue(true)
            .addOnSuccessListener {
                database.child(FirebasePaths.userDevice(trimmed, deviceId))
                    .setValue(
                        mapOf(
                            "deviceId" to deviceId,
                            "label" to effectiveLabel,
                            "pairedAt" to ServerValue.TIMESTAMP
                        )
                    )
                    .addOnSuccessListener { onSuccess() }
                    .addOnFailureListener { err ->
                        coOwnerRef.removeValue()
                        onError(err.message ?: "Add co-parent failed (rolled back)")
                    }
            }
            .addOnFailureListener { err ->
                onError(err.message ?: "Add co-parent failed")
            }
    }

    fun removeCoOwner(
        deviceId: String,
        coOwnerUid: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        requireUid(onError) ?: return
        val trimmed = coOwnerUid.trim()
        if (trimmed.isEmpty()) {
            onError("Invalid co-parent UID")
            return
        }
        val updates = buildRemoveCoOwnerUpdates(deviceId, trimmed)
        database.updateChildren(updates)
            .complete(onSuccess, onError, "Remove co-parent failed")
    }

    fun sendMessage(
        deviceId: String,
        text: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val uid = requireUid(onError) ?: return
        validateMessageText(text)?.let {
            onError(it)
            return
        }
        val messageId = database.child(FirebasePaths.deviceMessages(deviceId)).push().key
            ?: return onError("Could not create message")
        val value = buildMessagePayload(messageId, text, uid)
        database.child(FirebasePaths.deviceMessages(deviceId)).child(messageId).setValue(value)
            .complete(onSuccess, onError, "Message send failed")
    }

    fun deleteAccountAndData(
        uid: String,
        devices: List<ParentDevice>,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val currentUser = auth.currentUser
        if (currentUser == null || currentUser.uid != uid) {
            onError("Sign in again before deleting your account")
            return
        }
        val lastSignIn = currentUser.metadata?.lastSignInTimestamp ?: 0L
        val authAgeMs = System.currentTimeMillis() - lastSignIn
        if (lastSignIn > 0L && authAgeMs > RECENT_AUTH_MAX_AGE_MS) {
            onError("For security, sign out and sign back in before deleting your account")
            return
        }
        currentUser.reload()
            .addOnFailureListener { err ->
                onError(err.message ?: "Could not verify session — sign in again before deleting your account")
            }
            .addOnSuccessListener {
                val deleteAuthAccount = {
                    currentUser.delete()
                        .addOnSuccessListener { onSuccess() }
                        .addOnFailureListener { err ->
                            onError(err.message ?: "Account deletion failed — please sign in again and retry")
                        }
                }
                val updates = buildDeleteAccountUpdates(uid, devices) { deviceId ->
                    database.child(FirebasePaths.deviceCommands(deviceId)).push().key
                }
                if (updates.isEmpty()) {
                    deleteAuthAccount()
                    return@addOnSuccessListener
                }
                database.updateChildren(updates)
                    .addOnSuccessListener { deleteAuthAccount() }
                    .addOnFailureListener { err ->
                        onError(err.message ?: "Could not delete device links before account deletion")
                    }
            }
    }

    fun removePairedDevice(
        deviceId: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit
    ) {
        val uid = requireUid(onError) ?: return
        // Ask the device to clear its own meta.ownerUid before we drop our
        // reference. The command's write rule requires meta.ownerUid to still
        // equal auth.uid, so it must be pushed BEFORE the removal; the agent
        // processes it asynchronously (its UnpairAsync nulls ownerUid, deletes
        // users/{uid}/devices/{id} and rotates the pairing secret). Without
        // this, a later re-pair is rejected by the pair-request rule, which
        // requires meta.ownerUid to be absent.
        sendCommand(
            deviceId,
            PolicyConstants.COMMAND_UNPAIR,
            packageName = null,
            onSuccess = {
                database.child(FirebasePaths.userDevice(uid, deviceId)).removeValue()
                    .complete(onSuccess, onError, "Remove failed")
            },
            onError = onError
        )
    }

    private fun controlUpdate(
        deviceId: String,
        kind: String,
        target: String,
        onSuccess: () -> Unit,
        onError: (String) -> Unit,
        onRevisionId: ((String) -> Unit)? = null,
        mutate: (MutableMap<String, Any?>) -> Unit
    ) {
        val uid = requireUid(onError) ?: return
        enqueueControlWrite(onError) { generation ->
            val revisionId = newRevisionId(deviceId)
            val updates = mutableMapOf<String, Any?>()
            mutate(updates)
            val controlPath = FirebasePaths.deviceControlV2(deviceId)
            updates["$controlPath/schemaVersion"] = PolicyConstants.SYNC_PROTOCOL_VERSION
            updates["$controlPath/revisionId"] = revisionId
            updates["$controlPath/updatedAt"] = ServerValue.TIMESTAMP
            updates["$controlPath/updatedBy"] = uid
            addDesiredRevision(updates, deviceId, revisionId, kind, target, uid)
            onRevisionId?.invoke(revisionId)
            database.updateChildren(updates).finishQueuedWrite(generation, onSuccess, onError, "Control update failed")
        }
    }

    private fun addDesiredRevision(
        updates: MutableMap<String, Any?>,
        deviceId: String,
        revisionId: String,
        kind: String,
        target: String,
        uid: String
    ) {
        updates[FirebasePaths.deviceSyncDesired(deviceId)] = mapOf(
            "revisionId" to revisionId,
            "kind" to kind,
            "target" to target,
            "requestedAt" to ServerValue.TIMESTAMP,
            "requestedBy" to uid
        )
    }

    private fun newRevisionId(deviceId: String): String {
        return database.child("${FirebasePaths.deviceSync(deviceId)}/revisionKeys").push().key
            ?: "${serverClock.now()}-${java.util.UUID.randomUUID()}"
    }

    private fun appPolicyValue(packageName: String, policy: ParentPolicy): Map<String, Any?> = mapOf(
        "packageKey" to PackageKeys.encode(packageName),
        "packageName" to packageName,
        "manualBlocked" to policy.manualBlocked,
        "dailyLimitMinutes" to policy.dailyLimitMinutes,
        "sessionLimitMinutes" to policy.sessionLimitMinutes,
        "updatedAt" to ServerValue.TIMESTAMP
    )

    private fun modeValue(mode: ParentMode): Map<String, Any?> = mapOf(
        "modeId" to mode.modeId,
        "name" to mode.name,
        "createdAt" to mode.createdAt,
        "updatedAt" to mode.updatedAt,
        "apps" to encodedPolicyValues(mode.appPolicies, ::appPolicyValue)
    )

    private fun requireUid(onError: (String) -> Unit): String? {
        return auth.currentUser?.uid ?: run {
            onError("Sign in before changing laptop controls")
            null
        }
    }

    private fun enqueueControlWrite(onError: (String) -> Unit, write: (generation: Long) -> Unit) {
        controlWriteQueue.addLast(QueuedWrite(onError, write))
        startNextControlWrite()
    }

    private fun startNextControlWrite() {
        if (controlWriteInFlight || !isPhoneConnected()) return
        val next = controlWriteQueue.removeFirstOrNull() ?: return
        val generation = ++controlWriteGeneration
        controlWriteInFlight = true
        val timeoutRunnable = Runnable {
            releaseInFlight(generation)
        }
        activeTimeoutRunnable = timeoutRunnable
        mainHandler.postDelayed(timeoutRunnable, CONTROL_WRITE_IN_FLIGHT_TIMEOUT_MS)
        try {
            next.run(generation)
        } catch (e: Exception) {
            next.onError(e.message ?: "Control update failed")
            releaseInFlight(generation)
        }
    }

    private fun releaseInFlight(generation: Long) {
        if (generation != controlWriteGeneration || !controlWriteInFlight) return
        activeTimeoutRunnable?.let { mainHandler.removeCallbacks(it) }
        activeTimeoutRunnable = null
        controlWriteInFlight = false
        startNextControlWrite()
    }

    private fun com.google.android.gms.tasks.Task<Void>.finishQueuedWrite(
        generation: Long,
        onSuccess: () -> Unit,
        onError: (String) -> Unit,
        fallbackMessage: String
    ) {
        addOnSuccessListener { onSuccess() }
            .addOnFailureListener { onError(it.message ?: fallbackMessage) }
        if (!isPhoneConnected()) {
            // Firebase's OnCompleteListener does not fire while offline; release the
            // queue slot so subsequent offline writes are not stalled behind this one.
            releaseInFlight(generation)
        } else {
            addOnCompleteListener {
                releaseInFlight(generation)
            }
        }
    }

    private fun com.google.android.gms.tasks.Task<Void>.complete(
        onSuccess: () -> Unit,
        onError: (String) -> Unit,
        fallbackMessage: String
    ) {
        addOnSuccessListener { onSuccess() }
            .addOnFailureListener { onError(it.message ?: fallbackMessage) }
    }

    companion object {
        private const val CONTROL_WRITE_IN_FLIGHT_TIMEOUT_MS = 10_000L
        private const val RECENT_AUTH_MAX_AGE_MS = 5 * 60_000L
        private val PAIR_DEVICE_ID_REGEX = Regex("^[A-Za-z0-9_-]{8,128}$")
    }
}
