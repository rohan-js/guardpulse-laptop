package com.guardpulse.parentcontrol.parent.ui.navigation

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Apps
import androidx.compose.material.icons.rounded.History
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.KeyboardArrowDown
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material.icons.rounded.Shield
import androidx.compose.material.icons.rounded.Tune
import androidx.compose.material3.Badge
import androidx.compose.material3.BadgedBox
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationRail
import androidx.compose.material3.NavigationRailItem
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ParentDevice
import com.guardpulse.parentcontrol.parent.ui.components.LivePulseDot
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.ControlProtocol
import com.guardpulse.parentcontrol.shared.DeviceFreshness

/**
 * Adaptive Material 3 shell switching between a bottom [NavigationBar] on compact phones
 * and a [NavigationRail] on tablets/foldables (width >= 600dp).
 */
@Composable
internal fun AdaptiveScaffold(
    selectedTab: TopLevelTab?,
    showChrome: Boolean,
    selectedDevice: ParentDevice?,
    serverNow: Long,
    pendingUnlockCount: Int,
    criticalEventCount: Int,
    snackbarHostState: SnackbarHostState,
    onSelectTab: (TopLevelTab) -> Unit,
    onOpenDeviceSwitcher: () -> Unit,
    floatingActionButton: @Composable () -> Unit = {},
    content: @Composable () -> Unit
) {
    val scheme = MaterialTheme.colorScheme

    BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
        val useRail = maxWidth >= 600.dp

        if (useRail && showChrome) {
            Row(
                modifier = Modifier
                    .fillMaxSize()
                    .background(scheme.surface)
            ) {
                NavigationRail(
                    containerColor = scheme.surfaceContainerLow,
                    modifier = Modifier.fillMaxHeight()
                ) {
                    Spacer(Modifier.size(16.dp))
                    TopLevelTab.entries.forEach { tab ->
                        val selected = selectedTab == tab
                        val badgeCount = badgeForTab(tab, pendingUnlockCount, criticalEventCount)
                        NavigationRailItem(
                            selected = selected,
                            onClick = { onSelectTab(tab) },
                            icon = {
                                NavTabIcon(
                                    tab = tab,
                                    badgeCount = badgeCount
                                )
                            },
                            label = {
                                Text(
                                    text = tab.label,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        )
                    }
                }

                Scaffold(
                    modifier = Modifier.weight(1f),
                    containerColor = scheme.surface,
                    snackbarHost = { SnackbarHost(snackbarHostState) },
                    floatingActionButton = floatingActionButton,
                    topBar = {
                        GuardPulseTopBar(
                            selectedDevice = selectedDevice,
                            serverNow = serverNow,
                            onOpenDeviceSwitcher = onOpenDeviceSwitcher
                        )
                    }
                ) { innerPadding ->
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .padding(innerPadding)
                    ) {
                        content()
                    }
                }
            }
        } else {
            Scaffold(
                modifier = Modifier.fillMaxSize(),
                containerColor = scheme.surface,
                contentWindowInsets = WindowInsets(0, 0, 0, 0),
                snackbarHost = {
                    SnackbarHost(
                        hostState = snackbarHostState,
                        modifier = if (!showChrome) Modifier.navigationBarsPadding() else Modifier
                    )
                },
                floatingActionButton = floatingActionButton,
                topBar = {
                    if (showChrome) {
                        GuardPulseTopBar(
                            selectedDevice = selectedDevice,
                            serverNow = serverNow,
                            onOpenDeviceSwitcher = onOpenDeviceSwitcher
                        )
                    }
                },
                bottomBar = {
                    if (showChrome) {
                        NavigationBar(
                            containerColor = scheme.surfaceContainerLow
                        ) {
                            TopLevelTab.entries.forEach { tab ->
                                val selected = selectedTab == tab
                                val badgeCount = badgeForTab(
                                    tab,
                                    pendingUnlockCount,
                                    criticalEventCount
                                )
                                NavigationBarItem(
                                    selected = selected,
                                    onClick = { onSelectTab(tab) },
                                    icon = {
                                        NavTabIcon(
                                            tab = tab,
                                            badgeCount = badgeCount
                                        )
                                    },
                                    label = {
                                        Text(
                                            text = tab.label,
                                            maxLines = 1,
                                            overflow = TextOverflow.Ellipsis
                                        )
                                    }
                                )
                            }
                        }
                    }
                }
            ) { innerPadding ->
                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(innerPadding)
                ) {
                    content()
                }
            }
        }
    }
}

@Composable
private fun GuardPulseTopBar(
    selectedDevice: ParentDevice?,
    serverNow: Long,
    onOpenDeviceSwitcher: () -> Unit
) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    val freshness = selectedDevice?.let {
        ControlProtocol.freshness(it.online, it.lastSeen, serverNow)
    }

    Surface(
        color = scheme.surface,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(34.dp)
                        .clip(CircleShape)
                        .background(scheme.primaryContainer),
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Rounded.Shield,
                        contentDescription = null,
                        tint = scheme.onPrimaryContainer,
                        modifier = Modifier.size(19.dp)
                    )
                }
                Text(
                    text = "GuardPulse",
                    style = MaterialTheme.typography.titleLarge,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.Bold
                )
            }

            Surface(
                shape = CircleShape,
                color = scheme.surfaceContainerHigh,
                modifier = Modifier
                    .clip(CircleShape)
                    .clickable(onClick = onOpenDeviceSwitcher)
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    when (freshness) {
                        DeviceFreshness.LIVE -> LivePulseDot(
                            color = extended.success,
                            size = 7.dp
                        )
                        DeviceFreshness.DELAYED -> Box(
                            modifier = Modifier
                                .size(7.dp)
                                .clip(CircleShape)
                                .background(extended.warning)
                        )
                        DeviceFreshness.OFFLINE -> Box(
                            modifier = Modifier
                                .size(7.dp)
                                .clip(CircleShape)
                                .background(scheme.outline)
                        )
                        null -> Unit
                    }
                    Text(
                        text = selectedDevice?.label ?: "Select laptop",
                        style = MaterialTheme.typography.labelLarge,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.padding(end = 2.dp)
                    )
                    Icon(
                        imageVector = Icons.Rounded.KeyboardArrowDown,
                        contentDescription = "Switch laptop",
                        tint = scheme.onSurfaceVariant,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }
        }
    }
}

private fun badgeForTab(
    tab: TopLevelTab,
    pendingUnlockCount: Int,
    criticalEventCount: Int
): Int = when (tab) {
    TopLevelTab.HOME -> pendingUnlockCount
    TopLevelTab.SETTINGS -> criticalEventCount
    else -> 0
}

private fun iconForTab(tab: TopLevelTab): ImageVector = when (tab) {
    TopLevelTab.HOME -> Icons.Rounded.Home
    TopLevelTab.ACTIVITY -> Icons.Rounded.History
    TopLevelTab.APPS -> Icons.Rounded.Apps
    TopLevelTab.CONTROLS -> Icons.Rounded.Tune
    TopLevelTab.SETTINGS -> Icons.Rounded.Settings
}

@Composable
private fun NavTabIcon(
    tab: TopLevelTab,
    badgeCount: Int
) {
    val icon = iconForTab(tab)
    if (badgeCount > 0) {
        BadgedBox(
            badge = {
                Badge {
                    Text(if (badgeCount > 99) "99+" else badgeCount.toString())
                }
            }
        ) {
            Icon(imageVector = icon, contentDescription = tab.label)
        }
    } else {
        Icon(imageVector = icon, contentDescription = tab.label)
    }
}
