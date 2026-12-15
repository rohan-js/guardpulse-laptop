package com.guardpulse.parentcontrol.parent

import com.guardpulse.parentcontrol.shared.ControlActiveMode
import com.guardpulse.parentcontrol.shared.ControlAllowlist
import com.guardpulse.parentcontrol.shared.ControlAppRule
import com.guardpulse.parentcontrol.shared.ControlBudget
import com.guardpulse.parentcontrol.shared.ControlCustomBlockedDomains
import com.guardpulse.parentcontrol.shared.ControlMode
import com.guardpulse.parentcontrol.shared.ControlSafeMode
import com.guardpulse.parentcontrol.shared.ControlSchedule
import com.guardpulse.parentcontrol.shared.ControlSnapshotV2
import com.guardpulse.parentcontrol.shared.DeviceFreshness
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.SyncAppliedRevision
import com.guardpulse.parentcontrol.shared.SyncDesiredRevision
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class ParentReducersTest {
    @Test
    fun optimisticPoliciesKeptWithinTtl() {
        val optimistic = mapOf("app.exe" to OptimisticPolicy(ParentPolicy(manualBlocked = true), timestamp = 1_000L))
        val pruned = pruneOptimisticPolicies(optimistic, now = 5_000L)
        assertEquals(optimistic, pruned)
    }

    @Test
    fun optimisticPoliciesRevertAfterTtl() {
        val optimistic = mapOf("app.exe" to OptimisticPolicy(ParentPolicy(manualBlocked = true), timestamp = 1_000L))
        val pruned = pruneOptimisticPolicies(optimistic, now = 1_000L + OPTIMISTIC_POLICY_TTL_MS)
        assertEquals(emptyMap<String, OptimisticPolicy>(), pruned)
    }

    @Test
    fun optimisticPoliciesPrunePerPackageByTimestamp() {
        val fresh = OptimisticPolicy(ParentPolicy(manualBlocked = true), timestamp = 5_000L)
        val expired = OptimisticPolicy(ParentPolicy(manualBlocked = false), timestamp = 1_000L)
        val optimistic = mapOf("fresh.exe" to fresh, "expired.exe" to expired)
        val pruned = pruneOptimisticPolicies(optimistic, now = 1_000L + OPTIMISTIC_POLICY_TTL_MS)
        assertEquals(mapOf("fresh.exe" to fresh), pruned)
    }

    @Test
    fun isAppPolicyPendingIgnoresUnrelatedWorkbooks() {
        val baseApp = ControlAppRule(packageName = "app.exe", manualBlocked = false)
        val confirmed = ControlSnapshotV2(
            revisionId = "rev-1",
            apps = mapOf("app.exe" to baseApp)
        )
        val desired = ControlSnapshotV2(
            revisionId = "rev-2",
            apps = mapOf("app.exe" to baseApp),
            modes = mapOf("study" to ControlMode(modeId = "study", name = "Study")),
            safeMode = ControlSafeMode(enabled = true, until = 999L),
            budget = ControlBudget(dailyLimitMinutes = 60),
            allowlist = ControlAllowlist(enabled = true),
            customBlockedDomains = ControlCustomBlockedDomains(domains = listOf("example.com")),
            schedule = ControlSchedule(enabled = true)
        )
        val state = ParentSyncUiState(desiredControl = desired, confirmedControl = confirmed)
        assertFalse(state.isAppPolicyPending("app.exe"))
    }

    @Test
    fun isAppPolicyPendingDetectsTargetAppOrActiveModeChange() {
        val confirmed = ControlSnapshotV2(
            revisionId = "rev-1",
            apps = mapOf("app.exe" to ControlAppRule(packageName = "app.exe", manualBlocked = false))
        )
        val desiredAppChanged = confirmed.copy(
            revisionId = "rev-2",
            apps = mapOf("app.exe" to ControlAppRule(packageName = "app.exe", manualBlocked = true))
        )
        val desiredModeChanged = confirmed.copy(
            revisionId = "rev-3",
            activeMode = ControlActiveMode(modeId = "study", modeName = "Study")
        )
        assertTrue(ParentSyncUiState(desiredControl = desiredAppChanged, confirmedControl = confirmed).isAppPolicyPending("app.exe"))
        assertFalse(ParentSyncUiState(desiredControl = desiredAppChanged, confirmedControl = confirmed).isAppPolicyPending("other.exe"))
        assertTrue(ParentSyncUiState(desiredControl = desiredModeChanged, confirmedControl = confirmed).isAppPolicyPending("other.exe"))
    }

    @Test
    fun pendingOfflineRevisionDoesNotBecomeApplied() {
        val status = deriveSyncStatus(
            phoneConnected = true,
            controlAvailability = ControlAvailability.VALID,
            protocolVersion = 2,
            desired = SyncDesiredRevision("new", PolicyConstants.REVISION_APP_POLICY),
            applied = SyncAppliedRevision(revisionId = "old", status = PolicyConstants.SYNC_STATUS_APPLIED),
            freshness = DeviceFreshness.OFFLINE
        )
        assertEquals(ParentSyncStatus.OFFLINE_PENDING, status)
    }

    @Test
    fun invalidControlDisablesNormalSynchronizationState() {
        val status = deriveSyncStatus(
            phoneConnected = true,
            controlAvailability = ControlAvailability.INVALID,
            protocolVersion = 2,
            desired = null,
            applied = SyncAppliedRevision(),
            freshness = DeviceFreshness.LIVE
        )
        assertEquals(ParentSyncStatus.FAILED, status)
    }

    @Test
    fun liveUsageExtrapolationStopsAfterTwentySeconds() {
        val state = ParentState(
            usageMsToday = 10_000L,
            usageCapturedAt = 100_000L,
            foregroundActive = true
        )
        assertEquals(15_000L, effectiveUsageMs(state, 105_000L))
        assertEquals(30_000L, effectiveUsageMs(state, 150_000L))
    }

    @Test
    fun runtimeConfirmationKeepsOnlyMatchingRevision() {
        val matching = matchingRuntimeStates(
            "new",
            mapOf(
                "a" to ParentState(controlRevisionId = "new"),
                "b" to ParentState(controlRevisionId = "old")
            )
        )
        assertEquals(setOf("a"), matching.keys)
    }
}
