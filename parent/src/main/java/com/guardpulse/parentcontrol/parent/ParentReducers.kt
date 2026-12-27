package com.guardpulse.parentcontrol.parent

import com.guardpulse.parentcontrol.shared.DeviceFreshness
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.SyncAppliedRevision
import com.guardpulse.parentcontrol.shared.SyncDesiredRevision

internal fun deriveSyncStatus(
    phoneConnected: Boolean,
    controlAvailability: ControlAvailability,
    protocolVersion: Int,
    desired: SyncDesiredRevision?,
    applied: SyncAppliedRevision,
    freshness: DeviceFreshness
): ParentSyncStatus = when {
    controlAvailability == ControlAvailability.INVALID -> ParentSyncStatus.FAILED
    !phoneConnected -> ParentSyncStatus.SENDING
    controlAvailability == ControlAvailability.VALID &&
        protocolVersion < PolicyConstants.SYNC_PROTOCOL_VERSION -> ParentSyncStatus.TV_UPDATE_REQUIRED
    desired?.revisionId != null &&
        applied.revisionId == desired.revisionId &&
        applied.status == PolicyConstants.SYNC_STATUS_FAILED -> ParentSyncStatus.FAILED
    desired?.revisionId != null &&
        applied.revisionId != desired.revisionId &&
        freshness == DeviceFreshness.OFFLINE -> ParentSyncStatus.OFFLINE_PENDING
    desired?.revisionId != null &&
        applied.revisionId != desired.revisionId &&
        freshness == DeviceFreshness.DELAYED -> ParentSyncStatus.DELAYED
    desired?.revisionId != null && applied.revisionId != desired.revisionId ->
        ParentSyncStatus.WAITING_FOR_TV
    desired?.revisionId != null && applied.revisionId == desired.revisionId ->
        ParentSyncStatus.APPLIED
    freshness == DeviceFreshness.DELAYED -> ParentSyncStatus.DELAYED
    else -> ParentSyncStatus.IDLE
}

internal fun matchingRuntimeStates(
    revisionId: String,
    runtimeStates: Map<String, ParentState>
): Map<String, ParentState> = runtimeStates.filterValues { it.controlRevisionId == revisionId }

internal fun effectiveUsageMs(state: ParentState, serverNow: Long): Long {
    if (!state.foregroundActive) return state.usageMsToday.coerceAtLeast(0L)
    val capturedAt = state.usageCapturedAt ?: return state.usageMsToday.coerceAtLeast(0L)
    val elapsed = (serverNow - capturedAt)
        .coerceIn(0L, PolicyConstants.FOREGROUND_USAGE_EXTRAPOLATION_MAX_MS)
    return (state.usageMsToday + elapsed).coerceAtLeast(0L)
}

// How long a tapped-but-unconfirmed switch keeps its optimistic position before
// the UI reverts to the confirmed truth (a failed/lost write self-corrects).
internal const val OPTIMISTIC_POLICY_TTL_MS = 10_000L

internal fun pruneOptimisticPolicies(
    optimistic: Map<String, OptimisticPolicy>,
    now: Long
): Map<String, OptimisticPolicy> {
    if (optimistic.isEmpty()) return optimistic
    return optimistic.filterValues { now - it.timestamp < OPTIMISTIC_POLICY_TTL_MS }
}

private val activityDayKeyFormatter = ThreadLocal.withInitial {
    java.text.SimpleDateFormat("yyyy-MM-dd", java.util.Locale.US)
}

/** Local (device-timezone) ISO day key of an epoch-millis instant, DST/timezone-shift safe. */
internal fun activityDayKey(epochMs: Long): String {
    val formatter = requireNotNull(activityDayKeyFormatter.get())
    formatter.timeZone = java.util.TimeZone.getDefault()
    return formatter.format(java.util.Date(epochMs))
}

/**
 * DST-safe local day bounds [startInclusive, endExclusive) for an ISO day key ("yyyy-MM-dd").
 * Uses Calendar arithmetic instead of fixed 86,400,000 ms addition so spring-forward (23h)
 * and fall-back (25h) days are aligned to local midnight.
 */
internal fun activityDayBounds(
    dayKey: String,
    timeZone: java.util.TimeZone = java.util.TimeZone.getDefault()
): Pair<Long, Long>? {
    val parts = dayKey.split("-")
    if (parts.size != 3) return null
    val year = parts[0].toIntOrNull() ?: return null
    val month = parts[1].toIntOrNull() ?: return null
    val day = parts[2].toIntOrNull() ?: return null
    if (month !in 1..12 || day !in 1..31) return null
    val cal = java.util.Calendar.getInstance(timeZone).apply {
        clear()
        set(year, month - 1, day, 0, 0, 0)
    }
    val start = cal.timeInMillis
    cal.add(java.util.Calendar.DAY_OF_MONTH, 1)
    val end = cal.timeInMillis
    return start to end
}

/**
 * One display segment of the day timeline. `startFraction`/`endFraction` are
 * positions within the rendered window [windowStart, windowEnd]; a segment is
 * clipped to that window and dropped when it ends up empty.
 */
internal data class TimelineSegment(
    val packageName: String,
    val appLabel: String,
    val isMedia: Boolean,
    val hasOverlay: Boolean,
    val startFraction: Float,
    val endFraction: Float
)

/**
 * Builds the day-timeline segments from closed session rows. Sessions before
 * or after the window only contribute their overlapping part; an empty window
 * yields a single full-width idle segment.
 */
internal fun buildTimelineSegments(
    records: List<ActivityHistoryEntry>,
    windowStart: Long,
    windowEnd: Long
): List<TimelineSegment> {
    val span = (windowEnd - windowStart).coerceAtLeast(1L)
    val segments = records
        .filter { it.endedAt > windowStart && it.startedAt < windowEnd }
        .sortedBy { it.startedAt }
        .map { record ->
            val clippedStart = record.startedAt.coerceAtLeast(windowStart)
            val clippedEnd = record.endedAt.coerceAtMost(windowEnd)
            TimelineSegment(
                packageName = record.appKey,
                appLabel = record.appLabel,
                isMedia = record.type == "media",
                hasOverlay = false,
                startFraction = (clippedStart - windowStart).toFloat() / span,
                endFraction = (clippedEnd - windowStart).toFloat() / span
            )
        }
        .filter { it.endFraction - it.startFraction > 0.001f }
    if (segments.isEmpty()) {
        return listOf(
            TimelineSegment(
                packageName = "",
                appLabel = "No activity",
                isMedia = false,
                hasOverlay = false,
                startFraction = 0f,
                endFraction = 1f
            )
        )
    }
    return segments
}

internal fun effectiveAppPolicy(
    packageName: String,
    confirmedPolicies: Map<String, ParentPolicy>,
    optimisticPolicies: Map<String, OptimisticPolicyEntry>,
    nowMs: Long,
    fallback: ParentPolicy = ParentPolicy()
): ParentPolicy {
    val optimistic = optimisticPolicies[packageName]?.takeIf { it.expiresAtMs > nowMs }
    return optimistic?.policy ?: confirmedPolicies[packageName] ?: fallback
}

internal fun pruneExpiredOptimisticPolicies(
    optimisticPolicies: Map<String, OptimisticPolicyEntry>,
    nowMs: Long
): Map<String, OptimisticPolicyEntry> =
    optimisticPolicies.filterValues { it.expiresAtMs > nowMs }

internal fun computePipelineLatencyMs(
    syncRuntime: com.guardpulse.parentcontrol.shared.SyncRuntimeState,
    desired: SyncDesiredRevision?,
    applied: SyncAppliedRevision
): Long? {
    syncRuntime.pipelineLatencyMs?.takeIf { it >= 0L }?.let { return it }
    val requestedAt = desired?.requestedAt ?: return null
    val appliedAt = applied.appliedAt ?: return null
    if (desired.revisionId != applied.revisionId) return null
    return (appliedAt - requestedAt).takeIf { it >= 0L }
}
