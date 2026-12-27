package com.guardpulse.parentcontrol.parent.feature.settings

import android.Manifest
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.OpenInNew
import androidx.compose.material.icons.outlined.BatteryChargingFull
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.OemBatteryHelper
import com.guardpulse.parentcontrol.parent.ParentAlertWorker
import com.guardpulse.parentcontrol.parent.ParentNotifications
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard

/**
 * Notifications & Indian OEM Battery Guide screen: Spark-safe WorkManager Alerts
 * toggle ([ParentAlertWorker], no foreground service), push readiness status
 * (FCM Ready vs Spark WorkManager), and one-tap OEM battery/autostart guidance
 * powered by [OemBatteryHelper].
 */
@Composable
fun NotificationsGuideScreen(
    selectedDeviceId: String?,
    pushReady: Boolean = false,
    onMonitorActiveChange: (Boolean) -> Unit = {},
    onShowPermissionDisclosure: () -> Unit = {},
    onRequestBiometricSkip: () -> Unit = {},
    modifier: Modifier = Modifier,
    showPageTitle: Boolean = true
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme

    var alertsEnabled by remember { mutableStateOf(ParentAlertWorker.isEnabled(context)) }
    var notificationPermissionDenied by remember { mutableStateOf(false) }
    var showDisableConfirm by remember { mutableStateOf(false) }

    val ignoringBattery = remember { OemBatteryHelper.isIgnoringBatteryOptimizations(context) }
    val detectedOem = remember { OemBatteryHelper.detectOem() }

    val notificationPermissionLauncher = rememberLauncherForActivityResult(
        ActivityResultContracts.RequestPermission()
    ) { granted ->
        if (granted) {
            notificationPermissionDenied = false
            ParentAlertWorker.start(context)
            alertsEnabled = true
            onMonitorActiveChange(true)
        } else {
            notificationPermissionDenied = true
        }
    }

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
                        text = "Notifications & Battery",
                        style = MaterialTheme.typography.headlineSmall,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(
                    text = "Keep unlock requests and tamper alerts arriving reliably on this phone.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        item {
            TonalSurfaceCard {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(Modifier.weight(1f).padding(end = 12.dp)) {
                        Text(
                            text = "WorkManager Alerts",
                            style = MaterialTheme.typography.titleMedium,
                            color = scheme.onSurface,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = if (pushReady) {
                                "Instant FCM push notifications are ready. Keep 15-minute WorkManager checks on as a reliability safety net."
                            } else {
                                "Checks for unlock requests, tamper alerts, and offline laptops every 15 minutes using WorkManager (Spark free-tier safe)."
                            },
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant,
                            modifier = Modifier.padding(top = 4.dp)
                        )
                    }
                    Switch(
                        checked = alertsEnabled,
                        enabled = selectedDeviceId != null || alertsEnabled,
                        onCheckedChange = { enable ->
                            if (enable) {
                                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU &&
                                    !ParentNotifications.canPostNotifications(context)
                                ) {
                                    onRequestBiometricSkip()
                                    notificationPermissionLauncher.launch(Manifest.permission.POST_NOTIFICATIONS)
                                } else {
                                    notificationPermissionDenied = false
                                    ParentAlertWorker.start(context)
                                    alertsEnabled = true
                                    onMonitorActiveChange(true)
                                }
                            } else if (alertsEnabled) {
                                showDisableConfirm = true
                            }
                        }
                    )
                }

                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 12.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Push Status",
                        style = MaterialTheme.typography.labelLarge,
                        color = scheme.onSurfaceVariant
                    )
                    StatusPill(
                        label = if (pushReady) "FCM Ready" else "Spark WorkManager",
                        tone = if (pushReady) StatusTone.SUCCESS else StatusTone.INFO,
                        showDot = false,
                        pulsing = false
                    )
                }

                if (notificationPermissionDenied) {
                    Text(
                        text = "Notifications permission was denied. Enable it in Settings to receive unlock and tamper alerts.",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.error,
                        modifier = Modifier.padding(top = 10.dp)
                    )
                }

                Row(
                    modifier = Modifier.padding(top = 6.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    TextButton(onClick = onShowPermissionDisclosure) {
                        Text("Why we ask")
                    }
                    TextButton(
                        onClick = {
                            onRequestBiometricSkip()
                            runCatching {
                                val intent = Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
                                    data = Uri.fromParts("package", context.packageName, null)
                                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                                }
                                context.startActivity(intent)
                            }
                        }
                    ) {
                        Icon(Icons.Outlined.Settings, contentDescription = null)
                        Spacer(Modifier.width(4.dp))
                        Text("App Settings")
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
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(
                            imageVector = Icons.Outlined.BatteryChargingFull,
                            contentDescription = null,
                            tint = scheme.primary
                        )
                        Text(
                            text = "${detectedOem.displayName} Battery Guide",
                            style = MaterialTheme.typography.titleMedium,
                            color = scheme.onSurface,
                            fontWeight = FontWeight.SemiBold
                        )
                    }
                    StatusPill(
                        label = if (ignoringBattery) "Unrestricted" else "Optimized",
                        tone = if (ignoringBattery) StatusTone.SUCCESS else StatusTone.WARNING
                    )
                }

                Text(
                    text = OemBatteryHelper.setupInstructions(),
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 10.dp)
                )

                Button(
                    onClick = {
                        onRequestBiometricSkip()
                        OemBatteryHelper.openAutostartSettings(context)
                    },
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 14.dp)
                ) {
                    Icon(Icons.AutoMirrored.Outlined.OpenInNew, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text("Open Autostart & Battery Settings")
                }

                OutlinedButton(
                    onClick = {
                        onRequestBiometricSkip()
                        runCatching {
                            val intent = OemBatteryHelper.requestIgnoreBatteryOptimizationsIntent(context).apply {
                                addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                            }
                            context.startActivity(intent)
                        }.onFailure {
                            runCatching {
                                val fallback = OemBatteryHelper.appDetailsSettingsIntent(context).apply {
                                    addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                                }
                                context.startActivity(fallback)
                            }
                        }
                    },
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 8.dp)
                ) {
                    Text("Allow Unrestricted Battery Usage")
                }

                HorizontalDivider(
                    modifier = Modifier.padding(vertical = 12.dp),
                    color = scheme.outlineVariant.copy(alpha = 0.4f)
                )

                Text(
                    text = "Supported Phone Brands",
                    style = MaterialTheme.typography.labelLarge,
                    color = scheme.onSurfaceVariant
                )
                Spacer(Modifier.padding(top = 4.dp))
                val brands = listOf(
                    "Xiaomi / Redmi / POCO — Security > Permissions > Autostart + No restrictions",
                    "Realme & Oppo — App info > Battery usage > Allow background & Auto-launch",
                    "OnePlus — App info > Battery usage > Allow background & Auto-launch",
                    "Vivo / iQOO — Battery > Autostart + High background power consumption",
                    "Samsung — Battery > Background usage limits > Never sleeping apps"
                )
                brands.forEach { tip ->
                    Text(
                        text = "• $tip",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }
            }
        }
    }

    if (showDisableConfirm) {
        ConfirmActionDialog(
            title = "Disable WorkManager Alerts?",
            message = "You may miss unlock requests, tamper alerts, and offline laptop notices while the app is closed.",
            confirmLabel = "Disable",
            destructive = true,
            onDismiss = { showDisableConfirm = false },
            onConfirm = {
                showDisableConfirm = false
                ParentAlertWorker.stop(context)
                alertsEnabled = false
                onMonitorActiveChange(false)
            }
        )
    }
}
