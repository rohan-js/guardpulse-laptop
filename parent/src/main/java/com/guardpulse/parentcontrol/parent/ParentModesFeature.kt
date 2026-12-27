package com.guardpulse.parentcontrol.parent

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Add
import androidx.compose.material.icons.outlined.AdminPanelSettings
import androidx.compose.material.icons.outlined.Check
import androidx.compose.material.icons.outlined.Close
import androidx.compose.material.icons.outlined.DeleteOutline
import androidx.compose.material.icons.outlined.Edit
import androidx.compose.material.icons.outlined.Remove
import androidx.compose.material.icons.outlined.Schedule
import androidx.compose.material.icons.outlined.Security
import androidx.compose.material.icons.outlined.Shield
import androidx.compose.material.icons.outlined.Timer
import androidx.compose.material.icons.outlined.Tune
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.AssistChip
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilledTonalButton
import androidx.compose.material3.FilledTonalIconButton
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.components.AppMonogram
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TimePickerDialog
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.ControlAutoModeRule
import com.guardpulse.parentcontrol.shared.ControlBonusGrants
import com.guardpulse.parentcontrol.shared.ControlBudget
import com.guardpulse.parentcontrol.shared.ControlSchedule
import com.guardpulse.parentcontrol.shared.ControlStrictFocus
import com.guardpulse.parentcontrol.shared.ControlTimeWindow
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale
import java.util.TimeZone
import kotlin.math.roundToInt

internal data class ModeRuleSummary(
    val lockedApps: Int,
    val dailyLimits: Int,
    val sessionLimits: Int = 0
)

internal fun modeNameValidationMessage(name: String): String? =
    if (name.trim().isBlank()) "Mode name cannot be empty" else null

internal fun modeRuleSummary(mode: ParentMode): ModeRuleSummary = ModeRuleSummary(
    lockedApps = mode.appPolicies.values.count { it.manualBlocked },
    dailyLimits = mode.appPolicies.values.count { it.dailyLimitMinutes != null },
    sessionLimits = mode.appPolicies.values.count { it.sessionLimitMinutes != null }
)

internal fun formatMinuteOfDay(minute: Int): String {
    val clamped = minute.coerceIn(0, 1439)
    return String.format(Locale.US, "%02d:%02d", clamped / 60, clamped % 60)
}

internal fun parseMinuteOfDay(text: String): Int? {
    val parts = text.trim().split(":")
    if (parts.size != 2) return null
    val h = parts[0].toIntOrNull() ?: return null
    val m = parts[1].toIntOrNull() ?: return null
    if (h !in 0..23 || m !in 0..59) return null
    return h * 60 + m
}

private val WEEK_DAYS = listOf(
    "mon" to "Mon",
    "tue" to "Tue",
    "wed" to "Wed",
    "thu" to "Thu",
    "fri" to "Fri",
    "sat" to "Sat",
    "sun" to "Sun"
)

private fun currentDayKeyAndMinute(nowMs: Long): Pair<String, Int> {
    val cal = Calendar.getInstance().apply { timeInMillis = nowMs }
    val key = when (cal.get(Calendar.DAY_OF_WEEK)) {
        Calendar.MONDAY -> "mon"
        Calendar.TUESDAY -> "tue"
        Calendar.WEDNESDAY -> "wed"
        Calendar.THURSDAY -> "thu"
        Calendar.FRIDAY -> "fri"
        Calendar.SATURDAY -> "sat"
        else -> "sun"
    }
    val minute = cal.get(Calendar.HOUR_OF_DAY) * 60 + cal.get(Calendar.MINUTE)
    return key to minute
}

private fun bonusDayKeyUtc(epochMs: Long): String {
    val fmt = SimpleDateFormat("yyyy-MM-dd", Locale.US)
    return fmt.format(Date(epochMs))
}

/**
 * Unified Controls screen wrapping One-Tap Modes, Weekly Schedule, Daily Budget & Bonus,
 * Auto Modes, Strict Focus, and Windows Account Policies with Material 3 Expressive surfaces.
 */
@Composable
internal fun ControlsScreen(
    selectedDeviceLabel: String?,
    apps: Map<String, ParentApp>,
    states: Map<String, ParentState>,
    serverNow: Long,
    modes: List<ParentMode>,
    activeMode: ActiveMode,
    expandedModeId: String?,
    newModeName: String,
    schedule: ControlSchedule,
    budget: ControlBudget?,
    bonus: ControlBonusGrants,
    autoModes: List<ControlAutoModeRule>,
    strictFocus: ControlStrictFocus,
    pending: Boolean,
    onNewModeNameChange: (String) -> Unit,
    onCreateMode: () -> Unit,
    onToggleMode: (String) -> Unit,
    onRenameMode: (String, String) -> Unit,
    onDeleteMode: (ParentMode) -> Unit,
    onSetActiveMode: (ParentMode?) -> Unit,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit,
    onSaveSchedule: (ControlSchedule) -> Unit,
    onSetBudget: (Int?) -> Unit,
    onGrantDeviceBonus: (Int) -> Unit,
    onResetBonus: () -> Unit,
    onSaveAutoModes: (List<ControlAutoModeRule>) -> Unit,
    onSaveStrictFocus: (ControlStrictFocus) -> Unit,
    exemptAdminsEnabled: Boolean = false,
    disableTaskManagerEnabled: Boolean = false,
    onUpdateExemptAdmins: (Boolean) -> Unit = {},
    onUpdateDisableTaskManager: (Boolean) -> Unit = {},
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() }
) {
    val scheme = MaterialTheme.colorScheme
    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        item(key = "header") {
            Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(
                    text = "Controls",
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface,
                    modifier = Modifier.semantics { heading() }
                )
                if (!selectedDeviceLabel.isNullOrBlank()) {
                    Text(
                        text = selectedDeviceLabel,
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
        item(key = "modes") {
            ModesCard(
                apps = apps,
                states = states,
                serverNow = serverNow,
                modes = modes,
                activeMode = activeMode,
                expandedModeId = expandedModeId,
                newModeName = newModeName,
                pending = pending,
                onNewModeNameChange = onNewModeNameChange,
                onCreateMode = onCreateMode,
                onToggleMode = onToggleMode,
                onRenameMode = onRenameMode,
                onDeleteMode = onDeleteMode,
                onSetActiveMode = onSetActiveMode,
                onUpdateModePolicy = onUpdateModePolicy
            )
        }
        item(key = "schedule") {
            ScheduleCard(
                schedule = schedule,
                onSaveSchedule = onSaveSchedule,
                pending = pending,
                serverNow = serverNow,
                onConfirmAction = onConfirmAction
            )
        }
        item(key = "budget") {
            BudgetAndBonusCard(
                budget = budget,
                bonus = bonus,
                onSetBudget = onSetBudget,
                onGrantDeviceBonus = onGrantDeviceBonus,
                onResetBonus = onResetBonus,
                serverNow = serverNow,
                pending = pending,
                onConfirmAction = onConfirmAction
            )
        }
        item(key = "auto_modes") {
            AutoModesCard(
                modes = modes,
                autoModes = autoModes,
                onSaveAutoModes = onSaveAutoModes,
                pending = pending,
                onConfirmAction = onConfirmAction
            )
        }
        item(key = "strict_focus") {
            StrictFocusCard(
                strictFocus = strictFocus,
                onSaveStrictFocus = onSaveStrictFocus,
                serverNow = serverNow,
                pending = pending,
                onConfirmAction = onConfirmAction
            )
        }
        item(key = "windows_account_policies") {
            WindowsAccountPoliciesCard(
                exemptAdminsEnabled = exemptAdminsEnabled,
                disableTaskManagerEnabled = disableTaskManagerEnabled,
                pending = pending,
                onUpdateExemptAdmins = onUpdateExemptAdmins,
                onUpdateDisableTaskManager = onUpdateDisableTaskManager
            )
        }
    }
}

@Composable
internal fun WindowsAccountPoliciesCard(
    exemptAdminsEnabled: Boolean,
    disableTaskManagerEnabled: Boolean,
    pending: Boolean = false,
    onUpdateExemptAdmins: (Boolean) -> Unit,
    onUpdateDisableTaskManager: (Boolean) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    TonalSurfaceCard {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Icon(
                imageVector = Icons.Outlined.AdminPanelSettings,
                contentDescription = null,
                tint = scheme.primary,
                modifier = Modifier.size(20.dp)
            )
            Text(
                text = "Windows Account Policies",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface
            )
        }
        Text(
            text = "Control how enforcement applies to Windows user accounts.",
            style = MaterialTheme.typography.bodySmall,
            color = scheme.onSurfaceVariant,
            modifier = Modifier.padding(top = 4.dp)
        )

        Spacer(Modifier.height(14.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f).padding(end = 12.dp)) {
                Text(
                    text = "Exempt Admin Accounts",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.onSurface
                )
                Text(
                    text = "Skip locks and limits when an Administrator is signed in.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            Switch(
                enabled = !pending,
                checked = exemptAdminsEnabled,
                onCheckedChange = onUpdateExemptAdmins
            )
        }

        HorizontalDivider(
            modifier = Modifier.padding(vertical = 12.dp),
            color = scheme.outlineVariant.copy(alpha = 0.45f)
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f).padding(end = 12.dp)) {
                Text(
                    text = "Disable Task Manager (Standard Users)",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.onSurface
                )
                Text(
                    text = "Block Ctrl+Shift+Esc and Task Manager for standard accounts.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            Switch(
                enabled = !pending,
                checked = disableTaskManagerEnabled,
                onCheckedChange = onUpdateDisableTaskManager
            )
        }
    }
}

@Composable
internal fun ModesCard(
    apps: Map<String, ParentApp>,
    states: Map<String, ParentState>,
    serverNow: Long,
    modes: List<ParentMode>,
    activeMode: ActiveMode,
    expandedModeId: String?,
    newModeName: String,
    pending: Boolean = false,
    onNewModeNameChange: (String) -> Unit,
    onCreateMode: () -> Unit,
    onToggleMode: (String) -> Unit,
    onRenameMode: (String, String) -> Unit,
    onDeleteMode: (ParentMode) -> Unit,
    onSetActiveMode: (ParentMode?) -> Unit,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    var editingModeId by remember { mutableStateOf<String?>(null) }
    var showCreateDialog by remember { mutableStateOf(false) }

    TonalSurfaceCard {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f).padding(end = 8.dp)) {
                Text(
                    text = "One-Tap Modes",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface
                )
                Text(
                    text = "Switch named app rule sets with one tap.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            FilledTonalButton(
                enabled = !pending,
                onClick = { showCreateDialog = true },
                contentPadding = PaddingValues(horizontal = 12.dp, vertical = 8.dp)
            ) {
                Icon(
                    imageVector = Icons.Outlined.Add,
                    contentDescription = null,
                    modifier = Modifier.size(16.dp)
                )
                Spacer(Modifier.width(4.dp))
                Text("New Mode")
            }
        }

        if (modes.isEmpty()) {
            Spacer(Modifier.height(12.dp))
            Surface(
                shape = MaterialTheme.shapes.medium,
                color = scheme.surfaceContainerHigh,
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(
                    text = "No custom modes yet. Tap + New Mode to create one like Study Time or Weekend.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(14.dp)
                )
            }
        } else {
            Spacer(Modifier.height(14.dp))
            LazyRow(
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                modifier = Modifier.fillMaxWidth()
            ) {
                items(modes, key = { it.modeId }) { mode ->
                    val active = activeMode.modeId == mode.modeId
                    val summary = modeRuleSummary(mode)
                    ModeCarouselCard(
                        mode = mode,
                        summary = summary,
                        active = active,
                        pending = pending,
                        onToggleActive = { enabled -> onSetActiveMode(if (enabled) mode else null) },
                        onEdit = {
                            editingModeId = mode.modeId
                            onToggleMode(mode.modeId)
                        }
                    )
                }
            }
        }
    }

    if (showCreateDialog) {
        CreateModeDialog(
            name = newModeName,
            pending = pending,
            onNameChange = onNewModeNameChange,
            onDismiss = { showCreateDialog = false },
            onCreate = {
                if (modeNameValidationMessage(newModeName) == null) {
                    onCreateMode()
                    showCreateDialog = false
                }
            }
        )
    }

    val editingMode = editingModeId?.let { id -> modes.firstOrNull { it.modeId == id } }
    if (editingMode != null) {
        ModeEditorSheet(
            mode = editingMode,
            apps = apps,
            states = states,
            serverNow = serverNow,
            active = activeMode.modeId == editingMode.modeId,
            pending = pending,
            onDismiss = { editingModeId = null },
            onSetActive = { enabled -> onSetActiveMode(if (enabled) editingMode else null) },
            onRename = { newName -> onRenameMode(editingMode.modeId, newName) },
            onDelete = {
                editingModeId = null
                onDeleteMode(editingMode)
            },
            onUpdateModePolicy = onUpdateModePolicy
        )
    }
}

@Composable
private fun ModeCarouselCard(
    mode: ParentMode,
    summary: ModeRuleSummary,
    active: Boolean,
    pending: Boolean,
    onToggleActive: (Boolean) -> Unit,
    onEdit: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val container = if (active) scheme.primaryContainer else scheme.surfaceContainerHigh
    val titleColor = if (active) scheme.onPrimaryContainer else scheme.onSurface
    val subColor = if (active) scheme.onPrimaryContainer.copy(alpha = 0.8f) else scheme.onSurfaceVariant

    Surface(
        modifier = Modifier
            .width(192.dp)
            .clickable(onClick = onEdit),
        shape = MaterialTheme.shapes.large,
        color = container,
        border = if (active) {
            BorderStroke(1.5.dp, scheme.primary)
        } else {
            BorderStroke(1.dp, scheme.outlineVariant.copy(alpha = 0.5f))
        }
    ) {
        Column(
            modifier = Modifier.padding(14.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                StatusPill(
                    label = if (active) "Active" else "Off",
                    tone = if (active) StatusTone.SUCCESS else StatusTone.NEUTRAL
                )
                Switch(
                    enabled = !pending,
                    checked = active,
                    onCheckedChange = onToggleActive
                )
            }
            Column(verticalArrangement = Arrangement.spacedBy(2.dp)) {
                Text(
                    text = mode.name,
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = titleColor,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = buildString {
                        append("${summary.lockedApps} locked · ${summary.dailyLimits} limits")
                        if (summary.sessionLimits > 0) append(" · ${summary.sessionLimits} sess")
                    },
                    style = MaterialTheme.typography.labelSmall,
                    color = subColor,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
            }
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(4.dp)
            ) {
                Icon(
                    imageVector = Icons.Outlined.Edit,
                    contentDescription = null,
                    tint = subColor,
                    modifier = Modifier.size(14.dp)
                )
                Text(
                    text = "Edit rules",
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = FontWeight.Medium,
                    color = subColor
                )
            }
        }
    }
}

@Composable
private fun CreateModeDialog(
    name: String,
    pending: Boolean,
    onNameChange: (String) -> Unit,
    onDismiss: () -> Unit,
    onCreate: () -> Unit
) {
    val validation = modeNameValidationMessage(name)
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text("Create New Mode") },
        text = {
            OutlinedTextField(
                value = name,
                onValueChange = onNameChange,
                label = { Text("Mode name") },
                placeholder = { Text("Study time") },
                singleLine = true,
                isError = name.isNotEmpty() && validation != null,
                supportingText = if (name.isNotEmpty() && validation != null) {
                    { Text(validation) }
                } else null,
                modifier = Modifier.fillMaxWidth()
            )
        },
        confirmButton = {
            Button(
                enabled = !pending && validation == null,
                onClick = onCreate
            ) {
                Text("Create")
            }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) {
                Text("Cancel")
            }
        }
    )
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun ModeEditorSheet(
    mode: ParentMode,
    apps: Map<String, ParentApp>,
    states: Map<String, ParentState>,
    serverNow: Long,
    active: Boolean,
    pending: Boolean,
    onDismiss: () -> Unit,
    onSetActive: (Boolean) -> Unit,
    onRename: (String) -> Unit,
    onDelete: () -> Unit,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit
) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val scheme = MaterialTheme.colorScheme
    val usageNow by visibleUsageClock(serverNow)
    var renameText by remember(mode.modeId, mode.name) { mutableStateOf(mode.name) }
    var showDeleteConfirm by remember { mutableStateOf(false) }

    val blockableApps = remember(apps) {
        apps.values
            .filter { it.blockable }
            .sortedBy { it.label.lowercase() }
    }

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = scheme.surfaceContainerLow
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp)
                .padding(bottom = 20.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f).padding(end = 8.dp)) {
                    Text(
                        text = mode.name,
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    val summary = modeRuleSummary(mode)
                    Text(
                        text = "${summary.lockedApps} locked · ${summary.dailyLimits} limits",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant
                    )
                }
                Switch(
                    enabled = !pending,
                    checked = active,
                    onCheckedChange = onSetActive
                )
            }

            Spacer(Modifier.height(12.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                OutlinedTextField(
                    value = renameText,
                    onValueChange = { renameText = it },
                    label = { Text("Mode name") },
                    singleLine = true,
                    modifier = Modifier.weight(1f)
                )
                FilledTonalButton(
                    enabled = !pending && renameText.trim().isNotBlank() && renameText.trim() != mode.name,
                    onClick = { onRename(renameText.trim()) }
                ) {
                    Text("Save")
                }
                IconButton(
                    enabled = !pending,
                    onClick = { showDeleteConfirm = true }
                ) {
                    Icon(
                        imageVector = Icons.Outlined.DeleteOutline,
                        contentDescription = "Delete mode",
                        tint = scheme.error
                    )
                }
            }

            Spacer(Modifier.height(14.dp))
            Text(
                text = "App Rules",
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.SemiBold,
                color = scheme.onSurface
            )
            Spacer(Modifier.height(6.dp))

            LazyColumn(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(340.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                items(blockableApps, key = { it.packageName }) { app ->
                    ModeAppPolicyRow(
                        modeId = mode.modeId,
                        app = app,
                        policy = mode.appPolicies[app.packageName] ?: ParentPolicy(),
                        usageMsToday = modeUsageMs(app.packageName, states, usageNow),
                        pending = pending,
                        onUpdateModePolicy = onUpdateModePolicy
                    )
                }
            }
        }
    }

    if (showDeleteConfirm) {
        ConfirmActionDialog(
            title = "Delete \"${mode.name}\"?",
            message = "This removes the mode and its per-app rules. Auto-mode rules targeting it will also stop matching.",
            confirmLabel = "Delete",
            destructive = true,
            icon = Icons.Outlined.DeleteOutline,
            onDismiss = { showDeleteConfirm = false },
            onConfirm = {
                showDeleteConfirm = false
                onDelete()
            }
        )
    }
}

@Composable
internal fun ModeSummaryRow(
    apps: Map<String, ParentApp>,
    states: Map<String, ParentState>,
    serverNow: Long,
    mode: ParentMode,
    expanded: Boolean,
    active: Boolean,
    pending: Boolean = false,
    onToggleMode: (String) -> Unit,
    onRenameMode: (String, String) -> Unit,
    onDeleteMode: (ParentMode) -> Unit,
    onSetActiveMode: (ParentMode?) -> Unit,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit
) {
    val summary = modeRuleSummary(mode)
    ModeCarouselCard(
        mode = mode,
        summary = summary,
        active = active,
        pending = pending,
        onToggleActive = { enabled -> onSetActiveMode(if (enabled) mode else null) },
        onEdit = { onToggleMode(mode.modeId) }
    )
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun ModeAppPolicyRow(
    modeId: String,
    app: ParentApp,
    policy: ParentPolicy,
    usageMsToday: Long,
    pending: Boolean = false,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val limitReached = policy.dailyLimitMinutes?.let { usageMsToday >= it * 60_000L } == true
    val usageLabel = policy.dailyLimitMinutes?.let { limit ->
        "${formatUsage(usageMsToday)} / ${limit}m today"
    } ?: "${formatUsage(usageMsToday)} today"

    Surface(
        modifier = Modifier.fillMaxWidth(),
        shape = MaterialTheme.shapes.medium,
        color = scheme.surfaceContainerHigh
    ) {
        Column(
            modifier = Modifier.padding(12.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                AppMonogram(label = app.label, packageName = app.packageName, size = 36.dp)
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        text = app.label,
                        style = MaterialTheme.typography.bodyMedium,
                        fontWeight = FontWeight.SemiBold,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Text(
                        text = usageLabel,
                        style = MaterialTheme.typography.labelSmall,
                        color = if (limitReached) scheme.error else scheme.onSurfaceVariant
                    )
                }
                Switch(
                    enabled = !pending,
                    checked = !policy.manualBlocked,
                    onCheckedChange = { allowed ->
                        onUpdateModePolicy(modeId, app.packageName, policy.copy(manualBlocked = !allowed))
                    }
                )
            }
            FlowRow(
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                listOf(15, 30, 60, 120).forEach { mins ->
                    FilterChip(
                        selected = policy.dailyLimitMinutes == mins,
                        enabled = !pending,
                        onClick = {
                            onUpdateModePolicy(
                                modeId,
                                app.packageName,
                                policy.copy(dailyLimitMinutes = if (policy.dailyLimitMinutes == mins) null else mins)
                            )
                        },
                        label = { Text(if (mins >= 60) "${mins / 60}h" else "${mins}m") }
                    )
                }
                FilterChip(
                    selected = policy.dailyLimitMinutes == null,
                    enabled = !pending,
                    onClick = {
                        onUpdateModePolicy(modeId, app.packageName, policy.copy(dailyLimitMinutes = null))
                    },
                    label = { Text("No limit") }
                )
            }
        }
    }
}

private data class TimePickerRequest(
    val title: String,
    val initialMinute: Int,
    val onPick: (Int) -> Unit
)

@Composable
internal fun ScheduleCard(
    schedule: ControlSchedule,
    onSaveSchedule: (ControlSchedule) -> Unit,
    pending: Boolean = false,
    serverNow: Long = System.currentTimeMillis(),
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() }
) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors

    var draftStart by remember(schedule.startMinute) { mutableIntStateOf(schedule.startMinute) }
    var draftEnd by remember(schedule.endMinute) { mutableIntStateOf(schedule.endMinute) }
    var weeklyDay by remember(schedule.weeklyWindows) { mutableStateOf("mon") }
    var weeklyStart by remember { mutableIntStateOf(8 * 60) }
    var weeklyEnd by remember { mutableIntStateOf(21 * 60) }
    var draftOverrideHint by remember { mutableStateOf<String?>(null) }
    var pickerRequest by remember { mutableStateOf<TimePickerRequest?>(null) }
    var validationError by remember { mutableStateOf<String?>(null) }

    val weeklyWindows = schedule.weeklyWindows.orEmpty()
    val (todayKey, nowMinute) = remember(serverNow) { currentDayKeyAndMinute(serverNow) }

    TonalSurfaceCard {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f).padding(end = 12.dp)) {
                Text(
                    text = "Allowed Hours",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface
                )
                Text(
                    text = "Laptop locks outside allowed windows (laptop local time).",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            Switch(
                enabled = !pending,
                checked = schedule.enabled,
                onCheckedChange = { enabled ->
                    onConfirmAction(
                        if (enabled) "Enable Allowed Hours?" else "Disable Allowed Hours?",
                        if (enabled) {
                            "The laptop will lock outside the configured allowed hours."
                        } else {
                            "The laptop will no longer enforce time-of-day lock windows."
                        },
                        if (enabled) "Enable" else "Disable",
                        false
                    ) { onSaveSchedule(schedule.copy(enabled = enabled)) }
                }
            )
        }

        Spacer(Modifier.height(14.dp))

        // Daily start/end chips using M3 TimePickerDialog
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            AssistChip(
                enabled = !pending,
                onClick = {
                    pickerRequest = TimePickerRequest(
                        title = "Allowed from",
                        initialMinute = draftStart,
                        onPick = { picked ->
                            draftStart = picked
                            validationError = null
                        }
                    )
                },
                leadingIcon = {
                    Icon(Icons.Outlined.Schedule, contentDescription = null, modifier = Modifier.size(16.dp))
                },
                label = { Text("From ${formatMinuteOfDay(draftStart)}") },
                modifier = Modifier.weight(1f)
            )
            AssistChip(
                enabled = !pending,
                onClick = {
                    pickerRequest = TimePickerRequest(
                        title = "Allowed until",
                        initialMinute = draftEnd,
                        onPick = { picked ->
                            draftEnd = picked
                            validationError = null
                        }
                    )
                },
                leadingIcon = {
                    Icon(Icons.Outlined.Schedule, contentDescription = null, modifier = Modifier.size(16.dp))
                },
                label = { Text("Until ${formatMinuteOfDay(draftEnd)}") },
                modifier = Modifier.weight(1f)
            )
        }
        validationError?.let {
            Text(
                text = it,
                color = scheme.error,
                style = MaterialTheme.typography.labelSmall,
                modifier = Modifier.padding(top = 4.dp)
            )
        }
        if (draftStart != schedule.startMinute || draftEnd != schedule.endMinute) {
            Spacer(Modifier.height(8.dp))
            Button(
                enabled = !pending,
                onClick = {
                    if (draftStart == draftEnd) {
                        validationError = "Start and end times cannot be the same."
                    } else {
                        validationError = null
                        onConfirmAction(
                            "Save Allowed Hours?",
                            "The laptop will be allowed from ${formatMinuteOfDay(draftStart)} to ${formatMinuteOfDay(draftEnd)} and locked outside this window.",
                            "Save",
                            false
                        ) { onSaveSchedule(schedule.copy(startMinute = draftStart, endMinute = draftEnd)) }
                    }
                },
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Save Daily Window")
            }
        }

        Spacer(Modifier.height(16.dp))

        // Visual 7-row x 24h weekly allowed hours timeline
        Text(
            text = "Weekly Timeline",
            style = MaterialTheme.typography.titleSmall,
            fontWeight = FontWeight.SemiBold,
            color = scheme.onSurface
        )
        Text(
            text = "Tap a day row to prefill its draft override below, then tap Add to save.",
            style = MaterialTheme.typography.labelSmall,
            color = scheme.onSurfaceVariant
        )
        Spacer(Modifier.height(8.dp))

        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(start = 36.dp),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                listOf("00", "06", "12", "18", "24").forEach { tick ->
                    Text(
                        text = tick,
                        style = MaterialTheme.typography.labelSmall,
                        color = scheme.onSurfaceVariant
                    )
                }
            }
            WEEK_DAYS.forEach { (key, label) ->
                val dayWindows = weeklyWindows[key].orEmpty().ifEmpty {
                    listOf(ControlTimeWindow(draftStart, draftEnd))
                }
                val isToday = key == todayKey
                val isSelected = key == weeklyDay
                val allowedColor = if (schedule.enabled) extended.success else scheme.primary.copy(alpha = 0.55f)
                val lockedColor = scheme.surfaceContainerHighest
                val markerColor = scheme.error

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(8.dp))
                        .background(if (isSelected) scheme.surfaceContainerHigh else scheme.surfaceContainerLow)
                        .clickable(enabled = !pending) {
                            weeklyDay = key
                            val first = weeklyWindows[key]?.firstOrNull()
                            val startMin = first?.startMinute ?: draftStart
                            val endMin = first?.endMinute ?: weeklyEnd
                            weeklyEnd = endMin
                            pickerRequest = TimePickerRequest(
                                title = "$label draft override start",
                                initialMinute = startMin,
                                onPick = { picked ->
                                    weeklyStart = picked
                                    draftOverrideHint = "Draft override selected for $label (${formatMinuteOfDay(picked)}–${formatMinuteOfDay(weeklyEnd)}) — tap Add below to save."
                                }
                            )
                        }
                        .padding(horizontal = 4.dp, vertical = 5.dp)
                        .semantics {
                            val summary = dayWindows.joinToString(", ") {
                                "${formatMinuteOfDay(it.startMinute)} to ${formatMinuteOfDay(it.endMinute)}"
                            }
                            contentDescription = "$label allowed hours: $summary"
                        },
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = label,
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = if (isToday || isSelected) FontWeight.Bold else FontWeight.Medium,
                        color = if (isToday) scheme.primary else scheme.onSurfaceVariant,
                        modifier = Modifier.width(32.dp)
                    )
                    Canvas(
                        modifier = Modifier
                            .weight(1f)
                            .height(14.dp)
                            .clip(RoundedCornerShape(4.dp))
                    ) {
                        drawRoundRect(
                            color = lockedColor,
                            topLeft = Offset.Zero,
                            size = size,
                            cornerRadius = CornerRadius(4.dp.toPx(), 4.dp.toPx())
                        )
                        dayWindows.forEach { window ->
                            val s = window.startMinute.coerceIn(0, 1440) / 1440f
                            val e = window.endMinute.coerceIn(0, 1440) / 1440f
                            if (e > s) {
                                drawRect(
                                    color = allowedColor,
                                    topLeft = Offset(s * size.width, 0f),
                                    size = Size((e - s) * size.width, size.height)
                                )
                            } else if (e < s) {
                                drawRect(
                                    color = allowedColor,
                                    topLeft = Offset(s * size.width, 0f),
                                    size = Size((1f - s) * size.width, size.height)
                                )
                                drawRect(
                                    color = allowedColor,
                                    topLeft = Offset.Zero,
                                    size = Size(e * size.width, size.height)
                                )
                            }
                        }
                        if (isToday) {
                            val nowX = (nowMinute.coerceIn(0, 1440) / 1440f) * size.width
                            drawRect(
                                color = markerColor,
                                topLeft = Offset((nowX - 1.dp.toPx()).coerceAtLeast(0f), 0f),
                                size = Size(2.dp.toPx(), size.height)
                            )
                        }
                    }
                }
            }
        }

        Spacer(Modifier.height(12.dp))

        // Add weekly override using TimePickerDialog chips
        Text(
            text = "Add Override Window",
            style = MaterialTheme.typography.labelLarge,
            fontWeight = FontWeight.SemiBold,
            color = scheme.onSurface
        )
        LazyRow(
            modifier = Modifier.padding(top = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            items(WEEK_DAYS, key = { it.first }) { (key, label) ->
                FilterChip(
                    selected = weeklyDay == key,
                    onClick = { weeklyDay = key },
                    label = { Text(label) }
                )
            }
        }
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            AssistChip(
                enabled = !pending,
                onClick = {
                    pickerRequest = TimePickerRequest(
                        title = "Override start",
                        initialMinute = weeklyStart,
                        onPick = { weeklyStart = it }
                    )
                },
                label = { Text(formatMinuteOfDay(weeklyStart)) },
                modifier = Modifier.weight(1f)
            )
            AssistChip(
                enabled = !pending,
                onClick = {
                    pickerRequest = TimePickerRequest(
                        title = "Override end",
                        initialMinute = weeklyEnd,
                        onPick = { weeklyEnd = it }
                    )
                },
                label = { Text(formatMinuteOfDay(weeklyEnd)) },
                modifier = Modifier.weight(1f)
            )
            FilledTonalButton(
                enabled = !pending && weeklyStart != weeklyEnd,
                onClick = {
                    val updated = weeklyWindows.toMutableMap()
                    val currentList = updated[weeklyDay].orEmpty()
                    if (currentList.none { it.startMinute == weeklyStart && it.endMinute == weeklyEnd }) {
                        updated[weeklyDay] = currentList + ControlTimeWindow(weeklyStart, weeklyEnd)
                        onSaveSchedule(schedule.copy(weeklyWindows = updated))
                        draftOverrideHint = null
                    }
                }
            ) {
                Text("Add")
            }
        }
        draftOverrideHint?.let { hint ->
            Text(
                text = hint,
                style = MaterialTheme.typography.labelSmall,
                color = scheme.primary,
                modifier = Modifier.padding(top = 6.dp)
            )
        }

        val entries = WEEK_DAYS.mapNotNull { (key, label) ->
            val windows = weeklyWindows[key].orEmpty()
            if (windows.isEmpty()) null else Triple(key, label, windows)
        }
        if (entries.isNotEmpty()) {
            Spacer(Modifier.height(10.dp))
            Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                entries.forEach { (key, label, windows) ->
                    windows.forEachIndexed { index, window ->
                        Surface(
                            shape = MaterialTheme.shapes.small,
                            color = scheme.surfaceContainerHigh,
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Row(
                                modifier = Modifier.padding(start = 12.dp, end = 4.dp, top = 4.dp, bottom = 4.dp),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "$label · ${formatMinuteOfDay(window.startMinute)}–${formatMinuteOfDay(window.endMinute)}",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = scheme.onSurface
                                )
                                IconButton(
                                    enabled = !pending,
                                    onClick = {
                                        val updated = weeklyWindows.toMutableMap()
                                        val remaining = updated[key].orEmpty().filterIndexed { i, _ -> i != index }
                                        if (remaining.isEmpty()) updated.remove(key) else updated[key] = remaining
                                        onSaveSchedule(schedule.copy(weeklyWindows = updated.ifEmpty { null }))
                                    }
                                ) {
                                    Icon(
                                        imageVector = Icons.Outlined.Close,
                                        contentDescription = "Remove window",
                                        tint = scheme.error,
                                        modifier = Modifier.size(18.dp)
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }

    pickerRequest?.let { req ->
        TimePickerDialog(
            title = req.title,
            initialHour = (req.initialMinute / 60).coerceIn(0, 23),
            initialMinute = (req.initialMinute % 60).coerceIn(0, 59),
            onDismiss = { pickerRequest = null },
            onConfirm = { h, m ->
                req.onPick(h * 60 + m)
                pickerRequest = null
            }
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun BudgetAndBonusCard(
    budget: ControlBudget?,
    bonus: ControlBonusGrants,
    onSetBudget: (Int?) -> Unit,
    onGrantDeviceBonus: (Int) -> Unit,
    onResetBonus: () -> Unit,
    serverNow: Long = System.currentTimeMillis(),
    pending: Boolean = false,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() }
) {
    val scheme = MaterialTheme.colorScheme
    var budgetMinutes by remember(budget?.dailyLimitMinutes) {
        mutableIntStateOf(budget?.dailyLimitMinutes ?: 0)
    }
    val todayKey = remember(serverNow) { bonusDayKeyUtc(serverNow) }
    val todayBonus = bonus.takeIf { it.dayKey == todayKey }
    val todayDeviceBonus = todayBonus?.deviceBonusMinutes ?: 0
    val hasActiveBonus = todayDeviceBonus > 0 || !todayBonus?.appBonusMinutes.isNullOrEmpty()

    TonalSurfaceCard {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Daily Budget & Bonus",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface
                )
                Text(
                    text = "Cap total laptop screen time or grant bonus minutes.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
            StatusPill(
                label = if (budgetMinutes <= 0) "No cap" else formatUsage(budgetMinutes * 60_000L),
                tone = if (budgetMinutes <= 0) StatusTone.NEUTRAL else StatusTone.INFO,
                icon = Icons.Outlined.Timer,
                showDot = false
            )
        }

        Spacer(Modifier.height(14.dp))

        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            FilledTonalIconButton(
                enabled = !pending && budgetMinutes > 0,
                onClick = {
                    val next = (budgetMinutes - 15).coerceAtLeast(0)
                    budgetMinutes = next
                    onSetBudget(next.takeIf { it > 0 })
                }
            ) {
                Icon(Icons.Outlined.Remove, contentDescription = "Decrease budget by 15 minutes")
            }
            Slider(
                value = budgetMinutes.coerceIn(0, 360).toFloat(),
                onValueChange = { raw ->
                    budgetMinutes = ((raw / 15f).roundToInt() * 15).coerceIn(0, 360)
                },
                onValueChangeFinished = {
                    onSetBudget(budgetMinutes.takeIf { it > 0 })
                },
                valueRange = 0f..360f,
                enabled = !pending,
                modifier = Modifier.weight(1f)
            )
            FilledTonalIconButton(
                enabled = !pending && budgetMinutes < 360,
                onClick = {
                    val next = (budgetMinutes + 15).coerceAtMost(360)
                    budgetMinutes = next
                    onSetBudget(next)
                }
            ) {
                Icon(Icons.Outlined.Add, contentDescription = "Increase budget by 15 minutes")
            }
        }

        HorizontalDivider(
            modifier = Modifier.padding(vertical = 12.dp),
            color = scheme.outlineVariant.copy(alpha = 0.45f)
        )

        Text(
            text = "Today's Laptop Bonus: +${todayDeviceBonus}m",
            style = MaterialTheme.typography.titleSmall,
            fontWeight = FontWeight.SemiBold,
            color = scheme.onSurface
        )
        Spacer(Modifier.height(8.dp))

        FlowRow(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            listOf(15, 30, 60).forEach { mins ->
                FilledTonalButton(
                    enabled = !pending,
                    onClick = { onGrantDeviceBonus(mins) },
                    contentPadding = PaddingValues(horizontal = 14.dp, vertical = 8.dp)
                ) {
                    Text("+${mins}m")
                }
            }
            TextButton(
                enabled = !pending && hasActiveBonus,
                onClick = {
                    onConfirmAction(
                        "Reset today's bonus?",
                        "This clears all device and per-app bonus minutes granted today.",
                        "Reset",
                        true,
                        onResetBonus
                    )
                }
            ) {
                Text("Reset")
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun AutoModesCard(
    modes: List<ParentMode>,
    autoModes: List<ControlAutoModeRule>,
    onSaveAutoModes: (List<ControlAutoModeRule>) -> Unit,
    pending: Boolean = false,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() }
) {
    val scheme = MaterialTheme.colorScheme
    var selectedModeId by remember { mutableStateOf(modes.firstOrNull()?.modeId.orEmpty()) }
    LaunchedEffect(modes) {
        if (selectedModeId.isBlank() || modes.none { it.modeId == selectedModeId }) {
            selectedModeId = modes.firstOrNull()?.modeId.orEmpty()
        }
    }
    var selectedDays by remember { mutableStateOf(WEEK_DAYS.map { it.first }.toSet()) }
    var startMinute by remember { mutableIntStateOf(16 * 60) }
    var endMinute by remember { mutableIntStateOf(19 * 60) }
    var pickerRequest by remember { mutableStateOf<TimePickerRequest?>(null) }
    var ruleError by remember { mutableStateOf<String?>(null) }

    TonalSurfaceCard {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            Icon(
                imageVector = Icons.Outlined.Tune,
                contentDescription = null,
                tint = scheme.primary,
                modifier = Modifier.size(20.dp)
            )
            Text(
                text = "Auto Modes",
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface
            )
        }
        Text(
            text = "Automatically activate a mode during scheduled hours.",
            style = MaterialTheme.typography.bodySmall,
            color = scheme.onSurfaceVariant,
            modifier = Modifier.padding(top = 4.dp)
        )
        if (modes.isEmpty()) {
            Spacer(Modifier.height(10.dp))
            Text(
                text = "Create a mode above first to schedule it.",
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant
            )
            return@TonalSurfaceCard
        }

        LazyRow(
            modifier = Modifier.padding(top = 12.dp),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            items(modes, key = { it.modeId }) { mode ->
                val selected = mode.modeId == selectedModeId
                FilterChip(
                    selected = selected,
                    onClick = { selectedModeId = mode.modeId },
                    label = { Text(mode.name, maxLines = 1, overflow = TextOverflow.Ellipsis) },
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

        Spacer(Modifier.height(8.dp))
        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            WEEK_DAYS.forEach { (key, label) ->
                val isSelected = key in selectedDays
                FilterChip(
                    selected = isSelected,
                    onClick = {
                        selectedDays = if (isSelected) selectedDays - key else selectedDays + key
                        ruleError = null
                    },
                    label = { Text(label) }
                )
            }
        }

        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 10.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            AssistChip(
                enabled = !pending,
                onClick = {
                    pickerRequest = TimePickerRequest(
                        title = "Auto mode start",
                        initialMinute = startMinute,
                        onPick = {
                            startMinute = it
                            ruleError = null
                        }
                    )
                },
                label = { Text("From ${formatMinuteOfDay(startMinute)}") },
                modifier = Modifier.weight(1f)
            )
            AssistChip(
                enabled = !pending,
                onClick = {
                    pickerRequest = TimePickerRequest(
                        title = "Auto mode end",
                        initialMinute = endMinute,
                        onPick = {
                            endMinute = it
                            ruleError = null
                        }
                    )
                },
                label = { Text("Until ${formatMinuteOfDay(endMinute)}") },
                modifier = Modifier.weight(1f)
            )
            Button(
                enabled = !pending,
                onClick = {
                    val modeId = selectedModeId.ifBlank { modes.first().modeId }
                    val daysList = WEEK_DAYS.map { it.first }.filter { it in selectedDays }
                    val isDuplicate = autoModes.any {
                        it.modeId == modeId &&
                            it.startMinute == startMinute &&
                            it.endMinute == endMinute &&
                            it.days.toSet() == selectedDays
                    }
                    when {
                        startMinute == endMinute -> ruleError = "Start and end must differ"
                        daysList.isEmpty() -> ruleError = "Select at least one day"
                        isDuplicate -> ruleError = "This rule already exists"
                        else -> {
                            ruleError = null
                            onSaveAutoModes(
                                autoModes + ControlAutoModeRule(
                                    modeId = modeId,
                                    days = daysList,
                                    startMinute = startMinute,
                                    endMinute = endMinute
                                )
                            )
                        }
                    }
                }
            ) {
                Text("Add")
            }
        }
        ruleError?.let {
            Text(
                text = it,
                color = scheme.error,
                style = MaterialTheme.typography.labelSmall,
                modifier = Modifier.padding(top = 4.dp)
            )
        }

        if (autoModes.isNotEmpty()) {
            Spacer(Modifier.height(12.dp))
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                autoModes.forEachIndexed { idx, rule ->
                    val modeName = modes.firstOrNull { it.modeId == rule.modeId }?.name ?: rule.modeId
                    val daySummary = if (rule.days.size == 7) {
                        "Every day"
                    } else {
                        rule.days.joinToString(", ") { it.replaceFirstChar(Char::uppercase) }
                    }
                    Surface(
                        shape = MaterialTheme.shapes.medium,
                        color = scheme.surfaceContainerHigh,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.padding(start = 12.dp, end = 4.dp, top = 8.dp, bottom = 8.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    text = "$modeName · ${formatMinuteOfDay(rule.startMinute)}–${formatMinuteOfDay(rule.endMinute)}",
                                    style = MaterialTheme.typography.bodyMedium,
                                    fontWeight = FontWeight.Medium,
                                    color = scheme.onSurface
                                )
                                Text(
                                    text = daySummary,
                                    style = MaterialTheme.typography.labelSmall,
                                    color = scheme.onSurfaceVariant
                                )
                            }
                            IconButton(
                                enabled = !pending,
                                onClick = {
                                    onConfirmAction(
                                        "Delete auto mode rule?",
                                        "Remove $modeName (${formatMinuteOfDay(rule.startMinute)}–${formatMinuteOfDay(rule.endMinute)})?",
                                        "Delete",
                                        true
                                    ) { onSaveAutoModes(autoModes.filterIndexed { i, _ -> i != idx }) }
                                }
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.Close,
                                    contentDescription = "Remove rule",
                                    tint = scheme.error
                                )
                            }
                        }
                    }
                }
            }
        }
    }

    pickerRequest?.let { req ->
        TimePickerDialog(
            title = req.title,
            initialHour = (req.initialMinute / 60).coerceIn(0, 23),
            initialMinute = (req.initialMinute % 60).coerceIn(0, 59),
            onDismiss = { pickerRequest = null },
            onConfirm = { h, m ->
                req.onPick(h * 60 + m)
                pickerRequest = null
            }
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
internal fun StrictFocusCard(
    strictFocus: ControlStrictFocus,
    onSaveStrictFocus: (ControlStrictFocus) -> Unit,
    serverNow: Long = System.currentTimeMillis(),
    pending: Boolean = false,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit = { _, _, _, _, action -> action() }
) {
    val scheme = MaterialTheme.colorScheme
    var selectedDurationMinutes by remember { mutableIntStateOf(60) }
    val container = if (strictFocus.enabled) scheme.tertiaryContainer else scheme.surfaceContainerLow
    val contentColor = if (strictFocus.enabled) scheme.onTertiaryContainer else scheme.onSurface
    val subColor = if (strictFocus.enabled) {
        scheme.onTertiaryContainer.copy(alpha = 0.85f)
    } else {
        scheme.onSurfaceVariant
    }

    TonalSurfaceCard(
        containerColor = container,
        border = if (strictFocus.enabled) {
            BorderStroke(1.dp, scheme.tertiary.copy(alpha = 0.55f))
        } else {
            BorderStroke(1.dp, scheme.outlineVariant.copy(alpha = 0.5f))
        }
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(
                modifier = Modifier
                    .size(44.dp)
                    .clip(CircleShape)
                    .background(
                        if (strictFocus.enabled) scheme.tertiary.copy(alpha = 0.18f)
                        else scheme.surfaceContainerHigh
                    ),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Outlined.Shield,
                    contentDescription = null,
                    tint = if (strictFocus.enabled) scheme.tertiary else scheme.onSurfaceVariant,
                    modifier = Modifier.size(22.dp)
                )
            }
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "Strict Focus",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = contentColor
                )
                Text(
                    text = "60s cooldown + 4-word phrase + Parent PIN",
                    style = MaterialTheme.typography.bodySmall,
                    fontWeight = FontWeight.Medium,
                    color = subColor
                )
            }
            Switch(
                enabled = !pending,
                checked = strictFocus.enabled,
                onCheckedChange = { enabled ->
                    val until = if (enabled && selectedDurationMinutes > 0) {
                        serverNow + selectedDurationMinutes * 60_000L
                    } else 0L
                    onConfirmAction(
                        if (enabled) "Enable Strict Focus?" else "Disable Strict Focus?",
                        if (enabled) {
                            "Exiting focus locks will require a 60s cooldown, a 4-word phrase, and the Parent PIN."
                        } else {
                            "Normal lock exit rules will apply."
                        },
                        if (enabled) "Enable" else "Disable",
                        enabled
                    ) { onSaveStrictFocus(strictFocus.copy(enabled = enabled, until = until)) }
                }
            )
        }

        if (strictFocus.enabled && strictFocus.until > 0L) {
            Spacer(Modifier.height(10.dp))
            StatusPill(
                label = "Active until ${formatTimestamp(strictFocus.until)}",
                tone = StatusTone.WARNING,
                icon = Icons.Outlined.Security,
                showDot = false
            )
        }

        Spacer(Modifier.height(12.dp))
        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            listOf(30 to "30m", 60 to "1h", 120 to "2h", 0 to "No limit").forEach { (mins, label) ->
                FilterChip(
                    selected = selectedDurationMinutes == mins,
                    enabled = !pending,
                    onClick = { selectedDurationMinutes = mins },
                    label = { Text(label) }
                )
            }
        }

        Spacer(Modifier.height(8.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Require 60s cooldown + 4-word phrase + Parent PIN to exit",
                style = MaterialTheme.typography.bodySmall,
                color = if (strictFocus.enabled) contentColor else subColor,
                modifier = Modifier.weight(1f).padding(end = 8.dp)
            )
            Switch(
                enabled = strictFocus.enabled && !pending,
                checked = strictFocus.challengeRequired,
                onCheckedChange = { required ->
                    onSaveStrictFocus(strictFocus.copy(challengeRequired = required))
                }
            )
        }
    }
}
