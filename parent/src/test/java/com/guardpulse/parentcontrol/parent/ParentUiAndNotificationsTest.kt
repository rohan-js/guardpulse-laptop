package com.guardpulse.parentcontrol.parent

import com.guardpulse.parentcontrol.shared.PolicyConstants
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class ParentUiAndNotificationsTest {
    @Test
    fun notificationActionReceiverMapsActionsToUnlockDecisions() {
        val approve15 = decisionForNotificationAction(NotificationActionReceiver.ACTION_APPROVE_15M)
        assertNotNull(approve15)
        assertEquals(PolicyConstants.UNLOCK_APPROVED, approve15!!.status)
        assertEquals(PolicyConstants.UNLOCK_APPROVAL_TIMED, approve15.approvalType)
        assertEquals(PolicyConstants.UNLOCK_15_MINUTES_MS, approve15.approvalDurationMs)

        val approve30 = decisionForNotificationAction(NotificationActionReceiver.ACTION_APPROVE_30M)
        assertNotNull(approve30)
        assertEquals(PolicyConstants.UNLOCK_APPROVED, approve30!!.status)
        assertEquals(PolicyConstants.UNLOCK_30_MINUTES_MS, approve30.approvalDurationMs)

        val deny = decisionForNotificationAction(NotificationActionReceiver.ACTION_DENY)
        assertNotNull(deny)
        assertEquals(PolicyConstants.UNLOCK_DENIED, deny!!.status)
        assertNull(deny.approvalType)

        assertNull(decisionForNotificationAction("unknown.action"))
        assertNull(decisionForNotificationAction(null))
    }

    @Test
    fun notificationIdsAndRequestCodesAreStablePositiveAndDistinctAcrossDevices() {
        val id1 = ParentNotifications.unlockNotificationId("laptop-study", "req-1")
        val id2 = ParentNotifications.unlockNotificationId("laptop-living", "req-1")
        val id1Repeat = ParentNotifications.unlockNotificationId("laptop-study", "req-1")
        val rc1 = ParentNotifications.unlockRequestCode("laptop-study", "req-1", 1)
        val rc2 = ParentNotifications.unlockRequestCode("laptop-living", "req-1", 1)
        val rcOffset = ParentNotifications.unlockRequestCode("laptop-study", "req-1", 2)

        assertEquals(id1, id1Repeat)
        assertNotEquals(id1, id2)
        assertNotEquals(rc1, rc2)
        assertNotEquals(rc1, rcOffset)
        assertTrue(id1 > 0 && id1 != ParentNotifications.MONITOR_NOTIFICATION_ID)
        assertTrue(rc1 > 0 && rc1 != ParentNotifications.MONITOR_NOTIFICATION_ID)
        assertNotEquals(
            ParentNotifications.stableNotificationId("tamper:laptop-1:ev-1"),
            ParentNotifications.stableNotificationId("tamper:laptop-2:ev-1")
        )
    }

    @Test
    fun notificationConstantsAndOfflineSeveritiesAreDefined() {
        assertEquals(CHANNEL_ID, ParentNotifications.CHANNEL_ALERTS)
        assertEquals("guardpulse_alerts", ParentNotifications.CHANNEL_ALERTS)
        assertEquals(
            listOf(OfflineSeverity.StoppedRed, OfflineSeverity.StoppedByPin, OfflineSeverity.Stale),
            OfflineSeverity.values().toList()
        )
    }

    @Test
    fun parsePairingPayloadHandlesBlankSafely() {
        val empty = parsePairingPayload("")
        assertNull(empty.deviceId)
        assertNull(empty.secret)

        val blank = parsePairingPayload("   ")
        assertNull(blank.deviceId)
        assertNull(blank.secret)
    }

    @Test
    fun preferredDeviceIdPrefersCurrentThenPersistedThenSingle() {
        val d1 = ParentDevice("laptop-1", "Study", lastSeen = 1L)
        val d2 = ParentDevice("laptop-2", "Bedroom", lastSeen = 2L)

        assertEquals("laptop-2", preferredDeviceId(listOf(d1, d2), currentId = "laptop-2", persistedId = "laptop-1"))
        assertEquals("laptop-1", preferredDeviceId(listOf(d1, d2), currentId = "missing", persistedId = "laptop-1"))
        assertEquals("laptop-1", preferredDeviceId(listOf(d1), currentId = null, persistedId = null))
        assertNull(preferredDeviceId(listOf(d1, d2), currentId = null, persistedId = "missing"))
        assertNull(preferredDeviceId(emptyList(), currentId = "laptop-1", persistedId = "laptop-1"))
    }
}
