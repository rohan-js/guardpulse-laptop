package com.guardpulse.parentcontrol.parent

import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.PowerManager
import android.provider.Settings
import java.util.Locale

/**
 * Detects aggressive OEM battery-management killers common on Indian-market
 * Android phones and supplies fallback intents plus clear English setup guidance.
 */
object OemBatteryHelper {
    enum class OemFamily(val displayName: String) {
        XIAOMI("Xiaomi / Redmi / POCO"),
        REALME("Realme"),
        OPPO("Oppo"),
        ONEPLUS("OnePlus"),
        VIVO("Vivo / iQOO"),
        SAMSUNG("Samsung"),
        OTHER("Android")
    }

    fun detectOem(): OemFamily {
        val manufacturer = (Build.MANUFACTURER ?: "").lowercase(Locale.US)
        val brand = (Build.BRAND ?: "").lowercase(Locale.US)
        val combined = "$manufacturer $brand"
        return when {
            combined.contains("xiaomi") ||
                combined.contains("redmi") ||
                combined.contains("poco") -> OemFamily.XIAOMI
            combined.contains("realme") -> OemFamily.REALME
            combined.contains("oneplus") -> OemFamily.ONEPLUS
            combined.contains("oppo") -> OemFamily.OPPO
            combined.contains("vivo") ||
                combined.contains("iqoo") -> OemFamily.VIVO
            combined.contains("samsung") -> OemFamily.SAMSUNG
            else -> OemFamily.OTHER
        }
    }

    fun oemLabel(): String = detectOem().displayName

    fun isAggressiveOem(): Boolean = detectOem() != OemFamily.OTHER

    fun isIgnoringBatteryOptimizations(context: Context): Boolean {
        val powerManager = context.getSystemService(Context.POWER_SERVICE) as? PowerManager
            ?: return false
        return powerManager.isIgnoringBatteryOptimizations(context.packageName)
    }

    fun requestIgnoreBatteryOptimizationsIntent(context: Context): Intent =
        Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS).apply {
            data = Uri.parse("package:${context.packageName}")
        }

    fun appDetailsSettingsIntent(context: Context): Intent =
        Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS).apply {
            data = Uri.parse("package:${context.packageName}")
        }

    fun autostartIntents(): List<Intent> = when (detectOem()) {
        OemFamily.XIAOMI -> listOf(
            componentIntent("com.miui.securitycenter", "com.miui.permcenter.autostart.AutoStartManagementActivity"),
            componentIntent("com.miui.securitycenter", "com.miui.powercenter.PowerSettings"),
            // HyperOS 3/4 fallbacks
            componentIntent("com.miui.powerkeeper", "com.miui.powerkeeper.ui.HiddenAppsConfigActivity"),
            componentIntent("com.miui.securitycenter", "com.miui.permcenter.permissions.PermissionsEditorActivity")
        )
        OemFamily.REALME, OemFamily.OPPO -> listOf(
            componentIntent("com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity"),
            componentIntent("com.coloros.safecenter", "com.coloros.safecenter.startupapp.StartupAppListActivity"),
            // ColorOS 16/17 (OPlus) fallbacks
            componentIntent("com.oplus.safecenter", "com.oplus.safecenter.permission.startup.StartupAppListActivity"),
            componentIntent("com.oplus.safecenter", "com.oplus.safecenter.startupapp.StartupAppListActivity"),
            componentIntent("com.oppo.safe", "com.oppo.safe.permission.startup.StartupAppListActivity"),
            componentIntent("com.oplus.battery", "com.oplus.powermanager.fuelgaue.PowerUsageModelActivity"),
            componentIntent("com.oplus.battery", "com.oplus.powermanager.fuelgaue.PowerControlActivity")
        )
        OemFamily.ONEPLUS -> listOf(
            componentIntent("com.oneplus.security", "com.oneplus.security.chainlaunch.view.ChainLaunchAppListActivity"),
            componentIntent("com.oplus.safecenter", "com.oplus.safecenter.permission.startup.StartupAppListActivity"),
            componentIntent("com.oplus.battery", "com.oplus.powermanager.fuelgaue.PowerUsageModelActivity"),
            componentIntent("com.oplus.battery", "com.oplus.powermanager.fuelgaue.PowerControlActivity"),
            componentIntent("com.coloros.safecenter", "com.coloros.safecenter.permission.startup.StartupAppListActivity")
        )
        OemFamily.VIVO -> listOf(
            componentIntent("com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.AddWhiteListActivity"),
            componentIntent("com.iqoo.secure", "com.iqoo.secure.ui.phoneoptimize.BgStartUpManager"),
            componentIntent("com.vivo.permissionmanager", "com.vivo.permissionmanager.activity.BgStartUpManagerActivity")
        )
        OemFamily.SAMSUNG -> listOf(
            componentIntent("com.samsung.android.lool", "com.samsung.android.sm.ui.battery.BatteryActivity"),
            componentIntent("com.samsung.android.sm", "com.samsung.android.sm.ui.battery.BatteryActivity")
        )
        OemFamily.OTHER -> listOf(
            Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)
        )
    }

    fun setupInstructions(): String = when (detectOem()) {
        OemFamily.XIAOMI ->
            "On Xiaomi / Redmi / POCO phones, open Security > Permissions > Autostart and enable GuardPulse Parent. Then set Battery Saver to \"No restrictions\" so unlock alerts arrive on time."
        OemFamily.REALME, OemFamily.OPPO ->
            "On Realme / Oppo phones, open App info > Battery usage and allow Background activity and Auto-launch for GuardPulse Parent so unlock alerts are not delayed."
        OemFamily.ONEPLUS ->
            "On OnePlus phones, open App info > Battery usage and allow Background activity and Auto-launch for GuardPulse Parent. Disable battery optimization if alerts arrive late."
        OemFamily.VIVO ->
            "On Vivo / iQOO phones, enable Autostart and High background power consumption for GuardPulse Parent in Battery settings so unlock alerts arrive immediately."
        OemFamily.SAMSUNG ->
            "On Samsung phones, open Settings > Battery > Background usage limits and add GuardPulse Parent to \"Never sleeping apps\" to keep laptop alerts reliable."
        OemFamily.OTHER ->
            "Disable battery optimization for GuardPulse Parent so background unlock requests and tamper alerts arrive on time."
    }

    fun openAutostartSettings(context: Context): Boolean {
        val candidates = autostartIntents() + appDetailsSettingsIntent(context)
        for (intent in candidates) {
            try {
                intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)
                context.startActivity(intent)
                return true
            } catch (_: Throwable) {
                // Try the next OEM fallback intent.
            }
        }
        return false
    }

    private fun componentIntent(packageName: String, className: String): Intent =
        Intent().apply {
            component = ComponentName(packageName, className)
        }
}
