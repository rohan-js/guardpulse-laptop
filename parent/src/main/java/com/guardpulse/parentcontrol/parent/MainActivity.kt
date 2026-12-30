package com.guardpulse.parentcontrol.parent

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.os.Bundle
import android.os.SystemClock
import android.view.WindowManager
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.ActivityResultLauncher
import androidx.activity.result.contract.ActivityResultContracts
import androidx.activity.viewModels
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBarsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ExtendedFloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.fragment.app.FragmentActivity
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.navigation.NavDestination.Companion.hasRoute
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.google.firebase.database.FirebaseDatabase
import com.guardpulse.parentcontrol.parent.core.preferences.ParentPreferences
import com.guardpulse.parentcontrol.parent.feature.settings.DiagnosticsScreen
import com.guardpulse.parentcontrol.parent.feature.settings.EventsScreen
import com.guardpulse.parentcontrol.parent.feature.settings.FamilyScreen
import com.guardpulse.parentcontrol.parent.feature.settings.NotificationsGuideScreen
import com.guardpulse.parentcontrol.parent.feature.settings.PinLockScreen
import com.guardpulse.parentcontrol.parent.feature.settings.SafetyWebsitesScreen
import com.guardpulse.parentcontrol.parent.feature.settings.SettingsHubScreen
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.SettingsSubScreenScaffold
import com.guardpulse.parentcontrol.parent.ui.navigation.AdaptiveScaffold
import com.guardpulse.parentcontrol.parent.ui.navigation.DeviceSwitcherSheet
import com.guardpulse.parentcontrol.parent.ui.navigation.GuardPulseRoute
import com.guardpulse.parentcontrol.parent.ui.navigation.TopLevelTab
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.ControlAutoModeRule
import com.guardpulse.parentcontrol.shared.ControlBudget
import com.guardpulse.parentcontrol.shared.ControlBonusGrants
import com.guardpulse.parentcontrol.shared.ControlContentFilter
import com.guardpulse.parentcontrol.shared.ControlGuardFlags
import com.guardpulse.parentcontrol.shared.ControlInstantLock
import com.guardpulse.parentcontrol.shared.ControlSchedule
import com.guardpulse.parentcontrol.shared.ControlSiteRule
import com.guardpulse.parentcontrol.shared.lowercaseHostOnly
import com.guardpulse.parentcontrol.shared.ControlStrictFocus
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.journeyapps.barcodescanner.ScanContract
import com.journeyapps.barcodescanner.ScanOptions
import dagger.hilt.android.AndroidEntryPoint
import javax.inject.Inject

@AndroidEntryPoint
class MainActivity : FragmentActivity() {
    @Inject lateinit var parentPreferences: ParentPreferences

    private val syncViewModel: ParentSyncViewModel by viewModels()
    private lateinit var qrScanLauncher: ActivityResultLauncher<ScanOptions>
    private val notificationPermissionLauncher =
        registerForActivityResult(ActivityResultContracts.RequestPermission()) { }

    private var appUnlocked by mutableStateOf(true)
    private var biometricError by mutableStateOf<String?>(null)
    private var pendingDeepLinkRoute by mutableStateOf<GuardPulseRoute?>(null)
    private var pendingDeepLinkDeviceId by mutableStateOf<String?>(null)
    private var skipNextRelock = false
    private var stoppedAtElapsedMs = 0L

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        ParentNotifications.ensureChannels(this)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            val granted = ContextCompat.checkSelfPermission(
                this,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
            if (!granted) {
                notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
            }
        }
        appUnlocked = !ParentBiometricGate.isEnabled(this) || !ParentBiometricGate.canAuthenticate(this)
        updateSecureFlag()
        handleDeepLinkIntent(intent)

        qrScanLauncher = registerForActivityResult(ScanContract()) { result ->
            val payload = result.contents
            if (!payload.isNullOrBlank()) {
                syncViewModel.createPairRequest(payload, "", "")
            }
        }

        setContent {
            val state by syncViewModel.state.collectAsStateWithLifecycle(
                lifecycleOwner = this@MainActivity
            )
            LaunchedEffect(state.signedIn, pendingDeepLinkDeviceId) {
                val targetId = pendingDeepLinkDeviceId
                if (state.signedIn && !targetId.isNullOrBlank()) {
                    syncViewModel.selectDevice(targetId)
                    pendingDeepLinkDeviceId = null
                }
            }
            val themeMode by parentPreferences.themeMode.collectAsStateWithLifecycle(
                lifecycleOwner = this@MainActivity
            )
            val dynamicColor by parentPreferences.dynamicColor.collectAsStateWithLifecycle(
                lifecycleOwner = this@MainActivity
            )

            GuardPulseTheme(
                themeMode = themeMode,
                dynamicColor = dynamicColor
            ) {
                Surface(
                    modifier = Modifier.fillMaxSize(),
                    color = MaterialTheme.colorScheme.surface
                ) {
                    if (!appUnlocked) {
                        BiometricLockScreen(
                            errorMessage = biometricError,
                            onUnlock = ::promptAppUnlock
                        )
                    } else if (!state.configured) {
                        MissingFirebaseScreen(state.firebaseMessage.orEmpty())
                    } else if (!state.signedIn) {
                        AuthScreen(
                            message = state.message,
                            busy = state.authBusy,
                            onSignIn = syncViewModel::signIn,
                            onCreate = syncViewModel::createAccount,
                            onForgotPassword = syncViewModel::sendPasswordReset
                        )
                    } else {
                        ParentDashboard(
                            preferences = parentPreferences,
                            message = state.message,
                            devices = state.devices,
                            loadingDevices = state.loadingDevices,
                            selectedDeviceId = state.selectedDeviceId,
                            apps = state.apps,
                            policies = state.policies,
                            states = state.states,
                            modes = state.modes,
                            activeMode = state.activeMode,
                            safeMode = state.safeMode,
                            security = state.security,
                            unlockRequests = state.unlockRequests,
                            tamperEvents = state.tamperEvents,
                            activityCurrent = state.activityCurrent,
                            activityHistory = state.activityHistory,
                            syncState = state,
                            loadingDeviceDetails = state.loadingDeviceDetails,
                            pendingDeepLinkRoute = pendingDeepLinkRoute,
                            onDeepLinkConsumed = { pendingDeepLinkRoute = null },
                            onSignOut = syncViewModel::signOut,
                            onSelectDevice = syncViewModel::selectDevice,
                            onRemoveDevice = { deviceId ->
                                ParentBiometricGate.runWithGateIfEnabled(
                                    activity = this@MainActivity,
                                    title = "Remove Paired Laptop",
                                    subtitle = "Verify your identity before removing this laptop",
                                    onAuthorized = { syncViewModel.removePairedDevice(deviceId) },
                                    onDenied = { msg -> syncViewModel.reportError(msg) }
                                )
                            },
                            onPair = syncViewModel::createPairRequest,
                            onUpdatePolicy = syncViewModel::updatePolicy,
                            onSetPin = syncViewModel::setPin,
                            onApproveUnlock = { request, approvalType, durationMs ->
                                syncViewModel.updateUnlock(
                                    request,
                                    PolicyConstants.UNLOCK_APPROVED,
                                    approvalType,
                                    durationMs
                                )
                            },
                            onDenyUnlock = { request ->
                                syncViewModel.updateUnlock(request, PolicyConstants.UNLOCK_DENIED)
                            },
                            onCreateMode = syncViewModel::createMode,
                            onRenameMode = syncViewModel::renameMode,
                            onDeleteMode = syncViewModel::deleteMode,
                            onUpdateModePolicy = syncViewModel::updateModePolicy,
                            onSetActiveMode = syncViewModel::setActiveMode,
                            onStartSafeMode = { minutes ->
                                ParentBiometricGate.runWithGateIfEnabled(
                                    activity = this@MainActivity,
                                    title = "Start Safe Mode",
                                    subtitle = "Verify your identity before pausing all laptop locks",
                                    onAuthorized = { syncViewModel.startSafeMode(minutes) },
                                    onDenied = { msg -> syncViewModel.reportError(msg) }
                                )
                            },
                            onStopSafeMode = syncViewModel::stopSafeMode,
                            onSetInstantLock = { enabled, durationMinutes ->
                                val until = if (enabled) {
                                    if (durationMinutes != null) {
                                        state.serverNow + durationMinutes * 60_000L
                                    } else {
                                        0L
                                    }
                                } else {
                                    0L
                                }
                                syncViewModel.setInstantLock(
                                    ControlInstantLock(
                                        enabled = enabled,
                                        until = until,
                                        reason = if (enabled) "Paused by parent" else null
                                    )
                                )
                            },
                            onSetAllowlist = syncViewModel::updateAllowlist,
                            onSaveSchedule = syncViewModel::updateSchedule,
                            onSetBudget = syncViewModel::updateBudget,
                            onGrantBonus = syncViewModel::grantBonus,
                            onResetBonus = syncViewModel::resetBonus,
                            onSaveAutoModes = syncViewModel::updateAutoModes,
                            onSaveStrictFocus = syncViewModel::updateStrictFocus,
                            onSaveGuardFlags = syncViewModel::updateGuardFlags,
                            onSaveContentFilter = syncViewModel::updateContentFilter,
                            onSaveCustomDomains = syncViewModel::updateCustomBlockedDomains,
                            onSaveSiteRules = syncViewModel::updateSiteRules,
                            onUpdateExemptAdmins = syncViewModel::updateExemptAdmins,
                            onUpdateDisableTaskManager = syncViewModel::updateDisableTaskManager,
                            onAddCoOwner = syncViewModel::addCoOwner,
                            onRemoveCoOwner = syncViewModel::removeCoOwner,
                            onSendMessage = syncViewModel::sendMessage,
                            onFetchLogs = syncViewModel::fetchDiagnosticsLogs,
                            onCaptureSnapshot = syncViewModel::captureSnapshot,
                            onClearSnapshot = syncViewModel::clearSnapshot,
                            onMonitorActiveChange = syncViewModel::toggleMonitorService,
                            onCheckUpdate = syncViewModel::checkUpdate,
                            onRescan = {
                                syncViewModel.sendCommand(PolicyConstants.COMMAND_RESCAN_APPS)
                            },
                            onOpenLaptopSetup = {
                                syncViewModel.sendCommand(PolicyConstants.COMMAND_OPEN_SETUP)
                            },
                            onResetToday = { packageName ->
                                syncViewModel.sendCommand(
                                    PolicyConstants.COMMAND_RESET_TODAY,
                                    packageName
                                )
                            },
                            onReconnect = syncViewModel::reconnect,
                            onRepairControl = syncViewModel::repairControlV2,
                            onScanQr = ::openExternalQrScanner,
                            onRequestBiometricSkip = { skipNextRelock = true },
                            onDeleteAccount = { syncViewModel.deleteAccountAndData() },
                            onMessageShown = syncViewModel::clearMessage
                        )
                    }
                }
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleDeepLinkIntent(intent)
    }

    private fun handleDeepLinkIntent(intent: Intent?) {
        intent ?: return
        val deviceId = intent.getStringExtra(ParentNotifications.EXTRA_DEVICE_ID)
        if (!deviceId.isNullOrBlank()) {
            if (syncViewModel.state.value.signedIn) {
                syncViewModel.selectDevice(deviceId)
            } else {
                pendingDeepLinkDeviceId = deviceId
            }
        }
        val openTab = intent.getStringExtra(ParentNotifications.EXTRA_OPEN_TAB)
        if (!openTab.isNullOrBlank()) {
            pendingDeepLinkRoute = when (openTab) {
                ParentNotifications.TAB_SECURITY -> GuardPulseRoute.Events
                ParentNotifications.TAB_ALERTS -> GuardPulseRoute.Home
                ParentNotifications.TAB_DEVICES -> GuardPulseRoute.Home
                else -> GuardPulseRoute.Home
            }
        }
    }

    override fun onPause() {
        super.onPause()
        if (ParentBiometricGate.isEnabled(this) && ParentBiometricGate.canAuthenticate(this)) {
            window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
        }
    }

    override fun onResume() {
        super.onResume()
        // Warm the RTDB socket so the first control write pays no reconnect.
        if (syncViewModel.state.value.configured) {
            runCatching { FirebaseDatabase.getInstance().goOnline() }
        }
        val gateActive = ParentBiometricGate.isEnabled(this) && ParentBiometricGate.canAuthenticate(this)
        if (gateActive && !appUnlocked) {
            val withinGrace = stoppedAtElapsedMs > 0L &&
                (SystemClock.elapsedRealtime() - stoppedAtElapsedMs) < BIOMETRIC_GRACE_MS
            if (withinGrace) {
                appUnlocked = true
                biometricError = null
            } else {
                // Never auto-unlock on cold start (stoppedAtElapsedMs == 0L) or after grace expires.
                promptAppUnlock()
            }
        }
        stoppedAtElapsedMs = 0L
        updateSecureFlag()
    }

    override fun onStop() {
        super.onStop()
        if (skipNextRelock) {
            skipNextRelock = false
            return
        }
        if (ParentBiometricGate.isEnabled(this) && ParentBiometricGate.canAuthenticate(this)) {
            stoppedAtElapsedMs = SystemClock.elapsedRealtime()
            appUnlocked = false
            updateSecureFlag()
        }
    }

    private fun updateSecureFlag() {
        if (!appUnlocked) {
            window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
        } else {
            window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
        }
    }

    private fun promptAppUnlock() {
        biometricError = null
        ParentBiometricGate.authenticate(
            activity = this,
            title = "Unlock GuardPulse Parent",
            subtitle = "Verify your identity to manage laptop controls",
            onSuccess = {
                appUnlocked = true
                biometricError = null
                updateSecureFlag()
            },
            onError = { err ->
                biometricError = err
            }
        )
    }

    private fun openExternalQrScanner() {
        skipNextRelock = true
        qrScanLauncher.launch(
            ScanOptions().apply {
                setDesiredBarcodeFormats(ScanOptions.QR_CODE)
                setCaptureActivity(PortraitCaptureActivity::class.java)
                setPrompt("Scan the GuardPulse Laptop pairing QR")
                setBeepEnabled(false)
                setOrientationLocked(false)
            }
        )
    }

    companion object {
        private const val BIOMETRIC_GRACE_MS = 30_000L
    }
}

@Composable
private fun BiometricLockScreen(
    errorMessage: String? = null,
    onUnlock: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(scheme.surface)
            .systemBarsPadding()
            .padding(28.dp),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            modifier = Modifier
                .size(88.dp)
                .clip(CircleShape)
                .background(scheme.primaryContainer),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = Icons.Rounded.Shield,
                contentDescription = null,
                tint = scheme.onPrimaryContainer,
                modifier = Modifier.size(44.dp)
            )
        }
        Spacer(Modifier.height(22.dp))
        Text(
            text = "GuardPulse Locked",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.Bold,
            color = scheme.onSurface
        )
        Spacer(Modifier.height(8.dp))
        Text(
            text = "Authenticate with biometrics or your device PIN to continue.",
            style = MaterialTheme.typography.bodyMedium,
            color = scheme.onSurfaceVariant,
            textAlign = TextAlign.Center
        )
        errorMessage?.takeIf { it.isNotBlank() }?.let { err ->
            Spacer(Modifier.height(10.dp))
            Text(
                text = err,
                color = scheme.error,
                style = MaterialTheme.typography.bodySmall,
                textAlign = TextAlign.Center
            )
        }
        Spacer(Modifier.height(28.dp))
        Button(
            onClick = onUnlock,
            shape = CircleShape,
            modifier = Modifier.height(52.dp)
        ) {
            Text(
                text = "Unlock",
                modifier = Modifier.padding(horizontal = 24.dp)
            )
        }
    }
}

@Composable
private fun ParentDashboard(
    preferences: ParentPreferences,
    message: String?,
    devices: List<ParentDevice>,
    loadingDevices: Boolean,
    selectedDeviceId: String?,
    apps: Map<String, ParentApp>,
    policies: Map<String, ParentPolicy>,
    states: Map<String, ParentState>,
    modes: List<ParentMode>,
    activeMode: ActiveMode,
    safeMode: SafeModeState,
    security: SecurityRuntime,
    unlockRequests: List<UnlockRequest>,
    tamperEvents: List<TamperEvent>,
    activityCurrent: DeviceActivity?,
    activityHistory: List<ActivityHistoryEntry>,
    syncState: ParentSyncUiState,
    loadingDeviceDetails: Boolean,
    pendingDeepLinkRoute: GuardPulseRoute?,
    onDeepLinkConsumed: () -> Unit,
    onSignOut: () -> Unit,
    onSelectDevice: (String) -> Unit,
    onRemoveDevice: (String) -> Unit,
    onPair: (String, String, String) -> Unit,
    onUpdatePolicy: (String, ParentPolicy) -> Unit,
    onSetPin: (String, String?, Boolean) -> Unit,
    onApproveUnlock: (UnlockRequest, String, Long?) -> Unit,
    onDenyUnlock: (UnlockRequest) -> Unit,
    onCreateMode: (String) -> Unit,
    onRenameMode: (String, String) -> Unit,
    onDeleteMode: (String) -> Unit,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit,
    onSetActiveMode: (ParentMode?) -> Unit,
    onStartSafeMode: (Int) -> Unit,
    onStopSafeMode: () -> Unit,
    onSetInstantLock: (Boolean, Int?) -> Unit,
    onSetAllowlist: (Boolean) -> Unit,
    onSaveSchedule: (ControlSchedule?) -> Unit,
    onSetBudget: (Int?) -> Unit,
    onGrantBonus: (String?, Int) -> Unit,
    onResetBonus: () -> Unit,
    onSaveAutoModes: (List<ControlAutoModeRule>?) -> Unit,
    onSaveStrictFocus: (ControlStrictFocus?) -> Unit,
    onSaveGuardFlags: (ControlGuardFlags?) -> Unit,
    onSaveContentFilter: (ControlContentFilter?) -> Unit,
    onSaveCustomDomains: (List<String>, List<String>) -> Unit,
    onSaveSiteRules: (Map<String, ControlSiteRule>?) -> Unit,
    onUpdateExemptAdmins: (Boolean) -> Unit,
    onUpdateDisableTaskManager: (Boolean) -> Unit,
    onAddCoOwner: (String) -> Unit,
    onRemoveCoOwner: (String) -> Unit,
    onSendMessage: (String, String, () -> Unit, (String) -> Unit) -> Unit,
    onFetchLogs: () -> Unit,
    onCaptureSnapshot: () -> Unit,
    onClearSnapshot: () -> Unit,
    onMonitorActiveChange: (Boolean) -> Unit,
    onCheckUpdate: () -> Unit,
    onRescan: () -> Unit,
    onOpenLaptopSetup: () -> Unit,
    onResetToday: (String) -> Unit,
    onReconnect: () -> Unit,
    onRepairControl: () -> Unit,
    onScanQr: () -> Unit,
    onRequestBiometricSkip: () -> Unit = {},
    onDeleteAccount: () -> Unit = {},
    onMessageShown: () -> Unit
) {
    val navController = rememberNavController()
    val backStackEntry by navController.currentBackStackEntryAsState()
    val currentDestination = backStackEntry?.destination
    val context = LocalContext.current

    val selectedTab = remember(currentDestination) {
        when {
            currentDestination?.hasRoute<GuardPulseRoute.Home>() == true -> TopLevelTab.HOME
            currentDestination?.hasRoute<GuardPulseRoute.Activity>() == true -> TopLevelTab.ACTIVITY
            currentDestination?.hasRoute<GuardPulseRoute.Apps>() == true -> TopLevelTab.APPS
            currentDestination?.hasRoute<GuardPulseRoute.Controls>() == true -> TopLevelTab.CONTROLS
            currentDestination?.hasRoute<GuardPulseRoute.Settings>() == true -> TopLevelTab.SETTINGS
            else -> null
        }
    }

    var confirmAction by remember { mutableStateOf<ConfirmAction?>(null) }
    var showPermissionDisclosure by remember { mutableStateOf(false) }
    var showDeviceSwitcher by remember { mutableStateOf(false) }
    var expandedModeId by remember(selectedDeviceId) { mutableStateOf<String?>(null) }
    var newModeName by remember(selectedDeviceId) { mutableStateOf("") }
    val snackbarHostState = remember { SnackbarHostState() }
    val selectedDevice = devices.firstOrNull { it.deviceId == selectedDeviceId }

    val confirm: (String, String, String, Boolean, () -> Unit) -> Unit = { title, body, label, destructive, action ->
        confirmAction = ConfirmAction(title, body, label, destructive, action)
    }

    // Background notification dispatcher (pending unlocks, tamper events, offline/stoppedBy)
    var prevUnlockIds by remember { mutableStateOf(emptySet<String>()) }
    var prevTamperIds by remember { mutableStateOf(emptySet<String>()) }
    var prevOfflineNotified by remember { mutableStateOf(emptySet<String>()) }
    var notifInitialized by remember { mutableStateOf(false) }
    LaunchedEffect(syncState.unlockRequests, syncState.tamperEvents, syncState.devices) {
        if (!notifInitialized) {
            prevUnlockIds = syncState.unlockRequests.map { it.requestId }.toSet()
            prevTamperIds = syncState.tamperEvents.map { it.eventId }.toSet()
            prevOfflineNotified = syncState.devices.filter { device ->
                val byPin = device.stoppedBy == "parentPin"
                val stale = !device.online && device.lastSeen != null &&
                    syncState.serverNow - device.lastSeen > 24 * 60 * 60 * 1000L
                val stopped = !device.online && device.lastSeen != null && byPin
                val dark = !device.online && device.lastSeen != null && !byPin && stale
                stopped || dark
            }.map { it.deviceId }.toSet()
            notifInitialized = true
            return@LaunchedEffect
        }
        val activeDeviceId = selectedDevice?.deviceId ?: selectedDeviceId
        val activeDeviceLabel = selectedDevice?.label?.ifBlank { activeDeviceId }
        val newUnlocks = syncState.unlockRequests.filter {
            it.requestId !in prevUnlockIds && isPendingUnlock(it, syncState.serverNow)
        }
        newUnlocks.forEach {
            ParentNotifications.showUnlockNotification(context, activeDeviceId, activeDeviceLabel, it)
        }
        prevUnlockIds = syncState.unlockRequests.map { it.requestId }.toSet()
        val newTamper = syncState.tamperEvents.filter { it.eventId !in prevTamperIds }
        newTamper.forEach {
            ParentNotifications.showTamperNotification(context, activeDeviceId, activeDeviceLabel, it)
        }
        prevTamperIds = syncState.tamperEvents.map { it.eventId }.toSet()
        syncState.devices.forEach { device ->
            val byPin = device.stoppedBy == "parentPin"
            val stale = !device.online && device.lastSeen != null &&
                syncState.serverNow - device.lastSeen > 24 * 60 * 60 * 1000L
            val stopped = !device.online && device.lastSeen != null && byPin
            val dark = !device.online && device.lastSeen != null && !byPin && stale
            val shouldNotify = stopped || dark
            if (shouldNotify && device.deviceId !in prevOfflineNotified) {
                ParentNotifications.showOfflineNotification(
                    context = context,
                    deviceId = device.deviceId,
                    deviceLabel = device.label.ifBlank { device.deviceId },
                    severity = if (byPin) OfflineSeverity.StoppedByPin else OfflineSeverity.StoppedRed,
                    lastSeen = device.lastSeen
                )
                prevOfflineNotified = prevOfflineNotified + device.deviceId
            } else if (device.online) {
                prevOfflineNotified = prevOfflineNotified - device.deviceId
            }
        }
    }

    val pendingUnlockCount = remember(unlockRequests, syncState.serverNow) {
        unlockRequests.count { isPendingUnlock(it, syncState.serverNow) }
    }
    val criticalEventCount = remember(tamperEvents) {
        tamperEvents.count {
            it.type.contains("disabled", ignoreCase = true) ||
                it.type.contains("risky", ignoreCase = true) ||
                it.type.contains("tamper", ignoreCase = true) ||
                it.type.contains("failed", ignoreCase = true) ||
                it.type.contains("error", ignoreCase = true)
        }
    }

    val controlPending = syncState.controlAvailability == ControlAvailability.INVALID ||
        (syncState.phoneConnected &&
            syncState.desiredRevision?.revisionId != null &&
            syncState.appliedRevision.revisionId != syncState.desiredRevision.revisionId &&
            syncState.appliedRevision.status != PolicyConstants.SYNC_STATUS_FAILED)

    val effectiveControl = syncState.desiredControl ?: syncState.confirmedControl
    val effectiveStrictFocus = effectiveControl?.strictFocus ?: ControlStrictFocus()
    val effectiveInstantLock = effectiveControl?.instantLock ?: ControlInstantLock()
    val effectiveSchedule = effectiveControl?.schedule ?: ControlSchedule()
    val effectiveBudget: ControlBudget? = effectiveControl?.budget
    val effectiveBonus: ControlBonusGrants = effectiveControl?.bonus ?: ControlBonusGrants()
    val effectiveAutoModes: List<ControlAutoModeRule> = effectiveControl?.autoModes.orEmpty()
    val effectiveGuardFlags: ControlGuardFlags = effectiveControl?.guardFlags ?: ControlGuardFlags()
    val effectiveContentFilter: ControlContentFilter = effectiveControl?.contentFilter ?: ControlContentFilter()
    val effectiveCustomDomains: List<String> = effectiveControl?.customBlockedDomains?.domains.orEmpty()
    val effectiveSiteRules: Map<String, ControlSiteRule> = effectiveControl?.siteRules.orEmpty()
    val effectiveAllowlistEnabled: Boolean = effectiveControl?.allowlist?.enabled ?: false
    val effectiveExemptAdmins: Boolean = effectiveControl?.exemptAdmins?.enabled ?: false
    val effectiveDisableTaskManager: Boolean = effectiveControl?.disableTaskManager?.enabled ?: false

    LaunchedEffect(message) {
        if (!message.isNullOrBlank()) {
            snackbarHostState.showSnackbar(message)
            onMessageShown()
        }
    }

    LaunchedEffect(pendingDeepLinkRoute) {
        val target = pendingDeepLinkRoute ?: return@LaunchedEffect
        navController.navigate(target) {
            launchSingleTop = true
        }
        onDeepLinkConsumed()
    }

    val navigateToTopLevel: (TopLevelTab) -> Unit = { tab ->
        navController.navigate(tab.route) {
            popUpTo(navController.graph.findStartDestination().id) {
                saveState = true
            }
            launchSingleTop = true
            restoreState = true
        }
    }

    AdaptiveScaffold(
        selectedTab = selectedTab,
        showChrome = selectedTab != null,
        selectedDevice = selectedDevice,
        serverNow = syncState.serverNow,
        pendingUnlockCount = pendingUnlockCount,
        criticalEventCount = criticalEventCount,
        snackbarHostState = snackbarHostState,
        onSelectTab = navigateToTopLevel,
        onOpenDeviceSwitcher = { showDeviceSwitcher = true },
        floatingActionButton = {
            if (selectedTab == TopLevelTab.HOME) {
                ExtendedFloatingActionButton(
                    onClick = { navController.navigate(GuardPulseRoute.PairLaptop) },
                    icon = { Icon(Icons.Rounded.Add, contentDescription = null) },
                    text = { Text("Pair Laptop") }
                )
            }
        }
    ) {
        NavHost(
            navController = navController,
            startDestination = GuardPulseRoute.Home,
            enterTransition = { fadeIn(animationSpec = tween(220)) },
            exitTransition = { fadeOut(animationSpec = tween(180)) },
            popEnterTransition = {
                slideInHorizontally(animationSpec = tween(240)) { -it / 6 } + fadeIn(tween(200))
            },
            popExitTransition = {
                slideOutHorizontally(animationSpec = tween(220)) { it / 6 } + fadeOut(tween(180))
            }
        ) {
            composable<GuardPulseRoute.Home> {
                HomeScreen(
                    devices = devices,
                    loadingDevices = loadingDevices,
                    selectedDeviceId = selectedDeviceId,
                    serverNow = syncState.serverNow,
                    strictFocus = effectiveStrictFocus,
                    instantLock = effectiveInstantLock,
                    unlockRequests = unlockRequests,
                    apps = apps,
                    appVersion = syncState.appVersion,
                    latestLaptopVersion = syncState.latestLaptopVersion,
                    checkingUpdate = syncState.checkingUpdate,
                    instantLockPending = controlPending,
                    pendingUnpairIds = syncState.pendingUnpairIds,
                    onSetInstantLock = onSetInstantLock,
                    onApproveUnlock = onApproveUnlock,
                    onDenyUnlock = onDenyUnlock,
                    onSelectDevice = onSelectDevice,
                    onRemoveDevice = { deviceId ->
                        val label = devices.firstOrNull { it.deviceId == deviceId }?.label ?: deviceId
                        confirm(
                            "Remove paired laptop?",
                            "The removal completes once $label comes back online and confirms. " +
                                "Until then it stays listed as \"waiting for laptop\" and keeps its current protections.",
                            "Remove",
                            true
                        ) { onRemoveDevice(deviceId) }
                    },
                    onCheckUpdate = onCheckUpdate,
                    onOpenPairLaptop = { navController.navigate(GuardPulseRoute.PairLaptop) },
                    onOpenSafetyWebsites = { navController.navigate(GuardPulseRoute.SafetyWebsites) },
                    onOpenDiagnostics = { navController.navigate(GuardPulseRoute.Diagnostics) },
                    onRefresh = onReconnect,
                    isRefreshing = loadingDevices,
                    onConfirmAction = confirm,
                    onError = { err ->
                        confirm("Action failed", err, "OK", false) {}
                    }
                )
            }

            composable<GuardPulseRoute.Activity> {
                ActivityTab(
                    selectedDevice = selectedDevice,
                    selectedDeviceId = selectedDeviceId,
                    loadingDeviceDetails = loadingDeviceDetails,
                    activityCurrent = activityCurrent,
                    activityHistory = activityHistory,
                    apps = apps,
                    serverNow = syncState.serverNow,
                    browser = syncState.browser,
                    dnsQueries = syncState.dnsQueries,
                    onQuickBlockDomain = { rawDomain ->
                        val normalized = normalizeCustomDomainForUi(rawDomain)
                        if (normalized != null && selectedDeviceId != null) {
                            val alreadyBlocked = effectiveCustomDomains.any { lowercaseHostOnly(it) == lowercaseHostOnly(normalized) }
                            if (!alreadyBlocked) {
                                confirm(
                                    "Block $normalized?",
                                    "Add $normalized to your laptop's blocked websites list.",
                                    "Block",
                                    true
                                ) {
                                    val nextBlocked = (effectiveCustomDomains + normalized).distinct()
                                    val nextRegistry = (syncState.customSites + normalized).distinct()
                                    onSaveCustomDomains(nextBlocked, nextRegistry)
                                }
                            }
                        }
                    }
                )
            }

            composable<GuardPulseRoute.Apps> {
                AppsTab(
                    selectedDevice = selectedDevice,
                    selectedDeviceId = selectedDeviceId,
                    loadingDeviceDetails = loadingDeviceDetails,
                    apps = apps,
                    policies = policies,
                    states = states,
                    confirmedStates = syncState.confirmedStates,
                    syncState = syncState,
                    serverNow = syncState.serverNow,
                    onUpdatePolicy = onUpdatePolicy,
                    onSetAllowlist = onSetAllowlist,
                    onGrantAppBonus = { packageName, minutes -> onGrantBonus(packageName, minutes) },
                    onRescan = onRescan,
                    onResetToday = { packageName ->
                        val label = apps[packageName]?.label ?: packageName
                        confirm(
                            "Reset today's limit?",
                            "This clears today's daily-limit lock and usage offset for $label.",
                            "Reset today",
                            false
                        ) { onResetToday(packageName) }
                    },
                    onConfirmAction = confirm
                )
            }

            composable<GuardPulseRoute.Controls> {
                ControlsScreen(
                    selectedDeviceLabel = selectedDevice?.label,
                    apps = apps,
                    states = states,
                    serverNow = syncState.serverNow,
                    modes = modes,
                    activeMode = activeMode,
                    expandedModeId = expandedModeId,
                    newModeName = newModeName,
                    schedule = effectiveSchedule,
                    budget = effectiveBudget,
                    bonus = effectiveBonus,
                    autoModes = effectiveAutoModes,
                    strictFocus = effectiveStrictFocus,
                    pending = controlPending,
                    onNewModeNameChange = { newModeName = it },
                    onCreateMode = {
                        if (newModeName.isNotBlank()) {
                            onCreateMode(newModeName)
                            newModeName = ""
                        }
                    },
                    onToggleMode = { modeId ->
                        expandedModeId = if (expandedModeId == modeId) null else modeId
                    },
                    onRenameMode = onRenameMode,
                    onDeleteMode = { mode ->
                        confirm(
                            "Delete ${mode.name}?",
                            "This removes the mode and its per-app rules from this laptop.",
                            "Delete",
                            true
                        ) { onDeleteMode(mode.modeId) }
                    },
                    onSetActiveMode = { mode ->
                        confirm(
                            if (mode == null) "Disable active mode?" else "Activate ${mode.name}?",
                            if (mode == null) {
                                "The laptop will return to normal per-app policies."
                            } else {
                                "The laptop will immediately apply this mode's app locks and limits."
                            },
                            if (mode == null) "Disable" else "Activate",
                            false
                        ) { onSetActiveMode(mode) }
                    },
                    onUpdateModePolicy = onUpdateModePolicy,
                    onSaveSchedule = onSaveSchedule,
                    onSetBudget = onSetBudget,
                    onGrantDeviceBonus = { minutes -> onGrantBonus(null, minutes) },
                    onResetBonus = onResetBonus,
                    onSaveAutoModes = onSaveAutoModes,
                    onSaveStrictFocus = onSaveStrictFocus,
                    exemptAdminsEnabled = effectiveExemptAdmins,
                    disableTaskManagerEnabled = effectiveDisableTaskManager,
                    onUpdateExemptAdmins = onUpdateExemptAdmins,
                    onUpdateDisableTaskManager = onUpdateDisableTaskManager,
                    onConfirmAction = confirm
                )
            }

            composable<GuardPulseRoute.Settings> {
                SettingsHubScreen(
                    preferences = preferences,
                    safetyActive = effectiveContentFilter.adult ||
                        effectiveContentFilter.social ||
                        effectiveContentFilter.gambling ||
                        effectiveContentFilter.gaming ||
                        effectiveCustomDomains.isNotEmpty(),
                    alertsEnabled = syncState.monitorServiceActive,
                    unreadEventsCount = criticalEventCount,
                    pinConfigured = security.pinConfigured,
                    biometricEnabled = ParentBiometricGate.isEnabled(context),
                    onOpenSafetyWebsites = { navController.navigate(GuardPulseRoute.SafetyWebsites) },
                    onOpenPinLock = { navController.navigate(GuardPulseRoute.PinLock) },
                    onOpenFamily = { navController.navigate(GuardPulseRoute.Family) },
                    onOpenNotificationsGuide = { navController.navigate(GuardPulseRoute.NotificationsGuide) },
                    onOpenEvents = { navController.navigate(GuardPulseRoute.Events) },
                    onOpenDiagnostics = { navController.navigate(GuardPulseRoute.Diagnostics) },
                    onDeleteAccount = {
                        confirm(
                            "Delete account?",
                            "This permanently removes your account and device links. This action cannot be undone.",
                            "Delete account",
                            true,
                            onDeleteAccount
                        )
                    },
                    appVersion = syncState.appVersion,
                    latestLaptopVersion = syncState.latestLaptopVersion,
                    selectedDeviceLabel = selectedDevice?.label,
                    selectedDeviceId = selectedDeviceId,
                    onSignOut = {
                        confirm(
                            "Sign out?",
                            "You will need to sign in again before managing your laptops.",
                            "Sign out",
                            true,
                            onSignOut
                        )
                    }
                )
            }

            composable<GuardPulseRoute.PairLaptop> {
                PairLaptopScreen(
                    pairRequest = syncState.pairRequest,
                    onPair = onPair,
                    onScanQr = onScanQr,
                    onBack = { navController.popBackStack() }
                )
            }

            composable<GuardPulseRoute.SafetyWebsites> {
                SettingsSubScreenScaffold(
                    title = "Safety & Websites",
                    onBack = { navController.popBackStack() }
                ) { contentModifier ->
                    SafetyWebsitesScreen(
                        selectedDeviceId = selectedDeviceId,
                        flags = effectiveGuardFlags,
                        contentFilter = effectiveContentFilter,
                        customSites = syncState.customSites,
                        customBlockedDomains = effectiveCustomDomains,
                        siteRules = effectiveSiteRules,
                        dnsQueries = syncState.dnsQueries,
                        onSaveFlags = onSaveGuardFlags,
                        onSaveContentFilter = onSaveContentFilter,
                        onSaveCustomSites = onSaveCustomDomains,
                        onSaveSiteRules = onSaveSiteRules,
                        browserProtection = security.browserProtection,
                        controlsEnabled = !controlPending,
                        snackbarHostState = snackbarHostState,
                        showPageTitle = false,
                        modifier = contentModifier
                    )
                }
            }

            composable<GuardPulseRoute.Family> {
                SettingsSubScreenScaffold(
                    title = "Family & Messages",
                    onBack = { navController.popBackStack() }
                ) { contentModifier ->
                    FamilyScreen(
                        selectedDeviceId = selectedDeviceId,
                        messages = syncState.messages,
                        coOwners = syncState.coOwnerEntries,
                        onSendMessage = { text ->
                            selectedDeviceId?.let { id ->
                                onSendMessage(id, text, {}, {})
                            }
                        },
                        onAddCoOwner = { uid, _, _ -> onAddCoOwner(uid) },
                        onRemoveCoOwner = onRemoveCoOwner,
                        isOwner = syncState.isOwner,
                        pending = controlPending,
                        showPageTitle = false,
                        modifier = contentModifier
                    )
                }
            }

            composable<GuardPulseRoute.Diagnostics> {
                SettingsSubScreenScaffold(
                    title = "Diagnostics & Health",
                    onBack = { navController.popBackStack() }
                ) { contentModifier ->
                    DiagnosticsScreen(
                        selectedDeviceId = selectedDeviceId,
                        security = security,
                        syncState = syncState,
                        onReconnect = onReconnect,
                        onRepairControl = onRepairControl,
                        onOpenLaptopSetup = onOpenLaptopSetup,
                        onFetchLogs = onFetchLogs,
                        onCheckUpdate = onCheckUpdate,
                        onCaptureSnapshot = onCaptureSnapshot,
                        onClearSnapshot = onClearSnapshot,
                        snackbarHostState = snackbarHostState,
                        showPageTitle = false,
                        modifier = contentModifier
                    )
                }
            }

            composable<GuardPulseRoute.PinLock> {
                SettingsSubScreenScaffold(
                    title = "PIN & App Lock",
                    onBack = { navController.popBackStack() }
                ) { contentModifier ->
                    PinLockScreen(
                        selectedDeviceId = selectedDeviceId,
                        security = security,
                        onSetPin = onSetPin,
                        showPageTitle = false,
                        modifier = contentModifier
                    )
                }
            }

            composable<GuardPulseRoute.NotificationsGuide> {
                SettingsSubScreenScaffold(
                    title = "Notifications & Battery",
                    onBack = { navController.popBackStack() }
                ) { contentModifier ->
                    NotificationsGuideScreen(
                        selectedDeviceId = selectedDeviceId,
                        pushReady = syncState.pushReady,
                        onMonitorActiveChange = onMonitorActiveChange,
                        onShowPermissionDisclosure = { showPermissionDisclosure = true },
                        onRequestBiometricSkip = onRequestBiometricSkip,
                        showPageTitle = false,
                        modifier = contentModifier
                    )
                }
            }

            composable<GuardPulseRoute.Events> {
                SettingsSubScreenScaffold(
                    title = "Events & Tamper Log",
                    onBack = { navController.popBackStack() }
                ) { contentModifier ->
                    EventsScreen(
                        tamperEvents = tamperEvents,
                        showPageTitle = false,
                        modifier = contentModifier
                    )
                }
            }
        }
    }

    if (showDeviceSwitcher) {
        DeviceSwitcherSheet(
            devices = devices,
            selectedDeviceId = selectedDeviceId,
            serverNow = syncState.serverNow,
            onSelectDevice = onSelectDevice,
            onPairNewLaptop = { navController.navigate(GuardPulseRoute.PairLaptop) },
            onDismiss = { showDeviceSwitcher = false }
        )
    }

    if (showPermissionDisclosure) {
        AlertDialog(
            onDismissRequest = { showPermissionDisclosure = false },
            title = { Text("Permission Disclosure", fontWeight = FontWeight.Bold) },
            text = {
                Text(
                    "GuardPulse Parent uses Notifications (to alert you of unlock and tamper events in real time) and Camera (only when you tap Scan QR Code to pair a laptop). No camera frames or contacts leave your device."
                )
            },
            confirmButton = {
                Button(onClick = { showPermissionDisclosure = false }) {
                    Text("Got it")
                }
            }
        )
    }

    confirmAction?.let { action ->
        ConfirmActionDialog(
            title = action.title,
            message = action.body,
            confirmLabel = action.confirmLabel,
            destructive = action.destructive,
            onDismiss = { confirmAction = null },
            onConfirm = {
                val pending = confirmAction ?: return@ConfirmActionDialog
                confirmAction = null
                pending.onConfirm()
            }
        )
    }
}
