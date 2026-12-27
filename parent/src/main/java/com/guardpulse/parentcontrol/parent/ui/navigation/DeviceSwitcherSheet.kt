package com.guardpulse.parentcontrol.parent.ui.navigation

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Add
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.Laptop
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ParentDevice
import com.guardpulse.parentcontrol.parent.formatAge
import com.guardpulse.parentcontrol.parent.ui.components.LivePulseDot
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.ControlProtocol
import com.guardpulse.parentcontrol.shared.DeviceFreshness

/**
 * Modal bottom sheet for switching between paired laptops or starting a new pairing flow.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun DeviceSwitcherSheet(
    devices: List<ParentDevice>,
    selectedDeviceId: String?,
    serverNow: Long,
    onSelectDevice: (String) -> Unit,
    onPairNewLaptop: () -> Unit,
    onDismiss: () -> Unit
) {
    val sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors

    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = sheetState,
        containerColor = scheme.surfaceContainerLow
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp)
                .padding(bottom = 28.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Column(modifier = Modifier.padding(horizontal = 4.dp)) {
                Text(
                    text = "Paired Laptops",
                    style = MaterialTheme.typography.titleLarge,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    text = if (devices.isEmpty()) {
                        "No laptops paired yet."
                    } else {
                        "Select which laptop you want to manage."
                    },
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
            }

            if (devices.isNotEmpty()) {
                Surface(
                    shape = MaterialTheme.shapes.large,
                    color = scheme.surfaceContainerLowest,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.fillMaxWidth()) {
                        devices.forEachIndexed { index, device ->
                            val isSelected = device.deviceId == selectedDeviceId
                            val freshness = ControlProtocol.freshness(
                                device.online,
                                device.lastSeen,
                                serverNow
                            )
                            val statusColor = when (freshness) {
                                DeviceFreshness.LIVE -> extended.success
                                DeviceFreshness.DELAYED -> extended.warning
                                DeviceFreshness.OFFLINE -> scheme.outline
                            }
                            val statusText = when (freshness) {
                                DeviceFreshness.LIVE -> "Online"
                                DeviceFreshness.DELAYED -> "Delayed"
                                DeviceFreshness.OFFLINE -> "Offline"
                            }

                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .clickable {
                                        onSelectDevice(device.deviceId)
                                        onDismiss()
                                    }
                                    .padding(horizontal = 16.dp, vertical = 14.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Box(
                                    modifier = Modifier
                                        .size(44.dp)
                                        .clip(RoundedCornerShape(14.dp))
                                        .background(
                                            if (isSelected) scheme.primaryContainer
                                            else scheme.surfaceContainerHigh
                                        ),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.Laptop,
                                        contentDescription = null,
                                        tint = if (isSelected) scheme.onPrimaryContainer
                                        else scheme.onSurfaceVariant
                                    )
                                }

                                Spacer(Modifier.width(14.dp))

                                Column(modifier = Modifier.weight(1f)) {
                                    Text(
                                        text = device.label,
                                        style = MaterialTheme.typography.titleMedium,
                                        color = scheme.onSurface,
                                        fontWeight = if (isSelected) FontWeight.Bold else FontWeight.Medium,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                    Spacer(Modifier.height(2.dp))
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
                                            text = "$statusText · ${formatAge(device.lastSeen, serverNow)}",
                                            style = MaterialTheme.typography.bodySmall,
                                            color = scheme.onSurfaceVariant,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis
                                        )
                                    }
                                }

                                if (isSelected) {
                                    Spacer(Modifier.width(10.dp))
                                    Icon(
                                        imageVector = Icons.Rounded.CheckCircle,
                                        contentDescription = "Selected",
                                        tint = scheme.primary
                                    )
                                }
                            }

                            if (index < devices.lastIndex) {
                                HorizontalDivider(
                                    modifier = Modifier.padding(horizontal = 16.dp),
                                    color = scheme.outlineVariant.copy(alpha = 0.45f)
                                )
                            }
                        }
                    }
                }
            }

            Button(
                onClick = {
                    onDismiss()
                    onPairNewLaptop()
                },
                shape = RoundedCornerShape(16.dp),
                modifier = Modifier
                    .fillMaxWidth()
                    .height(52.dp)
            ) {
                Icon(imageVector = Icons.Rounded.Add, contentDescription = null)
                Spacer(Modifier.width(8.dp))
                Text("Pair New Laptop")
            }
        }
    }
}
