package com.guardpulse.parentcontrol.shared

import com.google.firebase.database.DataSnapshot

data class ControlAppRule(
    val packageName: String,
    val manualBlocked: Boolean = false,
    val dailyLimitMinutes: Int? = null,
    val sessionLimitMinutes: Int? = null,
    val updatedAt: Long? = null
)

data class ControlMode(
    val modeId: String,
    val name: String,
    val apps: Map<String, ControlAppRule> = emptyMap(),
    val createdAt: Long? = null,
    val updatedAt: Long? = null
)

data class ControlActiveMode(
    val modeId: String,
    val modeName: String? = null,
    val activatedAt: Long? = null
)

data class ControlSafeMode(
    val enabled: Boolean = false,
    val until: Long = 0L,
    val startedAt: Long? = null,
    val startedBy: String? = null
)

data class ControlPin(
    val salt: String,
    val hash: String,
    val version: Int = PinHasher.LEGACY_VERSION,
    val algorithm: String? = null,
    val iterations: Int? = null,
    val updatedAt: Long? = null
)

data class ControlTimeWindow(
    val startMinute: Int,
    val endMinute: Int
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "startMinute" to startMinute,
        "endMinute" to endMinute
    )
}

data class ControlSchedule(
    val enabled: Boolean = false,
    val startMinute: Int = 0,
    val endMinute: Int = 0,
    val weeklyWindows: Map<String, List<ControlTimeWindow>>? = null
) {
    fun toFirebaseMap(): Map<String, Any?> = buildMap {
        put("enabled", enabled)
        put("startMinute", startMinute)
        put("endMinute", endMinute)
        weeklyWindows?.let { windows ->
            put("weeklyWindows", windows.mapValues { (_, list) -> list.map { it.toFirebaseMap() } })
        }
    }
}

data class ControlBudget(
    val dailyLimitMinutes: Int
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "dailyLimitMinutes" to dailyLimitMinutes
    )
}

data class ControlContentFilter(
    val social: Boolean = false,
    val gambling: Boolean = false,
    val adult: Boolean = false,
    val gaming: Boolean = false
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "social" to social,
        "gambling" to gambling,
        "adult" to adult,
        "gaming" to gaming
    )
}

data class ControlAllowlist(
    val enabled: Boolean = false
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "enabled" to enabled
    )
}

data class ControlCustomBlockedDomains(
    val domains: List<String>
)

data class ControlExemptAdmins(
    val enabled: Boolean = false
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "enabled" to enabled
    )
}

data class ControlDisableTaskManager(
    val enabled: Boolean = false
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "enabled" to enabled
    )
}

data class ControlAutoModeRule(
    val modeId: String,
    val days: List<String>,
    val startMinute: Int,
    val endMinute: Int
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "modeId" to modeId,
        "days" to days,
        "startMinute" to startMinute,
        "endMinute" to endMinute
    )
}

data class ControlSiteRule(
    val domain: String,
    val blocked: Boolean = false,
    val dailyLimitMinutes: Int? = null,
    val startMinute: Int? = null,
    val endMinute: Int? = null,
    val exactHost: Boolean = false
) {
    fun toFirebaseMap(): Map<String, Any?> = buildMap {
        put("domain", domain)
        put("blocked", blocked)
        put("exactHost", exactHost)
        dailyLimitMinutes?.let { put("dailyLimitMinutes", it) }
        startMinute?.let { put("startMinute", it) }
        endMinute?.let { put("endMinute", it) }
    }
}

data class ControlStrictFocus(
    val enabled: Boolean = false,
    val until: Long = 0L,
    val challengeRequired: Boolean = true
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "enabled" to enabled,
        "until" to until,
        "challengeRequired" to challengeRequired
    )
}

data class ControlInstantLock(
    val enabled: Boolean = false,
    val until: Long = 0L,
    val reason: String? = null
) {
    fun toFirebaseMap(): Map<String, Any?> = buildMap {
        put("enabled", enabled)
        put("until", until)
        reason?.takeIf { it.isNotBlank() }?.let { put("reason", it) }
    }
}

data class ControlGuardFlags(
    val safeSearch: Boolean = false,
    val blockPortableApps: Boolean = false,
    val blockUsbExecution: Boolean = false,
    val dnsProxy: Boolean = false,
    val pomodoroMinutes: Int = 0,
    val strictBrowserGuard: Boolean = false,
    val websiteAllowlistOnly: Boolean = false,
    val blockOtherExtensions: Boolean = false,
    val blockUnsupportedBrowsers: Boolean = false
) {
    fun toFirebaseMap(): Map<String, Any?> = mapOf(
        "safeSearch" to safeSearch,
        "blockPortableApps" to blockPortableApps,
        "blockUsbExecution" to blockUsbExecution,
        "dnsProxy" to dnsProxy,
        "pomodoroMinutes" to pomodoroMinutes,
        "strictBrowserGuard" to strictBrowserGuard,
        "websiteAllowlistOnly" to websiteAllowlistOnly,
        "blockOtherExtensions" to blockOtherExtensions,
        "blockUnsupportedBrowsers" to blockUnsupportedBrowsers
    )
}

data class ControlBonusGrants(
    val deviceBonusMinutes: Int = 0,
    val appBonusMinutes: Map<String, Int>? = null,
    val dayKey: String? = null
) {
    fun toFirebaseMap(): Map<String, Any?> = buildMap {
        put("deviceBonusMinutes", deviceBonusMinutes)
        appBonusMinutes?.let { map ->
            put("appBonusMinutes", map.mapKeys { PackageKeys.encode(it.key) })
        }
        dayKey?.let { put("dayKey", it) }
    }
}

data class ControlSnapshotV2(
    val revisionId: String,
    val updatedAt: Long? = null,
    val updatedBy: String? = null,
    val apps: Map<String, ControlAppRule> = emptyMap(),
    val modes: Map<String, ControlMode> = emptyMap(),
    val activeMode: ControlActiveMode? = null,
    val safeMode: ControlSafeMode = ControlSafeMode(),
    val pin: ControlPin? = null,
    val schedule: ControlSchedule? = null,
    val budget: ControlBudget? = null,
    val contentFilter: ControlContentFilter? = null,
    val allowlist: ControlAllowlist? = null,
    val customBlockedDomains: ControlCustomBlockedDomains? = null,
    val exemptAdmins: ControlExemptAdmins? = null,
    val disableTaskManager: ControlDisableTaskManager? = null,
    val autoModes: List<ControlAutoModeRule>? = null,
    val siteRules: Map<String, ControlSiteRule>? = null,
    val strictFocus: ControlStrictFocus? = null,
    val instantLock: ControlInstantLock? = null,
    val guardFlags: ControlGuardFlags? = null,
    val bonus: ControlBonusGrants? = null
) {
    fun effectiveApps(): Map<String, ControlAppRule> {
        val selectedMode = activeMode?.let { modes[it.modeId] }
        val result = (selectedMode?.apps ?: apps).toMutableMap()
        PolicyConstants.defaultLockedPackages.forEach { packageName ->
            result.putIfAbsent(packageName, ControlAppRule(packageName, manualBlocked = true))
        }
        return result
    }

    fun toFirebaseMap(): Map<String, Any?> = buildMap {
        put("schemaVersion", PolicyConstants.SYNC_PROTOCOL_VERSION)
        put("revisionId", revisionId)
        put("updatedAt", updatedAt)
        put("updatedBy", updatedBy)
        put("apps", apps.mapKeys { PackageKeys.encode(it.key) }
            .mapValues { (packageKey, value) -> value.toFirebaseMap(packageKey) })
        put("modes", modes.mapValues { it.value.toFirebaseMap() })
        put("activeMode", activeMode?.toFirebaseMap())
        put("safeMode", safeMode.toFirebaseMap())
        put("pin", pin?.toFirebaseMap())
        // Optional laptop controls: absent stays absent (null here would delete the node).
        schedule?.let { put("schedule", it.toFirebaseMap()) }
        budget?.let { put("budget", it.toFirebaseMap()) }
        contentFilter?.let { put("contentFilter", it.toFirebaseMap()) }
        allowlist?.let { put("allowlist", it.toFirebaseMap()) }
        customBlockedDomains?.let { put("customBlockedDomains", it.domains) }
        exemptAdmins?.let { put("exemptAdmins", it.toFirebaseMap()) }
        disableTaskManager?.let { put("disableTaskManager", it.toFirebaseMap()) }
        autoModes?.let { put("autoModes", it.map { rule -> rule.toFirebaseMap() }) }
        siteRules?.let { rules ->
            put(
                "siteRules",
                rules.mapKeys { PackageKeys.encode(it.key) }
                    .mapValues { it.value.toFirebaseMap() }
            )
        }
        strictFocus?.let { put("strictFocus", it.toFirebaseMap()) }
        instantLock?.let { put("instantLock", it.toFirebaseMap()) }
        guardFlags?.let { put("guardFlags", it.toFirebaseMap()) }
        bonus?.let { put("bonus", it.toFirebaseMap()) }
    }
}

data class SyncDesiredRevision(
    val revisionId: String,
    val kind: String,
    val target: String? = null,
    val requestedAt: Long? = null,
    val requestedBy: String? = null
)

data class SyncAppliedRevision(
    val revisionId: String? = null,
    val status: String? = null,
    val appliedAt: Long? = null,
    val sessionId: String? = null,
    val error: String? = null
)

data class SyncRuntimeState(
    val connected: Boolean = false,
    val sessionId: String? = null,
    val protocolVersion: Int = 0,
    val connectedAt: Long? = null,
    val lastPolicyReceivedAt: Long? = null,
    val lastPolicyAppliedAt: Long? = null,
    val lastStateWriteAt: Long? = null,
    val lastUsageWriteAt: Long? = null,
    val lastHeartbeatWriteAt: Long? = null,
    val lastInventoryWriteAt: Long? = null,
    val lastHealthWriteAt: Long? = null,
    val lastCommandWriteAt: Long? = null,
    val lastUnlockWriteAt: Long? = null,
    val lastTamperWriteAt: Long? = null,
    val lastSuccessAt: Long? = null,
    val lastFailedChannel: String? = null,
    val lastError: String? = null,
    val lastErrorAt: Long? = null,
    val inventoryRevision: String? = null,
    val pipelineLatencyMs: Long? = null
)

enum class DeviceFreshness { LIVE, DELAYED, OFFLINE }

object ControlProtocol {
    private val saltShape = Regex("^[A-Za-z0-9_-]{22}$")
    private val hashShape = Regex("^[A-Za-z0-9_-]{43}$")
    private val revisionKinds = setOf(
        PolicyConstants.REVISION_APP_POLICY,
        PolicyConstants.REVISION_MODE_CREATE,
        PolicyConstants.REVISION_MODE_UPDATE,
        PolicyConstants.REVISION_MODE_DELETE,
        PolicyConstants.REVISION_MODE_POLICY,
        PolicyConstants.REVISION_ACTIVE_MODE,
        PolicyConstants.REVISION_SAFE_MODE,
        PolicyConstants.REVISION_PIN,
        PolicyConstants.REVISION_MIGRATION,
        PolicyConstants.REVISION_SCHEDULE,
        PolicyConstants.REVISION_BUDGET,
        PolicyConstants.REVISION_CONTENT_FILTER,
        PolicyConstants.REVISION_ALLOWLIST,
        PolicyConstants.REVISION_CUSTOM_DOMAINS,
        PolicyConstants.REVISION_EXEMPT_ADMINS,
        PolicyConstants.REVISION_DISABLE_TASK_MANAGER,
        PolicyConstants.REVISION_AUTO_MODES,
        PolicyConstants.REVISION_SITE_RULES,
        PolicyConstants.REVISION_STRICT_FOCUS,
        PolicyConstants.REVISION_INSTANT_LOCK,
        PolicyConstants.REVISION_GUARD_FLAGS,
        PolicyConstants.REVISION_BONUS
    )
    private val weekDayKeys = setOf("mon", "tue", "wed", "thu", "fri", "sat", "sun")

    fun parse(snapshot: DataSnapshot): Result<ControlSnapshotV2> = runCatching {
        require(snapshot.exists()) { "V2 control snapshot is missing" }
        val schemaVersion = snapshot.child("schemaVersion").getValue(Long::class.java)?.toInt()
        require(schemaVersion == PolicyConstants.SYNC_PROTOCOL_VERSION) {
            "Unsupported control schema: ${schemaVersion ?: "missing"}"
        }
        val revisionId = snapshot.child("revisionId").getValue(String::class.java)
            ?.takeIf { it.isNotBlank() }
            ?: error("Control revision is missing")
        val apps = parseApps(snapshot.child("apps"))
        // Lenient structural nodes: a malformed mode/activeMode/safeMode/pin must NOT poison the
        // whole snapshot. We drop the offending node to its safe default instead of throwing, which
        // would otherwise mark the entire control tree INVALID and freeze the Security tab.
        val modes = buildMap<String, ControlMode> {
            for (modeSnapshot in snapshot.child("modes").children) {
                try {
                    val encodedModeId = modeSnapshot.key ?: continue
                    val modeId = modeSnapshot.child("modeId").getValue(String::class.java) ?: encodedModeId
                    require(modeId.isNotBlank()) { "Mode ID is blank" }
                    require(modeId == encodedModeId) { "Mode key does not match mode ID" }
                    val name = modeSnapshot.child("name").getValue(String::class.java)
                        ?.trim()
                        ?.takeIf { it.isNotEmpty() }
                        ?: continue
                    put(
                        modeId,
                        ControlMode(
                            modeId = modeId,
                            name = name,
                            apps = parseApps(modeSnapshot.child("apps")),
                            createdAt = modeSnapshot.child("createdAt").getValue(Long::class.java),
                            updatedAt = modeSnapshot.child("updatedAt").getValue(Long::class.java)
                        )
                    )
                } catch (e: Exception) {
                    println("GuardPulse: control/v2 dropped malformed mode: ${e.message}")
                }
            }
        }
        val activeMode: ControlActiveMode? = try {
            val activeModeSnapshot = snapshot.child("activeMode")
            if (!activeModeSnapshot.exists()) {
                null
            } else {
                val modeId = activeModeSnapshot.child("modeId").getValue(String::class.java)?.takeIf { it.isNotBlank() }
                if (modeId == null || !modes.containsKey(modeId)) {
                    null
                } else {
                    ControlActiveMode(
                        modeId = modeId,
                        modeName = activeModeSnapshot.child("modeName").getValue(String::class.java),
                        activatedAt = activeModeSnapshot.child("activatedAt").getValue(Long::class.java)
                    )
                }
            }
        } catch (e: Exception) {
            println("GuardPulse: control/v2 dropped malformed activeMode: ${e.message}")
            null
        }
        val safeMode: ControlSafeMode = try {
            val safeModeSnapshot = snapshot.child("safeMode")
            if (!safeModeSnapshot.exists()) {
                ControlSafeMode()
            } else {
                val safeModeEnabled = safeModeSnapshot.child("enabled").getValue(Boolean::class.java)
                val safeModeUntil = safeModeSnapshot.child("until").getValue(Long::class.java)
                if (safeModeEnabled == null || safeModeUntil == null) {
                    ControlSafeMode()
                } else {
                    val safeMode = ControlSafeMode(
                        enabled = safeModeEnabled,
                        until = safeModeUntil,
                        startedAt = safeModeSnapshot.child("startedAt").getValue(Long::class.java),
                        startedBy = safeModeSnapshot.child("startedBy").getValue(String::class.java)
                    )
                    if (safeMode.enabled && safeMode.until <= 0L) ControlSafeMode() else safeMode
                }
            }
        } catch (e: Exception) {
            println("GuardPulse: control/v2 dropped malformed safeMode: ${e.message}")
            ControlSafeMode()
        }
        val pin: ControlPin? = try {
            val pinSnapshot = snapshot.child("pin")
            if (!pinSnapshot.exists()) {
                null
            } else {
                val salt = pinSnapshot.child("salt").getValue(String::class.java)?.takeIf { it.isNotBlank() }
                val hash = pinSnapshot.child("hash").getValue(String::class.java)?.takeIf { it.isNotBlank() }
                if (salt == null || hash == null || !salt.matches(saltShape) || !hash.matches(hashShape)) {
                    null
                } else {
                    val version = pinSnapshot.child("version").getValue(Long::class.java)?.toInt() ?: PinHasher.LEGACY_VERSION
                    val algorithm = pinSnapshot.child("algorithm").getValue(String::class.java)
                    val iterations = pinSnapshot.child("iterations").getValue(Long::class.java)?.toInt()
                    if (version != PinHasher.LEGACY_VERSION && version != PinHasher.CURRENT_VERSION) {
                        null
                    } else if (version == PinHasher.CURRENT_VERSION) {
                        if (algorithm != PinHasher.CURRENT_ALGORITHM || iterations == null
                            || iterations !in PinHasher.MIN_V2_ITERATIONS..1_000_000) {
                            null
                        } else {
                            ControlPin(
                                salt = salt, hash = hash, version = version,
                                algorithm = algorithm, iterations = iterations,
                                updatedAt = pinSnapshot.child("updatedAt").getValue(Long::class.java)
                            )
                        }
                    } else {
                        ControlPin(
                            salt = salt, hash = hash, version = version,
                            algorithm = algorithm, iterations = iterations,
                            updatedAt = pinSnapshot.child("updatedAt").getValue(Long::class.java)
                        )
                    }
                }
            }
        } catch (e: Exception) {
            println("GuardPulse: control/v2 dropped malformed pin: ${e.message}")
            null
        }
        val schedule: ControlSchedule? = try {
            if (!snapshot.child("schedule").exists()) null else {
                val scheduleSnapshot = snapshot.child("schedule")
                val enabled = scheduleSnapshot.child("enabled").getValue(Boolean::class.java)
                    ?: error("Schedule enabled flag is missing")
                val startMinute = scheduleSnapshot.child("startMinute").getValue(Long::class.java)
                val endMinute = scheduleSnapshot.child("endMinute").getValue(Long::class.java)
                require(startMinute != null && endMinute != null) { "Schedule window is missing" }
                require(startMinute in 0L..1439L && endMinute in 0L..1439L) { "Schedule window is out of range" }
                val weeklyWindows = parseWeeklyWindows(scheduleSnapshot.child("weeklyWindows"))
                ControlSchedule(enabled, startMinute.toInt(), endMinute.toInt(), weeklyWindows)
            }
        } catch (_: Exception) { null }
        val budget: ControlBudget? = try {
            if (!snapshot.child("budget").exists()) null else {
                val budgetSnapshot = snapshot.child("budget")
                val minutes = budgetSnapshot.child("dailyLimitMinutes").getValue(Long::class.java)
                    ?: error("Budget limit is missing")
                require(minutes in 1L..1440L) { "Budget limit is out of range" }
                ControlBudget(minutes.toInt())
            }
        } catch (_: Exception) { null }
        val contentFilter: ControlContentFilter? = try {
            if (!snapshot.child("contentFilter").exists()) null else {
                val contentFilterSnapshot = snapshot.child("contentFilter")
                fun category(name: String, label: String): Boolean {
                    val child = contentFilterSnapshot.child(name)
                    return if (!child.exists()) false
                    else child.getValue(Boolean::class.java) ?: error("Content filter $label flag is invalid")
                }
                ControlContentFilter(
                    social = category("social", "social"),
                    gambling = category("gambling", "gambling"),
                    adult = category("adult", "adult"),
                    gaming = category("gaming", "gaming")
                )
            }
        } catch (_: Exception) { null }
        val allowlist: ControlAllowlist? = try {
            if (!snapshot.child("allowlist").exists()) null else {
                ControlAllowlist(
                    enabled = snapshot.child("allowlist").child("enabled").getValue(Boolean::class.java)
                        ?: error("Allowlist enabled flag is missing")
                )
            }
        } catch (_: Exception) { null }
        val customSnapshot = snapshot.child("customBlockedDomains")
        val customBlockedDomains = if (customSnapshot.exists()) {
            val rawChildren = customSnapshot.children.sortedBy { it.key?.toIntOrNull() ?: Int.MAX_VALUE }
            val seen = LinkedHashSet<String>()
            for (child in rawChildren) {
                val rawItem = child.getValue(String::class.java) ?: continue
                if (rawItem.isBlank()) continue
                val normalized = normalizeCustomDomainWithPath(rawItem) ?: continue
                seen.add(normalized)
                if (seen.size >= 100) break
            }
            if (seen.isEmpty()) null else ControlCustomBlockedDomains(seen.toList())
        } else {
            null
        }
        val exemptAdmins: ControlExemptAdmins? = try {
            if (!snapshot.child("exemptAdmins").exists()) null else {
                ControlExemptAdmins(
                    enabled = snapshot.child("exemptAdmins").child("enabled").getValue(Boolean::class.java)
                        ?: error("ExemptAdmins enabled flag is missing")
                )
            }
        } catch (_: Exception) { null }
        val disableTaskManager: ControlDisableTaskManager? = try {
            if (!snapshot.child("disableTaskManager").exists()) null else {
                ControlDisableTaskManager(
                    enabled = snapshot.child("disableTaskManager").child("enabled").getValue(Boolean::class.java)
                        ?: error("DisableTaskManager enabled flag is missing")
                )
            }
        } catch (_: Exception) { null }
        val autoModes = parseAutoModes(snapshot.child("autoModes"))
        val siteRules = parseSiteRules(snapshot.child("siteRules"))
        val strictFocus = parseStrictFocus(snapshot.child("strictFocus"))
        val instantLock = parseInstantLock(snapshot.child("instantLock"))
        val guardFlags = parseGuardFlags(snapshot.child("guardFlags"))
        val bonus = parseBonus(snapshot.child("bonus"))
        ControlSnapshotV2(
            revisionId = revisionId,
            updatedAt = snapshot.child("updatedAt").getValue(Long::class.java),
            updatedBy = snapshot.child("updatedBy").getValue(String::class.java),
            apps = apps,
            modes = modes,
            activeMode = activeMode,
            safeMode = safeMode,
            pin = pin,
            schedule = schedule,
            budget = budget,
            contentFilter = contentFilter,
            allowlist = allowlist,
            customBlockedDomains = customBlockedDomains,
            exemptAdmins = exemptAdmins,
            disableTaskManager = disableTaskManager,
            autoModes = autoModes,
            siteRules = siteRules,
            strictFocus = strictFocus,
            instantLock = instantLock,
            guardFlags = guardFlags,
            bonus = bonus
        )
    }

    fun parseDesired(snapshot: DataSnapshot): SyncDesiredRevision? {
        val revisionId = snapshot.child("revisionId").getValue(String::class.java)
            ?.takeIf { it.isNotBlank() }
            ?: return null
        val kind = snapshot.child("kind").getValue(String::class.java)
            ?.takeIf { it in revisionKinds }
            ?: return null
        return SyncDesiredRevision(
            revisionId = revisionId,
            kind = kind,
            target = snapshot.child("target").getValue(String::class.java),
            requestedAt = snapshot.child("requestedAt").getValue(Long::class.java),
            requestedBy = snapshot.child("requestedBy").getValue(String::class.java)
        )
    }

    fun freshness(connected: Boolean, lastSeen: Long?, now: Long): DeviceFreshness {
        val age = lastSeen?.let { (now - it).coerceAtLeast(0L) } ?: Long.MAX_VALUE
        return when {
            !connected || age > 90_000L -> DeviceFreshness.OFFLINE
            age > 45_000L -> DeviceFreshness.DELAYED
            else -> DeviceFreshness.LIVE
        }
    }

    private fun parseApps(snapshot: DataSnapshot): Map<String, ControlAppRule> {
        val result = mutableMapOf<String, ControlAppRule>()
        for (appSnapshot in snapshot.children) {
            try {
                val encodedKey = appSnapshot.key ?: continue
                val packageKey = appSnapshot.child("packageKey").getValue(String::class.java)
                if (packageKey != null && packageKey != encodedKey) continue
                val packageName = appSnapshot.child("packageName").getValue(String::class.java) ?: continue
                if (PackageKeys.encode(packageName) != encodedKey) continue
                val manualBlocked = appSnapshot.child("manualBlocked").getValue(Boolean::class.java) ?: continue
                val limitSnapshot = appSnapshot.child("dailyLimitMinutes")
                val limit = if (limitSnapshot.exists()) {
                    val raw = limitSnapshot.getValue(Long::class.java) ?: continue
                    if (raw !in 1L..1440L) continue
                    raw.toInt()
                } else null
                val sessionSnapshot = appSnapshot.child("sessionLimitMinutes")
                val sessionLimit = if (sessionSnapshot.exists()) {
                    val raw = sessionSnapshot.getValue(Long::class.java) ?: continue
                    if (raw !in 1L..1440L) continue
                    raw.toInt()
                } else null
                result[packageName] = ControlAppRule(
                    packageName = packageName,
                    manualBlocked = manualBlocked,
                    dailyLimitMinutes = limit,
                    sessionLimitMinutes = sessionLimit,
                    updatedAt = appSnapshot.child("updatedAt").getValue(Long::class.java)
                )
            } catch (_: Exception) { continue }
        }
        return result
    }

    private fun parseWeeklyWindows(snapshot: DataSnapshot): Map<String, List<ControlTimeWindow>>? {
        if (!snapshot.exists()) return null
        val result = linkedMapOf<String, List<ControlTimeWindow>>()
        for (daySnapshot in snapshot.children) {
            val dayKey = daySnapshot.key?.trim()?.lowercase() ?: continue
            if (dayKey !in weekDayKeys) continue
            val windows = daySnapshot.children
                .sortedBy { it.key?.toIntOrNull() ?: Int.MAX_VALUE }
                .mapNotNull { item ->
                    val start = item.child("startMinute").getValue(Long::class.java) ?: return@mapNotNull null
                    val end = item.child("endMinute").getValue(Long::class.java) ?: return@mapNotNull null
                    require(start in 0L..1439L && end in 0L..1439L) { "Schedule window is out of range" }
                    ControlTimeWindow(start.toInt(), end.toInt())
                }
            if (windows.isNotEmpty()) {
                result[dayKey] = windows
            }
        }
        return result.ifEmpty { null }
    }

    private fun parseAutoModes(snapshot: DataSnapshot): List<ControlAutoModeRule>? {
        if (!snapshot.exists()) return null
        val result = snapshot.children
            .sortedBy { it.key?.toIntOrNull() ?: Int.MAX_VALUE }
            .mapNotNull { item ->
                try {
                    val modeId = item.child("modeId").getValue(String::class.java)?.trim()?.takeIf { it.isNotEmpty() }
                        ?: return@mapNotNull null
                    val days = item.child("days").children
                        .sortedBy { it.key?.toIntOrNull() ?: Int.MAX_VALUE }
                        .mapNotNull { it.getValue(String::class.java)?.trim()?.lowercase()?.takeIf { d -> d.isNotEmpty() } }
                    if (days.isEmpty()) return@mapNotNull null
                    val start = item.child("startMinute").getValue(Long::class.java) ?: return@mapNotNull null
                    val end = item.child("endMinute").getValue(Long::class.java) ?: return@mapNotNull null
                    if (start !in 0L..1439L || end !in 0L..1439L) return@mapNotNull null
                    ControlAutoModeRule(modeId, days, start.toInt(), end.toInt())
                } catch (_: Exception) { null }
            }
        return result.ifEmpty { null }
    }

    private fun parseSiteRules(snapshot: DataSnapshot): Map<String, ControlSiteRule>? {
        if (!snapshot.exists()) return null
        val result = linkedMapOf<String, ControlSiteRule>()
        for (item in snapshot.children) {
            try {
                val rawDomain = item.child("domain").getValue(String::class.java) ?: continue
                val domain = normalizeCustomDomainWithPath(rawDomain) ?: continue
                val blocked = item.child("blocked").getValue(Boolean::class.java) ?: false
                val exactHost = item.child("exactHost").getValue(Boolean::class.java) ?: false
                val dailyLimit = item.child("dailyLimitMinutes").getValue(Long::class.java)
                    ?.takeIf { it in 1L..1440L }
                    ?.toInt()
                val rawStart = item.child("startMinute").getValue(Long::class.java)
                val rawEnd = item.child("endMinute").getValue(Long::class.java)
                val validWindow = rawStart != null && rawEnd != null && rawStart in 0L..1439L && rawEnd in 0L..1439L
                result[domain] = ControlSiteRule(
                    domain = domain,
                    blocked = blocked,
                    dailyLimitMinutes = dailyLimit,
                    startMinute = if (validWindow) rawStart!!.toInt() else null,
                    endMinute = if (validWindow) rawEnd!!.toInt() else null,
                    exactHost = exactHost
                )
            } catch (_: Exception) { continue }
        }
        return result.ifEmpty { null }
    }

    private fun parseStrictFocus(snapshot: DataSnapshot): ControlStrictFocus? {
        if (!snapshot.exists()) return null
        return try {
            val enabled = snapshot.child("enabled").getValue(Boolean::class.java) ?: false
            val until = snapshot.child("until").getValue(Long::class.java) ?: 0L
            val challengeRequired = snapshot.child("challengeRequired").getValue(Boolean::class.java) ?: true
            ControlStrictFocus(enabled, until, challengeRequired)
        } catch (_: Exception) { null }
    }

    private fun parseInstantLock(snapshot: DataSnapshot): ControlInstantLock? {
        if (!snapshot.exists()) return null
        return try {
            val enabled = snapshot.child("enabled").getValue(Boolean::class.java) ?: false
            val until = snapshot.child("until").getValue(Long::class.java) ?: 0L
            val reason = snapshot.child("reason").getValue(String::class.java)?.takeIf { it.isNotBlank() }
            ControlInstantLock(enabled, until, reason)
        } catch (_: Exception) { null }
    }

    private fun parseGuardFlags(snapshot: DataSnapshot): ControlGuardFlags? {
        if (!snapshot.exists()) return null
        return try {
            val safeSearch = snapshot.child("safeSearch").getValue(Boolean::class.java) ?: false
            val blockPortableApps = snapshot.child("blockPortableApps").getValue(Boolean::class.java) ?: false
            val blockUsbExecution = snapshot.child("blockUsbExecution").getValue(Boolean::class.java) ?: false
            val dnsProxy = snapshot.child("dnsProxy").getValue(Boolean::class.java) ?: false
            val rawPomodoro = snapshot.child("pomodoroMinutes").getValue(Long::class.java) ?: 0L
            val pomodoroMinutes = if (rawPomodoro in 0L..240L) {
                rawPomodoro.toInt()
            } else 0
            val strictBrowserGuard = snapshot.child("strictBrowserGuard").getValue(Boolean::class.java) ?: false
            val websiteAllowlistOnly = snapshot.child("websiteAllowlistOnly").getValue(Boolean::class.java) ?: false
            val blockOtherExtensions = snapshot.child("blockOtherExtensions").getValue(Boolean::class.java) ?: false
            val blockUnsupportedBrowsers = snapshot.child("blockUnsupportedBrowsers").getValue(Boolean::class.java) ?: false
            ControlGuardFlags(
                safeSearch = safeSearch,
                blockPortableApps = blockPortableApps,
                blockUsbExecution = blockUsbExecution,
                dnsProxy = dnsProxy,
                pomodoroMinutes = pomodoroMinutes,
                strictBrowserGuard = strictBrowserGuard,
                websiteAllowlistOnly = websiteAllowlistOnly,
                blockOtherExtensions = blockOtherExtensions,
                blockUnsupportedBrowsers = blockUnsupportedBrowsers
            )
        } catch (_: Exception) { null }
    }

    private fun parseBonus(snapshot: DataSnapshot): ControlBonusGrants? {
        if (!snapshot.exists()) return null
        return try {
            val rawDevice = snapshot.child("deviceBonusMinutes").getValue(Long::class.java) ?: 0L
            val deviceBonusMinutes = if (rawDevice in 0L..1440L) {
                rawDevice.toInt()
            } else 0
            val appsNode = snapshot.child("appBonusMinutes")
            val appBonusMinutes = if (appsNode.exists()) {
                buildMap<String, Int> {
                    for (child in appsNode.children) {
                        val key = child.key ?: continue
                        val mins = child.getValue(Long::class.java)
                            ?.takeIf { it in 0L..1440L }
                            ?.toInt() ?: continue
                        val pkg = try { PackageKeys.decode(key) } catch (_: Exception) { key }
                        put(pkg, mins)
                    }
                }.ifEmpty { null }
            } else null
            val dayKey = snapshot.child("dayKey").getValue(String::class.java)
            ControlBonusGrants(deviceBonusMinutes, appBonusMinutes, dayKey)
        } catch (_: Exception) { null }
    }
}

private fun normalizeCustomDomain(raw: String): String? {
    var s = raw.trim().lowercase()
    if (s.startsWith("http://")) s = s.substring(7)
    else if (s.startsWith("https://")) s = s.substring(8)
    val slash = s.indexOf('/')
    if (slash >= 0) s = s.substring(0, slash)
    s = s.trimEnd('.')
    if (s.isEmpty() || s.length > 253 || s.contains("..") || s.startsWith("-") || s.startsWith(".")) return null
    val labels = s.split(".")
    if (labels.size < 2) return null
    for (label in labels) {
        if (label.isEmpty() || label.length > 63 || label.startsWith("-") || label.endsWith("-")) return null
        for (ch in label) if (!(ch in 'a'..'z' || ch in '0'..'9' || ch == '-')) return null
    }
    val tld = labels.last()
    if (tld.length < 2 || tld.any { it !in 'a'..'z' }) return null
    return s
}

/**
 * Lowercases only the hostname portion of a domain or domain/path string,
 * preserving case in any trailing path or query parameters.
 */
fun lowercaseHostOnly(raw: String): String {
    val trimmed = raw.trim()
    val slash = trimmed.indexOf('/')
    return if (slash >= 0) {
        trimmed.substring(0, slash).lowercase() + trimmed.substring(slash)
    } else {
        trimmed.lowercase()
    }
}

/**
 * Path-preserving variant for customBlockedDomains entries.
 * Validates the lowercased domain labels, then if a '/' is present validates
 * trailing path/query chars (A-Z a-z 0-9 / - _ . ? = & %) and retains original
 * path & query casing.
 */
fun normalizeCustomDomainWithPath(raw: String): String? {
    var s = raw.trim()
    if (s.startsWith("http://", ignoreCase = true)) s = s.substring(7)
    else if (s.startsWith("https://", ignoreCase = true)) s = s.substring(8)
    s = s.trimEnd('/')
    if (s.isEmpty() || s.length > 253 || s.contains("..") || s.startsWith("-") || s.startsWith(".")) return null
    val slash = s.indexOf('/')
    val domainPart = (if (slash >= 0) s.substring(0, slash) else s).lowercase()
    val pathPart = if (slash >= 0) s.substring(slash + 1) else ""
    val labels = domainPart.split(".")
    if (labels.size < 2) return null
    for (label in labels) {
        if (label.isEmpty() || label.length > 63 || label.startsWith("-") || label.endsWith("-")) return null
        for (ch in label) if (!(ch in 'a'..'z' || ch in '0'..'9' || ch == '-')) return null
    }
    val tld = labels.last()
    if (tld.length < 2 || tld.any { it !in 'a'..'z' }) return null
    if (pathPart.isNotEmpty()) {
        for (ch in pathPart) {
            if (!(ch in 'a'..'z' || ch in 'A'..'Z' || ch in '0'..'9' || ch == '/' || ch == '-' || ch == '_' || ch == '.' || ch == '?' || ch == '=' || ch == '&' || ch == '%')) return null
        }
    }
    return if (pathPart.isEmpty()) domainPart else "$domainPart/$pathPart"
}

private fun ControlAppRule.toFirebaseMap(packageKey: String): Map<String, Any?> = mapOf(
    "packageKey" to packageKey,
    "packageName" to packageName,
    "manualBlocked" to manualBlocked,
    "dailyLimitMinutes" to dailyLimitMinutes,
    "sessionLimitMinutes" to sessionLimitMinutes,
    "updatedAt" to updatedAt
)

private fun ControlMode.toFirebaseMap(): Map<String, Any?> = mapOf(
    "modeId" to modeId,
    "name" to name,
    "createdAt" to createdAt,
    "updatedAt" to updatedAt,
    "apps" to apps.mapKeys { PackageKeys.encode(it.key) }
        .mapValues { (packageKey, value) -> value.toFirebaseMap(packageKey) }
)

private fun ControlActiveMode.toFirebaseMap(): Map<String, Any?> = mapOf(
    "modeId" to modeId,
    "modeName" to modeName,
    "activatedAt" to activatedAt
)

private fun ControlSafeMode.toFirebaseMap(): Map<String, Any?> = mapOf(
    "enabled" to enabled,
    "until" to until,
    "startedAt" to startedAt,
    "startedBy" to startedBy
)

private fun ControlPin.toFirebaseMap(): Map<String, Any?> = mapOf(
    "salt" to salt,
    "hash" to hash,
    "version" to version,
    "algorithm" to algorithm,
    "iterations" to iterations,
    "updatedAt" to updatedAt
)
