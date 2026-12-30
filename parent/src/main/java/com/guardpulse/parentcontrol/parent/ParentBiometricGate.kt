package com.guardpulse.parentcontrol.parent

import android.content.Context
import android.os.Build
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import java.util.WeakHashMap
import java.util.concurrent.atomic.AtomicBoolean

object ParentBiometricGate {
    private const val PREFS_NAME = "parent_security_prefs"
    private const val KEY_BIOMETRIC_LOCK = "biometric_lock_enabled"
    private const val STRONG_AUTHENTICATORS =
        BiometricManager.Authenticators.BIOMETRIC_STRONG or
            BiometricManager.Authenticators.DEVICE_CREDENTIAL
    private const val WEAK_WITH_CREDENTIAL_AUTHENTICATORS =
        BiometricManager.Authenticators.BIOMETRIC_WEAK or
            BiometricManager.Authenticators.DEVICE_CREDENTIAL

    private val lock = Any()
    private val authenticatingByActivity = WeakHashMap<FragmentActivity, AtomicBoolean>()

    private fun resolveAuthenticators(context: Context): Int {
        val manager = BiometricManager.from(context)
        if (manager.canAuthenticate(STRONG_AUTHENTICATORS) == BiometricManager.BIOMETRIC_SUCCESS) {
            return STRONG_AUTHENTICATORS
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R &&
            manager.canAuthenticate(WEAK_WITH_CREDENTIAL_AUTHENTICATORS) == BiometricManager.BIOMETRIC_SUCCESS
        ) {
            return WEAK_WITH_CREDENTIAL_AUTHENTICATORS
        }
        return if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            BiometricManager.Authenticators.DEVICE_CREDENTIAL
        } else {
            STRONG_AUTHENTICATORS
        }
    }

    private fun stateFor(activity: FragmentActivity): AtomicBoolean = synchronized(lock) {
        authenticatingByActivity.getOrPut(activity) {
            val flag = AtomicBoolean(false)
            activity.lifecycle.addObserver(
                LifecycleEventObserver { _, event ->
                    if (event == Lifecycle.Event.ON_DESTROY) {
                        synchronized(lock) {
                            flag.set(false)
                            authenticatingByActivity.remove(activity)
                        }
                    }
                }
            )
            flag
        }
    }

    fun isEnabled(context: Context): Boolean = try {
        context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
            .getBoolean(KEY_BIOMETRIC_LOCK, false)
    } catch (_: Throwable) {
        false
    }

    fun setEnabled(context: Context, enabled: Boolean) {
        try {
            context.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)
                .edit()
                .putBoolean(KEY_BIOMETRIC_LOCK, enabled)
                .apply()
        } catch (_: Throwable) {
            // Safe fallback if storage/keystore is temporarily unavailable.
        }
    }

    fun availabilityErrorMessage(context: Context): String? {
        val manager = BiometricManager.from(context)
        val strongResult = manager.canAuthenticate(STRONG_AUTHENTICATORS)
        if (strongResult == BiometricManager.BIOMETRIC_SUCCESS) return null
        val result = if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.R) {
            val weakResult = manager.canAuthenticate(WEAK_WITH_CREDENTIAL_AUTHENTICATORS)
            if (weakResult == BiometricManager.BIOMETRIC_SUCCESS) return null
            weakResult
        } else {
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q &&
                manager.canAuthenticate(BiometricManager.Authenticators.DEVICE_CREDENTIAL) == BiometricManager.BIOMETRIC_SUCCESS
            ) return null
            strongResult
        }
        return when (result) {
            BiometricManager.BIOMETRIC_ERROR_NO_HARDWARE ->
                "This device does not support biometric or screen-lock authentication."
            BiometricManager.BIOMETRIC_ERROR_HW_UNAVAILABLE ->
                "Biometric hardware is temporarily unavailable. Try again shortly."
            BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED ->
                "No screen lock or biometrics are enrolled. Set a device screen lock in Settings to unlock."
            BiometricManager.BIOMETRIC_ERROR_SECURITY_UPDATE_REQUIRED ->
                "A system security update is required before biometrics can be used."
            else ->
                "Biometric or device credential authentication is not available."
        }
    }

    fun canAuthenticate(context: Context): Boolean = availabilityErrorMessage(context) == null

    fun authenticate(
        activity: FragmentActivity,
        title: String = "Unlock GuardPulse Parent",
        subtitle: String = "Verify your identity to continue",
        onSuccess: () -> Unit,
        onError: (String) -> Unit = {}
    ) {
        val unavailableReason = availabilityErrorMessage(activity)
        if (unavailableReason != null) {
            onError(unavailableReason)
            return
        }
        val inFlight = stateFor(activity)
        if (!inFlight.compareAndSet(false, true)) {
            return
        }
        try {
            val executor = ContextCompat.getMainExecutor(activity)
            val prompt = BiometricPrompt(
                activity,
                executor,
                object : BiometricPrompt.AuthenticationCallback() {
                    override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) {
                        inFlight.set(false)
                        onSuccess()
                    }

                    override fun onAuthenticationError(errorCode: Int, errString: CharSequence) {
                        inFlight.set(false)
                        onError(errString.toString().ifBlank { "Authentication cancelled." })
                    }

                    override fun onAuthenticationFailed() {
                        // System prompt stays open for retries.
                    }
                }
            )
            val promptInfo = BiometricPrompt.PromptInfo.Builder()
                .setTitle(title)
                .setSubtitle(subtitle)
                .setAllowedAuthenticators(resolveAuthenticators(activity))
                .build()
            prompt.authenticate(promptInfo)
        } catch (t: Throwable) {
            inFlight.set(false)
            onError(t.message ?: "Could not open authentication prompt.")
        }
    }

    /**
     * Fail-closed gate: if the parent enabled app lock and then removed their OS screen lock,
     * deny sensitive actions with a recovery message instead of silently bypassing protection.
     */
    fun runWithGateIfEnabled(
        activity: FragmentActivity,
        title: String,
        subtitle: String,
        onAuthorized: () -> Unit,
        onDenied: (String) -> Unit = {}
    ) {
        if (!isEnabled(activity)) {
            onAuthorized()
            return
        }
        val unavailableReason = availabilityErrorMessage(activity)
        if (unavailableReason != null) {
            onDenied(unavailableReason)
            return
        }
        authenticate(
            activity = activity,
            title = title,
            subtitle = subtitle,
            onSuccess = onAuthorized,
            onError = onDenied
        )
    }
}
