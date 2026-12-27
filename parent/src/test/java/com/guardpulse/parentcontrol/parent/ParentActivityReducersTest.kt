package com.guardpulse.parentcontrol.parent

import com.guardpulse.parentcontrol.shared.ControlAppRule
import com.guardpulse.parentcontrol.shared.ControlSnapshotV2
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.SyncAppliedRevision
import com.guardpulse.parentcontrol.shared.SyncDesiredRevision
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.text.SimpleDateFormat
import java.util.Locale
import java.util.TimeZone

class ParentActivityReducersTest {
    private fun entry(
        id: String,
        startedAt: Long,
        endedAt: Long,
        isMedia: Boolean = false,
        appKey: String = "com.example.app",
        appLabel: String = appKey.substringAfterLast('.')
    ) = ActivityHistoryEntry(
        id = id,
        type = if (isMedia) "media" else "app",
        appKey = appKey,
        appLabel = appLabel,
        title = if (isMedia) "Title $id" else null,
        subtitle = null,
        startedAt = startedAt,
        endedAt = endedAt,
        lastPositionMs = null,
        durationMs = (endedAt - startedAt).coerceAtLeast(0L),
        playbackState = if (isMedia) "playing" else null,
        confidence = null
    )

    @Test
    fun dayKeyUsesLocalCalendarDay() {
        val format = SimpleDateFormat("yyyy-MM-dd HH:mm:ss", Locale.US)
        format.timeZone = TimeZone.getTimeZone("UTC")
        val instant = format.parse("2026-09-03 12:00:00")!!.time
        val key = activityDayKey(instant)
        val bounds = activityDayBounds(key)
        assertNotNull(bounds)
        val (windowStart, windowEnd) = bounds!!
        assertTrue(windowStart <= instant && instant < windowEnd)
        assertEquals(key, activityDayKey(windowStart))
        assertEquals(key, activityDayKey(windowEnd - 1))
    }

    @Test
    fun activityDayBoundsHandlesUtcAndDstTransitionsAndRejectsInvalid() {
        val utc = TimeZone.getTimeZone("UTC")
        val utcBounds = activityDayBounds("2026-09-03", utc)!!
        assertEquals(24L * 60L * 60_000L, utcBounds.second - utcBounds.first)

        val ny = TimeZone.getTimeZone("America/New_York")
        // Spring forward in America/New_York: 2026-03-08 is 23 hours.
        val springBounds = activityDayBounds("2026-03-08", ny)!!
        assertEquals(23L * 60L * 60_000L, springBounds.second - springBounds.first)

        // Fall back in America/New_York: 2026-11-01 is 25 hours.
        val fallBounds = activityDayBounds("2026-11-01", ny)!!
        assertEquals(25L * 60L * 60_000L, fallBounds.second - fallBounds.first)

        assertNull(activityDayBounds("invalid"))
        assertNull(activityDayBounds("2026-13-01", utc))
        assertNull(activityDayBounds("2026-09-00", utc))
    }

    @Test
    fun timelineSegmentsClipToWindow() {
        val utc = TimeZone.getTimeZone("UTC")
        val windowStart = activityDayBounds("2026-09-03", utc)!!.first + 10L * 60_000L
        val windowEnd = windowStart + 60L * 60_000L
        val segments = buildTimelineSegments(
            listOf(entry("a", windowStart - 10L * 60_000L, windowStart + 10L * 60_000L)),
            windowStart,
            windowEnd
        )
        assertEquals(1, segments.size)
        assertEquals(0f, segments[0].startFraction, 0.001f)
        assertEquals(10f / 60f, segments[0].endFraction, 0.001f)
    }

    @Test
    fun timelineMarksMediaDistinctly() {
        val utc = TimeZone.getTimeZone("UTC")
        val windowStart = activityDayBounds("2026-09-03", utc)!!.first
        val windowEnd = windowStart + 60L * 60_000L
        val segments = buildTimelineSegments(
            listOf(
                entry("m", windowStart, windowStart + 30L * 60_000L, isMedia = true),
                entry("a", windowStart + 30L * 60_000L, windowEnd, isMedia = false)
            ),
            windowStart,
            windowEnd
        )
        assertEquals(2, segments.size)
        assertTrue(segments[0].isMedia)
        assertFalse(segments[0].hasOverlay)
        assertFalse(segments[1].isMedia)
        assertFalse(segments[1].hasOverlay)
        assertEquals(1f, segments[1].endFraction, 0.001f)
    }

    @Test
    fun emptyTimelineYieldsIdleSegment() {
        val utc = TimeZone.getTimeZone("UTC")
        val windowStart = activityDayBounds("2026-09-03", utc)!!.first
        val segments = buildTimelineSegments(emptyList(), windowStart, windowStart + 3_600_000L)
        assertEquals(1, segments.size)
        assertEquals("No activity", segments[0].appLabel)
        assertEquals(0f, segments[0].startFraction, 0.001f)
        assertEquals(1f, segments[0].endFraction, 0.001f)
    }

    @Test
    fun sessionsOutsideWindowAreDropped() {
        val utc = TimeZone.getTimeZone("UTC")
        val windowStart = activityDayBounds("2026-09-03", utc)!!.first
        val segments = buildTimelineSegments(
            listOf(entry("early", windowStart - 7_200_000L, windowStart - 3_600_000L)),
            windowStart,
            windowStart + 3_600_000L
        )
        assertEquals(1, segments.size)
        assertEquals("No activity", segments[0].appLabel)
    }

    @Test
    fun deviceActivityDefaultsMatchExpectedState() {
        val activity = DeviceActivity(
            runtimeApp = "chrome.exe",
            appKey = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
            appLabel = "Chrome",
            updatedAt = 100_000L
        )
        assertEquals("none", activity.overlayState)
        assertFalse(activity.mediaAvailable)
        assertEquals("unknown", activity.playbackState)
        assertEquals("agent", activity.captureSource)
        assertEquals(100_000L, activity.updatedAt)
    }

    @Test
    fun waitingForLaptopWhenLaptopNeverConfirmed() {
        val desired = controlSnapshotFixture(revisionId = "desired-1", manualBlocked = true)
        val state = ParentSyncUiState(
            desiredControl = desired,
            confirmedControl = null,
            appliedRevision = SyncAppliedRevision(
                revisionId = "older",
                status = PolicyConstants.SYNC_STATUS_APPLIED
            )
        )
        assertTrue(state.isAppPolicyWaitingForLaptop("com.example.app"))
    }

    @Test
    fun waitingForLaptopClearsWhenConfirmedMatches() {
        val desired = controlSnapshotFixture(revisionId = "desired-1", manualBlocked = true)
        val state = ParentSyncUiState(
            desiredControl = desired,
            confirmedControl = desired,
            appliedRevision = SyncAppliedRevision(
                revisionId = desired.revisionId,
                status = PolicyConstants.SYNC_STATUS_APPLIED
            )
        )
        assertFalse(state.isAppPolicyWaitingForLaptop("com.example.app"))
    }

    @Test
    fun waitingForLaptopClearsWhenRevisionExplicitlyFailed() {
        val desired = controlSnapshotFixture(revisionId = "desired-1", manualBlocked = true)
        val state = ParentSyncUiState(
            desiredControl = desired,
            confirmedControl = controlSnapshotFixture(revisionId = "older", manualBlocked = false),
            appliedRevision = SyncAppliedRevision(
                revisionId = desired.revisionId,
                status = PolicyConstants.SYNC_STATUS_FAILED
            )
        )
        assertFalse(state.isAppPolicyWaitingForLaptop("com.example.app"))
    }

    @Test
    fun appPolicyFailedReportsOnlyAffectedAppWhenDesiredRevisionFails() {
        val desired = controlSnapshotFixture(revisionId = "rev-fail", manualBlocked = true)
        val confirmed = controlSnapshotFixture(revisionId = "rev-old", manualBlocked = false)
        val state = ParentSyncUiState(
            desiredControl = desired,
            confirmedControl = confirmed,
            desiredRevision = SyncDesiredRevision(
                revisionId = "rev-fail",
                kind = PolicyConstants.REVISION_APP_POLICY,
                target = "com.example.app"
            ),
            appliedRevision = SyncAppliedRevision(
                revisionId = "rev-fail",
                status = PolicyConstants.SYNC_STATUS_FAILED
            )
        )
        assertTrue(state.isAppPolicyFailed("com.example.app"))
        assertFalse(state.isAppPolicyFailed("com.other.app"))
    }

    @Test
    fun appPolicyFailedDetectsFailedRevisionIdFallbackAndClearsOnApplied() {
        val desired = controlSnapshotFixture(revisionId = "rev-2", manualBlocked = true)
        val failedState = ParentSyncUiState(
            desiredControl = desired,
            confirmedControl = null,
            failedRevisionId = "rev-2"
        )
        assertTrue(failedState.isAppPolicyFailed("com.example.app"))

        val appliedState = ParentSyncUiState(
            desiredControl = desired,
            confirmedControl = desired,
            appliedRevision = SyncAppliedRevision(
                revisionId = "rev-2",
                status = PolicyConstants.SYNC_STATUS_APPLIED
            )
        )
        assertFalse(appliedState.isAppPolicyFailed("com.example.app"))
    }

    @Test
    fun pendingUnlockRespectsStatusAndExpiry() {
        val now = 10_000L
        fun request(status: String, tvApplyStatus: String?, expiresAt: Long? = null) = UnlockRequest(
            requestId = "r",
            packageName = "com.example",
            reason = "manual",
            status = status,
            createdAt = 1L,
            expiresAt = expiresAt,
            tvApplyStatus = tvApplyStatus
        )
        assertTrue(isPendingUnlock(request(PolicyConstants.UNLOCK_PENDING, null, expiresAt = now + 5_000L), now))
        assertFalse(isPendingUnlock(request(PolicyConstants.UNLOCK_PENDING, null, expiresAt = now - 1L), now))
        assertFalse(isPendingUnlock(request(PolicyConstants.UNLOCK_APPROVED, null), now))
        assertFalse(isPendingUnlock(request(PolicyConstants.UNLOCK_APPROVED, PolicyConstants.SYNC_STATUS_APPLIED), now))
    }

    private fun controlSnapshotFixture(
        revisionId: String,
        manualBlocked: Boolean
    ): ControlSnapshotV2 {
        val apps = mapOf(
            "com.example.app" to ControlAppRule(
                packageName = "com.example.app",
                manualBlocked = manualBlocked
            )
        )
        return ControlSnapshotV2(
            revisionId = revisionId,
            apps = apps
        )
    }
}
