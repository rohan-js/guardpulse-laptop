package com.guardpulse.parentcontrol.parent.feature.settings

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.os.Build
import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.KeyboardArrowRight
import androidx.compose.material.icons.automirrored.outlined.Logout
import androidx.compose.material.icons.outlined.BugReport
import androidx.compose.material.icons.outlined.ContentCopy
import androidx.compose.material.icons.outlined.DarkMode
import androidx.compose.material.icons.outlined.DeleteForever
import androidx.compose.material.icons.outlined.FamilyRestroom
import androidx.compose.material.icons.outlined.History
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.outlined.LightMode
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material.icons.outlined.NotificationsActive
import androidx.compose.material.icons.outlined.Palette
import androidx.compose.material.icons.outlined.Public
import androidx.compose.material.icons.outlined.SettingsBrightness
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.guardpulse.parentcontrol.parent.BuildConfig
import com.guardpulse.parentcontrol.parent.core.preferences.ParentPreferences
import com.guardpulse.parentcontrol.parent.isNewerLaptopVersion
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.SettingsGroupCard
import com.guardpulse.parentcontrol.parent.ui.components.SettingsGroupDivider
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.ThemeMode

/**
 * Grouped Material 3 Expressive hub linking to every Laptop settings sub-screen,
 * with live trailing status badges, inline Appearance card, and 2-step Account Deletion.
 */
@Composable
fun SettingsHubScreen(
    preferences: ParentPreferences,
    safetyActive: Boolean,
    alertsEnabled: Boolean,
    unreadEventsCount: Int,
    pinConfigured: Boolean,
    biometricEnabled: Boolean,
    onOpenSafetyWebsites: () -> Unit,
    onOpenPinLock: () -> Unit,
    onOpenFamily: () -> Unit,
    onOpenNotificationsGuide: () -> Unit,
    onOpenEvents: () -> Unit,
    onOpenDiagnostics: () -> Unit,
    onDeleteAccount: () -> Unit = {},
    appVersion: String? = null,
    latestLaptopVersion: String? = null,
    modifier: Modifier = Modifier,
    selectedDeviceLabel: String? = null,
    selectedDeviceId: String? = null,
    onSignOut: (() -> Unit)? = null
) {
    val context = LocalContext.current
    val themeMode by preferences.themeMode.collectAsStateWithLifecycle()
    val dynamicColor by preferences.dynamicColor.collectAsStateWithLifecycle()
    var deleteConfirmStep by remember { mutableIntStateOf(0) }
    val updateAvailable = isNewerLaptopVersion(appVersion, latestLaptopVersion)

    LazyColumn(
        modifier = modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 16.dp),
        verticalArrangement = Arrangement.spacedBy(20.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                Text(
                    text = "Settings",
                    style = MaterialTheme.typography.headlineSmall,
                    color = MaterialTheme.colorScheme.onSurface,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = selectedDeviceLabel?.let { "Managing $it" }
                        ?: "Manage protection, alerts, family access, and appearance.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        item {
            AppearanceCard(
                themeMode = themeMode,
                dynamicColor = dynamicColor,
                onThemeModeChange = preferences::setThemeMode,
                onDynamicColorChange = preferences::setDynamicColor
            )
        }

        item {
            SettingsGroupCard(title = "Protection & Access") {
                SettingsNavRow(
                    icon = Icons.Outlined.Public,
                    title = "Safety & Websites",
                    subtitle = "Portable/USB guards, SafeSearch, Pomodoro & site rules",
                    badgeLabel = if (safetyActive) "Active" else "Off",
                    badgeTone = if (safetyActive) StatusTone.SUCCESS else StatusTone.NEUTRAL,
                    onClick = onOpenSafetyWebsites
                )
                SettingsGroupDivider()
                SettingsNavRow(
                    icon = Icons.Outlined.Lock,
                    title = "PIN & App Lock",
                    subtitle = if (biometricEnabled) "Biometric lock enabled" else "6-digit laptop PIN & biometric lock",
                    badgeLabel = if (pinConfigured) "PIN Set" else "Missing",
                    badgeTone = if (pinConfigured) StatusTone.SUCCESS else StatusTone.WARNING,
                    onClick = onOpenPinLock
                )
                SettingsGroupDivider()
                SettingsNavRow(
                    icon = Icons.Outlined.FamilyRestroom,
                    title = "Family & Messages",
                    subtitle = "Laptop banner messages & co-parent access",
                    onClick = onOpenFamily
                )
            }
        }

        item {
            SettingsGroupCard(title = "Alerts & Diagnostics") {
                SettingsNavRow(
                    icon = Icons.Outlined.NotificationsActive,
                    title = "Notifications & Battery",
                    subtitle = "WorkManager alerts & phone autostart guide",
                    badgeLabel = if (alertsEnabled) "Alerts On" else "Alerts Off",
                    badgeTone = if (alertsEnabled) StatusTone.SUCCESS else StatusTone.WARNING,
                    onClick = onOpenNotificationsGuide
                )
                SettingsGroupDivider()
                SettingsNavRow(
                    icon = Icons.Outlined.History,
                    title = "Events & Tamper Log",
                    subtitle = "Review protection alerts and tamper history",
                    badgeLabel = if (unreadEventsCount > 0) "$unreadEventsCount" else "All clear",
                    badgeTone = if (unreadEventsCount > 0) StatusTone.ERROR else StatusTone.NEUTRAL,
                    onClick = onOpenEvents
                )
                SettingsGroupDivider()
                SettingsNavRow(
                    icon = Icons.Outlined.BugReport,
                    title = "Diagnostics & Health",
                    subtitle = "Protection health, hardening, snapshot & logs",
                    badgeLabel = when {
                        updateAvailable -> "Update"
                        !appVersion.isNullOrBlank() -> "v${appVersion.removePrefix("v")}"
                        else -> null
                    },
                    badgeTone = if (updateAvailable) StatusTone.INFO else StatusTone.NEUTRAL,
                    onClick = onOpenDiagnostics
                )
            }
        }

        item {
            SettingsGroupCard(title = "Account & Data") {
                if (onSignOut != null) {
                    SettingsNavRow(
                        icon = Icons.AutoMirrored.Outlined.Logout,
                        title = "Sign Out",
                        subtitle = "Sign out of your parent account on this phone",
                        onClick = onSignOut
                    )
                    SettingsGroupDivider()
                }
                SettingsNavRow(
                    icon = Icons.Outlined.DeleteForever,
                    title = "Delete Account & Data",
                    subtitle = "Permanently erase your parent account and paired links",
                    iconContainerColor = MaterialTheme.colorScheme.errorContainer,
                    iconTint = MaterialTheme.colorScheme.onErrorContainer,
                    titleColor = MaterialTheme.colorScheme.error,
                    onClick = { deleteConfirmStep = 1 }
                )
            }
        }

        item {
            AboutDeviceCard(
                phoneVersion = BuildConfig.VERSION_NAME,
                laptopVersion = appVersion,
                deviceId = selectedDeviceId,
                onCopyDeviceId = { id ->
                    val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as? ClipboardManager
                    clipboard?.setPrimaryClip(ClipData.newPlainText("GuardPulse Device ID", id))
                    Toast.makeText(context, "Device ID copied", Toast.LENGTH_SHORT).show()
                }
            )
        }
    }

    if (deleteConfirmStep == 1) {
        ConfirmActionDialog(
            title = "Delete Account & All Data?",
            message = "This permanently deletes your parent account, removes your ownership links, and clears all associated device references. This cannot be undone.",
            confirmLabel = "Continue",
            destructive = true,
            onDismiss = { deleteConfirmStep = 0 },
            onConfirm = { deleteConfirmStep = 2 }
        )
    }

    if (deleteConfirmStep == 2) {
        ConfirmActionDialog(
            title = "Final Confirmation",
            message = "Are you completely sure? All paired laptop links and account data will be permanently erased.",
            confirmLabel = "Delete Permanently",
            destructive = true,
            onDismiss = { deleteConfirmStep = 0 },
            onConfirm = {
                deleteConfirmStep = 0
                onDeleteAccount()
            }
        )
    }
}

@Composable
private fun AppearanceCard(
    themeMode: ThemeMode,
    dynamicColor: Boolean,
    onThemeModeChange: (ThemeMode) -> Unit,
    onDynamicColorChange: (Boolean) -> Unit
) {
    TonalSurfaceCard(
        contentPadding = PaddingValues(16.dp)
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Icon(
                imageVector = Icons.Outlined.Palette,
                contentDescription = null,
                tint = MaterialTheme.colorScheme.primary
            )
            Column(Modifier.weight(1f)) {
                Text(
                    text = "Appearance",
                    style = MaterialTheme.typography.titleMedium,
                    color = MaterialTheme.colorScheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "Choose how GuardPulse Parent looks on this phone.",
                    style = MaterialTheme.typography.bodySmall,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }

        val options = listOf(
            Triple(ThemeMode.LIGHT, "Light", Icons.Outlined.LightMode),
            Triple(ThemeMode.DARK, "Dark", Icons.Outlined.DarkMode),
            Triple(ThemeMode.SYSTEM, "System", Icons.Outlined.SettingsBrightness)
        )

        SingleChoiceSegmentedButtonRow(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 14.dp)
        ) {
            options.forEachIndexed { index, (mode, label, icon) ->
                SegmentedButton(
                    selected = themeMode == mode,
                    onClick = { onThemeModeChange(mode) },
                    shape = SegmentedButtonDefaults.itemShape(index = index, count = options.size),
                    icon = {
                        SegmentedButtonDefaults.Icon(active = themeMode == mode) {
                            Icon(
                                imageVector = icon,
                                contentDescription = null,
                                modifier = Modifier.size(16.dp)
                            )
                        }
                    },
                    label = {
                        Text(
                            text = label,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                )
            }
        }

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 14.dp),
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Column(Modifier.weight(1f).padding(end = 12.dp)) {
                    Text(
                        text = "Dynamic Color",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurface,
                        fontWeight = FontWeight.Medium
                    )
                    Text(
                        text = "Match colors to your Android wallpaper.",
                        style = MaterialTheme.typography.bodySmall,
                        color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Switch(
                    checked = dynamicColor,
                    onCheckedChange = onDynamicColorChange
                )
            }
        }
    }
}

@Composable
private fun SettingsNavRow(
    icon: ImageVector,
    title: String,
    subtitle: String,
    onClick: () -> Unit,
    badgeLabel: String? = null,
    badgeTone: StatusTone = StatusTone.NEUTRAL,
    iconContainerColor: Color = MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.7f),
    iconTint: Color = MaterialTheme.colorScheme.onPrimaryContainer,
    titleColor: Color = MaterialTheme.colorScheme.onSurface
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(
            modifier = Modifier
                .size(40.dp)
                .clip(CircleShape)
                .background(iconContainerColor),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = iconTint,
                modifier = Modifier.size(20.dp)
            )
        }
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleSmall,
                color = titleColor,
                fontWeight = FontWeight.SemiBold,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
            Text(
                text = subtitle,
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis
            )
        }
        if (badgeLabel != null) {
            Spacer(Modifier.width(8.dp))
            StatusPill(
                label = badgeLabel,
                tone = badgeTone,
                showDot = false,
                pulsing = false
            )
        }
        Spacer(Modifier.width(6.dp))
        Icon(
            imageVector = Icons.AutoMirrored.Outlined.KeyboardArrowRight,
            contentDescription = null,
            tint = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}

@Composable
private fun AboutDeviceCard(
    phoneVersion: String,
    laptopVersion: String?,
    deviceId: String?,
    onCopyDeviceId: (String) -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    TonalSurfaceCard(contentPadding = PaddingValues(16.dp)) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Icon(
                imageVector = Icons.Outlined.Info,
                contentDescription = null,
                tint = scheme.primary
            )
            Column(Modifier.weight(1f)) {
                Text(
                    text = "About",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "GuardPulse Laptop · Free Edition (\$0/mo)",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        HorizontalDivider(
            modifier = Modifier.padding(vertical = 12.dp),
            color = scheme.outlineVariant.copy(alpha = 0.5f)
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Parent App Version",
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant
            )
            Text(
                text = "v${phoneVersion.removePrefix("v")}",
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurface,
                fontWeight = FontWeight.SemiBold
            )
        }

        if (!laptopVersion.isNullOrBlank()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Laptop Version",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
                Text(
                    text = "v${laptopVersion.removePrefix("v")}",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
            }
        }

        if (!deviceId.isNullOrBlank()) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(Modifier.weight(1f).padding(end = 8.dp)) {
                    Text(
                        text = "Device ID",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant
                    )
                    Text(
                        text = deviceId,
                        style = MaterialTheme.typography.labelSmall.copy(fontFamily = FontFamily.Monospace),
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
                IconButton(onClick = { onCopyDeviceId(deviceId) }) {
                    Icon(
                        imageVector = Icons.Outlined.ContentCopy,
                        contentDescription = "Copy Device ID",
                        tint = scheme.primary
                    )
                }
            }
        }
    }
}
