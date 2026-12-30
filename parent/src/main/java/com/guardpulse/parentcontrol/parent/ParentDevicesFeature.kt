package com.guardpulse.parentcontrol.parent

import android.net.Uri
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material.icons.automirrored.rounded.KeyboardArrowRight
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.DeleteOutline
import androidx.compose.material.icons.rounded.ExpandLess
import androidx.compose.material.icons.rounded.ExpandMore
import androidx.compose.material.icons.rounded.HourglassTop
import androidx.compose.material.icons.rounded.Language
import androidx.compose.material.icons.rounded.Laptop
import androidx.compose.material.icons.rounded.LockOpen
import androidx.compose.material.icons.rounded.MoreVert
import androidx.compose.material.icons.rounded.Pause
import androidx.compose.material.icons.rounded.PhotoCamera
import androidx.compose.material.icons.rounded.PlayArrow
import androidx.compose.material.icons.rounded.QrCodeScanner
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material.icons.rounded.SystemUpdate
import androidx.compose.material.icons.rounded.WarningAmber
import androidx.compose.material3.AssistChip
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.components.HealthBadge
import com.guardpulse.parentcontrol.parent.ui.components.HeroStatusCard
import com.guardpulse.parentcontrol.parent.ui.components.LivePulseDot
import com.guardpulse.parentcontrol.parent.ui.components.OtpCodeInput
import com.guardpulse.parentcontrol.parent.ui.components.SectionHeader
import com.guardpulse.parentcontrol.parent.ui.components.ShimmerCard
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.ControlInstantLock
import com.guardpulse.parentcontrol.shared.ControlProtocol
import com.guardpulse.parentcontrol.shared.ControlStrictFocus
import com.guardpulse.parentcontrol.shared.DeviceFreshness
import com.guardpulse.parentcontrol.shared.PolicyConstants

internal data class PairingPayload(
    val deviceId: String?,
    val secret: String?
)

internal fun parsePairingPayload(payload: String): PairingPayload {
    if (payload.isBlank()) return PairingPayload(null, null)
    return runCatching {
        val uri = Uri.parse(payload)
        PairingPayload(
            deviceId = uri.getQueryParameter("deviceId"),
            secret = uri.getQueryParameter("secret")
        )
    }.getOrDefault(PairingPayload(null, null))
}

internal fun preferredDeviceId(
    devices: List<ParentDevice>,
    currentId: String?,
    persistedId: String?
): String? {
    return currentId?.takeIf { id -> devices.any { it.deviceId == id } }
        ?: persistedId?.takeIf { id -> devices.any { it.deviceId == id } }
        ?: devices.singleOrNull()?.deviceId
}

/**
 * Laptop Home dashboard with pending unlock request banner, active laptop hero card,
 * 3-tier offline/removal warning, update banner, quick Pause/Resume control,
 * Safety & Websites 1-tap shortcut, and compact paired laptops list.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun HomeScreen(
    devices: List<ParentDevice>,
    loadingDevices: Boolean,
    selectedDeviceId: String?,
    serverNow: Long,
    strictFocus: ControlStrictFocus,
    instantLock: ControlInstantLock = ControlInstantLock(),
    unlockRequests: List<UnlockRequest>,
    apps: Map<String, ParentApp>,
    appVersion: String?,
    latestLaptopVersion: String?,
    checkingUpdate: Boolean,
    instantLockPending: Boolean,
    pendingUnpairIds: Set<String> = emptySet(),
    onSetInstantLock: (Boolean, Int?) -> Unit,
    onApproveUnlock: (UnlockRequest, String, Long?) -> Unit,
    onDenyUnlock: (UnlockRequest) -> Unit,
    onSelectDevice: (String) -> Unit,
    onRemoveDevice: (String) -> Unit,
    onCheckUpdate: () -> Unit,
    onOpenPairLaptop: () -> Unit,
    onOpenSafetyWebsites: () -> Unit,
    onOpenDiagnostics: () -> Unit = {},
    onRefresh: () -> Unit = {},
    isRefreshing: Boolean = false,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() },
    onError: (String) -> Unit = {}
) {
    val pendingUnlocks = remember(unlockRequests, serverNow) {
        unlockRequests.filter { isPendingUnlock(it, serverNow) }
    }
    val selected = devices.firstOrNull { it.deviceId == selectedDeviceId }
    val currentLaptopVer = selected?.appVersion ?: appVersion
    val updateAvailable = isNewerLaptopVersion(currentLaptopVer, latestLaptopVersion)

    PullToRefreshBox(
        isRefreshing = isRefreshing,
        onRefresh = onRefresh,
        modifier = Modifier.fillMaxSize()
    ) {
        LazyColumn(
            modifier = Modifier.fillMaxSize(),
            verticalArrangement = Arrangement.spacedBy(16.dp),
            contentPadding = PaddingValues(
                start = 16.dp,
                end = 16.dp,
                top = 12.dp,
                bottom = 96.dp
            )
        ) {
            if (pendingUnlocks.isNotEmpty()) {
                item(key = "pending_unlocks") {
                    PendingUnlockRequestsBanner(
                        requests = pendingUnlocks,
                        apps = apps,
                        onApprove = onApproveUnlock,
                        onDeny = onDenyUnlock
                    )
                }
            }

            if (updateAvailable && !latestLaptopVersion.isNullOrBlank()) {
                item(key = "update_banner") {
                    UpdateBannerCard(
                        latestVersion = latestLaptopVersion,
                        currentVersion = currentLaptopVer,
                        checking = checkingUpdate,
                        onCheckUpdate = onCheckUpdate
                    )
                }
            }

            if (selected != null) {
                item(key = "hero_device") {
                    SelectedDeviceBanner(
                        device = selected,
                        serverNow = serverNow,
                        isPendingUnpair = selected.deviceId in pendingUnpairIds ||
                            selected.label.endsWith(" (waiting for laptop)")
                    )
                }
                item(key = "instant_lock") {
                    InstantLockActionCard(
                        instantLock = instantLock,
                        strictFocus = strictFocus,
                        serverNow = serverNow,
                        onToggleLock = onSetInstantLock,
                        pending = instantLockPending,
                        onConfirmAction = onConfirmAction
                    )
                }
                item(key = "quick_actions_row") {
                    QuickActionsRow(
                        instantLockPending = instantLockPending,
                        checkingUpdate = checkingUpdate,
                        onPause30m = {
                            onConfirmAction(
                                "Pause laptop for 30 minutes?",
                                "The laptop will be locked immediately for 30 minutes until you resume or time expires.",
                                "Pause 30m",
                                true
                            ) { onSetInstantLock(true, 30) }
                        },
                        onOpenWebSites = onOpenSafetyWebsites,
                        onOpenSnapshot = onOpenDiagnostics,
                        onCheckUpdate = onCheckUpdate
                    )
                }
                item(key = "safety_websites_shortcut") {
                    SafetyWebsitesShortcutCard(onClick = onOpenSafetyWebsites)
                }
            } else if (loadingDevices) {
                item(key = "loading_hero") {
                    ShimmerCard(height = 148.dp)
                }
            } else {
                item(key = "empty_home") {
                    EmptyHomeCard(onPairLaptop = onOpenPairLaptop)
                }
            }

            if (devices.isNotEmpty()) {
                val activeCount = devices.count {
                    ControlProtocol.freshness(it.online, it.lastSeen, serverNow) == DeviceFreshness.LIVE
                }
                item(key = "devices_header") {
                    SectionHeader(
                        title = "Paired Laptops ($activeCount online)",
                        actionLabel = "+ Pair",
                        onAction = onOpenPairLaptop
                    )
                }
                items(devices, key = { it.deviceId }) { device ->
                    CompactDeviceRowCard(
                        device = device,
                        selected = device.deviceId == selectedDeviceId,
                        serverNow = serverNow,
                        isPendingUnpair = device.deviceId in pendingUnpairIds ||
                            device.label.endsWith(" (waiting for laptop)"),
                        onSelectDevice = onSelectDevice,
                        onRemoveDevice = onRemoveDevice
                    )
                }
            }
        }
    }
}

@Composable
private fun QuickActionsRow(
    instantLockPending: Boolean,
    checkingUpdate: Boolean,
    onPause30m: () -> Unit,
    onOpenWebSites: () -> Unit,
    onOpenSnapshot: () -> Unit,
    onCheckUpdate: () -> Unit
) {
    LazyRow(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        item(key = "qa_pause") {
            AssistChip(
                enabled = !instantLockPending,
                onClick = onPause30m,
                label = { Text("Pause 30m") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Rounded.Pause,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
        }
        item(key = "qa_web") {
            AssistChip(
                onClick = onOpenWebSites,
                label = { Text("Web & Sites") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Rounded.Language,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
        }
        item(key = "qa_snapshot") {
            AssistChip(
                onClick = onOpenSnapshot,
                label = { Text("Snapshot") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Rounded.PhotoCamera,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
        }
        item(key = "qa_update") {
            AssistChip(
                enabled = !checkingUpdate,
                onClick = onCheckUpdate,
                label = { Text(if (checkingUpdate) "Checking…" else "Check Update") },
                leadingIcon = {
                    Icon(
                        imageVector = Icons.Rounded.SystemUpdate,
                        contentDescription = null,
                        modifier = Modifier.size(18.dp)
                    )
                }
            )
        }
    }
}

@Composable
private fun SafetyWebsitesShortcutCard(onClick: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    TonalSurfaceCard(
        containerColor = scheme.surfaceContainerLow,
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        onClick = onClick
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(40.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(scheme.secondaryContainer),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.Language,
                    contentDescription = null,
                    tint = scheme.onSecondaryContainer,
                    modifier = Modifier.size(22.dp)
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Safety & Websites",
                    style = MaterialTheme.typography.titleSmall,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "Block custom sites, filters, and SafeSearch in 1 tap.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Icon(
                imageVector = Icons.AutoMirrored.Rounded.KeyboardArrowRight,
                contentDescription = "Open Safety & Websites",
                tint = scheme.onSurfaceVariant
            )
        }
    }
}

@Composable
private fun PendingUnlockRequestsBanner(
    requests: List<UnlockRequest>,
    apps: Map<String, ParentApp>,
    onApprove: (UnlockRequest, String, Long?) -> Unit,
    onDeny: (UnlockRequest) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors

    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = MaterialTheme.shapes.large,
        color = extended.warningContainer
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Icon(
                    imageVector = Icons.Rounded.LockOpen,
                    contentDescription = null,
                    tint = extended.onWarningContainer
                )
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = if (requests.size == 1) {
                            "1 Pending Unlock Request"
                        } else {
                            "${requests.size} Pending Unlock Requests"
                        },
                        style = MaterialTheme.typography.titleMedium,
                        color = extended.onWarningContainer,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        text = "Approve a temporary unlock or deny right from Home.",
                        style = MaterialTheme.typography.bodySmall,
                        color = extended.onWarningContainer.copy(alpha = 0.85f)
                    )
                }
            }

            requests.forEachIndexed { index, request ->
                val appLabel = apps[request.packageName]?.label
                    ?.takeIf { it.isNotBlank() }
                    ?: request.packageName.ifBlank { "App" }

                Column(
                    modifier = Modifier.fillMaxWidth(),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Text(
                        text = if (request.reason.isNotBlank()) {
                            "$appLabel — ${request.reason}"
                        } else {
                            appLabel
                        },
                        style = MaterialTheme.typography.bodyMedium,
                        color = extended.onWarningContainer,
                        fontWeight = FontWeight.SemiBold,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis
                    )
                    @OptIn(ExperimentalLayoutApi::class)
                    FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Button(
                            onClick = {
                                onApprove(
                                    request,
                                    PolicyConstants.UNLOCK_APPROVAL_TIMED,
                                    PolicyConstants.UNLOCK_15_MINUTES_MS
                                )
                            },
                            shape = RoundedCornerShape(12.dp),
                            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp)
                        ) {
                            Text("Approve 15m")
                        }
                        FilledTonalButton(
                            onClick = {
                                onApprove(
                                    request,
                                    PolicyConstants.UNLOCK_APPROVAL_TIMED,
                                    PolicyConstants.UNLOCK_30_MINUTES_MS
                                )
                            },
                            shape = RoundedCornerShape(12.dp),
                            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp)
                        ) {
                            Text("30m")
                        }
                        OutlinedButton(
                            onClick = { onDeny(request) },
                            shape = RoundedCornerShape(12.dp),
                            colors = ButtonDefaults.outlinedButtonColors(
                                contentColor = scheme.error
                            ),
                            contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp)
                        ) {
                            Text("Deny")
                        }
                    }
                }
                if (index < requests.lastIndex) {
                    HorizontalDivider(
                        color = extended.onWarningContainer.copy(alpha = 0.2f)
                    )
                }
            }
        }
    }
}

@Composable
private fun EmptyHomeCard(onPairLaptop: () -> Unit) {
    val scheme = MaterialTheme.colorScheme
    HeroStatusCard(
        containerColor = scheme.primaryContainer,
        contentColor = scheme.onPrimaryContainer
    ) {
        Icon(
            imageVector = Icons.Rounded.Laptop,
            contentDescription = null,
            modifier = Modifier.size(40.dp)
        )
        Spacer(Modifier.height(12.dp))
        Text(
            text = "No laptops paired yet",
            style = MaterialTheme.typography.headlineSmall,
            fontWeight = FontWeight.Bold
        )
        Text(
            text = "Pair your Windows laptop in under a minute to manage apps, websites, limits, and bedtime schedules.",
            style = MaterialTheme.typography.bodyMedium,
            color = scheme.onPrimaryContainer.copy(alpha = 0.85f),
            modifier = Modifier.padding(top = 6.dp, bottom = 16.dp)
        )
        Button(
            onClick = onPairLaptop,
            shape = RoundedCornerShape(14.dp)
        ) {
            Icon(imageVector = Icons.Rounded.Add, contentDescription = null)
            Spacer(Modifier.width(8.dp))
            Text("Pair Your First Laptop")
        }
    }
}

/**
 * Dedicated full-screen 3-step laptop pairing flow with QR hero action and expandable manual entry.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun PairLaptopScreen(
    pairRequest: PairRequestState?,
    onPair: (String, String, String) -> Unit,
    onScanQr: () -> Unit,
    onBack: () -> Unit
) {
    var manualExpanded by remember { mutableStateOf(false) }
    var payload by remember { mutableStateOf("") }
    var deviceId by remember { mutableStateOf("") }
    var code by remember { mutableStateOf("") }
    val scheme = MaterialTheme.colorScheme

    Scaffold(
        containerColor = scheme.surface,
        topBar = {
            TopAppBar(
                title = { Text("Pair New Laptop") },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Rounded.ArrowBack,
                            contentDescription = "Back"
                        )
                    }
                },
                colors = TopAppBarDefaults.topAppBarColors(
                    containerColor = scheme.surface
                )
            )
        }
    ) { padding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(padding)
                .imePadding()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 12.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            HeroStatusCard(
                containerColor = scheme.primaryContainer,
                contentColor = scheme.onPrimaryContainer
            ) {
                Icon(
                    imageVector = Icons.Rounded.QrCodeScanner,
                    contentDescription = null,
                    modifier = Modifier.size(36.dp)
                )
                Spacer(Modifier.height(10.dp))
                Text(
                    text = "Link your laptop in seconds",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = "Point your phone camera at the pairing QR code shown by the GuardPulse Laptop Device Service.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onPrimaryContainer.copy(alpha = 0.85f),
                    modifier = Modifier.padding(top = 4.dp, bottom = 16.dp)
                )
                Button(
                    onClick = onScanQr,
                    shape = RoundedCornerShape(14.dp),
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(52.dp)
                ) {
                    Icon(imageVector = Icons.Rounded.QrCodeScanner, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text("Scan QR Code")
                }
            }

            pairRequest?.let { request ->
                val tone = when (request.status) {
                    PolicyConstants.PAIR_ACCEPTED -> StatusTone.SUCCESS
                    PolicyConstants.PAIR_PENDING -> StatusTone.INFO
                    else -> StatusTone.ERROR
                }
                TonalSurfaceCard {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        StatusPill(label = "Pairing ${request.status}", tone = tone)
                        if (request.status == PolicyConstants.PAIR_PENDING) {
                            CircularProgressIndicator(
                                modifier = Modifier.size(16.dp),
                                strokeWidth = 2.dp
                            )
                        }
                    }
                }
            }

            TonalSurfaceCard {
                Text(
                    text = "How to pair",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.Bold
                )
                Spacer(Modifier.height(12.dp))
                PairingStepRow(
                    step = "1",
                    title = "Open GuardPulse on your laptop",
                    detail = "Launch the setup window from the tray icon to display your pairing QR code and 6-digit code."
                )
                Spacer(Modifier.height(10.dp))
                PairingStepRow(
                    step = "2",
                    title = "Scan the QR code",
                    detail = "Tap Scan QR Code above to pair automatically without typing."
                )
                Spacer(Modifier.height(10.dp))
                PairingStepRow(
                    step = "3",
                    title = "Wait for confirmation",
                    detail = "Your laptop will appear on Home once pairing is accepted."
                )
            }

            TonalSurfaceCard {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clickable { manualExpanded = !manualExpanded },
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Enter code manually",
                            style = MaterialTheme.typography.titleMedium,
                            color = scheme.onSurface,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = "Use the Device ID and 6-digit code shown on the laptop.",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant
                        )
                    }
                    Icon(
                        imageVector = if (manualExpanded) {
                            Icons.Rounded.ExpandLess
                        } else {
                            Icons.Rounded.ExpandMore
                        },
                        contentDescription = if (manualExpanded) "Collapse" else "Expand",
                        tint = scheme.onSurfaceVariant
                    )
                }

                AnimatedVisibility(visible = manualExpanded) {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 16.dp),
                        verticalArrangement = Arrangement.spacedBy(12.dp)
                    ) {
                        GuardTextField(
                            value = payload,
                            onValueChange = { payload = it },
                            label = "QR payload (optional)",
                            placeholder = "guardpulse://pair?deviceId=..."
                        )
                        GuardTextField(
                            value = deviceId,
                            onValueChange = { deviceId = it },
                            label = "Device ID",
                            placeholder = "e.g. LAPTOP-9A8B7C"
                        )
                        Text(
                            text = "6-Digit Code",
                            style = MaterialTheme.typography.labelLarge,
                            color = scheme.onSurfaceVariant
                        )
                        OtpCodeInput(
                            value = code,
                            onValueChange = { code = it },
                            onComplete = null
                        )
                        Spacer(Modifier.height(4.dp))
                        Button(
                            onClick = { onPair(payload, deviceId, code) },
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(50.dp)
                        ) {
                            Text("Connect Manually")
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun PairingStepRow(
    step: String,
    title: String,
    detail: String
) {
    val scheme = MaterialTheme.colorScheme
    Row(
        modifier = Modifier.fillMaxWidth(),
        verticalAlignment = Alignment.Top,
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Box(
            modifier = Modifier
                .size(28.dp)
                .clip(CircleShape)
                .background(scheme.secondaryContainer),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = step,
                style = MaterialTheme.typography.labelLarge,
                color = scheme.onSecondaryContainer,
                fontWeight = FontWeight.Bold
            )
        }
        Column(modifier = Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.bodyMedium,
                color = scheme.onSurface,
                fontWeight = FontWeight.SemiBold
            )
            Text(
                text = detail,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant
            )
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun InstantLockActionCard(
    instantLock: ControlInstantLock = ControlInstantLock(),
    strictFocus: ControlStrictFocus = ControlStrictFocus(),
    serverNow: Long,
    onToggleLock: (Boolean, Int?) -> Unit,
    pending: Boolean = false,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() }
) {
    val active = instantLock.enabled && (instantLock.until == 0L || instantLock.until > serverNow)
    val strictFocusActive = strictFocus.enabled && (strictFocus.until == 0L || strictFocus.until > serverNow)
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors

    TonalSurfaceCard(
        containerColor = if (active) scheme.errorContainer.copy(alpha = 0.55f) else scheme.surfaceContainerLow
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier
                    .weight(1f)
                    .padding(end = 10.dp)
            ) {
                Text(
                    text = if (active) "Laptop Paused" else "Pause Laptop",
                    style = MaterialTheme.typography.titleMedium,
                    color = if (active) scheme.error else scheme.onSurface,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = if (active) {
                        if (instantLock.until > 0L) "Paused until ${formatTimestamp(instantLock.until)}"
                        else "Instant pause is active until you resume."
                    } else if (strictFocusActive) {
                        "Strict Focus (no-PIN challenge) is currently active."
                    } else {
                        "Pause the laptop immediately (unlockable anytime with parent PIN or Resume)."
                    },
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            if (pending) {
                CircularProgressIndicator(
                    modifier = Modifier.size(20.dp),
                    strokeWidth = 2.dp
                )
            }
        }

        Spacer(Modifier.height(14.dp))

        Button(
            enabled = !pending,
            onClick = {
                if (active) {
                    onToggleLock(false, null)
                } else {
                    onConfirmAction(
                        "Pause laptop indefinitely?",
                        "Instant lock will stay active until you resume the laptop.",
                        "Pause Now",
                        true
                    ) { onToggleLock(true, null) }
                }
            },
            colors = ButtonDefaults.buttonColors(
                containerColor = if (active) extended.success else scheme.error,
                contentColor = if (active) extended.onSuccess else scheme.onError
            ),
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier
                .fillMaxWidth()
                .heightIn(min = 50.dp)
        ) {
            Icon(
                imageVector = if (active) Icons.Rounded.PlayArrow else Icons.Rounded.Pause,
                contentDescription = null
            )
            Spacer(Modifier.width(8.dp))
            Text(if (active) "Resume Laptop" else "Pause Laptop Now")
        }

        if (!active) {
            Spacer(Modifier.height(10.dp))
            FlowRow(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                FilterChip(
                    selected = false,
                    enabled = !pending,
                    onClick = { onToggleLock(true, 30) },
                    label = { Text("30m") }
                )
                FilterChip(
                    selected = false,
                    enabled = !pending,
                    onClick = { onToggleLock(true, 60) },
                    label = { Text("1h") }
                )
                FilterChip(
                    selected = false,
                    enabled = !pending,
                    onClick = { onToggleLock(true, 120) },
                    label = { Text("2h") }
                )
                FilterChip(
                    selected = false,
                    enabled = !pending,
                    onClick = {
                        onConfirmAction(
                            "Pause laptop indefinitely?",
                            "Instant lock will stay active until you resume the laptop.",
                            "Pause Indefinitely",
                            true
                        ) { onToggleLock(true, null) }
                    },
                    label = { Text("Until I resume") }
                )
            }
        }
    }
}

@Composable
internal fun UpdateBannerCard(
    latestVersion: String,
    currentVersion: String?,
    checking: Boolean,
    onCheckUpdate: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors

    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = MaterialTheme.shapes.large,
        color = extended.infoContainer
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp, vertical = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Icon(
                imageVector = Icons.Rounded.SystemUpdate,
                contentDescription = null,
                tint = extended.info
            )
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Update Laptop Now (v$latestVersion)",
                    style = MaterialTheme.typography.titleSmall,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = if (!currentVersion.isNullOrBlank()) {
                        "Laptop is running v$currentVersion. Tap to trigger an update."
                    } else {
                        "A newer laptop agent version is available."
                    },
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            Button(
                enabled = !checking,
                onClick = onCheckUpdate,
                shape = RoundedCornerShape(12.dp)
            ) {
                Text(if (checking) "Checking..." else "Update")
            }
        }
    }
}

private enum class OfflineBannerKind { NONE, PIN_STOPPED, STALE, POSSIBLE_REMOVAL }

private fun classifyOfflineBanner(device: ParentDevice, serverNow: Long): Pair<OfflineBannerKind, String> {
    val lastSeen = device.lastSeen
    if (device.online || lastSeen == null) return OfflineBannerKind.NONE to ""
    val stoppedUnexpectedly = device.stoppedBy != null && device.stoppedBy != "parentPin"
    return when {
        device.stoppedBy == "parentPin" ->
            OfflineBannerKind.PIN_STOPPED to "Removed with parent PIN — ${formatTimestamp(lastSeen)}"
        stoppedUnexpectedly ->
            OfflineBannerKind.POSSIBLE_REMOVAL to "POSSIBLE REMOVAL — protection was stopped (${device.stoppedBy})"
        serverNow - lastSeen > 24 * 60 * 60 * 1000L ->
            OfflineBannerKind.STALE to "Offline for over 24 hours — last seen ${formatTimestamp(lastSeen)}"
        else ->
            OfflineBannerKind.NONE to ""
    }
}

@Composable
private fun OfflineWarningBanner(
    kind: OfflineBannerKind,
    text: String,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    val (bg, fg, icon) = when (kind) {
        OfflineBannerKind.POSSIBLE_REMOVAL -> Triple(scheme.error, scheme.onError, Icons.Rounded.WarningAmber)
        OfflineBannerKind.STALE -> Triple(extended.warningContainer, extended.onWarningContainer, Icons.Rounded.WarningAmber)
        OfflineBannerKind.PIN_STOPPED -> Triple(scheme.surfaceContainerHighest, scheme.onSurfaceVariant, Icons.Rounded.Shield)
        OfflineBannerKind.NONE -> return
    }
    Surface(
        color = bg,
        contentColor = fg,
        shape = RoundedCornerShape(10.dp),
        modifier = modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Icon(imageVector = icon, contentDescription = null, modifier = Modifier.size(16.dp))
            Text(
                text = text,
                style = MaterialTheme.typography.labelMedium,
                fontWeight = if (kind == OfflineBannerKind.POSSIBLE_REMOVAL) FontWeight.Bold else FontWeight.Medium
            )
        }
    }
}

@Composable
internal fun SelectedDeviceBanner(
    device: ParentDevice,
    serverNow: Long,
    isPendingUnpair: Boolean = false
) {
    val freshness = ControlProtocol.freshness(device.online, device.lastSeen, serverNow)
    val scheme = MaterialTheme.colorScheme
    val tone = when (freshness) {
        DeviceFreshness.LIVE -> StatusTone.SUCCESS
        DeviceFreshness.DELAYED -> StatusTone.WARNING
        DeviceFreshness.OFFLINE -> StatusTone.NEUTRAL
    }
    val statusText = when (freshness) {
        DeviceFreshness.LIVE -> "Online"
        DeviceFreshness.DELAYED -> "Delayed"
        DeviceFreshness.OFFLINE -> "Offline"
    }
    val (offlineKind, offlineText) = classifyOfflineBanner(device, serverNow)

    HeroStatusCard(
        containerColor = scheme.primaryContainer,
        contentColor = scheme.onPrimaryContainer
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Top
        ) {
            Row(
                modifier = Modifier.weight(1f),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(44.dp)
                        .clip(RoundedCornerShape(14.dp))
                        .background(scheme.primary.copy(alpha = 0.14f)),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Laptop,
                        contentDescription = null,
                        tint = scheme.primary
                    )
                }
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = device.label.removeSuffix(" (waiting for laptop)"),
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = "Last seen ${formatAge(device.lastSeen, serverNow)}",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onPrimaryContainer.copy(alpha = 0.8f)
                    )
                }
            }
            Spacer(Modifier.width(8.dp))
            StatusPill(
                label = statusText,
                tone = tone,
                pulsing = freshness == DeviceFreshness.LIVE
            )
        }

        Spacer(Modifier.height(14.dp))

        Row(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            HealthBadge(
                label = if (device.protectionHealthy) "Protection healthy" else "Needs setup",
                healthy = device.protectionHealthy,
                warning = !device.protectionHealthy
            )
            StatusPill(
                label = device.enforcementMode.replaceFirstChar { it.uppercase() },
                tone = if (device.enforcementMode != PolicyConstants.ENFORCEMENT_UNPROTECTED) {
                    StatusTone.INFO
                } else {
                    StatusTone.WARNING
                },
                showDot = false
            )
        }

        if (isPendingUnpair) {
            Spacer(Modifier.height(10.dp))
            Surface(
                color = scheme.surface.copy(alpha = 0.7f),
                contentColor = scheme.onSurface,
                shape = RoundedCornerShape(10.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(
                        imageVector = Icons.Rounded.HourglassTop,
                        contentDescription = null,
                        modifier = Modifier.size(16.dp)
                    )
                    Text(
                        text = "Removal pending — waiting for laptop to confirm.",
                        style = MaterialTheme.typography.labelMedium
                    )
                }
            }
        }

        if (offlineKind != OfflineBannerKind.NONE) {
            Spacer(Modifier.height(10.dp))
            OfflineWarningBanner(kind = offlineKind, text = offlineText)
        }
    }
}

@Composable
private fun CompactDeviceRowCard(
    device: ParentDevice,
    selected: Boolean,
    serverNow: Long,
    isPendingUnpair: Boolean,
    onSelectDevice: (String) -> Unit,
    onRemoveDevice: (String) -> Unit
) {
    val freshness = ControlProtocol.freshness(device.online, device.lastSeen, serverNow)
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    var menuExpanded by remember { mutableStateOf(false) }

    val statusColor = when (freshness) {
        DeviceFreshness.LIVE -> extended.success
        DeviceFreshness.DELAYED -> extended.warning
        DeviceFreshness.OFFLINE -> scheme.outline
    }
    val (offlineKind, offlineText) = classifyOfflineBanner(device, serverNow)

    TonalSurfaceCard(
        containerColor = if (selected) {
            scheme.secondaryContainer.copy(alpha = 0.45f)
        } else {
            scheme.surfaceContainerLow
        },
        border = null,
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        onClick = { onSelectDevice(device.deviceId) }
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(44.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(
                        if (selected) scheme.primaryContainer else scheme.surfaceContainerHigh
                    ),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.Laptop,
                    contentDescription = null,
                    tint = if (selected) scheme.onPrimaryContainer else scheme.onSurfaceVariant
                )
            }
            Spacer(Modifier.width(12.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = device.label.removeSuffix(" (waiting for laptop)"),
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    if (freshness == DeviceFreshness.LIVE) {
                        LivePulseDot(color = statusColor, size = 7.dp)
                    } else {
                        Box(
                            modifier = Modifier
                                .size(7.dp)
                                .clip(CircleShape)
                                .background(statusColor)
                        )
                    }
                    Text(
                        text = buildString {
                            append(formatAge(device.lastSeen, serverNow))
                            append(" · ")
                            append(if (device.protectionHealthy) "Healthy" else "Needs setup")
                            if (isPendingUnpair) append(" · waiting for laptop")
                        },
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
            if (selected) {
                Icon(
                    imageVector = Icons.Rounded.CheckCircle,
                    contentDescription = "Active laptop",
                    tint = scheme.primary,
                    modifier = Modifier.padding(end = 4.dp)
                )
            }
            Box {
                IconButton(onClick = { menuExpanded = true }) {
                    Icon(
                        imageVector = Icons.Rounded.MoreVert,
                        contentDescription = "Device actions",
                        tint = scheme.onSurfaceVariant
                    )
                }
                DropdownMenu(
                    expanded = menuExpanded,
                    onDismissRequest = { menuExpanded = false }
                ) {
                    if (!selected) {
                        DropdownMenuItem(
                            text = { Text("Set as active") },
                            leadingIcon = {
                                Icon(Icons.Rounded.CheckCircle, contentDescription = null)
                            },
                            onClick = {
                                menuExpanded = false
                                onSelectDevice(device.deviceId)
                            }
                        )
                    }
                    DropdownMenuItem(
                        text = { Text("Remove Laptop", color = scheme.error) },
                        leadingIcon = {
                            Icon(
                                Icons.Rounded.DeleteOutline,
                                contentDescription = null,
                                tint = scheme.error
                            )
                        },
                        onClick = {
                            menuExpanded = false
                            onRemoveDevice(device.deviceId)
                        }
                    )
                }
            }
        }

        if (offlineKind != OfflineBannerKind.NONE) {
            Spacer(Modifier.height(10.dp))
            OfflineWarningBanner(kind = offlineKind, text = offlineText)
        }
    }
}

/**
 * Legacy-compatible DeviceCard kept for existing callers and tests.
 */
@Composable
internal fun DeviceCard(
    device: ParentDevice,
    selected: Boolean,
    serverNow: Long,
    onSelectDevice: (String) -> Unit,
    onRemoveDevice: (String) -> Unit
) {
    CompactDeviceRowCard(
        device = device,
        selected = selected,
        serverNow = serverNow,
        isPendingUnpair = device.label.endsWith(" (waiting for laptop)"),
        onSelectDevice = onSelectDevice,
        onRemoveDevice = onRemoveDevice
    )
}
