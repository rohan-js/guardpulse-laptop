package com.guardpulse.parentcontrol.parent.feature.settings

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
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Fingerprint
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material3.Button
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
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
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.fragment.app.FragmentActivity
import com.guardpulse.parentcontrol.parent.ParentBiometricGate
import com.guardpulse.parentcontrol.parent.SecurityRuntime
import com.guardpulse.parentcontrol.parent.pinValidationMessage
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.OtpCodeInput
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.shared.PinHasher

/**
 * PIN & App Lock screen: 6-digit Parent Laptop PIN setup (keeps user input on
 * validation error and clears only after confirmed submission) plus Biometric
 * App Lock with OS-lock-removed recovery path.
 */
@Composable
fun PinLockScreen(
    selectedDeviceId: String?,
    security: SecurityRuntime,
    onSetPin: (newPin: String, currentPin: String?, biometricVerified: Boolean) -> Unit,
    modifier: Modifier = Modifier,
    showPageTitle: Boolean = true
) {
    val context = LocalContext.current
    val activity = context as? FragmentActivity
    val scheme = MaterialTheme.colorScheme

    var pin by remember(selectedDeviceId) { mutableStateOf("") }
    var currentPin by remember(selectedDeviceId) { mutableStateOf("") }
    var pinError by remember(selectedDeviceId) { mutableStateOf<String?>(null) }
    var biometricPinVerified by remember(selectedDeviceId) { mutableStateOf(false) }
    var biometricEnabled by remember(selectedDeviceId) {
        mutableStateOf(ParentBiometricGate.isEnabled(context))
    }
    var showPinConfirm by remember(selectedDeviceId) { mutableStateOf(false) }

    val biometricAvailable = ParentBiometricGate.canAuthenticate(context)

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
                        text = "PIN & App Lock",
                        style = MaterialTheme.typography.headlineSmall,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(
                    text = "Manage the 6-digit laptop unlock PIN and phone biometric app lock.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        if (selectedDeviceId != null) {
            item {
                TonalSurfaceCard {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Parent Laptop PIN",
                            style = MaterialTheme.typography.titleMedium,
                            color = scheme.onSurface,
                            fontWeight = FontWeight.SemiBold
                        )
                        StatusPill(
                            label = if (security.pinConfigured) "Configured" else "Missing",
                            tone = if (security.pinConfigured) StatusTone.SUCCESS else StatusTone.WARNING
                        )
                    }

                    if (security.pinConfigured && security.pinHashVersion in 0 until PinHasher.CURRENT_VERSION) {
                        Text(
                            text = "Your existing PIN uses legacy hashing. Set it again below to upgrade security.",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.error,
                            modifier = Modifier.padding(top = 8.dp)
                        )
                    }

                    if (security.pinConfigured) {
                        if (!biometricPinVerified) {
                            OutlinedTextField(
                                value = currentPin,
                                onValueChange = {
                                    currentPin = it.filter(Char::isDigit).take(6)
                                    pinError = null
                                },
                                label = { Text("Current 6-digit PIN") },
                                placeholder = { Text("Verify current PIN") },
                                visualTransformation = PasswordVisualTransformation(),
                                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                                singleLine = true,
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(top = 12.dp)
                            )
                            if (activity != null && biometricAvailable) {
                                TextButton(
                                    onClick = {
                                        ParentBiometricGate.authenticate(
                                            activity = activity,
                                            title = "Verify Identity",
                                            subtitle = "Authenticate to change the laptop PIN",
                                            onSuccess = {
                                                biometricPinVerified = true
                                                pinError = null
                                            }
                                        )
                                    },
                                    modifier = Modifier.padding(top = 2.dp)
                                ) {
                                    Icon(Icons.Outlined.Fingerprint, contentDescription = null)
                                    Spacer(Modifier.width(6.dp))
                                    Text("Verify with Biometrics instead")
                                }
                            }
                        } else {
                            StatusPill(
                                label = "Identity verified with Biometrics",
                                tone = StatusTone.SUCCESS,
                                modifier = Modifier.padding(top = 10.dp)
                            )
                        }
                    }

                    Text(
                        text = "New 6-digit PIN",
                        style = MaterialTheme.typography.labelLarge,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 14.dp, bottom = 8.dp)
                    )
                    OtpCodeInput(
                        value = pin,
                        onValueChange = {
                            pin = it
                            pinError = null
                        },
                        isError = pinError != null
                    )

                    pinError?.let {
                        Text(
                            text = it,
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.error,
                            modifier = Modifier.padding(top = 8.dp)
                        )
                    }

                    Button(
                        onClick = {
                            val newPinError = pinValidationMessage(pin)
                            when {
                                security.pinConfigured && !biometricPinVerified && pinValidationMessage(currentPin) != null -> {
                                    pinError = "Enter your current 6-digit PIN or verify with Biometrics."
                                }
                                newPinError != null -> {
                                    pinError = newPinError
                                }
                                else -> {
                                    pinError = null
                                    showPinConfirm = true
                                }
                            }
                        },
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 16.dp)
                    ) {
                        Icon(Icons.Outlined.Lock, contentDescription = null)
                        Spacer(Modifier.width(8.dp))
                        Text(if (security.pinConfigured) "Change PIN" else "Set PIN")
                    }
                }
            }
        } else {
            item {
                TonalSurfaceCard {
                    Text(
                        text = "No laptop selected",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface
                    )
                    Text(
                        text = "Select or pair a laptop to configure its 6-digit parent PIN.",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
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
                    Column(Modifier.weight(1f).padding(end = 12.dp)) {
                        Text(
                            text = "Biometric App Lock",
                            style = MaterialTheme.typography.titleMedium,
                            color = scheme.onSurface,
                            fontWeight = FontWeight.SemiBold
                        )
                        Text(
                            text = when {
                                biometricAvailable ->
                                    "Require fingerprint or device PIN when opening GuardPulse Parent."
                                biometricEnabled ->
                                    "OS screen lock was removed. Turn off this toggle to reset app lock."
                                else ->
                                    "Set up a screen lock or biometrics in Android Settings to enable."
                            },
                            style = MaterialTheme.typography.bodySmall,
                            color = if (biometricEnabled && !biometricAvailable) {
                                scheme.error
                            } else {
                                scheme.onSurfaceVariant
                            },
                            modifier = Modifier.padding(top = 4.dp)
                        )
                    }
                    Switch(
                        checked = biometricEnabled,
                        enabled = biometricAvailable || biometricEnabled,
                        onCheckedChange = { enable ->
                            if (!enable && biometricEnabled && activity != null && biometricAvailable) {
                                ParentBiometricGate.authenticate(
                                    activity = activity,
                                    title = "Disable Biometric Lock",
                                    subtitle = "Verify your identity before disabling app lock",
                                    onSuccess = {
                                        ParentBiometricGate.setEnabled(context, false)
                                        biometricEnabled = false
                                    }
                                )
                            } else {
                                ParentBiometricGate.setEnabled(context, enable)
                                biometricEnabled = enable
                            }
                        }
                    )
                }
            }
        }
    }

    if (showPinConfirm) {
        ConfirmActionDialog(
            title = if (security.pinConfigured) "Change parent PIN?" else "Set parent PIN?",
            message = "This PIN controls the laptop lock wall and protected setup access.",
            confirmLabel = if (security.pinConfigured) "Change PIN" else "Set PIN",
            onDismiss = { showPinConfirm = false },
            onConfirm = {
                val submittedPin = pin
                val submittedCurrent = currentPin.ifBlank { null }
                val verifiedBio = biometricPinVerified
                showPinConfirm = false
                pin = ""
                currentPin = ""
                biometricPinVerified = false
                onSetPin(submittedPin, submittedCurrent, verifiedBio)
            }
        )
    }
}
