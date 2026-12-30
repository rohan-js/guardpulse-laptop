package com.guardpulse.parentcontrol.shared

import org.junit.Assert.assertEquals
import org.junit.Test

class ControlProtocolTest {
    @Test
    fun connectedDeviceUsesHeartbeatFreshnessThresholds() {
        val now = 100_000L

        assertEquals(DeviceFreshness.LIVE, ControlProtocol.freshness(true, now - 44_999L, now))
        assertEquals(DeviceFreshness.DELAYED, ControlProtocol.freshness(true, now - 45_001L, now))
        assertEquals(DeviceFreshness.OFFLINE, ControlProtocol.freshness(true, now - 90_001L, now))
    }

    @Test
    fun disconnectedOrMissingHeartbeatIsOffline() {
        val now = 100_000L

        assertEquals(DeviceFreshness.OFFLINE, ControlProtocol.freshness(false, now, now))
        assertEquals(DeviceFreshness.OFFLINE, ControlProtocol.freshness(true, null, now))
    }

    @Test
    fun snapshotToFirebaseMapIncludesSessionLimitMinutes() {
        val snapshot = ControlSnapshotV2(
            revisionId = "rev-1",
            apps = mapOf(
                "com.example.app" to ControlAppRule(
                    packageName = "com.example.app",
                    manualBlocked = false,
                    dailyLimitMinutes = 60,
                    sessionLimitMinutes = 15
                )
            )
        )
        val map = snapshot.toFirebaseMap()
        @Suppress("UNCHECKED_CAST")
        val apps = map["apps"] as Map<String, Map<String, Any?>>
        val ruleMap = apps[PackageKeys.encode("com.example.app")]!!
        assertEquals(15, ruleMap["sessionLimitMinutes"])
        assertEquals(60, ruleMap["dailyLimitMinutes"])
    }

    @Test
    fun sharedConstantsAndPathsMirrorProtocol() {
        assertEquals("sessionLimit", PolicyConstants.BLOCK_REASON_SESSION_LIMIT)
        assertEquals("blockedSite", PolicyConstants.BLOCK_REASON_BLOCKED_SITE)
        assertEquals("exemptAdmins", PolicyConstants.REVISION_EXEMPT_ADMINS)
        assertEquals("disableTaskManager", PolicyConstants.REVISION_DISABLE_TASK_MANAGER)
        assertEquals("devices/d1/state/browser", FirebasePaths.deviceStateBrowser("d1"))
        assertEquals("devices/d1/messages/m1", FirebasePaths.deviceMessage("d1", "m1"))
        assertEquals("devices/d1/customSites", FirebasePaths.deviceCustomSites("d1"))
        assertEquals("devices/d1/control/v2/exemptAdmins", FirebasePaths.deviceControlV2ExemptAdmins("d1"))
        assertEquals("devices/d1/control/v2/disableTaskManager", FirebasePaths.deviceControlV2DisableTaskManager("d1"))
        assertEquals("captureSnapshot", PolicyConstants.COMMAND_CAPTURE_SNAPSHOT)
        assertEquals("grantBonus", PolicyConstants.COMMAND_GRANT_BONUS)
        assertEquals("autoModes", PolicyConstants.REVISION_AUTO_MODES)
        assertEquals("siteRules", PolicyConstants.REVISION_SITE_RULES)
        assertEquals("strictFocus", PolicyConstants.REVISION_STRICT_FOCUS)
        assertEquals("guardFlags", PolicyConstants.REVISION_GUARD_FLAGS)
        assertEquals("bonus", PolicyConstants.REVISION_BONUS)
        assertEquals("devices/d1/diagnostics/hardening", FirebasePaths.deviceDiagnosticsHardening("d1"))
        assertEquals("devices/d1/diagnostics/snapshot", FirebasePaths.deviceDiagnosticsSnapshot("d1"))
        assertEquals("devices/d1/diagnostics/dnsQueries", FirebasePaths.deviceDiagnosticsDnsQueries("d1"))
        assertEquals("devices/d1/security/recoveryHashes", FirebasePaths.deviceSecurityRecoveryHashes("d1"))
        assertEquals("devices/d1/control/v2/autoModes", FirebasePaths.deviceControlV2AutoModes("d1"))
        assertEquals("devices/d1/control/v2/siteRules", FirebasePaths.deviceControlV2SiteRules("d1"))
        assertEquals("devices/d1/control/v2/strictFocus", FirebasePaths.deviceControlV2StrictFocus("d1"))
        assertEquals("devices/d1/control/v2/guardFlags", FirebasePaths.deviceControlV2GuardFlags("d1"))
        assertEquals("devices/d1/control/v2/bonus", FirebasePaths.deviceControlV2Bonus("d1"))
    }

    @Test
    fun snapshotToFirebaseMapIncludesExemptAdminsAndDisableTaskManager() {
        val snapshot = ControlSnapshotV2(
            revisionId = "rev-2",
            exemptAdmins = ControlExemptAdmins(enabled = true),
            disableTaskManager = ControlDisableTaskManager(enabled = false)
        )
        val map = snapshot.toFirebaseMap()
        @Suppress("UNCHECKED_CAST")
        val exemptAdmins = map["exemptAdmins"] as Map<String, Any?>
        @Suppress("UNCHECKED_CAST")
        val disableTaskManager = map["disableTaskManager"] as Map<String, Any?>
        assertEquals(true, exemptAdmins["enabled"])
        assertEquals(false, disableTaskManager["enabled"])
    }

    @Test
    fun snapshotToFirebaseMapIncludesNewControlSections() {
        val snapshot = ControlSnapshotV2(
            revisionId = "rev-3",
            schedule = ControlSchedule(
                enabled = true,
                startMinute = 480,
                endMinute = 1200,
                weeklyWindows = mapOf("mon" to listOf(ControlTimeWindow(540, 1020)))
            ),
            autoModes = listOf(ControlAutoModeRule("homework", listOf("mon", "wed"), 900, 1080)),
            siteRules = mapOf("youtube.com" to ControlSiteRule("youtube.com", blocked = false, dailyLimitMinutes = 45)),
            strictFocus = ControlStrictFocus(enabled = true, until = 1710003600000L, challengeRequired = false),
            guardFlags = ControlGuardFlags(safeSearch = true, blockPortableApps = true, pomodoroMinutes = 25),
            bonus = ControlBonusGrants(
                deviceBonusMinutes = 30,
                appBonusMinutes = mapOf("com.youtube.tv" to 15),
                dayKey = "2026-12-14"
            )
        )
        val map = snapshot.toFirebaseMap()
        @Suppress("UNCHECKED_CAST")
        val scheduleMap = map["schedule"] as Map<String, Any?>
        @Suppress("UNCHECKED_CAST")
        val weekly = scheduleMap["weeklyWindows"] as Map<String, List<Map<String, Any?>>>
        assertEquals(540, weekly["mon"]!![0]["startMinute"])

        @Suppress("UNCHECKED_CAST")
        val autoModes = map["autoModes"] as List<Map<String, Any?>>
        assertEquals("homework", autoModes[0]["modeId"])

        @Suppress("UNCHECKED_CAST")
        val siteRules = map["siteRules"] as Map<String, Map<String, Any?>>
        val siteRule = siteRules[PackageKeys.encode("youtube.com")]!!
        assertEquals("youtube.com", siteRule["domain"])
        assertEquals(45, siteRule["dailyLimitMinutes"])

        @Suppress("UNCHECKED_CAST")
        val strictFocus = map["strictFocus"] as Map<String, Any?>
        assertEquals(true, strictFocus["enabled"])
        assertEquals(false, strictFocus["challengeRequired"])

        @Suppress("UNCHECKED_CAST")
        val guardFlags = map["guardFlags"] as Map<String, Any?>
        assertEquals(true, guardFlags["safeSearch"])
        assertEquals(25, guardFlags["pomodoroMinutes"])

        @Suppress("UNCHECKED_CAST")
        val bonus = map["bonus"] as Map<String, Any?>
        assertEquals(30, bonus["deviceBonusMinutes"])
        @Suppress("UNCHECKED_CAST")
        val appBonus = bonus["appBonusMinutes"] as Map<String, Int>
        assertEquals(15, appBonus[PackageKeys.encode("com.youtube.tv")])
    }

    @Test
    fun v050SiteRuleExactHostAndGuardFlagsRoundTripInFirebaseMap() {
        val snapshot = ControlSnapshotV2(
            revisionId = "rev-v050",
            siteRules = mapOf(
                "youtube.com" to ControlSiteRule(
                    domain = "youtube.com",
                    blocked = true,
                    exactHost = true
                )
            ),
            guardFlags = ControlGuardFlags(
                safeSearch = true,
                strictBrowserGuard = true,
                websiteAllowlistOnly = true,
                blockOtherExtensions = true,
                blockUnsupportedBrowsers = true
            )
        )
        val map = snapshot.toFirebaseMap()
        @Suppress("UNCHECKED_CAST")
        val siteRules = map["siteRules"] as Map<String, Map<String, Any?>>
        val siteRule = siteRules[PackageKeys.encode("youtube.com")]!!
        assertEquals(true, siteRule["exactHost"])

        @Suppress("UNCHECKED_CAST")
        val guardFlags = map["guardFlags"] as Map<String, Any?>
        assertEquals(true, guardFlags["websiteAllowlistOnly"])
        assertEquals(true, guardFlags["blockOtherExtensions"])
        assertEquals(true, guardFlags["blockUnsupportedBrowsers"])
    }

    @Test
    fun normalizeCustomDomainWithPathLowercasesHostOnlyAndPreservesPathQueryCase() {
        assertEquals(
            "docs.example.com/PathCase/Page?Token=AbC123&x=Y",
            normalizeCustomDomainWithPath("HTTPS://Docs.Example.COM/PathCase/Page?Token=AbC123&x=Y")
        )
        assertEquals(
            "youtube.com/watch?v=dQw4w9WgXcQ",
            normalizeCustomDomainWithPath("YouTube.com/watch?v=dQw4w9WgXcQ")
        )
        assertEquals(
            "docs.example.com/PathCase",
            lowercaseHostOnly("Docs.Example.COM/PathCase")
        )
        assertEquals(
            listOf("chrome", "edge", "brave", "vivaldi", "firefox"),
            PolicyConstants.supportedBrowserKeys
        )
    }
}
