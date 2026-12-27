package com.guardpulse.parentcontrol.parent

import androidx.compose.runtime.Immutable
import com.guardpulse.parentcontrol.shared.ControlBonusGrants
import com.guardpulse.parentcontrol.shared.ControlSnapshotV2
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.SyncAppliedRevision
import com.guardpulse.parentcontrol.shared.SyncDesiredRevision
import com.guardpulse.parentcontrol.shared.SyncRuntimeState

@Immutable
data class ParentDevice(
    val deviceId: String,
    val label: String,
    val lastSeen: Long?,
    val online: Boolean = false,
    val enforcementMode: String = PolicyConstants.ENFORCEMENT_UNPROTECTED,
    val protectionHealthy: Boolean = false,
    val platform: String = PolicyConstants.PLATFORM_WINDOWS,
    // "parentPin" when the last offline marker was a PIN-verified uninstall:
    // the device went dark BY DESIGN, so the phone shows the neutral card
    // instead of the red tamper alarm.
    val stoppedBy: String? = null,
    val appVersion: String? = null
)

@Immutable
data class ParentApp(
    val packageName: String,
    val label: String,
    val blockable: Boolean,
    val protectedReason: String?
)

@Immutable
data class ParentPolicy(
    val manualBlocked: Boolean = false,
    val dailyLimitMinutes: Int? = null,
    val sessionLimitMinutes: Int? = null,
    val sessionCooldownMinutes: Int? = null
)

@Immutable
data class OptimisticPolicyEntry(
    val policy: ParentPolicy,
    val expiresAtMs: Long,
    val revisionId: String? = null
)

@Immutable
data class OptimisticBonusEntry(
    val bonus: ControlBonusGrants,
    val expiresAtMs: Long,
    val revisionId: String? = null
)

@Immutable
data class CoOwnerEntry(
    val uid: String,
    val email: String? = null,
    val label: String? = null,
    val addedAt: Long? = null
)

@Immutable
data class ParentMessage(
    val messageId: String,
    val text: String,
    val sentBy: String? = null,
    val senderUid: String? = sentBy,
    val createdAt: Long? = null,
    val deliveredAt: Long? = null,
    val readAt: Long? = null
)

@Immutable
data class DiagnosticLogEntry(
    val id: String,
    val level: String = "INFO",
    val tag: String = "",
    val message: String = "",
    val timestamp: Long? = null,
    val lineCount: Int? = null,
    val hardeningScore: Int? = null,
    val vpnActive: Boolean? = null,
    val queriesToday: Int? = null,
    val blockedToday: Int? = null
)

@Immutable
data class ParentMode(
    val modeId: String,
    val name: String,
    val appPolicies: Map<String, ParentPolicy> = emptyMap(),
    val createdAt: Long? = null,
    val updatedAt: Long? = null
)

@Immutable
data class ActiveMode(
    val modeId: String? = null,
    val modeName: String? = null,
    val activatedAt: Long? = null
)

@Immutable
data class SafeModeState(
    val enabled: Boolean = false,
    val until: Long? = null,
    val startedAt: Long? = null,
    val startedBy: String? = null
) {
    fun isActive(now: Long = System.currentTimeMillis()): Boolean {
        return enabled && (until ?: 0L) > now
    }
}

@Immutable
data class ParentState(
    val suspended: Boolean = false,
    val requestedSuspended: Boolean = false,
    val manualBlocked: Boolean = false,
    val dailyLimitBlocked: Boolean = false,
    val networkBlocked: Boolean = false,
    val vpnApplied: Boolean = false,
    val vpnActive: Boolean = false,
    val lockBlocked: Boolean = false,
    val lockReason: String? = null,
    val vpnLastError: String? = null,
    val fallbackLocked: Boolean = false,
    val enforcementMode: String = PolicyConstants.ENFORCEMENT_UNPROTECTED,
    val blockReason: String? = null,
    val usageMinutesToday: Long = 0,
    val usageMsToday: Long = 0,
    val usageCapturedAt: Long? = null,
    val foregroundActive: Boolean = false,
    val foregroundStartedAt: Long? = null,
    val controlRevisionId: String? = null,
    val updatedAt: Long? = null,
    val lastError: String? = null
)

@Immutable
data class SecurityRuntime(
    val enforcementMode: String = PolicyConstants.ENFORCEMENT_UNPROTECTED,
    val deviceOwner: Boolean = false,
    val deviceAdmin: Boolean = false,
    val deviceAdminSetupAvailable: Boolean = true,
    val accessibility: Boolean = false,
    val usageAccess: Boolean = false,
    val vpnPrepared: Boolean = false,
    val vpnActive: Boolean = false,
    val vpnBlockedCount: Int = 0,
    val vpnLastError: String? = null,
    val backgroundUnrestricted: Boolean = false,
    val pinConfigured: Boolean = false,
    val pinHashVersion: Int = 0,
    val protectionHealthy: Boolean = false,
    val lastForegroundPackage: String? = null,
    val lastSyncError: String? = null,
    val safeModeActive: Boolean = false,
    val safeModeUntil: Long? = null,
    val activeModeId: String? = null,
    val activeModeName: String? = null,
    val updatedAt: Long? = null
)

@Immutable
data class UnlockRequest(
    val requestId: String,
    val packageName: String,
    val reason: String,
    val status: String,
    val createdAt: Long?,
    val expiresAt: Long?,
    val updatedAt: Long? = null,
    val approvalType: String? = null,
    val approvalDurationMs: Long? = null,
    val tvApplyStatus: String? = null,
    val tvAppliedAt: Long? = null,
    val note: String? = null
)

@Immutable
data class TamperEvent(
    val eventId: String,
    val type: String,
    val message: String?,
    val createdAt: Long?
)

@Immutable
data class HardeningReportState(
    val bitlocker: Boolean = false,
    val secureBoot: Boolean = false,
    val uacEnabled: Boolean = false,
    val standardAccount: Boolean = false,
    val vpnAdapters: List<String> = emptyList(),
    val score: Int = 0,
    val updatedAt: Long? = null
)

@Immutable
data class ScreenSnapshotState(
    val imageBase64: String,
    val capturedAt: Long,
    val expiresAt: Long,
    val encryptedEnvelope: SnapshotEnvelope? = null
)

@Immutable
data class DnsQueryLog(
    val id: String,
    val domain: String,
    val blocked: Boolean = false,
    val timestampMs: Long = 0L
)

@Immutable
data class DeviceActivity(
    val runtimeApp: String = "",
    val appKey: String = "",
    val appLabel: String = "",
    val appStartedAt: Long = 0L,
    val overlayState: String = "none",
    val mediaAvailable: Boolean = false,
    val mediaTitle: String? = null,
    val mediaSubtitle: String? = null,
    val playbackState: String = "unknown",
    val positionMs: Long? = null,
    val durationMs: Long? = null,
    val positionCapturedAt: Long? = null,
    val playbackSpeed: Float = 0f,
    val mediaStartedAt: Long? = null,
    val mediaConfidence: String? = null,
    val captureSource: String = "agent",
    val updatedAt: Long = 0L
)

@Immutable
data class ActivityHistoryEntry(
    val id: String,
    val type: String,
    val appKey: String,
    val appLabel: String,
    val title: String?,
    val subtitle: String?,
    val startedAt: Long,
    val endedAt: Long,
    val lastPositionMs: Long?,
    val durationMs: Long?,
    val playbackState: String?,
    val confidence: String?,
    val captureSource: String = "agent",
    val url: String? = null
)

@Immutable
data class ParentCommand(
    val commandId: String,
    val type: String,
    val packageName: String? = null,
    val status: String = PolicyConstants.COMMAND_PENDING,
    val createdAt: Long? = null,
    val startedAt: Long? = null,
    val completedAt: Long? = null,
    val error: String? = null
)

@Immutable
data class PairRequestState(
    val deviceId: String,
    val requestId: String,
    val status: String = PolicyConstants.COMMAND_PENDING,
    val createdAt: Long? = null,
    val expiresAt: Long? = null,
    val error: String? = null
)

enum class ParentSyncStatus {
    IDLE,
    SENDING,
    WAITING_FOR_TV,
    APPLIED,
    DELAYED,
    OFFLINE_PENDING,
    FAILED,
    TV_UPDATE_REQUIRED
}

enum class ControlAvailability {
    UNKNOWN,
    MISSING,
    VALID,
    INVALID
}

@Immutable
data class ParentSyncUiState(
    val configured: Boolean = true,
    val firebaseMessage: String? = null,
    val signedIn: Boolean = false,
    val authBusy: Boolean = false,
    val phoneConnected: Boolean = false,
    val serverNow: Long = System.currentTimeMillis(),
    val devices: List<ParentDevice> = emptyList(),
    val selectedDeviceId: String? = null,
    val apps: Map<String, ParentApp> = emptyMap(),
    val policies: Map<String, ParentPolicy> = emptyMap(),
    val states: Map<String, ParentState> = emptyMap(),
    val confirmedStates: Map<String, ParentState> = emptyMap(),
    val modes: List<ParentMode> = emptyList(),
    val activeMode: ActiveMode = ActiveMode(),
    val safeMode: SafeModeState = SafeModeState(),
    val security: SecurityRuntime = SecurityRuntime(),
    val unlockRequests: List<UnlockRequest> = emptyList(),
    val tamperEvents: List<TamperEvent> = emptyList(),
    val commands: List<ParentCommand> = emptyList(),
    val activityCurrent: DeviceActivity? = null,
    val activityHistory: List<ActivityHistoryEntry> = emptyList(),
    val pairRequest: PairRequestState? = null,
    val desiredRevision: SyncDesiredRevision? = null,
    val appliedRevision: SyncAppliedRevision = SyncAppliedRevision(),
    val desiredControl: ControlSnapshotV2? = null,
    val confirmedControl: ControlSnapshotV2? = null,
    val failedRevisionId: String? = null,
    val lastSyncError: String? = null,
    val syncRuntime: SyncRuntimeState = SyncRuntimeState(),
    val controlV2Exists: Boolean = false,
    val controlAvailability: ControlAvailability = ControlAvailability.UNKNOWN,
    val controlError: String? = null,
    val loadingDevices: Boolean = false,
    val loadingDeviceDetails: Boolean = false,
    // Live browser tab snapshot from this laptop's agent (null when nothing captured).
    val browser: BrowserState? = null,
    // Phone-owned registry of every custom site ever added on this device (blocked or not).
    val customSites: List<String> = emptyList(),
    // Switches the parent just tapped render instantly from here; cleared when the
    // laptop acks (promoteConfirmedControl) or after OPTIMISTIC_POLICY_TTL_MS.
    val optimisticPolicies: Map<String, OptimisticPolicy> = emptyMap(),
    val optimisticPolicyEntries: Map<String, OptimisticPolicyEntry> = emptyMap(),
    val coOwners: List<String> = emptyList(),
    val coOwnerEntries: List<CoOwnerEntry> = emptyList(),
    val messages: List<ParentMessage> = emptyList(),
    val diagnosticLogs: List<DiagnosticLogEntry> = emptyList(),
    val diagnosticsLogs: String? = null,
    val diagnosticsUpdatedAt: Long? = null,
    val hardening: HardeningReportState? = null,
    val snapshot: ScreenSnapshotState? = null,
    val dnsQueries: List<DnsQueryLog> = emptyList(),
    val monitorServiceRunning: Boolean = false,
    val monitorServiceActive: Boolean = monitorServiceRunning,
    val checkingUpdate: Boolean = false,
    val isOwner: Boolean = false,
    val pushReady: Boolean = false,
    val appVersion: String? = null,
    val latestLaptopVersion: String? = null,
    val message: String? = null
)

@Immutable
data class OptimisticPolicy(
    val policy: ParentPolicy,
    val timestamp: Long
)

internal fun ControlSnapshotV2.toParentPolicies(): Map<String, ParentPolicy> =
    apps.mapValues { (_, rule) -> ParentPolicy(rule.manualBlocked, rule.dailyLimitMinutes, rule.sessionLimitMinutes) }

internal fun ControlSnapshotV2.toParentModes(): List<ParentMode> = modes.values.map { mode ->
    ParentMode(
        modeId = mode.modeId,
        name = mode.name,
        appPolicies = mode.apps.mapValues { (_, rule) ->
            ParentPolicy(rule.manualBlocked, rule.dailyLimitMinutes, rule.sessionLimitMinutes)
        },
        createdAt = mode.createdAt,
        updatedAt = mode.updatedAt
    )
}.sortedBy { it.name.lowercase() }

internal fun ControlSnapshotV2.toParentActiveMode(): ActiveMode = ActiveMode(
    modeId = activeMode?.modeId,
    modeName = activeMode?.modeName ?: activeMode?.modeId?.let { modes[it]?.name },
    activatedAt = activeMode?.activatedAt
)

internal fun ControlSnapshotV2.toParentSafeMode(): SafeModeState = SafeModeState(
    enabled = safeMode.enabled,
    until = safeMode.until,
    startedAt = safeMode.startedAt,
    startedBy = safeMode.startedBy
)

internal fun ParentSyncUiState.isAppPolicyPending(packageName: String): Boolean {
    val desired = desiredControl ?: return false
    val confirmed = confirmedControl ?: return false
    val desiredRule = desired.apps[packageName]
    val confirmedRule = confirmed.apps[packageName]
    return desiredRule?.manualBlocked != confirmedRule?.manualBlocked ||
        desiredRule?.dailyLimitMinutes != confirmedRule?.dailyLimitMinutes ||
        desiredRule?.sessionLimitMinutes != confirmedRule?.sessionLimitMinutes ||
        desired.activeMode != confirmed.activeMode
}

/**
 * True while the parent's requested policy for an app has not been reflected
 * by the laptop — either the laptop acked an older snapshot (desired vs
 * confirmed differ) or it has never confirmed anything while a desired
 * snapshot exists (the pre-confirmation hole the original predicate missed).
 * Returns false once the laptop explicitly rejects the desired revision so
 * controls unlock for retry/editing.
 */
internal fun ParentSyncUiState.isAppPolicyWaitingForLaptop(packageName: String): Boolean {
    val desired = desiredControl ?: return false
    if (appliedRevision.revisionId == desired.revisionId &&
        appliedRevision.status == PolicyConstants.SYNC_STATUS_FAILED
    ) {
        return false
    }
    val confirmed = confirmedControl
    val desiredRule = desired.apps[packageName]
    if (confirmed == null) {
        return appliedRevision.revisionId != desired.revisionId ||
            appliedRevision.status != PolicyConstants.SYNC_STATUS_APPLIED
    }
    val confirmedRule = confirmed.apps[packageName]
    val ruleChanged = desiredRule?.manualBlocked != confirmedRule?.manualBlocked ||
        desiredRule?.dailyLimitMinutes != confirmedRule?.dailyLimitMinutes ||
        desiredRule?.sessionLimitMinutes != confirmedRule?.sessionLimitMinutes
    return ruleChanged || isAppPolicyPending(packageName)
}

internal fun ParentSyncUiState.isAppPolicyFailed(packageName: String): Boolean {
    val desired = desiredControl ?: return false
    val isFailed = (appliedRevision.revisionId == desired.revisionId &&
        appliedRevision.status == PolicyConstants.SYNC_STATUS_FAILED) ||
        failedRevisionId == desired.revisionId
    if (!isFailed) return false
    if (desiredRevision?.target == packageName) return true
    val confirmed = confirmedControl ?: return true
    val desiredRule = desired.apps[packageName]
    val confirmedRule = confirmed.apps[packageName]
    return desiredRule?.manualBlocked != confirmedRule?.manualBlocked ||
        desiredRule?.dailyLimitMinutes != confirmedRule?.dailyLimitMinutes ||
        desiredRule?.sessionLimitMinutes != confirmedRule?.sessionLimitMinutes
}
