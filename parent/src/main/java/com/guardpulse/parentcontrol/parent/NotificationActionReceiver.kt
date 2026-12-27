package com.guardpulse.parentcontrol.parent

import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.os.Handler
import android.os.Looper
import android.widget.Toast
import com.google.firebase.auth.FirebaseAuth
import com.google.firebase.database.FirebaseDatabase
import com.google.firebase.database.ServerValue
import com.guardpulse.parentcontrol.shared.FirebasePaths
import com.guardpulse.parentcontrol.shared.FirebaseRuntime
import com.guardpulse.parentcontrol.shared.PolicyConstants
import java.util.concurrent.atomic.AtomicBoolean

internal data class UnlockActionDecision(
    val status: String,
    val approvalType: String?,
    val approvalDurationMs: Long?
)

internal fun decisionForNotificationAction(action: String?): UnlockActionDecision? = when (action) {
    NotificationActionReceiver.ACTION_APPROVE_15M -> UnlockActionDecision(
        status = PolicyConstants.UNLOCK_APPROVED,
        approvalType = PolicyConstants.UNLOCK_APPROVAL_TIMED,
        approvalDurationMs = PolicyConstants.UNLOCK_15_MINUTES_MS
    )
    NotificationActionReceiver.ACTION_APPROVE_30M -> UnlockActionDecision(
        status = PolicyConstants.UNLOCK_APPROVED,
        approvalType = PolicyConstants.UNLOCK_APPROVAL_TIMED,
        approvalDurationMs = PolicyConstants.UNLOCK_30_MINUTES_MS
    )
    NotificationActionReceiver.ACTION_DENY -> UnlockActionDecision(
        status = PolicyConstants.UNLOCK_DENIED,
        approvalType = null,
        approvalDurationMs = null
    )
    else -> null
}

class NotificationActionReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        val decision = decisionForNotificationAction(intent.action) ?: return
        val deviceId = intent.getStringExtra(EXTRA_DEVICE_ID)?.takeIf { it.isNotBlank() } ?: return
        val requestId = intent.getStringExtra(EXTRA_REQUEST_ID)?.takeIf { it.isNotBlank() } ?: return
        val notificationId = intent.getIntExtra(
            EXTRA_NOTIFICATION_ID,
            ParentNotifications.unlockNotificationId(deviceId, requestId)
        )

        val status = FirebaseRuntime.initialize(context.applicationContext)
        if (!status.configured) {
            showFailureFeedback(context, "GuardPulse is not configured. Open the app to retry.")
            return
        }
        val uid = FirebaseAuth.getInstance().currentUser?.uid
        if (uid == null) {
            showFailureFeedback(context, "Sign in to GuardPulse Parent to respond to unlock requests.")
            return
        }

        val pendingResult = goAsync()
        val finished = AtomicBoolean(false)
        val handler = Handler(Looper.getMainLooper())
        val finishOnce = {
            if (finished.compareAndSet(false, true)) {
                handler.removeCallbacksAndMessages(null)
                try {
                    pendingResult.finish()
                } catch (_: IllegalStateException) {
                    // Already finished by system timeout.
                }
                true
            } else {
                false
            }
        }
        handler.postDelayed({
            if (finishOnce()) {
                showFailureFeedback(context, "Request timed out. Open GuardPulse Parent to respond.")
            }
        }, ACTION_TIMEOUT_MS)

        try {
            val updates = mutableMapOf<String, Any?>(
                "status" to decision.status,
                "updatedAt" to ServerValue.TIMESTAMP,
                "updatedBy" to uid
            )
            decision.approvalType?.let { updates["approvalType"] = it }
            decision.approvalDurationMs?.let { updates["approvalDurationMs"] = it }

            FirebaseDatabase.getInstance().reference
                .child(FirebasePaths.deviceUnlockRequest(deviceId, requestId))
                .updateChildren(updates)
                .addOnSuccessListener {
                    ParentNotifications.cancelNotification(context.applicationContext, notificationId)
                    finishOnce()
                }
                .addOnFailureListener {
                    if (finishOnce()) {
                        showFailureFeedback(context, "Could not update unlock request. Open the app to retry.")
                    }
                }
        } catch (_: Throwable) {
            if (finishOnce()) {
                showFailureFeedback(context, "Could not update unlock request. Open the app to retry.")
            }
        }
    }

    private fun showFailureFeedback(context: Context, message: String) {
        val appContext = context.applicationContext
        Handler(Looper.getMainLooper()).post {
            try {
                Toast.makeText(appContext, message, Toast.LENGTH_SHORT).show()
            } catch (_: Throwable) {
                // Safe fallback if Toast cannot be shown from current context.
            }
        }
    }

    companion object {
        private const val ACTION_TIMEOUT_MS = 8_000L
        const val ACTION_APPROVE_15M = "com.guardpulse.parentcontrol.parent.ACTION_APPROVE_15M"
        const val ACTION_APPROVE_30M = "com.guardpulse.parentcontrol.parent.ACTION_APPROVE_30M"
        const val ACTION_DENY = "com.guardpulse.parentcontrol.parent.ACTION_DENY"
        const val EXTRA_DEVICE_ID = "extra_device_id"
        const val EXTRA_REQUEST_ID = "extra_request_id"
        const val EXTRA_PACKAGE_NAME = "extra_package_name"
        const val EXTRA_NOTIFICATION_ID = "extra_notification_id"
    }
}
