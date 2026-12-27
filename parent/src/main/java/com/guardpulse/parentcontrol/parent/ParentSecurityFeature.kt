package com.guardpulse.parentcontrol.parent

import androidx.activity.compose.BackHandler
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalContext
import com.guardpulse.parentcontrol.parent.core.preferences.ParentPreferences
import com.guardpulse.parentcontrol.parent.feature.settings.DiagnosticsScreen
import com.guardpulse.parentcontrol.parent.feature.settings.EventsScreen
import com.guardpulse.parentcontrol.parent.feature.settings.FamilyScreen
import com.guardpulse.parentcontrol.parent.feature.settings.NotificationsGuideScreen
import com.guardpulse.parentcontrol.parent.feature.settings.PinLockScreen
import com.guardpulse.parentcontrol.parent.feature.settings.SafetyWebsitesScreen
import com.guardpulse.parentcontrol.parent.feature.settings.SettingsHubScreen
import com.guardpulse.parentcontrol.parent.ui.components.SettingsSubScreenScaffold
import com.guardpulse.parentcontrol.shared.ControlAutoModeRule
import com.guardpulse.parentcontrol.shared.ControlContentFilter
import com.guardpulse.parentcontrol.shared.ControlGuardFlags
import com.guardpulse.parentcontrol.shared.ControlSchedule
import com.guardpulse.parentcontrol.shared.ControlSiteRule
import com.guardpulse.parentcontrol.shared.ControlStrictFocus
import com.guardpulse.parentcontrol.shared.PolicyConstants
import java.util.Locale
import kotlinx.coroutines.delay

internal fun normalizeCustomDomainForUi(raw: String): String? {
    var s = raw.trim().lowercase()
    if (s.startsWith("http://")) s = s.substring(7)
    else if (s.startsWith("https://")) s = s.substring(8)
    s = s.trimEnd('/')
    if (s.isEmpty() || s.length > 253 || s.contains("..") || s.startsWith("-") || s.startsWith(".")) return null
    val domainPart = if (s.contains("/")) s.substringBefore("/") else s
    val pathPart = if (s.contains("/")) s.substringAfter("/") else ""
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
            if (!(ch in 'a'..'z' || ch in '0'..'9' || ch == '/' || ch == '-' || ch == '_' || ch == '.' || ch == '?' || ch == '=' || ch == '&')) return null
        }
    }
    return s
}

internal fun pinValidationMessage(pin: String): String? =
    if (pin.matches(Regex("\\d{6}"))) null else "PIN must be 6 digits"

internal fun parseHourMinute(input: String): Int? {
    val parts = input.trim().split(":")
    if (parts.size != 2) return null
    val hour = parts[0].toIntOrNull() ?: return null
    val min = parts[1].toIntOrNull() ?: return null
    if (hour !in 0..23 || min !in 0..59) return null
    return hour * 60 + min
}

internal fun safeModeValidationMessage(durationMinutes: Int): String? =
    if (durationMinutes in 1..1440) null
    else "Safe Mode duration must be between 1 and 1440 minutes"

internal fun isPendingUnlock(request: UnlockRequest, now: Long): Boolean {
    return request.status == PolicyConstants.UNLOCK_PENDING &&
        (request.expiresAt == null || now <= request.expiresAt)
}

/**
 * state.serverNow only refreshes when the laptop's sync/runtime listener fires, so derive
 * the freshness clock from the last known server offset and tick it locally instead.
 */
@Composable
internal fun rememberServerTickingNow(serverNow: Long): Long {
    val offset = remember(serverNow) { serverNow - System.currentTimeMillis() }
    var now by remember(serverNow) { mutableStateOf(serverNow) }
    LaunchedEffect(offset) {
        while (true) {
            now = System.currentTimeMillis() + offset
            delay(5_000L)
        }
    }
    return now
}

internal fun isNewerLaptopVersion(current: String?, latest: String?): Boolean {
    if (latest.isNullOrBlank()) return false
    if (current.isNullOrBlank()) return true
    val curParts = current.trim().removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
    val latParts = latest.trim().removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
    val len = maxOf(curParts.size, latParts.size)
    for (i in 0 until len) {
        val c = curParts.getOrElse(i) { 0 }
        val l = latParts.getOrElse(i) { 0 }
        if (l > c) return true
        if (l < c) return false
    }
    return false
}

private enum class SettingsSubRoute(val title: String) {
    SAFETY_WEBSITES("Safety & Websites"),
    PIN_LOCK("PIN & App Lock"),
    FAMILY("Family & Messages"),
    NOTIFICATIONS("Notifications & Battery"),
    EVENTS("Events & Tamper Log"),
    DIAGNOSTICS("Diagnostics & Health")
}

/**
 * Thin facade delegating [SecurityTab] to [SettingsHubScreen] and the 6 dedicated
 * settings sub-screens with zero duplicated legacy UI.
 */
@Composable
internal fun SecurityTab(
    selectedDeviceId: String?,
    loadingDeviceDetails: Boolean,
    apps: Map<String, ParentApp>,
    states: Map<String, ParentState>,
    modes: List<ParentMode>,
    activeMode: ActiveMode,
    safeMode: SafeModeState,
    security: SecurityRuntime,
    unlockRequests: List<UnlockRequest>,
    syncState: ParentSyncUiState,
    onSetPin: (String) -> Unit,
    onApproveUnlock: (UnlockRequest, String, Long?) -> Unit,
    onDenyUnlock: (UnlockRequest) -> Unit,
    onCreateMode: (String) -> Unit,
    onRenameMode: (String, String) -> Unit,
    onDeleteMode: (String) -> Unit,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit,
    onSetActiveMode: (ParentMode?) -> Unit,
    onStartSafeMode: (Int) -> Unit,
    onStopSafeMode: () -> Unit,
    onUpdateBudget: (Int?) -> Unit,
    onUpdateAllowlist: (Boolean) -> Unit,
    onUpdateCustomBlockedDomains: (List<String>, List<String>) -> Unit,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit,
    onOpenTvSetup: () -> Unit,
    onReconnect: () -> Unit,
    onRepairControl: () -> Unit,
    onUpdateSchedule: (ControlSchedule?) -> Unit = {},
    onUpdateContentFilter: (ControlContentFilter?) -> Unit = {},
    onAddCoOwner: (String) -> Unit = {},
    onRemoveCoOwner: (String) -> Unit = {},
    onFetchDiagnosticsLogs: () -> Unit = {},
    onCheckUpdate: () -> Unit = {},
    onUpdateExemptAdmins: (Boolean) -> Unit = {},
    onUpdateDisableTaskManager: (Boolean) -> Unit = {},
    onUpdateAutoModes: (List<ControlAutoModeRule>?) -> Unit = {},
    onUpdateSiteRules: (Map<String, ControlSiteRule>?) -> Unit = {},
    onUpdateStrictFocus: (ControlStrictFocus?) -> Unit = {},
    onUpdateGuardFlags: (ControlGuardFlags?) -> Unit = {},
    onGrantBonus: (String?, Int) -> Unit = { _, _ -> },
    onCaptureSnapshot: () -> Unit = {},
    onClearSnapshot: () -> Unit = {},
    onToggleMonitorService: (Boolean) -> Unit = {},
    onSendMessage: (String) -> Unit = {},
    onDeleteAccount: () -> Unit = {}
) {
    val context = LocalContext.current
    val preferences = remember(context) { ParentPreferences(context) }
    var activeSubRoute by remember { mutableStateOf<SettingsSubRoute?>(null) }

    BackHandler(enabled = activeSubRoute != null) {
        activeSubRoute = null
    }

    val controlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val currentFlags = syncState.confirmedControl?.guardFlags
        ?: syncState.desiredControl?.guardFlags
        ?: ControlGuardFlags()
    val currentFilter = syncState.confirmedControl?.contentFilter
        ?: syncState.desiredControl?.contentFilter
        ?: ControlContentFilter()
    val currentCustom = syncState.desiredControl?.customBlockedDomains
        ?: syncState.confirmedControl?.customBlockedDomains
    val blockedDomains = currentCustom?.domains ?: emptyList()
    val currentSiteRules = syncState.confirmedControl?.siteRules
        ?: syncState.desiredControl?.siteRules
        ?: emptyMap()
    val selectedDeviceLabel = syncState.devices.firstOrNull { it.deviceId == selectedDeviceId }?.label
    val safetyActive = currentFlags.safeSearch ||
        currentFlags.blockPortableApps ||
        currentFlags.blockUsbExecution ||
        currentFilter.adult ||
        currentFilter.gambling ||
        currentFilter.social ||
        currentFilter.gaming ||
        blockedDomains.isNotEmpty() ||
        currentSiteRules.isNotEmpty()
    val coOwnerEntries = remember(syncState.coOwnerEntries, syncState.coOwners) {
        if (syncState.coOwnerEntries.isNotEmpty()) syncState.coOwnerEntries
        else syncState.coOwners.map { CoOwnerEntry(uid = it) }
    }

    val subRoute = activeSubRoute
    if (subRoute == null) {
        SettingsHubScreen(
            preferences = preferences,
            safetyActive = safetyActive,
            alertsEnabled = ParentAlertWorker.isEnabled(context),
            unreadEventsCount = syncState.tamperEvents.size,
            pinConfigured = security.pinConfigured,
            biometricEnabled = ParentBiometricGate.isEnabled(context),
            onOpenSafetyWebsites = { activeSubRoute = SettingsSubRoute.SAFETY_WEBSITES },
            onOpenPinLock = { activeSubRoute = SettingsSubRoute.PIN_LOCK },
            onOpenFamily = { activeSubRoute = SettingsSubRoute.FAMILY },
            onOpenNotificationsGuide = { activeSubRoute = SettingsSubRoute.NOTIFICATIONS },
            onOpenEvents = { activeSubRoute = SettingsSubRoute.EVENTS },
            onOpenDiagnostics = { activeSubRoute = SettingsSubRoute.DIAGNOSTICS },
            onDeleteAccount = onDeleteAccount,
            appVersion = syncState.appVersion,
            latestLaptopVersion = syncState.latestLaptopVersion,
            selectedDeviceLabel = selectedDeviceLabel
        )
    } else {
        SettingsSubScreenScaffold(
            title = subRoute.title,
            onBack = { activeSubRoute = null }
        ) { modifier ->
            when (subRoute) {
                SettingsSubRoute.SAFETY_WEBSITES -> SafetyWebsitesScreen(
                    selectedDeviceId = selectedDeviceId,
                    flags = currentFlags,
                    contentFilter = currentFilter,
                    customSites = syncState.customSites,
                    customBlockedDomains = blockedDomains,
                    siteRules = currentSiteRules,
                    dnsQueries = syncState.dnsQueries,
                    onSaveFlags = { onUpdateGuardFlags(it) },
                    onSaveContentFilter = { onUpdateContentFilter(it) },
                    onSaveCustomSites = onUpdateCustomBlockedDomains,
                    onSaveSiteRules = onUpdateSiteRules,
                    controlsEnabled = controlsEnabled,
                    modifier = modifier,
                    showPageTitle = false
                )
                SettingsSubRoute.PIN_LOCK -> PinLockScreen(
                    selectedDeviceId = selectedDeviceId,
                    security = security,
                    onSetPin = { newPin, _, _ -> onSetPin(newPin) },
                    modifier = modifier,
                    showPageTitle = false
                )
                SettingsSubRoute.FAMILY -> FamilyScreen(
                    selectedDeviceId = selectedDeviceId,
                    messages = syncState.messages,
                    coOwners = coOwnerEntries,
                    onSendMessage = onSendMessage,
                    onAddCoOwner = { uid, _, _ -> onAddCoOwner(uid) },
                    onRemoveCoOwner = onRemoveCoOwner,
                    isOwner = syncState.isOwner,
                    modifier = modifier,
                    showPageTitle = false
                )
                SettingsSubRoute.NOTIFICATIONS -> NotificationsGuideScreen(
                    selectedDeviceId = selectedDeviceId,
                    pushReady = syncState.pushReady,
                    onMonitorActiveChange = onToggleMonitorService,
                    modifier = modifier,
                    showPageTitle = false
                )
                SettingsSubRoute.EVENTS -> EventsScreen(
                    tamperEvents = syncState.tamperEvents,
                    modifier = modifier,
                    showPageTitle = false
                )
                SettingsSubRoute.DIAGNOSTICS -> DiagnosticsScreen(
                    selectedDeviceId = selectedDeviceId,
                    security = security,
                    syncState = syncState,
                    onReconnect = onReconnect,
                    onRepairControl = onRepairControl,
                    onOpenLaptopSetup = onOpenTvSetup,
                    onFetchLogs = onFetchDiagnosticsLogs,
                    onCheckUpdate = onCheckUpdate,
                    onCaptureSnapshot = onCaptureSnapshot,
                    onClearSnapshot = onClearSnapshot,
                    modifier = modifier,
                    showPageTitle = false
                )
            }
        }
    }
}

@Composable
internal fun EventsTab(tamperEvents: List<TamperEvent>) {
    EventsScreen(tamperEvents = tamperEvents)
}
