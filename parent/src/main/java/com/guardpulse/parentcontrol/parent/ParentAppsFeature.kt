package com.guardpulse.parentcontrol.parent

import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Add
import androidx.compose.material.icons.outlined.Check
import androidx.compose.material.icons.outlined.Close
import androidx.compose.material.icons.outlined.FilterList
import androidx.compose.material.icons.outlined.Laptop
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material.icons.outlined.Refresh
import androidx.compose.material.icons.outlined.RestartAlt
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material.icons.outlined.Security
import androidx.compose.material.icons.outlined.Shield
import androidx.compose.material.icons.outlined.Timer
import androidx.compose.material3.AssistChip
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilledTonalIconButton
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.ListItem
import androidx.compose.material3.ListItemDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.pulltorefresh.PullToRefreshBox
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.components.AppMonogram
import com.guardpulse.parentcontrol.parent.ui.components.HealthBadge
import com.guardpulse.parentcontrol.parent.ui.components.ShimmerList
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.PolicyConstants
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.TimeZone
import kotlin.math.roundToInt

internal fun policyValidationMessage(app: ParentApp?, policy: ParentPolicy): String? = when {
    app?.blockable == false -> "This app is protected: ${app.protectedReason ?: "not blockable"}"
    policy.dailyLimitMinutes != null && policy.dailyLimitMinutes !in 1..1440 ->
        "Daily limit must be between 1 and 1440 minutes"
    policy.sessionLimitMinutes != null && policy.sessionLimitMinutes !in 1..1440 ->
        "Session limit must be between 1 and 1440 minutes"
    policy.sessionCooldownMinutes != null && policy.sessionCooldownMinutes !in 1..1440 ->
        "Session cooldown must be between 1 and 1440 minutes"
    else -> null
}

internal fun confirmedAppState(
    hasConfirmedControl: Boolean,
    packageName: String,
    liveStates: Map<String, ParentState>,
    confirmedStates: Map<String, ParentState>
): ParentState {
    return if (hasConfirmedControl) {
        confirmedStates[packageName] ?: ParentState()
    } else {
        liveStates[packageName] ?: ParentState()
    }
}

private enum class AppListFilter(val label: String) {
    ALL("All"),
    LOCKED("Locked"),
    LIMITED("Limited"),
    PROTECTED("Protected"),
    USED_TODAY("Used Today")
}

private enum class AppSortOption(val label: String) {
    NAME("Name"),
    MOST_USED("Most Used"),
    BLOCKED_FIRST("Blocked First")
}

private val LIMIT_PRESETS = listOf(15, 30, 60, 120)
private val SESSION_PRESETS = listOf(15, 30, 45, 60)
private val COOLDOWN_PRESETS = listOf(5, 10, 15, 30)

private fun formatMinutesChip(minutes: Int): String = when {
    minutes >= 60 && minutes % 60 == 0 -> "${minutes / 60}h"
    else -> "${minutes}m"
}

private fun appsDayKeyUtc(epochMs: Long): String {
    val fmt = SimpleDateFormat("yyyy-MM-dd", Locale.US)
    fmt.timeZone = TimeZone.getTimeZone("UTC")
    return fmt.format(Date(epochMs))
}

/**
 * Displays a clean Windows executable path or filename instead of raw base64url keys.
 */
private fun formatExePathForDisplay(packageName: String): String {
    val trimmed = packageName.trim()
    if (trimmed.isEmpty()) return ""
    val normalized = trimmed.replace('/', '\\')
    if ('\\' in normalized) {
        val parts = normalized.split('\\').filter { it.isNotEmpty() }
        return if (parts.size <= 3) {
            normalized
        } else {
            "${parts.first()}\\…\\${parts[parts.lastIndex - 1]}\\${parts.last()}"
        }
    }
    return trimmed
}

private fun resolveOptimisticPolicy(
    packageName: String,
    confirmedPolicies: Map<String, ParentPolicy>,
    syncState: ParentSyncUiState,
    nowMs: Long
): Pair<ParentPolicy, Boolean> {
    val entry = syncState.optimisticPolicyEntries[packageName]?.takeIf { it.expiresAtMs > nowMs }
    if (entry != null) return entry.policy to true
    val legacy = syncState.optimisticPolicies[packageName]
        ?.takeIf { nowMs - it.timestamp < OPTIMISTIC_POLICY_TTL_MS }
    if (legacy != null) return legacy.policy to true
    return (confirmedPolicies[packageName] ?: ParentPolicy()) to false
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun AppsTab(
    selectedDevice: ParentDevice?,
    selectedDeviceId: String?,
    loadingDeviceDetails: Boolean,
    apps: Map<String, ParentApp>,
    policies: Map<String, ParentPolicy>,
    states: Map<String, ParentState>,
    confirmedStates: Map<String, ParentState>,
    syncState: ParentSyncUiState,
    serverNow: Long,
    onUpdatePolicy: (String, ParentPolicy) -> Unit,
    onSetAllowlist: (Boolean) -> Unit = {},
    onGrantAppBonus: (String, Int) -> Unit = { _, _ -> },
    onRescan: () -> Unit,
    onResetToday: (String) -> Unit,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() }
) {
    val scheme = MaterialTheme.colorScheme
    var query by remember { mutableStateOf("") }
    var activeFilter by remember { mutableStateOf(AppListFilter.ALL) }
    var sortOption by remember { mutableStateOf(AppSortOption.NAME) }
    var selectedAppPackage by remember(selectedDeviceId) { mutableStateOf<String?>(null) }
    var browserDialogState by remember(selectedDeviceId) { mutableStateOf<BrowserState?>(null) }

    val usageNow by visibleUsageClock(serverNow)
    val nowMs = remember(usageNow, apps, policies, syncState.optimisticPolicies, syncState.optimisticPolicyEntries) {
        System.currentTimeMillis()
    }
    val todayKey = remember(serverNow) { appsDayKeyUtc(serverNow) }
    val activeControl = syncState.desiredControl ?: syncState.confirmedControl
    val allowlistEnabled = activeControl?.allowlist?.enabled == true
    val activeBonus = activeControl?.bonus?.takeIf { it.dayKey == todayKey }
    val controlPending = syncState.controlAvailability == ControlAvailability.INVALID ||
        (syncState.phoneConnected &&
            syncState.desiredRevision?.revisionId != null &&
            syncState.appliedRevision.revisionId != syncState.desiredRevision.revisionId &&
            syncState.appliedRevision.status != PolicyConstants.SYNC_STATUS_FAILED)

    val filtered = remember(
        apps,
        policies,
        states,
        confirmedStates,
        syncState.optimisticPolicies,
        syncState.optimisticPolicyEntries,
        syncState.confirmedControl,
        query,
        activeFilter,
        sortOption,
        usageNow,
        nowMs
    ) {
        val trimmedQuery = query.trim()
        val matching = apps.values
            .filter { app ->
                val matchesQuery = trimmedQuery.isEmpty() ||
                    app.label.contains(trimmedQuery, ignoreCase = true) ||
                    app.packageName.contains(trimmedQuery, ignoreCase = true)
                if (!matchesQuery) return@filter false

                val (policy, _) = resolveOptimisticPolicy(
                    packageName = app.packageName,
                    confirmedPolicies = policies,
                    syncState = syncState,
                    nowMs = nowMs
                )
                val liveState = states[app.packageName] ?: ParentState()
                val confirmedState = confirmedAppState(
                    hasConfirmedControl = syncState.confirmedControl != null,
                    packageName = app.packageName,
                    liveStates = states,
                    confirmedStates = confirmedStates
                )
                val isLocked = if (confirmedState.controlRevisionId != null) {
                    confirmedState.lockBlocked || (!app.blockable && confirmedState.fallbackLocked)
                } else {
                    (app.blockable && (policy.manualBlocked || confirmedState.manualBlocked || confirmedState.dailyLimitBlocked)) ||
                        (!app.blockable && confirmedState.fallbackLocked)
                }
                when (activeFilter) {
                    AppListFilter.ALL -> true
                    AppListFilter.LOCKED -> isLocked
                    AppListFilter.LIMITED -> policy.dailyLimitMinutes != null || policy.sessionLimitMinutes != null
                    AppListFilter.PROTECTED -> !app.blockable
                    AppListFilter.USED_TODAY -> effectiveUsageMs(liveState, usageNow) > 0L
                }
            }
        when (sortOption) {
            AppSortOption.NAME -> matching.sortedBy { it.label.lowercase() }
            AppSortOption.MOST_USED -> matching.sortedWith(
                compareByDescending<ParentApp> { app ->
                    effectiveUsageMs(states[app.packageName] ?: ParentState(), usageNow)
                }.thenBy { it.label.lowercase() }
            )
            AppSortOption.BLOCKED_FIRST -> matching.sortedWith(
                compareByDescending<ParentApp> { app ->
                    val (policy, _) = resolveOptimisticPolicy(
                        packageName = app.packageName,
                        confirmedPolicies = policies,
                        syncState = syncState,
                        nowMs = nowMs
                    )
                    val confirmedState = confirmedAppState(
                        hasConfirmedControl = syncState.confirmedControl != null,
                        packageName = app.packageName,
                        liveStates = states,
                        confirmedStates = confirmedStates
                    )
                    resolveAppLockState(app, policy, confirmedState)
                }.thenBy { it.label.lowercase() }
            )
        }
    }

    Column(modifier = Modifier.fillMaxSize()) {
        // Sticky compact header
        Surface(
            color = scheme.surface,
            tonalElevation = 0.dp
        ) {
            Column {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(start = 16.dp, end = 12.dp, top = 12.dp, bottom = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = "Apps",
                            style = MaterialTheme.typography.headlineSmall,
                            fontWeight = FontWeight.Bold,
                            color = scheme.onSurface,
                            modifier = Modifier.semantics { heading() }
                        )
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Outlined.Laptop,
                                contentDescription = null,
                                tint = scheme.onSurfaceVariant,
                                modifier = Modifier.size(14.dp)
                            )
                            Text(
                                text = selectedDevice?.label ?: selectedDeviceId ?: "No laptop selected",
                                style = MaterialTheme.typography.bodySmall,
                                color = scheme.onSurfaceVariant,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                    if (selectedDeviceId != null) {
                        FilledTonalIconButton(onClick = onRescan) {
                            Icon(
                                imageVector = Icons.Outlined.Refresh,
                                contentDescription = "Rescan installed apps"
                            )
                        }
                    }
                }
                HorizontalDivider(color = scheme.outlineVariant.copy(alpha = 0.45f))
            }
        }

        if (selectedDeviceId == null) {
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(16.dp),
                contentAlignment = Alignment.TopCenter
            ) {
                AppsEmptyState(
                    icon = Icons.Outlined.Laptop,
                    title = "No laptop selected",
                    detail = "Select or pair a laptop before managing apps."
                )
            }
            return@Column
        }

        PullToRefreshBox(
            isRefreshing = loadingDeviceDetails,
            onRefresh = onRescan,
            modifier = Modifier.fillMaxSize()
        ) {
            LazyColumn(
                modifier = Modifier.fillMaxSize(),
                contentPadding = PaddingValues(top = 12.dp, bottom = 28.dp)
            ) {
            // Search field
            item(key = "search") {
                OutlinedTextField(
                    value = query,
                    onValueChange = { query = it },
                    placeholder = { Text("Search apps...") },
                    leadingIcon = { Icon(Icons.Outlined.Search, contentDescription = null) },
                    trailingIcon = {
                        if (query.isNotEmpty()) {
                            IconButton(onClick = { query = "" }) {
                                Icon(Icons.Outlined.Close, contentDescription = "Clear search")
                            }
                        }
                    },
                    shape = MaterialTheme.shapes.large,
                    singleLine = true,
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedContainerColor = scheme.surfaceContainerLow,
                        unfocusedContainerColor = scheme.surfaceContainerLow,
                        unfocusedBorderColor = scheme.outlineVariant.copy(alpha = 0.6f)
                    ),
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp)
                )
            }

            // Filter chip row
            item(key = "filters") {
                LazyRow(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 10.dp),
                    contentPadding = PaddingValues(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    items(AppListFilter.entries, key = { it.name }) { filter ->
                        val selected = activeFilter == filter
                        FilterChip(
                            selected = selected,
                            onClick = { activeFilter = filter },
                            label = { Text(filter.label) },
                            leadingIcon = if (selected) {
                                {
                                    Icon(
                                        imageVector = Icons.Outlined.Check,
                                        contentDescription = null,
                                        modifier = Modifier.size(16.dp)
                                    )
                                }
                            } else null
                        )
                    }
                }
            }

            // Sort chip row
            item(key = "sort_options") {
                LazyRow(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 6.dp),
                    contentPadding = PaddingValues(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    item(key = "sort_label") {
                        Text(
                            text = "Sort:",
                            style = MaterialTheme.typography.labelSmall,
                            color = scheme.onSurfaceVariant,
                            modifier = Modifier.padding(end = 2.dp)
                        )
                    }
                    items(AppSortOption.entries, key = { it.name }) { option ->
                        val selected = sortOption == option
                        FilterChip(
                            selected = selected,
                            onClick = { sortOption = option },
                            label = { Text(option.label) },
                            leadingIcon = if (selected) {
                                {
                                    Icon(
                                        imageVector = Icons.Outlined.Check,
                                        contentDescription = null,
                                        modifier = Modifier.size(16.dp)
                                    )
                                }
                            } else null
                        )
                    }
                }
            }

            // Compact Allowlist toggle banner
            item(key = "allowlist") {
                AllowlistBanner(
                    enabled = allowlistEnabled,
                    controlsLocked = controlPending,
                    onToggle = { enabled ->
                        onConfirmAction(
                            if (enabled) "Enable Allowlist Mode?" else "Disable Allowlist Mode?",
                            if (enabled) {
                                "All unlisted or newly installed apps on the laptop will be blocked until you explicitly allow them."
                            } else {
                                "Unlisted apps will follow normal per-app rules again."
                            },
                            if (enabled) "Enable" else "Disable",
                            enabled
                        ) { onSetAllowlist(enabled) }
                    },
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 12.dp)
                )
            }

            if (loadingDeviceDetails) {
                item(key = "loading") {
                    ShimmerList(
                        count = 6,
                        modifier = Modifier.padding(horizontal = 16.dp)
                    )
                }
                return@LazyColumn
            }

            if (apps.isEmpty()) {
                item(key = "empty_all") {
                    AppsEmptyState(
                        icon = Icons.Outlined.Laptop,
                        title = "No apps yet",
                        detail = "Tap Rescan or open the Device Service agent on the laptop to upload installed apps.",
                        modifier = Modifier.padding(horizontal = 16.dp)
                    )
                }
                return@LazyColumn
            }

            if (filtered.isEmpty()) {
                item(key = "empty_filtered") {
                    AppsEmptyState(
                        icon = Icons.Outlined.FilterList,
                        title = "No matching apps",
                        detail = "Try clearing your search or choosing a different filter.",
                        actionLabel = if (query.isNotEmpty() || activeFilter != AppListFilter.ALL) "Clear filters" else null,
                        onAction = {
                            query = ""
                            activeFilter = AppListFilter.ALL
                        },
                        modifier = Modifier.padding(horizontal = 16.dp)
                    )
                }
                return@LazyColumn
            }

            item(key = "count_header") {
                Text(
                    text = "${filtered.size} ${if (filtered.size == 1) "app" else "apps"}",
                    style = MaterialTheme.typography.labelMedium,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(horizontal = 16.dp, vertical = 4.dp)
                )
            }

            itemsIndexed(
                items = filtered,
                key = { _, app -> app.packageName }
            ) { index, app ->
                val (policy, hasOptimistic) = resolveOptimisticPolicy(
                    packageName = app.packageName,
                    confirmedPolicies = policies,
                    syncState = syncState,
                    nowMs = nowMs
                )
                val liveState = states[app.packageName] ?: ParentState()
                val confirmedState = confirmedAppState(
                    hasConfirmedControl = syncState.confirmedControl != null,
                    packageName = app.packageName,
                    liveStates = states,
                    confirmedStates = confirmedStates
                )
                val pending = !hasOptimistic && syncState.isAppPolicyWaitingForLaptop(app.packageName)
                val failed = syncState.isAppPolicyFailed(app.packageName)
                val appBonus = activeBonus?.appBonusMinutes?.get(app.packageName) ?: 0
                val browserForRow = syncState.browser?.takeIf { isBrowserApp(app.packageName, it) }

                AppListItemRow(
                    app = app,
                    policy = policy,
                    state = confirmedState,
                    usageState = liveState,
                    pending = pending,
                    failed = failed,
                    usageNow = usageNow,
                    appBonusMinutes = appBonus,
                    browser = browserForRow,
                    onViewTabs = browserForRow?.let { b -> { browserDialogState = b } },
                    onClick = { selectedAppPackage = app.packageName },
                    onToggleAllowed = { allowed ->
                        onUpdatePolicy(app.packageName, policy.copy(manualBlocked = !allowed))
                    }
                )
                if (index < filtered.lastIndex) {
                    HorizontalDivider(
                        modifier = Modifier.padding(start = 72.dp, end = 16.dp),
                        color = scheme.outlineVariant.copy(alpha = 0.45f)
                    )
                }
            }
            }
        }
    }

    val selectedApp = selectedAppPackage?.let { apps[it] }
    if (selectedApp != null) {
        val currentNow = System.currentTimeMillis()
        val (policy, hasOptimistic) = resolveOptimisticPolicy(
            packageName = selectedApp.packageName,
            confirmedPolicies = policies,
            syncState = syncState,
            nowMs = currentNow
        )
        val liveState = states[selectedApp.packageName] ?: ParentState()
        val confirmedState = confirmedAppState(
            hasConfirmedControl = syncState.confirmedControl != null,
            packageName = selectedApp.packageName,
            liveStates = states,
            confirmedStates = confirmedStates
        )
        val pending = !hasOptimistic && syncState.isAppPolicyWaitingForLaptop(selectedApp.packageName)
        val failed = syncState.isAppPolicyFailed(selectedApp.packageName)
        val appBonus = activeBonus?.appBonusMinutes?.get(selectedApp.packageName) ?: 0
        val browserForSheet = syncState.browser?.takeIf { isBrowserApp(selectedApp.packageName, it) }

        AppPolicySheet(
            app = selectedApp,
            policy = policy,
            state = confirmedState,
            usageState = liveState,
            pending = pending,
            failed = failed,
            syncError = syncState.lastSyncError,
            usageNow = usageNow,
            appBonusMinutes = appBonus,
            browser = browserForSheet,
            onViewTabs = browserForSheet?.let { b -> { browserDialogState = b } },
            onDismiss = { selectedAppPackage = null },
            onUpdatePolicy = onUpdatePolicy,
            onGrantAppBonus = onGrantAppBonus,
            onResetToday = onResetToday
        )
    }

    browserDialogState?.let { browser ->
        BrowserTabListDialog(browser = browser, onDismiss = { browserDialogState = null })
    }
}

@Composable
private fun AllowlistBanner(
    enabled: Boolean,
    controlsLocked: Boolean,
    onToggle: (Boolean) -> Unit,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    val container = if (enabled) scheme.primaryContainer else scheme.surfaceContainerLow
    val titleColor = if (enabled) scheme.onPrimaryContainer else scheme.onSurface
    val bodyColor = if (enabled) scheme.onPrimaryContainer.copy(alpha = 0.85f) else scheme.onSurfaceVariant

    Surface(
        modifier = modifier.fillMaxWidth(),
        shape = MaterialTheme.shapes.large,
        color = container,
        border = if (enabled) null else BorderStroke(1.dp, scheme.outlineVariant.copy(alpha = 0.5f))
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 12.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(36.dp)
                    .clip(CircleShape)
                    .background(
                        if (enabled) scheme.primary.copy(alpha = 0.16f)
                        else scheme.surfaceContainerHigh
                    ),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Outlined.Shield,
                    contentDescription = null,
                    tint = if (enabled) scheme.primary else scheme.onSurfaceVariant,
                    modifier = Modifier.size(18.dp)
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Allowlist Mode",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = titleColor
                )
                Text(
                    text = if (enabled) {
                        "Blocking unlisted & newly installed apps"
                    } else {
                        "Block new apps until approved"
                    },
                    style = MaterialTheme.typography.bodySmall,
                    color = bodyColor,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Switch(
                enabled = !controlsLocked,
                checked = enabled,
                onCheckedChange = onToggle
            )
        }
    }
}

@Composable
private fun AppsEmptyState(
    icon: ImageVector,
    title: String,
    detail: String,
    modifier: Modifier = Modifier,
    actionLabel: String? = null,
    onAction: (() -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme
    TonalSurfaceCard(modifier = modifier) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(vertical = 12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(48.dp)
                    .clip(CircleShape)
                    .background(scheme.surfaceContainerHigh),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = scheme.onSurfaceVariant,
                    modifier = Modifier.size(24.dp)
                )
            }
            Text(
                text = title,
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.SemiBold,
                color = scheme.onSurface
            )
            Text(
                text = detail,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant
            )
            if (actionLabel != null && onAction != null) {
                Spacer(Modifier.height(2.dp))
                OutlinedButton(onClick = onAction) {
                    Text(actionLabel)
                }
            }
        }
    }
}

private fun resolveAppLockState(
    app: ParentApp,
    policy: ParentPolicy,
    state: ParentState
): Boolean {
    val runtimeConfirmed = state.controlRevisionId != null
    return if (runtimeConfirmed) {
        state.lockBlocked || (!app.blockable && state.fallbackLocked)
    } else {
        (app.blockable && (policy.manualBlocked || state.manualBlocked || state.dailyLimitBlocked)) ||
            (!app.blockable && state.fallbackLocked)
    }
}

@Composable
private fun AppListItemRow(
    app: ParentApp,
    policy: ParentPolicy,
    state: ParentState,
    usageState: ParentState,
    pending: Boolean,
    failed: Boolean,
    usageNow: Long,
    appBonusMinutes: Int,
    browser: BrowserState? = null,
    onViewTabs: (() -> Unit)? = null,
    onClick: () -> Unit,
    onToggleAllowed: (Boolean) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    val usageMs = effectiveUsageMs(usageState, usageNow)
    val locked = resolveAppLockState(app, policy, state)

    val statusText = remember(app, policy, state, pending, failed, usageMs, appBonusMinutes, locked) {
        buildList {
            if (usageMs > 0L) add(formatUsage(usageMs))
            when {
                pending -> add("Waiting for laptop")
                failed -> add("Sync failed")
                !app.blockable -> add("Protected")
                state.dailyLimitBlocked -> add("Limit reached")
                locked -> add("Locked")
                else -> Unit
            }
            policy.dailyLimitMinutes?.let { add("${formatMinutesChip(it)}/day") }
            policy.sessionLimitMinutes?.let { add("${formatMinutesChip(it)}/sess") }
            if (appBonusMinutes > 0) add("+${appBonusMinutes}m bonus")
            if (isEmpty()) add("Allowed")
        }.joinToString(" · ")
    }

    val supportingColor = when {
        failed -> scheme.error
        pending -> extended.info
        state.dailyLimitBlocked || locked -> scheme.error
        else -> scheme.onSurfaceVariant
    }

    Column(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
    ) {
        ListItem(
            colors = ListItemDefaults.colors(containerColor = Color.Transparent),
            leadingContent = {
                AppMonogram(
                    label = app.label,
                    packageName = app.packageName,
                    size = 44.dp
                )
            },
            headlineContent = {
                Text(
                    text = app.label,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.onSurface,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            },
            supportingContent = {
                Text(
                    text = statusText,
                    style = MaterialTheme.typography.bodySmall,
                    color = supportingColor,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            },
            trailingContent = {
                Switch(
                    enabled = app.blockable && !pending,
                    checked = !policy.manualBlocked,
                    onCheckedChange = onToggleAllowed
                )
            }
        )
        if (browser != null) {
            Column(
                modifier = Modifier.padding(start = 72.dp, end = 16.dp, bottom = 8.dp),
                verticalArrangement = Arrangement.spacedBy(2.dp)
            ) {
                BrowserNowLines(browser = browser)
                if (onViewTabs != null) {
                    TextButton(
                        onClick = onViewTabs,
                        contentPadding = PaddingValues(horizontal = 0.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = "View open tabs",
                            style = MaterialTheme.typography.labelMedium
                        )
                    }
                }
            }
        }
    }
}

/**
 * Legacy-compatible card wrapper delegating to the M3 Expressive row + bottom sheet.
 */
@Composable
internal fun AppPolicyCard(
    app: ParentApp,
    policy: ParentPolicy,
    state: ParentState,
    usageState: ParentState,
    pending: Boolean,
    failed: Boolean,
    syncError: String?,
    requestedPolicy: ParentPolicy?,
    serverNow: Long,
    onUpdatePolicy: (String, ParentPolicy) -> Unit,
    onGrantAppBonus: (String, Int) -> Unit,
    onResetToday: (String) -> Unit,
    usageNow: Long = serverNow,
    appBonusMinutes: Int = 0,
    browser: BrowserState? = null
) {
    var showSheet by remember(app.packageName) { mutableStateOf(false) }
    var showTabs by remember(app.packageName) { mutableStateOf(false) }
    val browserForRow = browser?.takeIf { isBrowserApp(app.packageName, it) }

    TonalSurfaceCard(contentPadding = PaddingValues(0.dp)) {
        AppListItemRow(
            app = app,
            policy = policy,
            state = state,
            usageState = usageState,
            pending = pending,
            failed = failed,
            usageNow = usageNow,
            appBonusMinutes = appBonusMinutes,
            browser = browserForRow,
            onViewTabs = browserForRow?.let { { showTabs = true } },
            onClick = { showSheet = true },
            onToggleAllowed = { allowed -> onUpdatePolicy(app.packageName, policy.copy(manualBlocked = !allowed)) }
        )
    }
    if (showSheet) {
        AppPolicySheet(
            app = app,
            policy = policy,
            state = state,
            usageState = usageState,
            pending = pending,
            failed = failed,
            syncError = syncError,
            usageNow = usageNow,
            appBonusMinutes = appBonusMinutes,
            browser = browserForRow,
            onViewTabs = browserForRow?.let { { showTabs = true } },
            onDismiss = { showSheet = false },
            onUpdatePolicy = onUpdatePolicy,
            onGrantAppBonus = onGrantAppBonus,
            onResetToday = onResetToday
        )
    }
    if (showTabs && browserForRow != null) {
        BrowserTabListDialog(browser = browserForRow, onDismiss = { showTabs = false })
    }
}

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
internal fun AppPolicySheet(
    app: ParentApp,
    policy: ParentPolicy,
    state: ParentState,
    usageState: ParentState,
    pending: Boolean,
    failed: Boolean,
    syncError: String?,
    usageNow: Long,
    appBonusMinutes: Int,
    onDismiss: () -> Unit,
    onUpdatePolicy: (String, ParentPolicy) -> Unit,
    onGrantAppBonus: (String, Int) -> Unit,
    onResetToday: (String) -> Unit,
    browser: BrowserState? = null,
    onViewTabs: (() -> Unit)? = null
) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    val usageMs = effectiveUsageMs(usageState, usageNow)
    val locked = resolveAppLockState(app, policy, state)
    val controlsEnabled = app.blockable && !pending
    val formattedExePath = remember(app.packageName) { formatExePathForDisplay(app.packageName) }

    val statusTone = when {
        pending -> StatusTone.INFO
        failed -> StatusTone.ERROR
        !app.blockable -> StatusTone.NEUTRAL
        locked -> StatusTone.ERROR
        else -> StatusTone.SUCCESS
    }
    val statusText = when {
        pending -> "Waiting for laptop"
        failed -> "Sync failed"
        !app.blockable -> "Protected"
        state.dailyLimitBlocked -> "Daily limit reached"
        locked -> "Locked"
        else -> "Allowed"
    }

    var dailyMinutes by remember(app.packageName, policy.dailyLimitMinutes) {
        mutableIntStateOf(policy.dailyLimitMinutes ?: 0)
    }
    var sessionMinutes by remember(app.packageName, policy.sessionLimitMinutes) {
        mutableIntStateOf(policy.sessionLimitMinutes ?: 0)
    }
    var cooldownMinutes by remember(app.packageName, policy.sessionCooldownMinutes) {
        mutableIntStateOf(policy.sessionCooldownMinutes ?: 0)
    }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = scheme.surfaceContainerLow
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp)
                .padding(bottom = 28.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Sheet header
            Row(
                modifier = Modifier.fillMaxWidth(),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                AppMonogram(label = app.label, packageName = app.packageName, size = 48.dp)
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = app.label,
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = formattedExePath,
                        style = MaterialTheme.typography.labelSmall,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
                Switch(
                    enabled = controlsEnabled,
                    checked = !policy.manualBlocked,
                    onCheckedChange = { allowed ->
                        onUpdatePolicy(app.packageName, policy.copy(manualBlocked = !allowed))
                    }
                )
            }

            // Status pills
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                StatusPill(label = statusText, tone = statusTone)
                HealthBadge(
                    label = "Mode: ${state.enforcementMode}",
                    healthy = state.enforcementMode != PolicyConstants.ENFORCEMENT_UNPROTECTED,
                    warning = state.enforcementMode == PolicyConstants.ENFORCEMENT_UNPROTECTED
                )
                if (usageMs > 0L) {
                    StatusPill(
                        label = "${formatUsage(usageMs)} today",
                        tone = if (state.dailyLimitBlocked) StatusTone.ERROR else StatusTone.INFO,
                        icon = Icons.Outlined.Timer,
                        showDot = false
                    )
                }
                if (appBonusMinutes > 0) {
                    StatusPill(
                        label = "+${appBonusMinutes}m bonus",
                        tone = StatusTone.SUCCESS,
                        icon = Icons.Outlined.Add,
                        showDot = false
                    )
                }
            }

            if (browser != null) {
                Surface(
                    shape = MaterialTheme.shapes.medium,
                    color = scheme.surfaceContainerHigh,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(horizontal = 12.dp, vertical = 10.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        BrowserNowLines(browser = browser, modifier = Modifier.weight(1f))
                        if (onViewTabs != null) {
                            TextButton(onClick = onViewTabs) {
                                Text("View open tabs")
                            }
                        }
                    }
                }
            }

            if (!app.blockable) {
                Surface(
                    shape = MaterialTheme.shapes.medium,
                    color = scheme.surfaceContainerHigh,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Outlined.Lock,
                            contentDescription = null,
                            tint = scheme.onSurfaceVariant,
                            modifier = Modifier.size(18.dp)
                        )
                        Text(
                            text = "Protected app: ${app.protectedReason ?: "System critical"}",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant
                        )
                    }
                }
            }

            if (failed && syncError != null) {
                Surface(
                    shape = MaterialTheme.shapes.medium,
                    color = scheme.errorContainer,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = syncError,
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onErrorContainer,
                        modifier = Modifier.padding(12.dp)
                    )
                }
            }

            // Daily Limit slider + presets
            LimitSliderSection(
                title = "Daily Limit",
                valueMinutes = dailyMinutes,
                maxMinutes = 240,
                stepMinutes = 5,
                presets = LIMIT_PRESETS,
                enabled = controlsEnabled,
                onValueChange = { dailyMinutes = it },
                onCommit = { mins ->
                    onUpdatePolicy(
                        app.packageName,
                        policy.copy(dailyLimitMinutes = mins.takeIf { it > 0 })
                    )
                }
            )

            // Session Limit slider + presets
            LimitSliderSection(
                title = "Session Limit",
                valueMinutes = sessionMinutes,
                maxMinutes = 120,
                stepMinutes = 5,
                presets = SESSION_PRESETS,
                enabled = controlsEnabled,
                onValueChange = { sessionMinutes = it },
                onCommit = { mins ->
                    onUpdatePolicy(
                        app.packageName,
                        policy.copy(sessionLimitMinutes = mins.takeIf { it > 0 })
                    )
                }
            )

            // Session Cooldown slider + presets
            LimitSliderSection(
                title = "Session Cooldown",
                subtitle = if (sessionMinutes == 0 && policy.sessionLimitMinutes == null) {
                    "Requires a Session Limit to take effect."
                } else null,
                valueMinutes = cooldownMinutes,
                maxMinutes = 60,
                stepMinutes = 5,
                presets = COOLDOWN_PRESETS,
                enabled = controlsEnabled,
                onValueChange = { cooldownMinutes = it },
                onCommit = { mins ->
                    onUpdatePolicy(
                        app.packageName,
                        policy.copy(sessionCooldownMinutes = mins.takeIf { it > 0 })
                    )
                }
            )

            if (app.blockable) {
                HorizontalDivider(color = scheme.outlineVariant.copy(alpha = 0.45f))
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text(
                        text = "Quick Bonus & Reset",
                        style = MaterialTheme.typography.titleSmall,
                        fontWeight = FontWeight.SemiBold,
                        color = scheme.onSurface
                    )
                    FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        AssistChip(
                            enabled = !pending,
                            onClick = { onGrantAppBonus(app.packageName, 15) },
                            label = { Text("+15m Bonus") },
                            leadingIcon = {
                                Icon(
                                    imageVector = Icons.Outlined.Add,
                                    contentDescription = null,
                                    modifier = Modifier.size(16.dp),
                                    tint = extended.success
                                )
                            }
                        )
                        AssistChip(
                            enabled = !pending,
                            onClick = { onGrantAppBonus(app.packageName, 30) },
                            label = { Text("+30m Bonus") },
                            leadingIcon = {
                                Icon(
                                    imageVector = Icons.Outlined.Add,
                                    contentDescription = null,
                                    modifier = Modifier.size(16.dp),
                                    tint = extended.success
                                )
                            }
                        )
                        TextButton(
                            enabled = !pending,
                            onClick = { onResetToday(app.packageName) }
                        ) {
                            Icon(
                                imageVector = Icons.Outlined.RestartAlt,
                                contentDescription = null,
                                modifier = Modifier.size(18.dp)
                            )
                            Spacer(Modifier.width(4.dp))
                            Text("Reset today")
                        }
                    }
                }
            }

            state.lastError?.let {
                Text(
                    text = "Error: $it",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.error
                )
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun LimitSliderSection(
    title: String,
    valueMinutes: Int,
    maxMinutes: Int,
    stepMinutes: Int,
    presets: List<Int>,
    enabled: Boolean,
    onValueChange: (Int) -> Unit,
    onCommit: (Int) -> Unit,
    subtitle: String? = null
) {
    val scheme = MaterialTheme.colorScheme
    Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.SemiBold,
                color = scheme.onSurface
            )
            Text(
                text = if (valueMinutes <= 0) "Off" else formatMinutesChip(valueMinutes),
                style = MaterialTheme.typography.labelLarge,
                fontWeight = FontWeight.SemiBold,
                color = if (valueMinutes <= 0) scheme.onSurfaceVariant else scheme.primary
            )
        }
        if (subtitle != null) {
            Text(
                text = subtitle,
                style = MaterialTheme.typography.labelSmall,
                color = scheme.onSurfaceVariant
            )
        }
        Slider(
            value = valueMinutes.coerceIn(0, maxMinutes).toFloat(),
            onValueChange = { raw ->
                val snapped = ((raw / stepMinutes).roundToInt() * stepMinutes).coerceIn(0, maxMinutes)
                onValueChange(snapped)
            },
            onValueChangeFinished = { onCommit(valueMinutes) },
            valueRange = 0f..maxMinutes.toFloat(),
            enabled = enabled
        )
        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            presets.forEach { preset ->
                FilterChip(
                    selected = valueMinutes == preset,
                    enabled = enabled,
                    onClick = {
                        onValueChange(preset)
                        onCommit(preset)
                    },
                    label = { Text(formatMinutesChip(preset)) }
                )
            }
            FilterChip(
                selected = valueMinutes == 0,
                enabled = enabled,
                onClick = {
                    onValueChange(0)
                    onCommit(0)
                },
                label = { Text("Off") }
            )
        }
    }
}

@Composable
internal fun StatusChip(label: String, ok: Boolean, modifier: Modifier = Modifier) {
    AssistChip(
        onClick = {},
        label = { Text(label, maxLines = 1, overflow = TextOverflow.Ellipsis) },
        leadingIcon = {
            Icon(
                if (ok) Icons.Outlined.Check else Icons.Outlined.Security,
                contentDescription = null
            )
        },
        modifier = modifier
    )
}
