package com.guardpulse.parentcontrol.parent

import com.guardpulse.parentcontrol.shared.PolicyConstants
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class ParentRetentionCleanerTest {
    @Test
    fun terminalCleanupDeletesOnlyExpiredTerminalRows() {
        val cutoff = 1_000_000L
        val terminalStatuses = setOf(
            PolicyConstants.COMMAND_DONE,
            PolicyConstants.COMMAND_FAILED,
            PolicyConstants.COMMAND_EXPIRED
        )
        val candidates = listOf(
            RetentionCandidate("pending-old", PolicyConstants.COMMAND_PENDING, createdAt = 100L, terminalAt = null),
            RetentionCandidate("done-recent", PolicyConstants.COMMAND_DONE, createdAt = 100L, terminalAt = cutoff + 1L),
            RetentionCandidate("done-old", PolicyConstants.COMMAND_DONE, createdAt = 100L, terminalAt = cutoff - 1L),
            RetentionCandidate("failed-fallback", PolicyConstants.COMMAND_FAILED, createdAt = cutoff - 5L, terminalAt = null)
        )

        val updates = selectTerminalCleanupUpdates(
            path = "devices/laptop1/commands",
            candidates = candidates,
            cutoff = cutoff,
            terminalStatuses = terminalStatuses
        )

        assertEquals(
            mapOf(
                "devices/laptop1/commands/done-old" to null,
                "devices/laptop1/commands/failed-fallback" to null
            ),
            updates
        )
    }

    @Test
    fun tamperCleanupDeletesExpiredAndOverCapEvents() {
        val now = 40L * 24 * 60 * 60_000
        val recent = (1..205).map { index ->
            RetentionCandidate(
                key = "ev-$index",
                createdAt = now - (index * 1_000L)
            )
        }
        val expired = RetentionCandidate(
            key = "ev-expired",
            createdAt = now - ParentRetentionCleaner.TAMPER_RETENTION_MS - 1L
        )

        val updates = selectTamperCleanupUpdates(
            path = "devices/laptop1/tamperEvents",
            candidates = recent + expired,
            now = now
        )

        assertEquals(6, updates.size)
        assertEquals(null, updates["devices/laptop1/tamperEvents/ev-expired"])
        assertEquals(null, updates["devices/laptop1/tamperEvents/ev-205"])
        assertEquals(null, updates["devices/laptop1/tamperEvents/ev-201"])
    }

    @Test
    fun sessionAndDailyLimitValidationCheckBounds() {
        val app = ParentApp("C:\\Apps\\video.exe", "Video", blockable = true, protectedReason = null)
        assertEquals(
            "Session limit must be between 1 and 1440 minutes",
            policyValidationMessage(app, ParentPolicy(sessionLimitMinutes = 0))
        )
        assertEquals(
            "Session limit must be between 1 and 1440 minutes",
            policyValidationMessage(app, ParentPolicy(sessionLimitMinutes = 1441))
        )
        assertEquals(
            "Daily limit must be between 1 and 1440 minutes",
            policyValidationMessage(app, ParentPolicy(dailyLimitMinutes = 0))
        )
        assertEquals(
            "Session cooldown must be between 1 and 1440 minutes",
            policyValidationMessage(app, ParentPolicy(sessionCooldownMinutes = 1441))
        )
        assertNull(policyValidationMessage(app, ParentPolicy(sessionLimitMinutes = 30)))
    }

    @Test
    fun messageCleanupDeletesOnlyExpiredMessages() {
        val cutoff = 1_000_000L
        val candidates = listOf(
            RetentionCandidate("msg-old", createdAt = cutoff - 1L),
            RetentionCandidate("msg-exact", createdAt = cutoff),
            RetentionCandidate("msg-new", createdAt = cutoff + 1L),
            RetentionCandidate("msg-zero", createdAt = 0L)
        )
        val updates = selectMessageCleanupUpdates("devices/laptop1/messages", candidates, cutoff)
        assertEquals(
            mapOf(
                "devices/laptop1/messages/msg-old" to null,
                "devices/laptop1/messages/msg-exact" to null
            ),
            updates
        )
    }
}
