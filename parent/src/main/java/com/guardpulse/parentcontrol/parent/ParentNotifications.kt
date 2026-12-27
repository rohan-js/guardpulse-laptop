package com.guardpulse.parentcontrol.parent

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import java.security.MessageDigest

const val CHANNEL_ID = "guardpulse_alerts"
private const val CHANNEL_NAME = "GuardPulse Alerts"

/**
 * Three-tier device-gone-dark alert:
 *  - StoppedRed (online:false without stoppedBy=parentPin): the protection was
 *    stopped outside a PIN-verified uninstall — treat as possible removal.
 *  - StoppedByPin (stoppedBy=parentPin): removed WITH the parent PIN — calm card,
 *    no alarm (this is the parent's own action).
 *  - Stale (no online:false, just silent >24h): amber "not reporting" — laptops
 *    sleep for hours, so only a full day of silence warrants a nudge.
 */
enum class OfflineSeverity { StoppedRed, StoppedByPin, Stale }

object ParentNotifications {
    const val CHANNEL_ALERTS = CHANNEL_ID
    const val GROUP_KEY_ALERTS = "com.guardpulse.parentcontrol.parent.ALERTS"
    const val MONITOR_NOTIFICATION_ID = 4100

    const val EXTRA_DEVICE_ID = "extra_device_id"
    const val EXTRA_OPEN_TAB = "extra_open_tab"
    const val TAB_ALERTS = "alerts"
    const val TAB_SECURITY = "security"
    const val TAB_DEVICES = "devices"

    fun ensureChannels(context: Context) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
        val channel = NotificationChannel(
            CHANNEL_ALERTS,
            CHANNEL_NAME,
            NotificationManager.IMPORTANCE_HIGH
        ).apply {
            description = "Alerts for unlock requests, tamper events, and offline devices"
        }
        val nm = context.getSystemService(Context.NOTIFICATION_SERVICE) as NotificationManager
        nm.createNotificationChannel(channel)
    }

    fun showUnlockNotification(
        context: Context,
        deviceId: String?,
        deviceLabel: String?,
        request: UnlockRequest
    ) {
        if (!canPostNotifications(context)) return
        ensureChannels(context)
        val effectiveDeviceId = deviceId?.takeIf { it.isNotBlank() }.orEmpty()
        val notificationId = unlockNotificationId(effectiveDeviceId, request.requestId)
        val noteSuffix = request.note?.trim()?.takeIf { it.isNotEmpty() }?.let { " — \"$it\"" }.orEmpty()
        val title = if (!deviceLabel.isNullOrBlank()) "Unlock request · $deviceLabel" else "Unlock request"
        val contentText = "${request.packageName.ifBlank { "App" }}: ${request.reason.ifBlank { "needs approval" }}$noteSuffix"
        val bigText = "${request.packageName} — ${request.reason}$noteSuffix (expires ${formatTimestamp(request.expiresAt)})"

        val builder = NotificationCompat.Builder(context, CHANNEL_ALERTS)
            .setSmallIcon(R.drawable.ic_stat_guardpulse)
            .setContentTitle(title)
            .setContentText(contentText)
            .setStyle(NotificationCompat.BigTextStyle().bigText(bigText))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setGroup(GROUP_KEY_ALERTS)
            .setContentIntent(launchMainPendingIntent(context, deviceId, TAB_ALERTS))
            .setAutoCancel(true)

        if (effectiveDeviceId.isNotEmpty() && request.requestId.isNotBlank()) {
            builder
                .addAction(
                    0,
                    "Approve 15m",
                    actionPendingIntent(
                        context = context,
                        action = NotificationActionReceiver.ACTION_APPROVE_15M,
                        deviceId = effectiveDeviceId,
                        requestId = request.requestId,
                        packageName = request.packageName,
                        notificationId = notificationId,
                        requestCodeOffset = 1
                    )
                )
                .addAction(
                    0,
                    "Approve 30m",
                    actionPendingIntent(
                        context = context,
                        action = NotificationActionReceiver.ACTION_APPROVE_30M,
                        deviceId = effectiveDeviceId,
                        requestId = request.requestId,
                        packageName = request.packageName,
                        notificationId = notificationId,
                        requestCodeOffset = 2
                    )
                )
                .addAction(
                    0,
                    "Deny",
                    actionPendingIntent(
                        context = context,
                        action = NotificationActionReceiver.ACTION_DENY,
                        deviceId = effectiveDeviceId,
                        requestId = request.requestId,
                        packageName = request.packageName,
                        notificationId = notificationId,
                        requestCodeOffset = 3
                    )
                )
        }

        postNotification(context, notificationId, builder.build())
    }

    fun showTamperNotification(
        context: Context,
        deviceId: String?,
        deviceLabel: String?,
        event: TamperEvent
    ) {
        if (!canPostNotifications(context)) return
        ensureChannels(context)
        val notificationId = stableNotificationId("tamper:${deviceId.orEmpty()}:${event.eventId}")
        val title = if (!deviceLabel.isNullOrBlank()) {
            "Tamper alert · $deviceLabel"
        } else {
            "Tamper alert: ${event.type.ifBlank { "Event" }}"
        }
        val body = event.message?.takeIf { it.isNotBlank() } ?: event.type.ifBlank { "Protection event reported" }
        val notification = NotificationCompat.Builder(context, CHANNEL_ALERTS)
            .setSmallIcon(R.drawable.ic_stat_guardpulse)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_ALARM)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setGroup(GROUP_KEY_ALERTS)
            .setContentIntent(launchMainPendingIntent(context, deviceId, TAB_SECURITY))
            .setAutoCancel(true)
            .build()
        postNotification(context, notificationId, notification)
    }

    fun showOfflineNotification(
        context: Context,
        deviceId: String?,
        deviceLabel: String,
        severity: OfflineSeverity = OfflineSeverity.StoppedRed,
        lastSeen: Long? = null
    ) {
        if (!canPostNotifications(context)) return
        ensureChannels(context)
        val notificationId = stableNotificationId("offline:${deviceId ?: deviceLabel}")
        val whenText = lastSeen?.let { "Last contact ${formatTimestamp(it)}" }
        val (title, text, category) = when (severity) {
            OfflineSeverity.StoppedByPin -> Triple(
                "Protection removed",
                "$deviceLabel was uninstalled using your parent PIN" + (whenText?.let { " — $it" } ?: "") + ".",
                NotificationCompat.CATEGORY_STATUS
            )
            OfflineSeverity.StoppedRed -> Triple(
                "POSSIBLE REMOVAL",
                "Protection was stopped on $deviceLabel outside a PIN-verified uninstall" +
                    (whenText?.let { " — $it" } ?: "") + ". Check the device.",
                NotificationCompat.CATEGORY_ALARM
            )
            OfflineSeverity.Stale -> Triple(
                "Device not reporting",
                "$deviceLabel has not reported for more than 24 hours" + (whenText?.let { " — $it" } ?: "") + ".",
                NotificationCompat.CATEGORY_STATUS
            )
        }
        val notification = NotificationCompat.Builder(context, CHANNEL_ALERTS)
            .setSmallIcon(R.drawable.ic_stat_guardpulse)
            .setContentTitle(title)
            .setContentText(text)
            .setStyle(NotificationCompat.BigTextStyle().bigText(text))
            .setPriority(if (severity == OfflineSeverity.StoppedRed) NotificationCompat.PRIORITY_HIGH else NotificationCompat.PRIORITY_DEFAULT)
            .setCategory(category)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setGroup(GROUP_KEY_ALERTS)
            .setContentIntent(launchMainPendingIntent(context, deviceId, TAB_DEVICES))
            .setAutoCancel(true)
            .build()
        postNotification(context, notificationId, notification)
    }

    fun showGenericNotification(
        context: Context,
        title: String,
        body: String,
        deviceId: String? = null,
        openTab: String? = null
    ) {
        if (!canPostNotifications(context)) return
        ensureChannels(context)
        val notificationId = stableNotificationId("generic:$title:$body:${deviceId.orEmpty()}")
        val notification = NotificationCompat.Builder(context, CHANNEL_ALERTS)
            .setSmallIcon(R.drawable.ic_stat_guardpulse)
            .setContentTitle(title)
            .setContentText(body)
            .setStyle(NotificationCompat.BigTextStyle().bigText(body))
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setVisibility(NotificationCompat.VISIBILITY_PRIVATE)
            .setGroup(GROUP_KEY_ALERTS)
            .setContentIntent(launchMainPendingIntent(context, deviceId, openTab))
            .setAutoCancel(true)
            .build()
        postNotification(context, notificationId, notification)
    }

    fun cancelNotification(context: Context, notificationId: Int) {
        NotificationManagerCompat.from(context).cancel(notificationId)
    }

    internal fun stableNotificationId(key: String): Int {
        val digest = MessageDigest.getInstance("SHA-256").digest(key.toByteArray(Charsets.UTF_8))
        val raw = ((digest[0].toInt() and 0xFF) shl 24) or
            ((digest[1].toInt() and 0xFF) shl 16) or
            ((digest[2].toInt() and 0xFF) shl 8) or
            (digest[3].toInt() and 0xFF)
        val positive = raw and 0x7FFFFFFF
        return if (positive == 0 || positive == MONITOR_NOTIFICATION_ID) positive + 10_000 else positive
    }

    internal fun unlockNotificationId(deviceId: String, requestId: String): Int =
        stableNotificationId("unlock:$deviceId:$requestId")

    internal fun unlockRequestCode(deviceId: String, requestId: String, requestCodeOffset: Int): Int =
        stableNotificationId("unlock_rc:$deviceId:$requestId:$requestCodeOffset")

    internal fun canPostNotifications(context: Context): Boolean {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            return ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.POST_NOTIFICATIONS
            ) == PackageManager.PERMISSION_GRANTED
        }
        return NotificationManagerCompat.from(context).areNotificationsEnabled()
    }

    private fun postNotification(context: Context, notificationId: Int, notification: Notification) {
        if (!canPostNotifications(context)) return
        try {
            NotificationManagerCompat.from(context).notify(notificationId, notification)
        } catch (_: SecurityException) {
        }
    }

    private fun launchMainPendingIntent(
        context: Context,
        deviceId: String? = null,
        openTab: String? = null
    ): PendingIntent {
        val intent = Intent(context, MainActivity::class.java).apply {
            flags = Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP or Intent.FLAG_ACTIVITY_SINGLE_TOP
            if (!deviceId.isNullOrBlank()) putExtra(EXTRA_DEVICE_ID, deviceId)
            if (!openTab.isNullOrBlank()) putExtra(EXTRA_OPEN_TAB, openTab)
        }
        val requestCode = stableNotificationId("launch:${deviceId.orEmpty()}:${openTab.orEmpty()}")
        return PendingIntent.getActivity(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }

    private fun actionPendingIntent(
        context: Context,
        action: String,
        deviceId: String,
        requestId: String,
        packageName: String,
        notificationId: Int,
        requestCodeOffset: Int
    ): PendingIntent {
        val intent = Intent(context, NotificationActionReceiver::class.java).apply {
            this.action = action
            putExtra(NotificationActionReceiver.EXTRA_DEVICE_ID, deviceId)
            putExtra(NotificationActionReceiver.EXTRA_REQUEST_ID, requestId)
            putExtra(NotificationActionReceiver.EXTRA_PACKAGE_NAME, packageName)
            putExtra(NotificationActionReceiver.EXTRA_NOTIFICATION_ID, notificationId)
        }
        val requestCode = unlockRequestCode(deviceId, requestId, requestCodeOffset)
        return PendingIntent.getBroadcast(
            context,
            requestCode,
            intent,
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE
        )
    }
}

fun ensureChannel(context: Context) = ParentNotifications.ensureChannels(context)

fun notifyUnlockRequest(
    context: Context,
    request: UnlockRequest,
    deviceId: String? = null,
    deviceLabel: String? = null
) = ParentNotifications.showUnlockNotification(context, deviceId = deviceId, deviceLabel = deviceLabel, request = request)

fun notifyTamper(
    context: Context,
    event: TamperEvent,
    deviceId: String? = null,
    deviceLabel: String? = null
) = ParentNotifications.showTamperNotification(context, deviceId = deviceId, deviceLabel = deviceLabel, event = event)

fun notifyOffline(
    context: Context,
    deviceLabel: String,
    severity: OfflineSeverity = OfflineSeverity.StoppedRed,
    lastSeen: Long? = null,
    deviceId: String? = null
) = ParentNotifications.showOfflineNotification(
    context = context,
    deviceId = deviceId,
    deviceLabel = deviceLabel,
    severity = severity,
    lastSeen = lastSeen
)

fun notifyGenericAlert(context: Context, title: String, body: String) =
    ParentNotifications.showGenericNotification(context, title, body)
