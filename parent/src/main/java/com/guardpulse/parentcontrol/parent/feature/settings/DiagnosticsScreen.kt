package com.guardpulse.parentcontrol.parent.feature.settings

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.graphics.BitmapFactory
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.ContentCopy
import androidx.compose.material.icons.outlined.Laptop
import androidx.compose.material.icons.outlined.Refresh
import androidx.compose.material.icons.outlined.Share
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ControlAvailability
import com.guardpulse.parentcontrol.parent.E2eeCrypto
import com.guardpulse.parentcontrol.parent.HardeningReportState
import com.guardpulse.parentcontrol.parent.ParentSyncStatus
import com.guardpulse.parentcontrol.parent.ParentSyncUiState
import com.guardpulse.parentcontrol.parent.ScreenSnapshotState
import com.guardpulse.parentcontrol.parent.SecurityRuntime
import com.guardpulse.parentcontrol.parent.computePipelineLatencyMs
import com.guardpulse.parentcontrol.parent.deriveSyncStatus
import com.guardpulse.parentcontrol.parent.formatTimestamp
import com.guardpulse.parentcontrol.parent.isNewerLaptopVersion
import com.guardpulse.parentcontrol.parent.rememberServerTickingNow
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.HealthBadge
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.SyncStatusBanner
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.BrowserProtectionInfo
import com.guardpulse.parentcontrol.shared.ControlProtocol
import com.guardpulse.parentcontrol.shared.DeviceFreshness
import com.guardpulse.parentcontrol.shared.PinHasher
import com.guardpulse.parentcontrol.shared.PolicyConstants
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

private const val FETCH_LOGS_TIMEOUT_MS = 15_000L

/**
 * Diagnostics & Health screen for Laptop: Sync Status banner (all distinct
 * offline/queued/sending/waiting/applied/delayed/failed/update-required states),
 * Protection Health with OTA update controls, Synchronization Details,
 * [HardeningScorecardSection], opt-in [ScreenSnapshotCard] (with E2EE decoding),
 * Laptop Setup Access, and a scrollable/copyable remote log viewer with 15s timeout.
 */
@Composable
fun DiagnosticsScreen(
    selectedDeviceId: String?,
    security: SecurityRuntime,
    syncState: ParentSyncUiState,
    onReconnect: () -> Unit,
    onRepairControl: () -> Unit,
    onOpenLaptopSetup: () -> Unit,
    onFetchLogs: () -> Unit,
    onCheckUpdate: () -> Unit = {},
    onCaptureSnapshot: () -> Unit = {},
    onClearSnapshot: () -> Unit = {},
    snackbarHostState: SnackbarHostState? = null,
    modifier: Modifier = Modifier,
    showPageTitle: Boolean = true
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors

    var fetchingLogs by remember(selectedDeviceId) { mutableStateOf(false) }
    var fetchTimedOut by remember(selectedDeviceId) { mutableStateOf(false) }
    var showRepairConfirm by remember(selectedDeviceId) { mutableStateOf(false) }
    var showSetupConfirm by remember(selectedDeviceId) { mutableStateOf(false) }

    val latestLogTimestamp = syncState.diagnosticsUpdatedAt
        ?: syncState.diagnosticLogs.mapNotNull { it.timestamp }.maxOrNull()
    var logBaselineTimestamp by remember(selectedDeviceId) { mutableStateOf<Long?>(null) }

    LaunchedEffect(latestLogTimestamp, fetchingLogs) {
        if (fetchingLogs && latestLogTimestamp != null && latestLogTimestamp != logBaselineTimestamp) {
            fetchingLogs = false
            fetchTimedOut = false
        }
    }

    LaunchedEffect(fetchingLogs) {
        if (fetchingLogs) {
            delay(FETCH_LOGS_TIMEOUT_MS)
            if (fetchingLogs) {
                fetchingLogs = false
                fetchTimedOut = true
            }
        }
    }

    val tickingNow = rememberServerTickingNow(syncState.serverNow)
    val selectedDevice = syncState.devices.firstOrNull { it.deviceId == selectedDeviceId }
    val protocolReady = syncState.syncRuntime.protocolVersion >= PolicyConstants.SYNC_PROTOCOL_VERSION
    val laptopConnected = if (protocolReady) syncState.syncRuntime.connected else selectedDevice?.online == true
    val freshness = ControlProtocol.freshness(laptopConnected, selectedDevice?.lastSeen, tickingNow)
    val syncStatus = deriveSyncStatus(
        phoneConnected = syncState.phoneConnected,
        controlAvailability = syncState.controlAvailability,
        protocolVersion = syncState.syncRuntime.protocolVersion,
        desired = syncState.desiredRevision,
        applied = syncState.appliedRevision,
        freshness = freshness
    )

    val hasPendingWrite = syncState.desiredRevision?.revisionId != null &&
        syncState.appliedRevision.revisionId != syncState.desiredRevision.revisionId

    val (syncText, syncTone, isSyncing) = when {
        !syncState.phoneConnected && hasPendingWrite -> Triple(
            "Phone offline — changes queued locally",
            StatusTone.WARNING,
            false
        )
        !syncState.phoneConnected -> Triple(
            "Phone offline",
            StatusTone.ERROR,
            false
        )
        syncStatus == ParentSyncStatus.SENDING -> Triple(
            "Sending changes to laptop…",
            StatusTone.INFO,
            true
        )
        syncStatus == ParentSyncStatus.WAITING_FOR_TV -> Triple(
            "Waiting for laptop acknowledgement…",
            StatusTone.INFO,
            true
        )
        syncStatus == ParentSyncStatus.APPLIED -> Triple(
            "All changes applied on laptop",
            StatusTone.SUCCESS,
            false
        )
        syncStatus == ParentSyncStatus.DELAYED -> Triple(
            "Laptop connection delayed",
            StatusTone.WARNING,
            false
        )
        syncStatus == ParentSyncStatus.OFFLINE_PENDING -> Triple(
            "Laptop offline — change pending",
            StatusTone.WARNING,
            false
        )
        syncStatus == ParentSyncStatus.FAILED -> Triple(
            "Laptop rejected latest change",
            StatusTone.ERROR,
            false
        )
        syncStatus == ParentSyncStatus.TV_UPDATE_REQUIRED -> Triple(
            "Laptop update required for sync v2",
            StatusTone.ERROR,
            false
        )
        freshness == DeviceFreshness.LIVE -> Triple(
            "Synchronized",
            StatusTone.SUCCESS,
            false
        )
        freshness == DeviceFreshness.DELAYED -> Triple(
            "Laptop connection delayed",
            StatusTone.WARNING,
            false
        )
        else -> Triple(
            "Laptop offline",
            StatusTone.ERROR,
            false
        )
    }

    val combinedLogsText = remember(syncState.diagnosticsLogs, syncState.diagnosticLogs) {
        when {
            !syncState.diagnosticsLogs.isNullOrBlank() -> syncState.diagnosticsLogs
            syncState.diagnosticLogs.isNotEmpty() -> syncState.diagnosticLogs.take(100).joinToString("\n") { entry ->
                val prefix = if (entry.tag.isNotBlank()) "[${entry.level}] ${entry.tag}: " else "[${entry.level}] "
                prefix + entry.message
            }
            else -> ""
        }
    }

    val currentVer = syncState.appVersion
    val latestVer = syncState.latestLaptopVersion
    val updateAvailable = isNewerLaptopVersion(currentVer, latestVer)

    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(
            start = 16.dp,
            top = if (showPageTitle) 16.dp else 8.dp,
            end = 16.dp,
            bottom = 16.dp
        ),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                if (showPageTitle) {
                    Text(
                        text = "Diagnostics & Health",
                        style = MaterialTheme.typography.headlineSmall,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(
                    text = "Inspect laptop protection layers, sync health, hardening, snapshot, and logs.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        if (selectedDeviceId == null) {
            item {
                TonalSurfaceCard {
                    Text("No laptop selected", style = MaterialTheme.typography.titleMedium, color = scheme.onSurface)
                    Text(
                        text = "Select or pair a laptop to view diagnostics.",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }
            }
            return@LazyColumn
        }

        item {
            SyncStatusBanner(
                message = syncText,
                tone = syncTone,
                syncing = isSyncing,
                actionLabel = "Reconnect",
                onAction = onReconnect
            )
        }

        item {
            TonalSurfaceCard {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Protection Health",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.SemiBold
                    )
                    HealthBadge(
                        label = if (security.protectionHealthy) "Healthy" else "Needs setup",
                        healthy = security.protectionHealthy,
                        warning = !security.protectionHealthy
                    )
                }
                Spacer(Modifier.size(8.dp))
                DiagnosticRow("Laptop Version", currentVer?.let { "v${it.removePrefix("v")}" } ?: "Unknown", !currentVer.isNullOrBlank())
                DiagnosticRow(
                    "Latest Version",
                    latestVer?.let { "v${it.removePrefix("v")}" } ?: "Up to date",
                    !updateAvailable
                )
                DiagnosticRow("Enforcement Mode", security.enforcementMode, security.enforcementMode != PolicyConstants.ENFORCEMENT_UNPROTECTED)
                val isWindowsLaptop = syncState.devices
                    .firstOrNull { it.deviceId == selectedDeviceId }
                    ?.platform != PolicyConstants.PLATFORM_ANDROID_TV
                if (!isWindowsLaptop) {
                    DiagnosticRow(
                        if (security.deviceAdminSetupAvailable) "Device Admin" else "Device Admin unavailable",
                        if (security.deviceAdmin) "Active" else if (!security.deviceAdminSetupAvailable) "Unavailable" else "Needs setup",
                        security.deviceAdmin || !security.deviceAdminSetupAvailable
                    )
                    DiagnosticRow("Accessibility", if (security.accessibility) "Active" else "Needs action", security.accessibility)
                    DiagnosticRow("Usage Access", if (security.usageAccess) "Active" else "Needs action", security.usageAccess)
                    DiagnosticRow(
                        "Background Access",
                        if (security.backgroundUnrestricted) "Unrestricted" else "Battery restricted",
                        security.backgroundUnrestricted
                    )
                }
                DiagnosticRow(
                    "Browser Extension",
                    when (security.browserExtensionConnected) {
                        true -> "Connected"
                        false -> "Disconnected"
                        null -> "Not Installed"
                    },
                    security.browserExtensionConnected == true
                )
                Spacer(Modifier.size(6.dp))
                Text(
                    text = "Browser Protection",
                    style = MaterialTheme.typography.labelMedium,
                    color = scheme.onSurfaceVariant,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(top = 4.dp, bottom = 4.dp)
                )
                PolicyConstants.supportedBrowserKeys.forEach { browserKey ->
                    val info = security.browserProtection[browserKey]
                    val (badgeLabel, tone) = browserProtectionBadge(info)
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 3.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text(
                                text = browserDisplayName(browserKey),
                                style = MaterialTheme.typography.bodySmall,
                                color = scheme.onSurface,
                                fontWeight = FontWeight.Medium
                            )
                            info?.lastAckRevision?.takeIf { it.isNotBlank() }?.let { rev ->
                                Text(
                                    text = "Ack: ${rev.take(12)}",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = scheme.onSurfaceVariant
                                )
                            }
                        }
                        StatusPill(
                            label = badgeLabel,
                            tone = tone,
                            pulsing = false
                        )
                    }
                }
                Spacer(Modifier.size(4.dp))
                DiagnosticRow("Network Filter", "Not required for app locks", true)
                DiagnosticRow("PIN", if (security.pinConfigured) "Configured" else "Missing", security.pinConfigured)
                if (security.pinConfigured && security.pinHashVersion in 1 until PinHasher.CURRENT_VERSION) {
                    Text(
                        text = "PIN security upgrade required. Re-set the PIN in PIN & App Lock.",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.error,
                        modifier = Modifier.padding(top = 8.dp)
                    )
                }
                security.lastSyncError?.let {
                    Text(
                        text = "Last sync error: $it",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.error,
                        modifier = Modifier.padding(top = 8.dp)
                    )
                }
                security.lastForegroundPackage?.let {
                    Text(
                        text = "Last foreground: $it",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }

                if (updateAvailable && latestVer != null) {
                    Button(
                        onClick = onCheckUpdate,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 12.dp)
                    ) {
                        Text("Update Laptop Now (v${latestVer.removePrefix("v")})")
                    }
                } else {
                    OutlinedButton(
                        onClick = onCheckUpdate,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 12.dp)
                    ) {
                        Text("Check Update")
                    }
                }
            }
        }

        item {
            TonalSurfaceCard {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Synchronization Details",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.SemiBold
                    )
                    IconButton(onClick = onReconnect) {
                        Icon(
                            imageVector = Icons.Outlined.Refresh,
                            contentDescription = "Reconnect",
                            tint = scheme.primary
                        )
                    }
                }
                DiagnosticRow("Phone Firebase", if (syncState.phoneConnected) "Connected" else "Offline", syncState.phoneConnected)
                DiagnosticRow(
                    "Laptop connection",
                    when (freshness) {
                        DeviceFreshness.LIVE -> "Live"
                        DeviceFreshness.DELAYED -> "Delayed"
                        DeviceFreshness.OFFLINE -> "Offline"
                    },
                    freshness == DeviceFreshness.LIVE
                )
                DiagnosticRow("Sync protocol", if (protocolReady) "V2" else "Legacy", protocolReady)
                syncState.syncRuntime.lastPolicyAppliedAt?.let {
                    DiagnosticRow("Policy applied", formatTimestamp(it), true)
                }
                computePipelineLatencyMs(syncState.syncRuntime, syncState.desiredRevision, syncState.appliedRevision)?.let { ms ->
                    val tier = when {
                        ms < 1_000L -> "Fast"
                        ms < 3_000L -> "Normal"
                        else -> "Slow"
                    }
                    DiagnosticRow("Pipeline latency", "$ms ms ($tier)", ms < 5_000L)
                }
                val reqAt = syncState.desiredRevision?.requestedAt
                val recAt = syncState.syncRuntime.lastPolicyReceivedAt
                val appAt = syncState.syncRuntime.lastPolicyAppliedAt
                if (reqAt != null && recAt != null && recAt >= reqAt) {
                    DiagnosticRow("Delivery delay", "${recAt - reqAt} ms", (recAt - reqAt) < 3_000L)
                }
                if (recAt != null && appAt != null && appAt >= recAt) {
                    DiagnosticRow("Local apply", "${appAt - recAt} ms", (appAt - recAt) < 2_000L)
                }
                syncState.syncRuntime.lastUsageWriteAt?.let {
                    DiagnosticRow("Usage updated", formatTimestamp(it), true)
                }
                syncState.syncRuntime.lastInventoryWriteAt?.let {
                    DiagnosticRow("Inventory updated", formatTimestamp(it), true)
                }
                syncState.commands.firstOrNull()?.let { command ->
                    DiagnosticRow(
                        "Latest command",
                        "${command.type}: ${command.status}",
                        command.status == PolicyConstants.COMMAND_DONE
                    )
                    command.error?.let {
                        Text(it, color = scheme.error, style = MaterialTheme.typography.bodySmall, modifier = Modifier.padding(top = 4.dp))
                    }
                }
                if (syncState.controlAvailability == ControlAvailability.INVALID) {
                    Text(
                        text = syncState.controlError ?: "The synchronized control snapshot is malformed.",
                        color = scheme.error,
                        style = MaterialTheme.typography.bodySmall,
                        modifier = Modifier.padding(top = 8.dp)
                    )
                    OutlinedButton(
                        onClick = { showRepairConfirm = true },
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 10.dp)
                    ) {
                        Text("Repair synchronized control", color = scheme.error)
                    }
                }
            }
        }

        item {
            HardeningScorecardSection(hardening = syncState.hardening)
        }

        item {
            ScreenSnapshotCard(
                snapshot = syncState.snapshot,
                onCaptureSnapshot = onCaptureSnapshot,
                onClearSnapshot = onClearSnapshot
            )
        }

        item {
            TonalSurfaceCard {
                Text(
                    text = "Laptop Setup Access",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "Open the hidden setup screen on the laptop. The laptop will require the parent PIN first.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp)
                )
                Button(
                    onClick = { showSetupConfirm = true },
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 12.dp)
                ) {
                    Icon(Icons.Outlined.Laptop, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text("Open Laptop Setup")
                }
            }
        }

        item {
            TonalSurfaceCard {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Remote Logs",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.SemiBold
                    )
                    Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                        IconButton(
                            onClick = {
                                val report = buildString {
                                    appendLine("GuardPulse Laptop Diagnostics Report")
                                    appendLine("Device ID: ${selectedDeviceId}")
                                    appendLine("Laptop Version: ${currentVer ?: "Unknown"}")
                                    latestVer?.let { appendLine("Latest Version: $it") }
                                    appendLine("Protection Health: ${if (security.protectionHealthy) "Healthy" else "Needs setup"}")
                                    appendLine("Enforcement Mode: ${security.enforcementMode}")
                                    appendLine("Sync Status: $syncText")
                                    syncState.hardening?.let { h ->
                                        appendLine("Hardening Score: ${h.score} / 100")
                                    }
                                    if (combinedLogsText.isNotBlank()) {
                                        appendLine()
                                        appendLine("Recent Logs:")
                                        appendLine(combinedLogsText.take(4000))
                                    }
                                }
                                val sendIntent = Intent(Intent.ACTION_SEND).apply {
                                    type = "text/plain"
                                    putExtra(Intent.EXTRA_SUBJECT, "GuardPulse Laptop Diagnostics")
                                    putExtra(Intent.EXTRA_TEXT, report)
                                }
                                context.startActivity(Intent.createChooser(sendIntent, "Share Diagnostics Report"))
                            }
                        ) {
                            Icon(
                                imageVector = Icons.Outlined.Share,
                                contentDescription = "Share diagnostics report",
                                tint = scheme.primary
                            )
                        }
                        if (combinedLogsText.isNotBlank()) {
                            IconButton(
                                onClick = {
                                    val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
                                    clipboard?.setPrimaryClip(ClipData.newPlainText("GuardPulse Laptop Logs", combinedLogsText))
                                    snackbarHostState?.let { host ->
                                        scope.launch { host.showSnackbar("Logs copied to clipboard.") }
                                    }
                                }
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.ContentCopy,
                                    contentDescription = "Copy logs",
                                    tint = scheme.primary
                                )
                            }
                        }
                        OutlinedButton(
                            enabled = !fetchingLogs,
                            onClick = {
                                logBaselineTimestamp = latestLogTimestamp
                                fetchTimedOut = false
                                fetchingLogs = true
                                onFetchLogs()
                            }
                        ) {
                            Text(if (fetchingLogs) "Fetching…" else "Fetch Logs")
                        }
                    }
                }

                latestLogTimestamp?.let {
                    Text(
                        text = "Updated ${formatTimestamp(it)}",
                        style = MaterialTheme.typography.labelSmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }

                when {
                    fetchingLogs -> {
                        Text(
                            text = "Waiting for laptop diagnostic logs (up to 15 seconds)…",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.primary,
                            modifier = Modifier.padding(top = 8.dp)
                        )
                    }
                    fetchTimedOut && combinedLogsText.isBlank() -> {
                        Text(
                            text = "Timed out waiting for logs. Check that the laptop is online and try again.",
                            style = MaterialTheme.typography.bodySmall,
                            color = extended.warning,
                            modifier = Modifier.padding(top = 8.dp)
                        )
                    }
                    fetchTimedOut -> {
                        Text(
                            text = "Refresh timed out — showing previously fetched logs.",
                            style = MaterialTheme.typography.bodySmall,
                            color = extended.warning,
                            modifier = Modifier.padding(top = 8.dp)
                        )
                    }
                    combinedLogsText.isBlank() -> {
                        Text(
                            text = "Tap Fetch Logs to request recent laptop service logs.",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant,
                            modifier = Modifier.padding(top = 8.dp)
                        )
                    }
                }

                if (combinedLogsText.isNotBlank()) {
                    Text(
                        text = combinedLogsText,
                        style = MaterialTheme.typography.bodySmall.copy(fontFamily = FontFamily.Monospace),
                        color = scheme.onSurface,
                        modifier = Modifier
                            .padding(top = 10.dp)
                            .fillMaxWidth()
                            .heightIn(max = 280.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(scheme.surfaceContainerHighest)
                            .verticalScroll(rememberScrollState())
                            .horizontalScroll(rememberScrollState())
                            .padding(12.dp)
                    )
                }
            }
        }
    }

    if (showRepairConfirm) {
        ConfirmActionDialog(
            title = "Repair synchronized control?",
            message = "This replaces the malformed V2 control with the last valid legacy-compatible policy.",
            confirmLabel = "Repair",
            destructive = true,
            onDismiss = { showRepairConfirm = false },
            onConfirm = {
                showRepairConfirm = false
                onRepairControl()
            }
        )
    }

    if (showSetupConfirm) {
        ConfirmActionDialog(
            title = "Open Laptop Setup?",
            message = "The laptop will require the parent PIN before showing the hidden setup screen.",
            confirmLabel = "Open Setup",
            onDismiss = { showSetupConfirm = false },
            onConfirm = {
                showSetupConfirm = false
                onOpenLaptopSetup()
            }
        )
    }
}

@Composable
private fun HardeningScorecardSection(hardening: HardeningReportState?) {
    val scheme = MaterialTheme.colorScheme
    TonalSurfaceCard {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Hardening Scorecard",
                style = MaterialTheme.typography.titleMedium,
                color = scheme.onSurface,
                fontWeight = FontWeight.SemiBold
            )
            if (hardening != null) {
                StatusPill(
                    label = "${hardening.score} / 100",
                    tone = if (hardening.score >= 75) StatusTone.SUCCESS else StatusTone.WARNING
                )
            }
        }
        if (hardening == null) {
            Text(
                text = "Waiting for laptop hardening report…",
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant,
                modifier = Modifier.padding(top = 6.dp)
            )
        } else {
            hardening.updatedAt?.let {
                Text(
                    text = "Updated ${formatTimestamp(it)}",
                    style = MaterialTheme.typography.labelSmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp)
                )
            }
            Spacer(Modifier.size(6.dp))
            DiagnosticRow("BitLocker", if (hardening.bitlocker) "Enabled" else "Off", hardening.bitlocker)
            DiagnosticRow("Secure Boot", if (hardening.secureBoot) "Enabled" else "Off", hardening.secureBoot)
            DiagnosticRow("UAC", if (hardening.uacEnabled) "Enabled" else "Disabled", hardening.uacEnabled)
            DiagnosticRow("Standard Account", if (hardening.standardAccount) "Standard user" else "Admin user", hardening.standardAccount)
            DiagnosticRow(
                "VPN Adapters",
                if (hardening.vpnAdapters.isEmpty()) "None detected" else hardening.vpnAdapters.joinToString(", "),
                hardening.vpnAdapters.isEmpty()
            )
        }
    }
}

@Composable
private fun ScreenSnapshotCard(
    snapshot: ScreenSnapshotState?,
    onCaptureSnapshot: () -> Unit,
    onClearSnapshot: () -> Unit
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme
    val recipientPrivateKey = remember(context) {
        runCatching { E2eeCrypto.getOrCreateKeyPair(context).privateKey }.getOrNull()
    }
    val bitmap = remember(snapshot?.imageBase64, snapshot?.encryptedEnvelope, recipientPrivateKey) {
        snapshot?.let { snap ->
            runCatching {
                val bytes = E2eeCrypto.decodeSnapshotBytes(snap, recipientPrivateKey) ?: return@runCatching null
                BitmapFactory.decodeByteArray(bytes, 0, bytes.size)?.asImageBitmap()
            }.getOrNull()
        }
    }
    TonalSurfaceCard {
        Text(
            text = "Opt-In Screen Snapshot",
            style = MaterialTheme.typography.titleMedium,
            color = scheme.onSurface,
            fontWeight = FontWeight.SemiBold
        )
        Text(
            text = "Request a one-time screenshot from the laptop.",
            style = MaterialTheme.typography.bodySmall,
            color = scheme.onSurfaceVariant,
            modifier = Modifier.padding(top = 4.dp)
        )
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 12.dp),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Button(
                onClick = onCaptureSnapshot,
                modifier = Modifier.weight(1f)
            ) {
                Text("Capture Screen")
            }
            if (snapshot != null) {
                OutlinedButton(
                    onClick = onClearSnapshot,
                    modifier = Modifier.weight(1f)
                ) {
                    Text("Clear")
                }
            }
        }
        if (snapshot != null) {
            Text(
                text = "Captured ${formatTimestamp(snapshot.capturedAt)}",
                style = MaterialTheme.typography.labelSmall,
                color = scheme.onSurfaceVariant,
                modifier = Modifier.padding(top = 8.dp)
            )
            if (bitmap != null) {
                Image(
                    bitmap = bitmap,
                    contentDescription = "Laptop screen snapshot",
                    contentScale = ContentScale.FillWidth,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 8.dp)
                        .clip(RoundedCornerShape(10.dp))
                )
            } else if (snapshot.encryptedEnvelope != null) {
                Text(
                    text = "Encrypted snapshot received — decryption key is not available on this device.",
                    color = scheme.onSurfaceVariant,
                    style = MaterialTheme.typography.bodySmall,
                    modifier = Modifier.padding(top = 8.dp)
                )
            } else {
                Text(
                    text = "Unable to decode snapshot image.",
                    color = scheme.error,
                    style = MaterialTheme.typography.bodySmall,
                    modifier = Modifier.padding(top = 8.dp)
                )
            }
        }
    }
}

@Composable
private fun DiagnosticRow(label: String, value: String, healthy: Boolean) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 4.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(
            text = label,
            style = MaterialTheme.typography.bodySmall,
            color = scheme.onSurfaceVariant,
            modifier = Modifier.weight(1f)
        )
        Text(
            text = value,
            style = MaterialTheme.typography.bodySmall,
            fontWeight = FontWeight.SemiBold,
            color = if (healthy) extended.success else scheme.error
        )
    }
}

internal fun browserDisplayName(browserKey: String): String = when (browserKey.lowercase()) {
    "chrome" -> "Chrome"
    "edge" -> "Edge"
    "brave" -> "Brave"
    "vivaldi" -> "Vivaldi"
    "firefox" -> "Firefox"
    else -> browserKey.replaceFirstChar { it.uppercase() }
}

internal fun browserProtectionBadge(info: BrowserProtectionInfo?): Pair<String, StatusTone> =
    when (info?.status) {
        PolicyConstants.BROWSER_PROTECTION_PROTECTED -> "Protected" to StatusTone.SUCCESS
        PolicyConstants.BROWSER_PROTECTION_BASIC_ONLY -> "Basic Only" to StatusTone.WARNING
        else -> "Not Protected" to StatusTone.ERROR
    }
