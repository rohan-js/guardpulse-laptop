package com.guardpulse.parentcontrol.parent

import android.content.Context
import android.os.Build
import com.google.firebase.FirebaseApp
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import com.google.firebase.database.ServerValue
import com.google.firebase.messaging.FirebaseMessaging
import com.google.firebase.messaging.FirebaseMessagingService
import com.google.firebase.messaging.RemoteMessage
import com.guardpulse.parentcontrol.shared.FirebaseRuntime
import java.security.MessageDigest

/**
 * Instant FCM push receiver.
 *
 * Safe on Spark free tier: does nothing and never crashes when Blaze Cloud
 * Functions or `gcmSenderId` are not enabled. When FCM push is enabled later,
 * tokens are uploaded to `users/{uid}/pushTokens/{tokenId}` and incoming data
 * or notification messages trigger immediate high-priority parent alerts.
 */
class GuardPulseMessagingService : FirebaseMessagingService() {

    override fun onNewToken(token: String) {
        super.onNewToken(token)
        if (token.isBlank()) return
        persistToken(applicationContext, token)
        uploadTokenIfSignedIn(applicationContext, token)
    }

    override fun onMessageReceived(message: RemoteMessage) {
        super.onMessageReceived(message)
        ensureChannel(applicationContext)
        val data = message.data
        val deviceId = data["deviceId"]?.takeIf { it.isNotBlank() }
        val deviceLabel = data["deviceLabel"]?.takeIf { it.isNotBlank() }
        when (data["type"]?.trim()?.lowercase()) {
            "unlock" -> {
                val request = UnlockRequest(
                    requestId = data["requestId"] ?: "push-${System.currentTimeMillis()}",
                    packageName = data["packageName"].orEmpty(),
                    reason = data["reason"].orEmpty(),
                    status = data["status"] ?: "pending",
                    createdAt = data["createdAt"]?.toLongOrNull(),
                    expiresAt = data["expiresAt"]?.toLongOrNull(),
                    note = data["note"]
                )
                notifyUnlockRequest(applicationContext, request, deviceId = deviceId, deviceLabel = deviceLabel)
            }
            "tamper" -> {
                val event = TamperEvent(
                    eventId = data["eventId"] ?: "push-${System.currentTimeMillis()}",
                    type = data["eventType"] ?: data["title"] ?: "Event",
                    message = data["message"] ?: message.notification?.body,
                    createdAt = data["createdAt"]?.toLongOrNull() ?: System.currentTimeMillis()
                )
                notifyTamper(applicationContext, event, deviceId = deviceId, deviceLabel = deviceLabel)
            }
            "offline" -> {
                val resolvedLabel = deviceLabel ?: deviceId ?: "Laptop"
                val severity = when (data["severity"]) {
                    "stoppedByPin" -> OfflineSeverity.StoppedByPin
                    "stale" -> OfflineSeverity.Stale
                    else -> OfflineSeverity.StoppedRed
                }
                notifyOffline(
                    context = applicationContext,
                    deviceLabel = resolvedLabel,
                    severity = severity,
                    lastSeen = data["lastSeen"]?.toLongOrNull(),
                    deviceId = deviceId
                )
            }
            else -> {
                val title = message.notification?.title ?: data["title"] ?: "GuardPulse Alert"
                val body = message.notification?.body ?: data["body"] ?: data["message"] ?: return
                notifyGenericAlert(applicationContext, title, body)
            }
        }
    }

    companion object {
        private const val PREFS_NAME = "guardpulse_push"
        private const val KEY_FCM_TOKEN = "fcm_token"

        fun isPushAvailable(context: Context): Boolean {
            return runCatching {
                val app = FirebaseApp.getApps(context).firstOrNull() ?: return false
                !app.options.gcmSenderId.isNullOrBlank()
            }.getOrDefault(false)
        }

        fun syncCurrentToken(context: Context) {
            if (!isPushAvailable(context)) return
            runCatching {
                FirebaseMessaging.getInstance().token
                    .addOnSuccessListener { token ->
                        if (!token.isNullOrBlank()) {
                            persistToken(context, token)
                            uploadTokenIfSignedIn(context, token)
                        }
                    }
            }
        }

        private fun persistToken(context: Context, token: String) {
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putString(KEY_FCM_TOKEN, token)
                .apply()
        }

        private fun uploadTokenIfSignedIn(context: Context, token: String) {
            runCatching {
                val status = FirebaseRuntime.initialize(context)
                if (!status.configured) return
                val uid = FirebaseAuth.getInstance().currentUser?.uid ?: return
                val tokenId = tokenKey(token)
                val payload = mapOf(
                    "token" to token,
                    "platform" to "android",
                    "sdk" to Build.VERSION.SDK_INT,
                    "updatedAt" to ServerValue.TIMESTAMP
                )
                FirebaseDatabase.getInstance().reference
                    .child("users/$uid/pushTokens/$tokenId")
                    .setValue(payload)
            }
        }

        fun removeCurrentToken(context: Context, uid: String) {
            runCatching {
                val token = context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                    .getString(KEY_FCM_TOKEN, null)
                    ?.takeIf { it.isNotBlank() }
                    ?: return
                val tokenId = tokenKey(token)
                FirebaseDatabase.getInstance().reference
                    .child("users/$uid/pushTokens/$tokenId")
                    .removeValue()
            }
        }

        internal fun tokenKey(token: String): String {
            val digest = MessageDigest.getInstance("SHA-256")
                .digest(token.toByteArray(Charsets.UTF_8))
            return digest.take(12).joinToString("") { "%02x".format(it) }
        }
    }
}
