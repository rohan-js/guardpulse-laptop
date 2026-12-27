package com.guardpulse.parentcontrol.parent.ui.navigation

import kotlinx.serialization.Serializable

/**
 * Type-safe Compose Navigation routes for the GuardPulse Laptop Parent app.
 */
sealed interface GuardPulseRoute {
    // 5 Top-level tabs in M3 NavigationBar / NavigationRail
    @Serializable data object Home : GuardPulseRoute
    @Serializable data object Activity : GuardPulseRoute
    @Serializable data object Apps : GuardPulseRoute
    @Serializable data object Controls : GuardPulseRoute
    @Serializable data object Settings : GuardPulseRoute

    // Dedicated nested / full-screen flows
    @Serializable data object PairLaptop : GuardPulseRoute
    @Serializable data object SafetyWebsites : GuardPulseRoute
    @Serializable data object Family : GuardPulseRoute
    @Serializable data object Diagnostics : GuardPulseRoute
    @Serializable data object PinLock : GuardPulseRoute
    @Serializable data object NotificationsGuide : GuardPulseRoute
    @Serializable data object Events : GuardPulseRoute
}

enum class TopLevelTab(val label: String, val route: GuardPulseRoute) {
    HOME("Home", GuardPulseRoute.Home),
    ACTIVITY("Activity", GuardPulseRoute.Activity),
    APPS("Apps", GuardPulseRoute.Apps),
    CONTROLS("Controls", GuardPulseRoute.Controls),
    SETTINGS("Settings", GuardPulseRoute.Settings)
}
