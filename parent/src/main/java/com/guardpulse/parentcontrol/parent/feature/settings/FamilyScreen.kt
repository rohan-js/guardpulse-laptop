package com.guardpulse.parentcontrol.parent.feature.settings

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.Send
import androidx.compose.material.icons.outlined.Close
import androidx.compose.material3.Button
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.CoOwnerEntry
import com.guardpulse.parentcontrol.parent.ParentMessage
import com.guardpulse.parentcontrol.parent.formatTimestamp
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard

private val FIREBASE_UID_REGEX = Regex("^[A-Za-z0-9_-]{10,128}$")

/**
 * Family & Messages screen: Laptop banner composer with confirm dialog (draft clears
 * only when a genuinely new message appears in [messages]) and owner-gated Co-Parent Access.
 */
@Composable
fun FamilyScreen(
    selectedDeviceId: String?,
    messages: List<ParentMessage>,
    coOwners: List<CoOwnerEntry>,
    onSendMessage: (String) -> Unit,
    onAddCoOwner: (String, String?, String?) -> Unit,
    onRemoveCoOwner: (String) -> Unit,
    isOwner: Boolean = true,
    pending: Boolean = false,
    modifier: Modifier = Modifier,
    showPageTitle: Boolean = true
) {
    val scheme = MaterialTheme.colorScheme
    var messageDraft by remember(selectedDeviceId) { mutableStateOf("") }
    var awaitingMessageText by remember(selectedDeviceId) { mutableStateOf<String?>(null) }
    var baselineMessageIds by remember(selectedDeviceId) { mutableStateOf<Set<String>>(emptySet()) }

    var uidInput by remember(selectedDeviceId) { mutableStateOf("") }
    var labelInput by remember(selectedDeviceId) { mutableStateOf("") }
    var uidError by remember(selectedDeviceId) { mutableStateOf<String?>(null) }
    var pendingCoOwnerUid by remember(selectedDeviceId) { mutableStateOf<String?>(null) }

    var confirmDialog by remember(selectedDeviceId) { mutableStateOf<FamilyConfirmSpec?>(null) }

    LaunchedEffect(messages) {
        val waitingText = awaitingMessageText ?: return@LaunchedEffect
        val newMatch = messages.any { it.messageId !in baselineMessageIds && it.text.trim() == waitingText }
        if (newMatch) {
            messageDraft = ""
            awaitingMessageText = null
            baselineMessageIds = emptySet()
        }
    }

    LaunchedEffect(coOwners) {
        val waitingUid = pendingCoOwnerUid ?: return@LaunchedEffect
        if (coOwners.any { it.uid == waitingUid }) {
            uidInput = ""
            labelInput = ""
            uidError = null
            pendingCoOwnerUid = null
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
                        text = "Family & Messages",
                        style = MaterialTheme.typography.headlineSmall,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(
                    text = "Send banner messages to the laptop and manage co-parent access.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        if (selectedDeviceId == null) {
            item {
                TonalSurfaceCard {
                    Text(
                        text = "No laptop selected",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface
                    )
                    Text(
                        text = "Select or pair a laptop to send messages or invite co-parents.",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }
            }
            return@LazyColumn
        }

        item {
            TonalSurfaceCard {
                Text(
                    text = "Send Message to Laptop",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "Display a short message banner on the selected laptop.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp)
                )
                OutlinedTextField(
                    value = messageDraft,
                    onValueChange = { messageDraft = it.take(500) },
                    label = { Text("Message") },
                    placeholder = { Text("Dinner in 10 minutes") },
                    supportingText = { Text("${messageDraft.length} / 500") },
                    enabled = !pending,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 12.dp)
                )
                Button(
                    enabled = !pending && messageDraft.trim().isNotBlank(),
                    onClick = {
                        val text = messageDraft.trim()
                        confirmDialog = FamilyConfirmSpec(
                            title = "Send Laptop Message?",
                            message = "Show \"$text\" on the laptop screen?",
                            confirmLabel = "Send",
                            destructive = false
                        ) {
                            baselineMessageIds = messages.map { it.messageId }.toSet()
                            awaitingMessageText = text
                            onSendMessage(text)
                        }
                    },
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 8.dp)
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Outlined.Send,
                        contentDescription = null,
                        modifier = Modifier.padding(end = 8.dp)
                    )
                    Text("Send Message")
                }

                if (messages.isNotEmpty()) {
                    HorizontalDivider(
                        modifier = Modifier.padding(vertical = 12.dp),
                        color = scheme.outlineVariant.copy(alpha = 0.4f)
                    )
                    Text(
                        text = "Recent messages",
                        style = MaterialTheme.typography.labelLarge,
                        color = scheme.onSurfaceVariant
                    )
                    messages.take(5).forEach { msg ->
                        Column(modifier = Modifier.padding(top = 8.dp)) {
                            Text(
                                text = "\"${msg.text}\"",
                                style = MaterialTheme.typography.bodyMedium,
                                color = scheme.onSurface
                            )
                            Text(
                                text = formatTimestamp(msg.createdAt),
                                style = MaterialTheme.typography.labelSmall,
                                color = scheme.onSurfaceVariant
                            )
                        }
                    }
                }
            }
        }

        item {
            TonalSurfaceCard {
                Text(
                    text = "Co-Parent Access",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = if (isOwner) {
                        "Share management of this laptop with another verified parent account UID."
                    } else {
                        "Only the primary laptop owner can add or remove co-parents."
                    },
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp)
                )

                if (isOwner) {
                    OutlinedTextField(
                        value = uidInput,
                        onValueChange = {
                            uidInput = it.trim()
                            uidError = null
                        },
                        label = { Text("Co-parent UID") },
                        isError = uidError != null,
                        supportingText = uidError?.let { err -> { Text(err) } },
                        singleLine = true,
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 12.dp)
                    )
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 8.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        OutlinedTextField(
                            value = labelInput,
                            onValueChange = { labelInput = it.take(64) },
                            label = { Text("Name (optional)") },
                            singleLine = true,
                            modifier = Modifier.weight(1f)
                        )
                        Button(
                            enabled = uidInput.isNotBlank(),
                            onClick = {
                                val trimmedUid = uidInput.trim()
                                val trimmedLabel = labelInput.trim().ifBlank { null }
                                when {
                                    !FIREBASE_UID_REGEX.matches(trimmedUid) -> {
                                        uidError = "Enter a valid account UID (10-128 letters, digits, _ or -)."
                                    }
                                    coOwners.any { it.uid == trimmedUid } -> {
                                        uidError = "This co-parent is already added."
                                    }
                                    else -> {
                                        uidError = null
                                        val displayName = trimmedLabel ?: trimmedUid
                                        confirmDialog = FamilyConfirmSpec(
                                            title = "Add Co-Parent?",
                                            message = "Grant laptop management access to $displayName?",
                                            confirmLabel = "Add",
                                            destructive = false
                                        ) {
                                            pendingCoOwnerUid = trimmedUid
                                            onAddCoOwner(trimmedUid, null, trimmedLabel)
                                        }
                                    }
                                }
                            }
                        ) {
                            Text("Add")
                        }
                    }
                }

                if (coOwners.isNotEmpty()) {
                    HorizontalDivider(
                        modifier = Modifier.padding(vertical = 12.dp),
                        color = scheme.outlineVariant.copy(alpha = 0.4f)
                    )
                }
                coOwners.forEach { owner ->
                    val displayName = owner.label ?: owner.email ?: owner.uid
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 4.dp),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text(
                                text = displayName,
                                style = MaterialTheme.typography.bodyMedium,
                                color = scheme.onSurface,
                                fontWeight = FontWeight.Medium
                            )
                            Text(
                                text = owner.uid,
                                style = MaterialTheme.typography.labelSmall,
                                color = scheme.onSurfaceVariant,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                        if (isOwner) {
                            IconButton(
                                onClick = {
                                    confirmDialog = FamilyConfirmSpec(
                                        title = "Remove Co-Parent?",
                                        message = "Revoke laptop management access for $displayName?",
                                        confirmLabel = "Remove",
                                        destructive = true
                                    ) {
                                        onRemoveCoOwner(owner.uid)
                                    }
                                }
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.Close,
                                    contentDescription = "Remove co-parent",
                                    tint = scheme.error
                                )
                            }
                        }
                    }
                }
            }
        }
    }

    confirmDialog?.let { spec ->
        ConfirmActionDialog(
            title = spec.title,
            message = spec.message,
            confirmLabel = spec.confirmLabel,
            destructive = spec.destructive,
            onDismiss = { confirmDialog = null },
            onConfirm = {
                confirmDialog = null
                spec.onConfirm()
            }
        )
    }
}

private data class FamilyConfirmSpec(
    val title: String,
    val message: String,
    val confirmLabel: String,
    val destructive: Boolean,
    val onConfirm: () -> Unit
)
