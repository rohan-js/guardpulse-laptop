package com.guardpulse.parentcontrol.parent

import com.google.firebase.database.ServerValue
import com.guardpulse.parentcontrol.shared.ControlBonusGrants
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.PackageKeys
import com.guardpulse.parentcontrol.shared.PolicyConstants
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test
import java.time.Instant
import java.time.ZoneOffset

class ParentRepositoryTest {
    @Test
    fun addCoOwnerWritesBooleanTrueAndUserDeviceMirror() {
        val updates = buildAddCoOwnerUpdates(
            deviceId = "laptop-1",
            coOwnerUid = "  parent-2  ",
            deviceLabel = "Study Laptop"
        )
        assertEquals(true, updates["${FirebasePaths.deviceCoOwners("laptop-1")}/parent-2"])
        @Suppress("UNCHECKED_CAST")
        val mirror = updates[FirebasePaths.userDevice("parent-2", "laptop-1")] as Map<String, Any?>
        assertEquals("laptop-1", mirror["deviceId"])
        assertEquals("Study Laptop", mirror["label"])
        assertEquals(ServerValue.TIMESTAMP, mirror["pairedAt"])
    }

    @Test
    fun removeCoOwnerDeletesBothCoOwnerNodeAndUserMirror() {
        val updates = buildRemoveCoOwnerUpdates("laptop-1", "parent-2")
        assertEquals(2, updates.size)
        val coOwnerPath = "${FirebasePaths.deviceCoOwners("laptop-1")}/parent-2"
        assertTrue(updates.containsKey(coOwnerPath))
        assertNull(updates[coOwnerPath])
        assertTrue(updates.containsKey(FirebasePaths.userDevice("parent-2", "laptop-1")))
        assertNull(updates[FirebasePaths.userDevice("parent-2", "laptop-1")])
    }

    @Test
    fun sendMessagePayloadAndValidationFollowUnifiedSchema() {
        assertNotNull(validateMessageText("   "))
        assertNotNull(validateMessageText("a".repeat(501)))
        assertNull(validateMessageText("Dinner in 10 minutes"))
        assertNull(validateMessageText("a".repeat(500)))

        val payload = buildMessagePayload("msg-1", "  Dinner soon  ", "uid-parent")
        assertEquals("msg-1", payload["messageId"])
        assertEquals("Dinner soon", payload["text"])
        assertEquals("uid-parent", payload["sentBy"])
        assertEquals(ServerValue.TIMESTAMP, payload["createdAt"])
        assertNull(payload["senderUid"])
    }

    @Test
    fun bonusPayloadUsesUtcDayKeyAndClampsTo1440() {
        val nowMs = 1_700_000_000_000L
        val expectedDayKey = Instant.ofEpochMilli(nowMs).atZone(ZoneOffset.UTC).toLocalDate().toString()
        val payload = buildBonusPayload(
            ControlBonusGrants(
                deviceBonusMinutes = 2000,
                appBonusMinutes = mapOf("C:\\Apps\\game.exe" to 1800, "com.zero" to 0),
                dayKey = null
            ),
            nowMs = nowMs
        )
        assertEquals(expectedDayKey, payload["dayKey"])
        assertEquals(1440, payload["deviceBonusMinutes"])
        @Suppress("UNCHECKED_CAST")
        val apps = payload["appBonusMinutes"] as Map<String, Int>
        assertEquals(1440, apps[PackageKeys.encode("C:\\Apps\\game.exe")])
        assertNull(apps[PackageKeys.encode("com.zero")])
    }

    @Test
    fun bonusPayloadPreservesExplicitDayKeyAndOmitsEmptyAppBonuses() {
        val payload = buildBonusPayload(
            ControlBonusGrants(
                deviceBonusMinutes = 30,
                appBonusMinutes = mapOf("com.zero" to 0),
                dayKey = "2026-12-25"
            ),
            nowMs = 1_700_000_000_000L
        )
        assertEquals("2026-12-25", payload["dayKey"])
        assertEquals(30, payload["deviceBonusMinutes"])
        assertNull(payload["appBonusMinutes"])
    }

    @Test
    fun validateUnlockUpdateEnforcesOneVisitAndTimedDurations() {
        assertNotNull(
            validateUnlockUpdate(
                status = PolicyConstants.UNLOCK_APPROVED,
                approvalType = PolicyConstants.UNLOCK_APPROVAL_ONE_VISIT,
                approvalDurationMs = PolicyConstants.UNLOCK_15_MINUTES_MS
            )
        )
        assertNull(
            validateUnlockUpdate(
                status = PolicyConstants.UNLOCK_APPROVED,
                approvalType = PolicyConstants.UNLOCK_APPROVAL_ONE_VISIT,
                approvalDurationMs = null
            )
        )
        assertNull(
            validateUnlockUpdate(
                status = PolicyConstants.UNLOCK_APPROVED,
                approvalType = PolicyConstants.UNLOCK_APPROVAL_TIMED,
                approvalDurationMs = PolicyConstants.UNLOCK_15_MINUTES_MS
            )
        )
        assertNull(
            validateUnlockUpdate(
                status = PolicyConstants.UNLOCK_APPROVED,
                approvalType = PolicyConstants.UNLOCK_APPROVAL_TIMED,
                approvalDurationMs = PolicyConstants.UNLOCK_30_MINUTES_MS
            )
        )
        assertNotNull(
            validateUnlockUpdate(
                status = PolicyConstants.UNLOCK_APPROVED,
                approvalType = PolicyConstants.UNLOCK_APPROVAL_TIMED,
                approvalDurationMs = 600_000L
            )
        )
    }

    @Test
    fun deleteAccountUpdatesRemoveUserDeviceLinkAndQueueUnpairCommand() {
        val device = ParentDevice(
            deviceId = "laptop-1",
            label = "Study Laptop",
            lastSeen = 1_000L
        )
        val updates = buildDeleteAccountUpdates(
            uid = "uid-parent",
            devices = listOf(device),
            commandIdProvider = { "cmd-1" }
        )
        assertTrue(updates.containsKey(FirebasePaths.userDevice("uid-parent", "laptop-1")))
        assertNull(updates[FirebasePaths.userDevice("uid-parent", "laptop-1")])
        @Suppress("UNCHECKED_CAST")
        val cmd = updates["${FirebasePaths.deviceCommands("laptop-1")}/cmd-1"] as Map<String, Any?>
        assertEquals(PolicyConstants.COMMAND_UNPAIR, cmd["type"])
        assertEquals("uid-parent", cmd["requestedBy"])
        assertEquals(PolicyConstants.COMMAND_PENDING, cmd["status"])
        assertEquals(ServerValue.TIMESTAMP, cmd["createdAt"])
    }
}
