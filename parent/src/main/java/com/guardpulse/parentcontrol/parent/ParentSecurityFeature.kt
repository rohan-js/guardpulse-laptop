package com.guardpulse.parentcontrol.parent

import android.graphics.Color as AndroidColor
import android.net.Uri
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.result.ActivityResultLauncher
import androidx.activity.viewModels
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Add
import androidx.compose.material.icons.outlined.Check
import androidx.compose.material.icons.outlined.Close
import androidx.compose.material.icons.outlined.Laptop
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material.icons.outlined.Refresh
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material.icons.outlined.Security
import androidx.compose.material.icons.outlined.Tv
import androidx.compose.material3.AssistChip
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Surface
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import android.graphics.BitmapFactory
import androidx.compose.foundation.Image
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import kotlinx.coroutines.delay
import androidx.core.view.WindowCompat
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.ControlAutoModeRule
import com.guardpulse.parentcontrol.shared.ControlContentFilter
import com.guardpulse.parentcontrol.shared.ControlGuardFlags
import com.guardpulse.parentcontrol.shared.ControlProtocol
import com.guardpulse.parentcontrol.shared.ControlSchedule
import com.guardpulse.parentcontrol.shared.ControlSiteRule
import com.guardpulse.parentcontrol.shared.ControlStrictFocus
import com.guardpulse.parentcontrol.shared.ControlTimeWindow
import com.guardpulse.parentcontrol.shared.DeviceFreshness
import com.guardpulse.parentcontrol.shared.PinHasher
import com.journeyapps.barcodescanner.ScanContract
import com.journeyapps.barcodescanner.ScanOptions
import java.util.Locale

internal fun normalizeCustomDomainForUi(raw: String): String? {
    var s = raw.trim().lowercase()
    if (s.startsWith("http://")) s = s.substring(7)
    else if (s.startsWith("https://")) s = s.substring(8)
    s = s.trimEnd('/')
    if (s.isEmpty() || s.length > 253 || s.contains("..") || s.startsWith("-") || s.startsWith(".")) return null
    val domainPart = if (s.contains("/")) s.substringBefore("/") else s
    val pathPart = if (s.contains("/")) s.substringAfter("/") else ""
    val labels = domainPart.split(".")
    if (labels.size < 2) return null
    for (label in labels) {
        if (label.isEmpty() || label.length > 63 || label.startsWith("-") || label.endsWith("-")) return null
        for (ch in label) if (!(ch in 'a'..'z' || ch in '0'..'9' || ch == '-')) return null
    }
    val tld = labels.last()
    if (tld.length < 2 || tld.any { it !in 'a'..'z' }) return null
    if (pathPart.isNotEmpty()) {
        for (ch in pathPart) {
            if (!(ch in 'a'..'z' || ch in '0'..'9' || ch == '/' || ch == '-' || ch == '_' || ch == '.' || ch == '?' || ch == '=' || ch == '&')) return null
        }
    }
    return s
}

@Composable
private fun CustomBlockedSitesCard(
    syncState: ParentSyncUiState,
    onUpdateCustomBlockedDomains: (List<String>, List<String>) -> Unit,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit
) {
    val customControlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val currentCustom = syncState.desiredControl?.customBlockedDomains ?: syncState.confirmedControl?.customBlockedDomains
    val blockedDomains = currentCustom?.domains ?: emptyList()
    // Registry = every site ever added (blocked or not); display the union so old
    // blocklists show up even before the registry node exists.
    val knownSites = (syncState.customSites + blockedDomains).distinct().sorted()
    var customInput by remember { mutableStateOf("") }
    val normalizedInput = remember(customInput) { normalizeCustomDomainForUi(customInput) }
    val canAdd = customControlsEnabled && normalizedInput != null && normalizedInput !in knownSites && knownSites.size < 100
    GuardCard {
        Text("Custom Blocked Sites & URLs", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text(
            "Block specific websites and URL paths (e.g. youtube.com or youtube.com/shorts). Works across all browsers. Max 100. Toggle off = blocked; the site stays saved so you can flip it back any time.",
            color = TextMuted,
            modifier = Modifier.padding(top = 6.dp)
        )
        if (knownSites.isEmpty()) {
            Text("No sites yet. Add one below — it starts blocked; use its toggle to allow it.", color = TextMuted, style = MaterialTheme.typography.labelMedium, modifier = Modifier.padding(top = 8.dp))
        }
        knownSites.forEach { domain ->
            val isBlocked = domain in blockedDomains
            Row(
                Modifier.fillMaxWidth().padding(top = 8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(Modifier.weight(1f)) {
                    Text(domain, color = GuardNavy, style = MaterialTheme.typography.bodyMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Text(
                        if (isBlocked) "Blocked" else "Allowed",
                        color = if (isBlocked) AlertRed else TextMuted,
                        style = MaterialTheme.typography.labelSmall
                    )
                }
                IconButton(
                    onClick = {
                        onConfirmAction(
                            "Remove $domain?",
                            "It will be forgotten and unblocked. You can add it back anytime.",
                            "Remove",
                            false
                        ) { onUpdateCustomBlockedDomains(blockedDomains - domain, knownSites - domain) }
                    },
                    enabled = customControlsEnabled
                ) {
                    Icon(Icons.Outlined.Close, contentDescription = "Remove $domain", tint = TextMuted, modifier = Modifier.size(18.dp))
                }
                // Allow switch, same convention as the Apps tab: ON = allowed, OFF = blocked.
                Switch(
                    checked = !isBlocked,
                    onCheckedChange = { allowed ->
                        val next = if (allowed) blockedDomains - domain else (blockedDomains + domain).distinct()
                        onUpdateCustomBlockedDomains(next, knownSites)
                    },
                    enabled = customControlsEnabled
                )
            }
        }
        Row(Modifier.fillMaxWidth().padding(top = 12.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(value = customInput, onValueChange = { customInput = it.lowercase().filter { ch -> ch in 'a'..'z' || ch in '0'..'9' || ch == '.' || ch == '-' || ch == '/' || ch == ':' }.take(253) }, label = { Text("Add domain") }, placeholder = { Text("youtube.com") }, enabled = customControlsEnabled, singleLine = true, modifier = Modifier.weight(1f))
            Button(
                onClick = {
                    val n = normalizedInput ?: return@Button
                    customInput = ""
                    onUpdateCustomBlockedDomains((blockedDomains + n).distinct(), knownSites + n)
                },
                enabled = canAdd,
                colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                modifier = Modifier.height(58.dp)
            ) { Icon(Icons.Outlined.Add, contentDescription = null); Spacer(Modifier.width(4.dp)); Text("Add") }
        }
        if (knownSites.size >= 100) Text("Maximum 100 sites.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 6.dp))
        if (knownSites.isNotEmpty()) {
            TextButton(
                onClick = {
                    onConfirmAction(
                        "Remove all custom sites?",
                        "Every saved site will be forgotten and unblocked.",
                        "Clear all",
                        false
                    ) { onUpdateCustomBlockedDomains(emptyList(), emptyList()) }
                },
                enabled = customControlsEnabled
            ) { Text("Clear all", color = AlertRed, style = MaterialTheme.typography.labelMedium) }
        }
        if (!customControlsEnabled) Text("Synchronized control unavailable - changes are disabled.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 8.dp))
    }
}

internal fun pinValidationMessage(pin: String): String? =
    if (pin.matches(Regex("\\d{6}"))) null else "PIN must be 6 digits"

internal fun formatMinuteOfDay(minute: Int): String {
    val clamped = minute.coerceIn(0, 1439)
    return String.format(Locale.US, "%02d:%02d", clamped / 60, clamped % 60)
}

internal fun parseHourMinute(input: String): Int? {
    val parts = input.trim().split(":")
    if (parts.size != 2) return null
    val hour = parts[0].toIntOrNull() ?: return null
    val min = parts[1].toIntOrNull() ?: return null
    if (hour !in 0..23 || min !in 0..59) return null
    return hour * 60 + min
}

private val WEEK_DAYS = listOf("mon", "tue", "wed", "thu", "fri", "sat", "sun")

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AllowedHoursCard(
    syncState: ParentSyncUiState,
    onUpdateSchedule: (ControlSchedule?) -> Unit
) {
    val controlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val current = syncState.confirmedControl?.schedule ?: syncState.desiredControl?.schedule
    var enabled by remember(current) { mutableStateOf(current?.enabled ?: false) }
    var startText by remember(current) { mutableStateOf(current?.let { formatMinuteOfDay(it.startMinute) } ?: "07:00") }
    var endText by remember(current) { mutableStateOf(current?.let { formatMinuteOfDay(it.endMinute) } ?: "21:00") }
    var weeklyWindows by remember(current) { mutableStateOf(current?.weeklyWindows ?: emptyMap()) }
    var selectedDay by remember { mutableStateOf("mon") }
    var winStartText by remember { mutableStateOf("15:00") }
    var winEndText by remember { mutableStateOf("18:00") }
    val startMin = parseHourMinute(startText)
    val endMin = parseHourMinute(endText)
    val winStartMin = parseHourMinute(winStartText)
    val winEndMin = parseHourMinute(winEndText)
    val valid = startMin != null && endMin != null
    GuardCard {
        Text("Allowed Hours (Schedule)", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text(
            "Restrict device access outside the allowed window (24-hour HH:MM) or per-day windows.",
            color = TextMuted,
            modifier = Modifier.padding(top = 6.dp)
        )
        Text(
            if (current != null && current.enabled) {
                "Current: ${formatMinuteOfDay(current.startMinute)} – ${formatMinuteOfDay(current.endMinute)}"
            } else if (current != null) {
                "Current: Disabled (${formatMinuteOfDay(current.startMinute)} – ${formatMinuteOfDay(current.endMinute)})"
            } else {
                "Current: No schedule"
            },
            color = TextMuted,
            style = MaterialTheme.typography.labelMedium,
            modifier = Modifier.padding(top = 8.dp)
        )
        Row(
            Modifier.fillMaxWidth().padding(top = 12.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Enabled", color = GuardNavy, fontWeight = FontWeight.Bold)
            Switch(
                checked = enabled,
                onCheckedChange = { enabled = it },
                enabled = controlsEnabled
            )
        }
        Row(Modifier.fillMaxWidth().padding(top = 8.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            OutlinedTextField(
                value = startText,
                onValueChange = { startText = it.filter { ch -> ch.isDigit() || ch == ':' }.take(5) },
                label = { Text("Start (HH:MM)") },
                placeholder = { Text("07:00") },
                enabled = controlsEnabled,
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            OutlinedTextField(
                value = endText,
                onValueChange = { endText = it.filter { ch -> ch.isDigit() || ch == ':' }.take(5) },
                label = { Text("End (HH:MM)") },
                placeholder = { Text("21:00") },
                enabled = controlsEnabled,
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
        }
        if (!valid) {
            Text("Enter valid 24-hour times in HH:MM format (00:00 – 23:59).", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 6.dp))
        }
        Text("Weekly Multi-Window Overrides", color = GuardNavy, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 12.dp))
        FlowRow(
            modifier = Modifier.fillMaxWidth().padding(top = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            WEEK_DAYS.forEach { day ->
                val count = weeklyWindows[day]?.size ?: 0
                FilterChip(
                    selected = selectedDay == day,
                    onClick = { selectedDay = day },
                    label = { Text(if (count > 0) "${day.uppercase()} ($count)" else day.uppercase()) },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = ActionBlue,
                        selectedLabelColor = Color.White
                    )
                )
            }
        }
        Row(Modifier.fillMaxWidth().padding(top = 6.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = winStartText,
                onValueChange = { winStartText = it.filter { ch -> ch.isDigit() || ch == ':' }.take(5) },
                label = { Text("Win Start") },
                enabled = controlsEnabled,
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            OutlinedTextField(
                value = winEndText,
                onValueChange = { winEndText = it.filter { ch -> ch.isDigit() || ch == ':' }.take(5) },
                label = { Text("Win End") },
                enabled = controlsEnabled,
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            OutlinedButton(
                enabled = controlsEnabled && winStartMin != null && winEndMin != null,
                onClick = {
                    if (winStartMin != null && winEndMin != null) {
                        val updated = weeklyWindows.toMutableMap()
                        val list = (updated[selectedDay] ?: emptyList()) + ControlTimeWindow(winStartMin, winEndMin)
                        updated[selectedDay] = list
                        weeklyWindows = updated
                    }
                }
            ) { Text("+ Add") }
        }
        val dayWindows = weeklyWindows[selectedDay].orEmpty()
        dayWindows.forEachIndexed { idx, w ->
            Row(
                Modifier.fillMaxWidth().padding(top = 4.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    "${selectedDay.uppercase()}: ${formatMinuteOfDay(w.startMinute)} – ${formatMinuteOfDay(w.endMinute)}",
                    color = GuardNavy,
                    style = MaterialTheme.typography.bodySmall
                )
                TextButton(
                    enabled = controlsEnabled,
                    onClick = {
                        val updated = weeklyWindows.toMutableMap()
                        val remaining = dayWindows.toMutableList().apply { removeAt(idx) }
                        if (remaining.isEmpty()) updated.remove(selectedDay) else updated[selectedDay] = remaining
                        weeklyWindows = updated
                    }
                ) { Text("Remove", color = AlertRed) }
            }
        }
        Row(Modifier.fillMaxWidth().padding(top = 12.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Button(
                onClick = {
                    if (startMin != null && endMin != null) {
                        onUpdateSchedule(
                            ControlSchedule(
                                enabled = enabled,
                                startMinute = startMin,
                                endMinute = endMin,
                                weeklyWindows = weeklyWindows.takeIf { it.isNotEmpty() }
                            )
                        )
                    }
                },
                enabled = controlsEnabled && valid,
                colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                shape = RoundedCornerShape(50),
                modifier = Modifier.weight(1f).height(52.dp)
            ) {
                Text("Save")
            }
            OutlinedButton(
                onClick = {
                    weeklyWindows = emptyMap()
                    onUpdateSchedule(null)
                },
                enabled = controlsEnabled,
                modifier = Modifier.weight(1f).height(52.dp)
            ) {
                Text("Clear")
            }
        }
        if (!controlsEnabled) {
            Text("Synchronized control unavailable - changes are disabled.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 8.dp))
        }
    }
}

@Composable
private fun ContentFilterCard(
    syncState: ParentSyncUiState,
    onUpdateContentFilter: (ControlContentFilter?) -> Unit
) {
    val controlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val current = syncState.confirmedControl?.contentFilter
        ?: syncState.desiredControl?.contentFilter
        ?: ControlContentFilter()
    GuardCard {
        Text("Content Filter Categories", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text(
            "Block entire website categories on the laptop.",
            color = TextMuted,
            modifier = Modifier.padding(top = 6.dp)
        )
        val categories = listOf(
            Triple("Social", current.social) { checked: Boolean -> current.copy(social = checked) },
            Triple("Gambling", current.gambling) { checked: Boolean -> current.copy(gambling = checked) },
            Triple("Adult", current.adult) { checked: Boolean -> current.copy(adult = checked) },
            Triple("Gaming", current.gaming) { checked: Boolean -> current.copy(gaming = checked) }
        )
        categories.forEach { (label, checked, updater) ->
            Row(
                Modifier.fillMaxWidth().padding(top = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(label, color = GuardNavy, fontWeight = FontWeight.Medium)
                Switch(
                    checked = checked,
                    onCheckedChange = { onUpdateContentFilter(updater(it)) },
                    enabled = controlsEnabled
                )
            }
        }
        if (!controlsEnabled) {
            Text("Synchronized control unavailable - changes are disabled.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 8.dp))
        }
    }
}

@Composable
private fun CoParentAccessCard(
    coOwners: List<String>,
    onAddCoOwner: (String) -> Unit,
    onRemoveCoOwner: (String) -> Unit,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit
) {
    var uidInput by remember { mutableStateOf("") }
    GuardCard {
        Text("Co-Parent Access", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text(
            "Grant another parent account access to view and manage this laptop by entering their Firebase UID.",
            color = TextMuted,
            modifier = Modifier.padding(top = 6.dp)
        )
        if (coOwners.isEmpty()) {
            Text("No co-parents added.", color = TextMuted, style = MaterialTheme.typography.labelMedium, modifier = Modifier.padding(top = 8.dp))
        } else {
            coOwners.forEach { uid ->
                Row(
                    Modifier.fillMaxWidth().padding(top = 8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        uid,
                        color = GuardNavy,
                        style = MaterialTheme.typography.bodyMedium,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f)
                    )
                    IconButton(
                        onClick = {
                            onConfirmAction(
                                "Remove co-parent?",
                                "Revoke access for $uid?",
                                "Remove",
                                false
                            ) { onRemoveCoOwner(uid) }
                        }
                    ) {
                        Icon(Icons.Outlined.Close, contentDescription = "Remove $uid", tint = AlertRed, modifier = Modifier.size(18.dp))
                    }
                }
            }
        }
        Row(
            Modifier.fillMaxWidth().padding(top = 12.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            OutlinedTextField(
                value = uidInput,
                onValueChange = { uidInput = it.take(128) },
                label = { Text("Co-Parent UID") },
                placeholder = { Text("Firebase user UID") },
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            Button(
                onClick = {
                    val trimmed = uidInput.trim()
                    if (trimmed.isNotEmpty()) {
                        uidInput = ""
                        onAddCoOwner(trimmed)
                    }
                },
                enabled = uidInput.trim().isNotEmpty(),
                colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                modifier = Modifier.height(58.dp)
            ) {
                Icon(Icons.Outlined.Add, contentDescription = null)
                Spacer(Modifier.width(4.dp))
                Text("Add")
            }
        }
    }
}

@Composable
private fun RemoteDiagnosticsCard(
    logs: String?,
    updatedAt: Long?,
    appVersion: String?,
    latestVersion: String?,
    onFetchDiagnosticsLogs: () -> Unit,
    onCheckUpdate: () -> Unit
) {
    GuardCard {
        Text("Remote Diagnostics", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text(
            buildString {
                append("Request recent service logs or trigger an instant OTA update.")
                if (!appVersion.isNullOrBlank()) append(" Installed: v$appVersion.")
                if (!latestVersion.isNullOrBlank()) append(" Latest: v$latestVersion.")
            },
            color = TextMuted,
            modifier = Modifier.padding(top = 6.dp)
        )
        updatedAt?.let {
            Text(
                "Updated: ${formatTimestamp(it)}",
                color = TextMuted,
                style = MaterialTheme.typography.labelMedium,
                modifier = Modifier.padding(top = 8.dp)
            )
        }
        Row(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier.fillMaxWidth().padding(top = 12.dp)
        ) {
            Button(
                onClick = onFetchDiagnosticsLogs,
                colors = ButtonDefaults.buttonColors(containerColor = ActionBlue),
                shape = RoundedCornerShape(50),
                modifier = Modifier.weight(1f).height(48.dp)
            ) {
                Icon(Icons.Outlined.Refresh, contentDescription = null)
                Spacer(Modifier.width(6.dp))
                Text("Fetch Logs")
            }
            OutlinedButton(
                onClick = onCheckUpdate,
                shape = RoundedCornerShape(50),
                modifier = Modifier.weight(1f).height(48.dp)
            ) {
                Text("Check Update")
            }
        }
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .padding(top = 12.dp)
                .heightIn(min = 120.dp, max = 260.dp)
                .clip(RoundedCornerShape(10.dp))
                .background(SurfaceLight)
                .border(1.dp, OutlineSoft, RoundedCornerShape(10.dp))
                .padding(10.dp)
                .verticalScroll(rememberScrollState())
                .horizontalScroll(rememberScrollState())
        ) {
            Text(
                text = logs?.takeIf { it.isNotBlank() } ?: "No logs fetched yet. Tap Fetch Logs to request the latest service logs.",
                color = GuardNavy,
                fontFamily = FontFamily.Monospace,
                style = MaterialTheme.typography.bodySmall
            )
        }
    }
}

internal fun safeModeValidationMessage(durationMinutes: Int): String? =
    if (durationMinutes in 1..1440) null
    else "Safe Mode duration must be between 1 and 1440 minutes"

internal fun isPendingUnlock(request: UnlockRequest, now: Long): Boolean {
    return request.status == PolicyConstants.UNLOCK_PENDING &&
        (request.expiresAt == null || now <= request.expiresAt)
}


/// <summary>
/// state.serverNow only refreshes when the laptop's sync/runtime listener fires, so a
/// laptop that stops writing runtime (stalled agent, disabled service) freezes the
/// freshness clock near zero age forever — the card then shows "Waiting for laptop"
/// for a device that is really offline. Derive the freshness clock from the last
/// known server offset and tick it locally instead.
/// </summary>
@Composable
private fun rememberServerTickingNow(serverNow: Long): Long {
    val offset = remember(serverNow) { serverNow - System.currentTimeMillis() }
    var now by remember(serverNow) { mutableStateOf(serverNow) }
    LaunchedEffect(offset) {
        while (true) {
            now = System.currentTimeMillis() + offset
            delay(5_000L)
        }
    }
    return now
}

@Composable
internal fun SyncHealthCard(
    state: ParentSyncUiState,
    onReconnect: () -> Unit,
    onRepairControl: () -> Unit
) {
    val selectedDevice = state.devices.firstOrNull { it.deviceId == state.selectedDeviceId }
    val protocolReady = state.syncRuntime.protocolVersion >= PolicyConstants.SYNC_PROTOCOL_VERSION
    val tvConnected = if (protocolReady) state.syncRuntime.connected else selectedDevice?.online == true
    val freshness = ControlProtocol.freshness(tvConnected, selectedDevice?.lastSeen, rememberServerTickingNow(state.serverNow))
    val desired = state.desiredRevision
    val applied = state.appliedRevision
    val syncStatus = deriveSyncStatus(
        phoneConnected = state.phoneConnected,
        controlAvailability = state.controlAvailability,
        protocolVersion = state.syncRuntime.protocolVersion,
        desired = desired,
        applied = applied,
        freshness = freshness
    )
    val statusText = if (!state.phoneConnected) {
        if (desired?.revisionId != null && applied.revisionId != desired.revisionId) {
            "Phone offline - writes queued"
        } else {
            "Phone offline"
        }
    } else when (syncStatus) {
        ParentSyncStatus.SENDING -> "Phone offline - writes queued"
        ParentSyncStatus.WAITING_FOR_TV -> "Waiting for laptop"
        ParentSyncStatus.APPLIED -> "Applied"
        ParentSyncStatus.DELAYED -> "Laptop connection delayed"
        ParentSyncStatus.OFFLINE_PENDING -> "Laptop offline - change pending"
        ParentSyncStatus.FAILED -> "Laptop rejected latest change"
        ParentSyncStatus.TV_UPDATE_REQUIRED -> "Laptop update required"
        else -> when (freshness) {
            DeviceFreshness.LIVE -> "Synchronized"
            DeviceFreshness.DELAYED -> "Laptop connection delayed"
            DeviceFreshness.OFFLINE -> "Laptop offline"
        }
    }
    val healthy = state.phoneConnected && (syncStatus == ParentSyncStatus.APPLIED ||
        (syncStatus == ParentSyncStatus.IDLE && freshness == DeviceFreshness.LIVE)
    )
    GuardCard {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text("Synchronization", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                StatusLabel(
                    statusText,
                    when {
                        healthy -> SuccessGreen
                        syncStatus == ParentSyncStatus.WAITING_FOR_TV || syncStatus == ParentSyncStatus.DELAYED -> ActionBlue
                        else -> AlertRed
                    },
                    modifier = Modifier.padding(top = 8.dp)
                )
            }
            IconButton(onClick = onReconnect) {
                Icon(Icons.Outlined.Refresh, contentDescription = "Reconnect", tint = ActionBlue)
            }
        }
        RuntimeRow("Phone Firebase", if (state.phoneConnected) "Connected" else "Offline", state.phoneConnected)
        RuntimeRow(
            "Laptop connection",
            when (freshness) {
                DeviceFreshness.LIVE -> "Live"
                DeviceFreshness.DELAYED -> "Delayed"
                DeviceFreshness.OFFLINE -> "Offline"
            },
            freshness == DeviceFreshness.LIVE
        )
        RuntimeRow("Sync protocol", if (protocolReady) "V2" else "Legacy", protocolReady)
        state.syncRuntime.lastPolicyAppliedAt?.let {
            RuntimeRow("Policy applied", formatTimestamp(it), true)
        }
        state.syncRuntime.lastUsageWriteAt?.let {
            RuntimeRow("Usage updated", formatTimestamp(it), true)
        }
        state.syncRuntime.lastInventoryWriteAt?.let {
            RuntimeRow("Inventory updated", formatTimestamp(it), true)
        }
        // End-to-end latency of the most recent parent change: the laptop measures
        // requestedAt→applied server-side; fall back to the phone's own math when
        // the runtime field has not landed yet.
        val lastChangeMs = state.syncRuntime.pipelineLatencyMs
            ?: desired?.requestedAt?.let { requestedAt ->
                if (applied.revisionId == desired.revisionId) {
                    applied.appliedAt?.let { appliedAt -> (appliedAt - requestedAt).takeIf { it >= 0 } }
                } else null
            }
        lastChangeMs?.let {
            RuntimeRow("Last change", "applied in $it ms", it <= 2_000)
        }
        state.commands.firstOrNull()?.let { command ->
            RuntimeRow(
                "Latest command",
                "${command.type}: ${command.status}",
                command.status == PolicyConstants.COMMAND_DONE
            )
            command.error?.let { Text(it, color = AlertRed, modifier = Modifier.padding(top = 6.dp)) }
        }
        val currentRuntimeError = state.syncRuntime.lastError.takeIf {
            (state.syncRuntime.lastErrorAt ?: 0L) >= (state.syncRuntime.lastSuccessAt ?: 0L)
        }
        val error = applied.error ?: currentRuntimeError
        error?.let { Text(it, color = AlertRed, modifier = Modifier.padding(top = 10.dp)) }
        if (state.controlAvailability == ControlAvailability.INVALID) {
            Text(
                state.controlError ?: "The synchronized control snapshot is malformed.",
                color = AlertRed,
                modifier = Modifier.padding(top = 10.dp)
            )
            OutlinedButton(
                onClick = onRepairControl,
                modifier = Modifier.fillMaxWidth().padding(top = 10.dp),
                border = BorderStroke(1.dp, AlertRed)
            ) {
                Text("Repair synchronized control", color = AlertRed)
            }
        }
    }
}

@Composable
internal fun SecurityTab(
    selectedDeviceId: String?,
    loadingDeviceDetails: Boolean,
    apps: Map<String, ParentApp>,
    states: Map<String, ParentState>,
    modes: List<ParentMode>,
    activeMode: ActiveMode,
    safeMode: SafeModeState,
    security: SecurityRuntime,
    unlockRequests: List<UnlockRequest>,
    syncState: ParentSyncUiState,
    onSetPin: (String) -> Unit,
    onApproveUnlock: (UnlockRequest, String, Long?) -> Unit,
    onDenyUnlock: (UnlockRequest) -> Unit,
    onCreateMode: (String) -> Unit,
    onRenameMode: (String, String) -> Unit,
    onDeleteMode: (String) -> Unit,
    onUpdateModePolicy: (String, String, ParentPolicy) -> Unit,
    onSetActiveMode: (ParentMode?) -> Unit,
    onStartSafeMode: (Int) -> Unit,
    onStopSafeMode: () -> Unit,
    onUpdateBudget: (Int?) -> Unit,
    onUpdateAllowlist: (Boolean) -> Unit,
    onUpdateCustomBlockedDomains: (List<String>, List<String>) -> Unit,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit,
    onOpenTvSetup: () -> Unit,
    onReconnect: () -> Unit,
    onRepairControl: () -> Unit,
    onUpdateSchedule: (ControlSchedule?) -> Unit = {},
    onUpdateContentFilter: (ControlContentFilter?) -> Unit = {},
    onAddCoOwner: (String) -> Unit = {},
    onRemoveCoOwner: (String) -> Unit = {},
    onFetchDiagnosticsLogs: () -> Unit = {},
    onCheckUpdate: () -> Unit = {},
    onUpdateExemptAdmins: (Boolean) -> Unit = {},
    onUpdateDisableTaskManager: (Boolean) -> Unit = {},
    onUpdateAutoModes: (List<ControlAutoModeRule>?) -> Unit = {},
    onUpdateSiteRules: (Map<String, ControlSiteRule>?) -> Unit = {},
    onUpdateStrictFocus: (ControlStrictFocus?) -> Unit = {},
    onUpdateGuardFlags: (ControlGuardFlags?) -> Unit = {},
    onGrantBonus: (String?, Int) -> Unit = { _, _ -> },
    onCaptureSnapshot: () -> Unit = {},
    onClearSnapshot: () -> Unit = {},
    onToggleMonitorService: (Boolean) -> Unit = {}
) {
    var pin by remember { mutableStateOf("") }
    var newModeName by remember { mutableStateOf("") }
    var expandedModeId by remember(modes) {
        mutableStateOf(modes.firstOrNull { it.modeId == activeMode.modeId }?.modeId)
    }
    var safeModeCustomMinutes by remember { mutableStateOf("") }
    val tickingNow = rememberServerTickingNow(syncState.serverNow)
    val safeModeActive = safeMode.isActive(tickingNow)
    val safeModeUntil = safeMode.until
    LazyColumn(verticalArrangement = Arrangement.spacedBy(18.dp), contentPadding = PaddingValues(18.dp)) {
        item {
            Text("Security Settings", style = MaterialTheme.typography.headlineSmall, color = GuardNavy, fontWeight = FontWeight.Bold)
            Text("Manage protection layers and review pending requests.", color = TextMuted, modifier = Modifier.padding(top = 4.dp))
        }
        if (selectedDeviceId == null) {
            item {
                EmptyPanel("No laptop selected", "Select or pair a laptop before changing security settings.")
            }
            return@LazyColumn
        }
        if (loadingDeviceDetails) {
            item {
                EmptyPanel("Loading security", "Reading laptop protection health from Firebase...")
            }
        }
        item {
            val currentVer = syncState.appVersion
            val latestVer = syncState.latestLaptopVersion
            val updateAvailable = isNewerLaptopVersion(currentVer, latestVer)
            if (updateAvailable && latestVer != null) {
                GuardCard {
                    Text(
                        "Update Available: v$latestVer",
                        style = MaterialTheme.typography.titleLarge,
                        color = GuardNavy,
                        fontWeight = FontWeight.Bold
                    )
                    Text(
                        if (!currentVer.isNullOrBlank()) {
                            "Laptop is on v$currentVer. Tap below to install v$latestVer immediately."
                        } else {
                            "A newer version (v$latestVer) is available. Tap below to update."
                        },
                        color = TextMuted,
                        modifier = Modifier.padding(top = 6.dp)
                    )
                    Button(
                        onClick = onCheckUpdate,
                        colors = ButtonDefaults.buttonColors(containerColor = ActionBlue),
                        shape = RoundedCornerShape(50),
                        modifier = Modifier.fillMaxWidth().padding(top = 12.dp).height(48.dp)
                    ) {
                        Text("Update Laptop Now (v$latestVer)")
                    }
                }
            }
        }
        item {
            GuardCard {
                Text("Protection Health", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                RuntimeRow(
                    "Laptop Version",
                    syncState.appVersion?.let { "v$it" } ?: "Unknown",
                    !syncState.appVersion.isNullOrBlank()
                )
                RuntimeRow("Enforcement Mode", security.enforcementMode, security.enforcementMode != PolicyConstants.ENFORCEMENT_UNPROTECTED)
                RuntimeRow(if (security.deviceAdminSetupAvailable) "Device Admin" else "Device Admin unavailable", if (security.deviceAdmin) "Active" else if (!security.deviceAdminSetupAvailable) "Unavailable" else "Needs setup", security.deviceAdmin || !security.deviceAdminSetupAvailable)
                RuntimeRow("Accessibility", if (security.accessibility) "Active" else "Needs action", security.accessibility)
                RuntimeRow("Usage Access", if (security.usageAccess) "Active" else "Needs action", security.usageAccess)
                RuntimeRow(
                    "Network Filter",
                    "Not required for app locks",
                    true
                )
                RuntimeRow(
                    "Background Access",
                    if (security.backgroundUnrestricted) "Unrestricted" else "Battery restricted",
                    security.backgroundUnrestricted
                )
                RuntimeRow("PIN", if (security.pinConfigured) "Configured" else "Missing", security.pinConfigured)
                if (security.pinConfigured && security.pinHashVersion in 0 until PinHasher.CURRENT_VERSION) {
                    Text(
                        "PIN security upgrade required. Set a new PIN below to upgrade protection.",
                        color = AlertRed,
                        modifier = Modifier.padding(top = 8.dp)
                    )
                }
                RuntimeRow("Healthy", if (security.protectionHealthy) "Healthy" else "Needs setup", security.protectionHealthy)
                RuntimeRow("Active Mode", activeMode.modeName ?: "Normal policy", activeMode.modeId != null)
                RuntimeRow(
                    "Safe Mode",
                    if (safeModeActive) "Active until ${formatTimestamp(safeModeUntil)}" else "Off",
                    !safeModeActive
                )
                if (security.enforcementMode == PolicyConstants.ENFORCEMENT_FALLBACK) {
                    Text(
                        "Fallback mode protects via Accessibility and PIN gate. It is not uninstall-proof.",
                        color = GuardNavy,
                        modifier = Modifier
                            .padding(top = 12.dp)
                            .clip(RoundedCornerShape(10.dp))
                            .background(SurfaceTint)
                            .padding(14.dp)
                    )
                }
                security.lastSyncError?.let { Text("Last sync error: $it", color = AlertRed, modifier = Modifier.padding(top = 10.dp)) }
                security.lastForegroundPackage?.let { Text("Last foreground: $it", color = TextMuted, modifier = Modifier.padding(top = 8.dp)) }
            }
        }
        item {
            SyncHealthCard(syncState, onReconnect) {
                onConfirmAction(
                    "Repair synchronized control?",
                    "This replaces the malformed V2 control with the last valid legacy-compatible policy.",
                    "Repair",
                    true,
                    onRepairControl
                )
            }
        }
        item {
            GuardCard {
                Text("Emergency Safe Mode", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                Text(
                    if (safeModeActive) {
                        "All app and bypass-tool locks are paused until ${formatTimestamp(safeModeUntil)}."
                    } else {
                        "Pause all laptop PIN locks for a chosen duration without disabling sync, inventory, or health reporting."
                    },
                    color = TextMuted,
                    modifier = Modifier.padding(top = 6.dp)
                )
                if (safeModeActive) {
                    Button(
                        onClick = {
                            onConfirmAction(
                                "Deactivate Safe Mode?",
                                "All laptop locks will resume immediately.",
                                "Deactivate",
                                true,
                                onStopSafeMode
                            )
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = AlertRed),
                        shape = RoundedCornerShape(50),
                        modifier = Modifier.fillMaxWidth().padding(top = 14.dp).height(52.dp)
                    ) {
                        Icon(Icons.Outlined.Security, contentDescription = null)
                        Spacer(Modifier.width(8.dp))
                        Text("Deactivate Safe Mode")
                    }
                } else {
                    Row(Modifier.fillMaxWidth().padding(top = 14.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        listOf(15, 30, 60, 120).forEach { minutes ->
                            OutlinedButton(
                                onClick = {
                                    onConfirmAction(
                                        "Start Safe Mode?",
                                        "All laptop PIN locks will pause for $minutes minutes, until ${formatTimestamp(syncState.serverNow + minutes * 60_000L)}.",
                                        "Start",
                                        true
                                    ) { onStartSafeMode(minutes) }
                                },
                                modifier = Modifier.weight(1f)
                            ) {
                                Text("${minutes}m")
                            }
                        }
                    }
                    Row(Modifier.fillMaxWidth().padding(top = 10.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                        OutlinedTextField(
                            safeModeCustomMinutes,
                            { safeModeCustomMinutes = it.filter(Char::isDigit).take(4) },
                            label = { Text("Custom minutes") },
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                            singleLine = true,
                            modifier = Modifier.weight(1f)
                        )
                        Button(
                            onClick = {
                                val minutes = safeModeCustomMinutes.toIntOrNull()
                                if (minutes != null && minutes in 1..1440) {
                                    onConfirmAction(
                                        "Start Safe Mode?",
                                        "All laptop PIN locks will pause for $minutes minutes, until ${formatTimestamp(syncState.serverNow + minutes * 60_000L)}.",
                                        "Start",
                                        true
                                    ) { onStartSafeMode(minutes) }
                                }
                            },
                            enabled = safeModeCustomMinutes.toIntOrNull()?.let { it in 1..1440 } == true,
                            colors = ButtonDefaults.buttonColors(containerColor = AlertRed),
                            modifier = Modifier.height(58.dp)
                        ) {
                            Text("Start")
                        }
                    }
                    Text("Custom duration must be 1 to 1440 minutes.", color = TextMuted, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 6.dp))
                }
            }
        }
        item {
            val budgetControlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
            val currentBudget = syncState.confirmedControl?.budget ?: syncState.desiredControl?.budget
            var budgetText by remember(currentBudget) { mutableStateOf(currentBudget?.dailyLimitMinutes?.toString().orEmpty()) }
            val budgetParsed = budgetText.toIntOrNull()
            val budgetValid = budgetText.isEmpty() || (budgetParsed != null && budgetParsed in 1..1440)
            GuardCard {
                Text("Daily Screen-Time Budget", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                Text(
                    "Set a whole-device daily screen-time limit in minutes. Empty clears the budget.",
                    color = TextMuted,
                    modifier = Modifier.padding(top = 6.dp)
                )
                Text(
                    currentBudget?.let { "Current: ${it.dailyLimitMinutes} minutes per day" } ?: "Current: No budget",
                    color = TextMuted,
                    style = MaterialTheme.typography.labelMedium,
                    modifier = Modifier.padding(top = 8.dp)
                )
                OutlinedTextField(
                    value = budgetText,
                    onValueChange = { budgetText = it.filter(Char::isDigit).take(4) },
                    label = { Text("Minutes per day") },
                    placeholder = { Text("e.g. 120") },
                    enabled = budgetControlsEnabled,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                    singleLine = true,
                    modifier = Modifier.fillMaxWidth().padding(top = 14.dp)
                )
                if (!budgetValid) {
                    Text("Enter 1 to 1440 or leave empty to clear.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 6.dp))
                } else {
                    Text("Valid range is 1 to 1440. Empty clears the budget.", color = TextMuted, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 6.dp))
                }
                Row(Modifier.fillMaxWidth().padding(top = 12.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Button(
                        onClick = {
                            val parsed = budgetText.toIntOrNull()
                            if (budgetText.isEmpty()) {
                                onUpdateBudget(null)
                            } else if (parsed != null && parsed in 1..1440) {
                                onUpdateBudget(parsed)
                            }
                        },
                        enabled = budgetControlsEnabled && budgetValid,
                        colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                        shape = RoundedCornerShape(50),
                        modifier = Modifier.weight(1f).height(52.dp)
                    ) {
                        Text("Save")
                    }
                    OutlinedButton(
                        onClick = {
                            budgetText = ""
                            onUpdateBudget(null)
                        },
                        enabled = budgetControlsEnabled,
                        modifier = Modifier.weight(1f).height(52.dp)
                    ) {
                        Text("Clear")
                    }
                }
                val currentBonus = syncState.confirmedControl?.bonus ?: syncState.desiredControl?.bonus
                Row(
                    Modifier.fillMaxWidth().padding(top = 12.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        if ((currentBonus?.deviceBonusMinutes ?: 0) > 0) {
                            "Bonus today: +${currentBonus?.deviceBonusMinutes}m"
                        } else {
                            "Bonus budget:"
                        },
                        color = TextMuted,
                        style = MaterialTheme.typography.labelMedium,
                        modifier = Modifier.weight(1f)
                    )
                    OutlinedButton(
                        enabled = budgetControlsEnabled,
                        onClick = { onGrantBonus(null, 15) }
                    ) { Text("+15m") }
                    OutlinedButton(
                        enabled = budgetControlsEnabled,
                        onClick = { onGrantBonus(null, 30) }
                    ) { Text("+30m") }
                }
                if (!budgetControlsEnabled) {
                    Text("Synchronized control unavailable - changes are disabled.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 8.dp))
                }
            }
        }
        item {
            CustomBlockedSitesCard(syncState, onUpdateCustomBlockedDomains, onConfirmAction)
        }
        item {
            AllowedHoursCard(syncState, onUpdateSchedule)
        }
        item {
            AutoModesCard(syncState, modes, onUpdateAutoModes)
        }
        item {
            SiteRulesCard(syncState, onUpdateSiteRules)
        }
        item {
            GuardFlagsCard(syncState, onUpdateGuardFlags)
        }
        item {
            StrictFocusCard(syncState, tickingNow, onConfirmAction, onUpdateStrictFocus)
        }
        item {
            HardeningScorecardCard(syncState.hardening)
        }
        item {
            ScreenSnapshotCard(syncState.snapshot, onCaptureSnapshot, onClearSnapshot)
        }
        item {
            BackgroundMonitorCard(
                running = syncState.monitorServiceRunning,
                pushReady = syncState.pushReady,
                onToggleMonitorService = onToggleMonitorService
            )
        }
        item {
            ContentFilterCard(syncState, onUpdateContentFilter)
        }
        item {
            CoParentAccessCard(syncState.coOwners, onAddCoOwner, onRemoveCoOwner, onConfirmAction)
        }
        item {
            RemoteDiagnosticsCard(
                syncState.diagnosticsLogs,
                syncState.diagnosticsUpdatedAt,
                syncState.appVersion,
                syncState.latestLaptopVersion,
                onFetchDiagnosticsLogs,
                onCheckUpdate
            )
        }
        item {
            val allowlistControlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
            val currentAllowlist = syncState.confirmedControl?.allowlist ?: syncState.desiredControl?.allowlist
            val allowlistEnabled = currentAllowlist?.enabled ?: false
            GuardCard {
                Text("Allowlist Mode", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                Text(
                    "Only inventoried apps + Windows system apps will run. Unknown apps will be blocked.",
                    color = if (allowlistEnabled) AlertRed else TextMuted,
                    modifier = Modifier.padding(top = 6.dp)
                )
                Text(
                    "Current: ${if (allowlistEnabled) "Enabled" else "Disabled"}",
                    color = TextMuted,
                    style = MaterialTheme.typography.labelMedium,
                    modifier = Modifier.padding(top = 8.dp)
                )
                Row(
                    Modifier.fillMaxWidth().padding(top = 14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Allowlist", color = GuardNavy, fontWeight = FontWeight.Bold)
                    Switch(
                        checked = allowlistEnabled,
                        onCheckedChange = { enabled ->
                            onConfirmAction(
                                if (enabled) "Enable allowlist mode?" else "Disable allowlist mode?",
                                "Only inventoried apps + Windows system apps will run. Unknown apps will be blocked.",
                                if (enabled) "Enable" else "Disable",
                                enabled
                            ) { onUpdateAllowlist(enabled) }
                        },
                        enabled = allowlistControlsEnabled
                    )
                }
                if (!allowlistControlsEnabled) {
                    Text("Synchronized control unavailable - changes are disabled.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 8.dp))
                }
            }
        }
        item {
            val systemControlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
            val currentExemptAdmins = syncState.confirmedControl?.exemptAdmins ?: syncState.desiredControl?.exemptAdmins
            val exemptAdminsEnabled = currentExemptAdmins?.enabled ?: false
            val currentDisableTaskManager = syncState.confirmedControl?.disableTaskManager ?: syncState.desiredControl?.disableTaskManager
            val disableTaskManagerEnabled = currentDisableTaskManager?.enabled ?: false
            GuardCard {
                Text("Windows Account Policies", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                Row(
                    Modifier.fillMaxWidth().padding(top = 14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(Modifier.weight(1f).padding(end = 12.dp)) {
                        Text("Exempt Admin Accounts", color = GuardNavy, fontWeight = FontWeight.Bold)
                        Text(
                            "Skip app locks when signed into a Windows Administrator account. Keep OFF for single-user self-control.",
                            color = TextMuted,
                            style = MaterialTheme.typography.bodySmall,
                            modifier = Modifier.padding(top = 4.dp)
                        )
                    }
                    Switch(
                        checked = exemptAdminsEnabled,
                        onCheckedChange = onUpdateExemptAdmins,
                        enabled = systemControlsEnabled
                    )
                }
                Row(
                    Modifier.fillMaxWidth().padding(top = 14.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(Modifier.weight(1f).padding(end = 12.dp)) {
                        Text("Disable Task Manager (Standard Users)", color = GuardNavy, fontWeight = FontWeight.Bold)
                        Text(
                            "Disables Windows Task Manager for non-admin accounts via user policy.",
                            color = TextMuted,
                            style = MaterialTheme.typography.bodySmall,
                            modifier = Modifier.padding(top = 4.dp)
                        )
                    }
                    Switch(
                        checked = disableTaskManagerEnabled,
                        onCheckedChange = onUpdateDisableTaskManager,
                        enabled = systemControlsEnabled
                    )
                }
                if (!systemControlsEnabled) {
                    Text("Synchronized control unavailable - changes are disabled.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 8.dp))
                }
            }
        }
        item {
            ModesCard(
                apps = apps,
                states = states,
                serverNow = syncState.serverNow,
                modes = modes,
                activeMode = activeMode,
                expandedModeId = expandedModeId,
                newModeName = newModeName,
                onNewModeNameChange = { newModeName = it },
                onCreateMode = {
                    onCreateMode(newModeName)
                    newModeName = ""
                },
                onToggleMode = { modeId -> expandedModeId = if (expandedModeId == modeId) null else modeId },
                onRenameMode = onRenameMode,
                onDeleteMode = { mode ->
                    onConfirmAction(
                        "Delete ${mode.name}?",
                        "This permanently removes the mode and its app rules.",
                        "Delete",
                        true
                    ) {
                        if (expandedModeId == mode.modeId) expandedModeId = null
                        onDeleteMode(mode.modeId)
                    }
                },
                onSetActiveMode = onSetActiveMode,
                onUpdateModePolicy = onUpdateModePolicy
            )
        }
        item {
            GuardCard {
                Text("Laptop Setup Access", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                Text("Open the hidden setup screen on the selected laptop. The laptop will require the parent PIN before showing setup.", color = TextMuted, modifier = Modifier.padding(top = 6.dp))
                Button(
                    onClick = onOpenTvSetup,
                    colors = ButtonDefaults.buttonColors(containerColor = ActionBlue),
                    shape = RoundedCornerShape(50),
                    modifier = Modifier.fillMaxWidth().padding(top = 14.dp).height(52.dp)
                ) {
                    Icon(Icons.Outlined.Laptop, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text("Open Laptop Setup")
                }
            }
        }
        item {
            GuardCard {
                Text("Parent PIN", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
                if (security.pinConfigured && security.pinHashVersion in 0 until PinHasher.CURRENT_VERSION) {
                    Text(
                        "Your existing PIN still works, but it uses legacy hashing. Set it again to upgrade security.",
                        color = AlertRed,
                        modifier = Modifier.padding(top = 8.dp)
                    )
                }
                Row(Modifier.fillMaxWidth().padding(top = 18.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    repeat(6) { index ->
                        Box(
                            Modifier.weight(1f).height(54.dp).clip(RoundedCornerShape(8.dp)).background(SurfaceLight).border(1.dp, OutlineSoft, RoundedCornerShape(8.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(if (pin.length > index || security.pinConfigured) "*" else "", color = GuardNavy, style = MaterialTheme.typography.headlineSmall, fontWeight = FontWeight.Bold)
                        }
                    }
                }
                GuardTextField(
                    value = pin,
                    onValueChange = { pin = it.filter(Char::isDigit).take(6) },
                    label = "New 6-digit PIN",
                    placeholder = "Enter PIN",
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                    modifier = Modifier.padding(top = 14.dp)
                )
                Button(
                    onClick = {
                        onConfirmAction(
                            if (security.pinConfigured) "Change parent PIN?" else "Set parent PIN?",
                            "This PIN controls the laptop lock wall and protected setup access.",
                            if (security.pinConfigured) "Change PIN" else "Set PIN",
                            false
                        ) { onSetPin(pin) }
                    },
                    enabled = pin.length == 6,
                    colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                    shape = RoundedCornerShape(50),
                    modifier = Modifier.fillMaxWidth().padding(top = 14.dp).height(52.dp)
                ) {
                    Icon(Icons.Outlined.Lock, contentDescription = null)
                    Spacer(Modifier.width(8.dp))
                    Text(if (security.pinConfigured) "Change PIN" else "Set PIN")
                }
            }
        }
        item { GuardSectionTitle("Pending Requests") }
        items(unlockRequests.filter { isPendingUnlock(it, tickingNow) }, key = { it.requestId }) { request ->
            GuardCard(modifier = Modifier.border(2.dp, ActionBlue.copy(alpha = 0.35f), RoundedCornerShape(14.dp))) {
                val appLabel = apps[request.packageName]?.label ?: request.packageName
                Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                    Box(Modifier.size(56.dp).clip(RoundedCornerShape(12.dp)).background(AlertRed), contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Laptop, contentDescription = null, tint = Color.White)
                    }
                    Column(Modifier.weight(1f)) {
                        Text(appLabel, color = GuardNavy, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
                        Text(request.packageName, color = TextMuted, style = MaterialTheme.typography.labelMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(request.reason, color = AlertRed)
                        request.note?.takeIf { it.isNotBlank() }?.let { note ->
                            Text("Note: $note", color = GuardNavy, style = MaterialTheme.typography.bodySmall)
                        }
                        Text("Age: ${formatAge(request.createdAt)}", color = TextMuted, style = MaterialTheme.typography.labelMedium)
                        Text("Requested: ${formatTimestamp(request.createdAt)}", color = TextMuted, style = MaterialTheme.typography.labelMedium)
                        Text("Expires: ${formatTimestamp(request.expiresAt)}", color = TextMuted, style = MaterialTheme.typography.labelMedium)
                        Text("Approval: ${unlockApprovalLabel(request)}", color = TextMuted, style = MaterialTheme.typography.labelMedium)
                    }
                }
                Row(Modifier.padding(top = 14.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    OutlinedButton(onClick = { onDenyUnlock(request) }, modifier = Modifier.weight(1f)) {
                        Icon(Icons.Outlined.Close, contentDescription = null)
                        Spacer(Modifier.width(8.dp))
                        Text("Deny")
                    }
                    Button(
                        onClick = {
                            onApproveUnlock(
                                request,
                                PolicyConstants.UNLOCK_APPROVAL_ONE_VISIT,
                                null
                            )
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = ActionBlue),
                        modifier = Modifier.weight(1f)
                    ) {
                        Icon(Icons.Outlined.Check, contentDescription = null)
                        Spacer(Modifier.width(8.dp))
                        Text("One Visit")
                    }
                }
                Row(Modifier.padding(top = 10.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Button(
                        onClick = {
                            onApproveUnlock(
                                request,
                                PolicyConstants.UNLOCK_APPROVAL_TIMED,
                                PolicyConstants.UNLOCK_15_MINUTES_MS
                            )
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                        modifier = Modifier.weight(1f)
                    ) {
                        Text("15 Minutes")
                    }
                    Button(
                        onClick = {
                            onApproveUnlock(
                                request,
                                PolicyConstants.UNLOCK_APPROVAL_TIMED,
                                PolicyConstants.UNLOCK_30_MINUTES_MS
                            )
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                        modifier = Modifier.weight(1f)
                    ) {
                        Text("30 Minutes")
                    }
                }
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AutoModesCard(
    syncState: ParentSyncUiState,
    modes: List<ParentMode>,
    onUpdateAutoModes: (List<ControlAutoModeRule>?) -> Unit
) {
    val controlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val rules = syncState.confirmedControl?.autoModes ?: syncState.desiredControl?.autoModes ?: emptyList()
    var selectedModeId by remember(modes) { mutableStateOf(modes.firstOrNull()?.modeId.orEmpty()) }
    var selectedDays by remember { mutableStateOf(setOf("mon", "tue", "wed", "thu", "fri")) }
    var startText by remember { mutableStateOf("15:00") }
    var endText by remember { mutableStateOf("17:00") }
    val startMin = parseHourMinute(startText)
    val endMin = parseHourMinute(endText)

    GuardCard {
        Text("Auto-Scheduled Modes", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text("Automatically activate a mode on chosen days and times.", color = TextMuted, modifier = Modifier.padding(top = 6.dp))
        if (modes.isEmpty()) {
            Text("Create a mode first to schedule it automatically.", color = TextMuted, style = MaterialTheme.typography.bodySmall, modifier = Modifier.padding(top = 10.dp))
        } else {
            FlowRow(
                modifier = Modifier.fillMaxWidth().padding(top = 10.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                modes.forEach { mode ->
                    FilterChip(
                        selected = selectedModeId == mode.modeId,
                        onClick = { selectedModeId = mode.modeId },
                        label = { Text(mode.name) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = GuardNavy,
                            selectedLabelColor = Color.White
                        )
                    )
                }
            }
            FlowRow(
                modifier = Modifier.fillMaxWidth().padding(top = 6.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp)
            ) {
                WEEK_DAYS.forEach { day ->
                    val chosen = day in selectedDays
                    FilterChip(
                        selected = chosen,
                        onClick = {
                            selectedDays = if (chosen) selectedDays - day else selectedDays + day
                        },
                        label = { Text(day.uppercase()) },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = ActionBlue,
                            selectedLabelColor = Color.White
                        )
                    )
                }
            }
            Row(Modifier.fillMaxWidth().padding(top = 8.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                OutlinedTextField(
                    value = startText,
                    onValueChange = { startText = it.filter { ch -> ch.isDigit() || ch == ':' }.take(5) },
                    label = { Text("Start") },
                    enabled = controlsEnabled,
                    singleLine = true,
                    modifier = Modifier.weight(1f)
                )
                OutlinedTextField(
                    value = endText,
                    onValueChange = { endText = it.filter { ch -> ch.isDigit() || ch == ':' }.take(5) },
                    label = { Text("End") },
                    enabled = controlsEnabled,
                    singleLine = true,
                    modifier = Modifier.weight(1f)
                )
                Button(
                    enabled = controlsEnabled && selectedModeId.isNotBlank() && selectedDays.isNotEmpty() && startMin != null && endMin != null,
                    onClick = {
                        if (startMin != null && endMin != null) {
                            val newRule = ControlAutoModeRule(
                                modeId = selectedModeId,
                                days = WEEK_DAYS.filter { it in selectedDays },
                                startMinute = startMin,
                                endMinute = endMin
                            )
                            onUpdateAutoModes(rules + newRule)
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = GuardNavy)
                ) { Text("Add") }
            }
        }
        rules.forEachIndexed { index, rule ->
            val modeName = modes.firstOrNull { it.modeId == rule.modeId }?.name ?: rule.modeId
            Row(
                Modifier.fillMaxWidth().padding(top = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(Modifier.weight(1f)) {
                    Text(modeName, color = GuardNavy, fontWeight = FontWeight.SemiBold)
                    Text(
                        "${rule.days.joinToString(", ") { it.uppercase() }} • ${formatMinuteOfDay(rule.startMinute)}–${formatMinuteOfDay(rule.endMinute)}",
                        color = TextMuted,
                        style = MaterialTheme.typography.labelSmall
                    )
                }
                TextButton(
                    enabled = controlsEnabled,
                    onClick = {
                        val updated = rules.toMutableList().apply { removeAt(index) }
                        onUpdateAutoModes(updated.takeIf { it.isNotEmpty() })
                    }
                ) { Text("Remove", color = AlertRed) }
            }
        }
    }
}

@Composable
private fun SiteRulesCard(
    syncState: ParentSyncUiState,
    onUpdateSiteRules: (Map<String, ControlSiteRule>?) -> Unit
) {
    val controlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val currentRules = syncState.confirmedControl?.siteRules ?: syncState.desiredControl?.siteRules ?: emptyMap()
    var domainInput by remember { mutableStateOf("") }
    var limitInput by remember { mutableStateOf("30") }
    var blockedChecked by remember { mutableStateOf(false) }

    GuardCard {
        Text("Per-Website Time Limits", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text("Set daily minute limits or block specific websites.", color = TextMuted, modifier = Modifier.padding(top = 6.dp))
        Row(Modifier.fillMaxWidth().padding(top = 10.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = domainInput,
                onValueChange = { domainInput = it },
                label = { Text("Domain") },
                placeholder = { Text("youtube.com") },
                enabled = controlsEnabled,
                singleLine = true,
                modifier = Modifier.weight(1.4f)
            )
            OutlinedTextField(
                value = limitInput,
                onValueChange = { limitInput = it.filter(Char::isDigit).take(4) },
                label = { Text("Limit (m)") },
                enabled = controlsEnabled,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
        }
        Row(
            Modifier.fillMaxWidth().padding(top = 6.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Switch(checked = blockedChecked, onCheckedChange = { blockedChecked = it }, enabled = controlsEnabled)
                Spacer(Modifier.width(8.dp))
                Text("Always block", color = GuardNavy)
            }
            Button(
                enabled = controlsEnabled && normalizeCustomDomainForUi(domainInput) != null,
                onClick = {
                    val domain = normalizeCustomDomainForUi(domainInput) ?: return@Button
                    val limit = limitInput.toIntOrNull()?.takeIf { it in 1..1440 }
                    val updated = currentRules.toMutableMap()
                    updated[domain] = ControlSiteRule(
                        domain = domain,
                        blocked = blockedChecked,
                        dailyLimitMinutes = limit
                    )
                    onUpdateSiteRules(updated)
                    domainInput = ""
                },
                colors = ButtonDefaults.buttonColors(containerColor = GuardNavy)
            ) { Text("Save Rule") }
        }
        currentRules.values.sortedBy { it.domain }.forEach { rule ->
            Row(
                Modifier.fillMaxWidth().padding(top = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(Modifier.weight(1f)) {
                    Text(rule.domain, color = GuardNavy, fontWeight = FontWeight.SemiBold)
                    val details = buildList {
                        if (rule.blocked) add("Blocked")
                        rule.dailyLimitMinutes?.let { add("${it}m/day") }
                        if (rule.startMinute != null && rule.endMinute != null) {
                            add("${formatMinuteOfDay(rule.startMinute!!)}–${formatMinuteOfDay(rule.endMinute!!)}")
                        }
                    }.joinToString(" • ").ifEmpty { "Tracked" }
                    Text(details, color = TextMuted, style = MaterialTheme.typography.labelSmall)
                }
                TextButton(
                    enabled = controlsEnabled,
                    onClick = {
                        val updated = currentRules.toMutableMap().apply { remove(rule.domain) }
                        onUpdateSiteRules(updated.takeIf { it.isNotEmpty() })
                    }
                ) { Text("Remove", color = AlertRed) }
            }
        }
    }
}

@Composable
private fun GuardFlagsCard(
    syncState: ParentSyncUiState,
    onUpdateGuardFlags: (ControlGuardFlags?) -> Unit
) {
    val controlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val current = syncState.confirmedControl?.guardFlags ?: syncState.desiredControl?.guardFlags ?: ControlGuardFlags()
    var safeSearch by remember(current) { mutableStateOf(current.safeSearch) }
    var blockPortable by remember(current) { mutableStateOf(current.blockPortableApps) }
    var blockUsb by remember(current) { mutableStateOf(current.blockUsbExecution) }
    var dnsProxy by remember(current) { mutableStateOf(current.dnsProxy) }
    var pomodoroText by remember(current) { mutableStateOf(current.pomodoroMinutes.takeIf { it > 0 }?.toString().orEmpty()) }

    GuardCard {
        Text("Guard & Productivity Flags", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text("Enforce SafeSearch, block portable/USB executables, local DNS proxy, and Pomodoro breaks.", color = TextMuted, modifier = Modifier.padding(top = 6.dp))
        FlagToggleRow("Enforce SafeSearch", safeSearch, controlsEnabled) { safeSearch = it }
        FlagToggleRow("Block Portable Apps", blockPortable, controlsEnabled) { blockPortable = it }
        FlagToggleRow("Block USB Execution", blockUsb, controlsEnabled) { blockUsb = it }
        FlagToggleRow("DNS Proxy", dnsProxy, controlsEnabled) { dnsProxy = it }
        Row(Modifier.fillMaxWidth().padding(top = 10.dp), horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
            OutlinedTextField(
                value = pomodoroText,
                onValueChange = { pomodoroText = it.filter(Char::isDigit).take(3) },
                label = { Text("Pomodoro (min)") },
                placeholder = { Text("0 = off") },
                enabled = controlsEnabled,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                singleLine = true,
                modifier = Modifier.weight(1f)
            )
            Button(
                enabled = controlsEnabled,
                onClick = {
                    val pom = (pomodoroText.toIntOrNull() ?: 0).coerceIn(0, 240)
                    onUpdateGuardFlags(
                        ControlGuardFlags(
                            safeSearch = safeSearch,
                            blockPortableApps = blockPortable,
                            blockUsbExecution = blockUsb,
                            dnsProxy = dnsProxy,
                            pomodoroMinutes = pom
                        )
                    )
                },
                colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                modifier = Modifier.height(52.dp)
            ) { Text("Save") }
        }
    }
}

@Composable
private fun FlagToggleRow(
    label: String,
    checked: Boolean,
    enabled: Boolean,
    onCheckedChange: (Boolean) -> Unit
) {
    Row(
        Modifier.fillMaxWidth().padding(top = 10.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(label, color = GuardNavy, fontWeight = FontWeight.Medium)
        Switch(checked = checked, onCheckedChange = onCheckedChange, enabled = enabled)
    }
}

@Composable
private fun StrictFocusCard(
    syncState: ParentSyncUiState,
    tickingNow: Long,
    onConfirmAction: (String, String, String, Boolean, () -> Unit) -> Unit,
    onUpdateStrictFocus: (ControlStrictFocus?) -> Unit
) {
    val controlsEnabled = syncState.controlAvailability == ControlAvailability.VALID
    val current = syncState.confirmedControl?.strictFocus ?: syncState.desiredControl?.strictFocus
    val active = current?.enabled == true && current.until > tickingNow

    GuardCard {
        Text("Strict Focus Lock", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text(
            if (active) {
                "Strict Focus is active until ${formatTimestamp(current?.until)}."
            } else {
                "Lock distractions for a focused study session."
            },
            color = if (active) AlertRed else TextMuted,
            modifier = Modifier.padding(top = 6.dp)
        )
        if (active) {
            OutlinedButton(
                enabled = controlsEnabled,
                onClick = { onUpdateStrictFocus(ControlStrictFocus(enabled = false, until = 0L, challengeRequired = false)) },
                modifier = Modifier.fillMaxWidth().padding(top = 12.dp)
            ) { Text("End Focus Session") }
        } else {
            Row(Modifier.fillMaxWidth().padding(top = 12.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(15, 45, 120).forEach { minutes ->
                    Button(
                        enabled = controlsEnabled,
                        onClick = {
                            onConfirmAction(
                                "Start ${minutes}m Strict Focus?",
                                "The laptop will stay locked to focus rules for $minutes minutes.",
                                "Start",
                                false
                            ) {
                                onUpdateStrictFocus(
                                    ControlStrictFocus(
                                        enabled = true,
                                        until = syncState.serverNow + minutes * 60_000L,
                                        challengeRequired = true
                                    )
                                )
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                        modifier = Modifier.weight(1f)
                    ) { Text("${minutes}m") }
                }
            }
        }
    }
}

@Composable
private fun HardeningScorecardCard(hardening: HardeningReportState?) {
    GuardCard {
        Text("Laptop Hardening Scorecard", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        if (hardening == null) {
            Text("Waiting for laptop hardening report...", color = TextMuted, modifier = Modifier.padding(top = 8.dp))
        } else {
            Text(
                "Score: ${hardening.score} / 100",
                color = if (hardening.score >= 75) ActionBlue else AlertRed,
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.padding(top = 8.dp)
            )
            RuntimeRow("BitLocker", if (hardening.bitlocker) "Enabled" else "Off", hardening.bitlocker)
            RuntimeRow("Secure Boot", if (hardening.secureBoot) "Enabled" else "Off", hardening.secureBoot)
            RuntimeRow("UAC", if (hardening.uacEnabled) "Enabled" else "Disabled", hardening.uacEnabled)
            RuntimeRow("Standard Account", if (hardening.standardAccount) "Standard user" else "Admin user", hardening.standardAccount)
            RuntimeRow(
                "VPN Adapters",
                if (hardening.vpnAdapters.isEmpty()) "None detected" else hardening.vpnAdapters.joinToString(", "),
                hardening.vpnAdapters.isEmpty()
            )
            hardening.updatedAt?.let {
                Text("Updated ${formatTimestamp(it)}", color = TextMuted, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 6.dp))
            }
        }
    }
}

@Composable
private fun ScreenSnapshotCard(
    snapshot: ScreenSnapshotState?,
    onCaptureSnapshot: () -> Unit,
    onClearSnapshot: () -> Unit
) {
    val bitmap = remember(snapshot?.imageBase64, snapshot?.encryptedEnvelope) {
        snapshot?.let { snap ->
            runCatching {
                val bytes = E2eeCrypto.decodeSnapshotBytes(snap) ?: return@runCatching null
                BitmapFactory.decodeByteArray(bytes, 0, bytes.size)?.asImageBitmap()
            }.getOrNull()
        }
    }
    GuardCard {
        Text("Opt-In Screen Snapshot", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text("Request a one-time screenshot from the laptop.", color = TextMuted, modifier = Modifier.padding(top = 6.dp))
        Row(Modifier.fillMaxWidth().padding(top = 12.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Button(
                onClick = onCaptureSnapshot,
                colors = ButtonDefaults.buttonColors(containerColor = GuardNavy),
                modifier = Modifier.weight(1f)
            ) { Text("Capture Screen") }
            if (snapshot != null) {
                OutlinedButton(
                    onClick = onClearSnapshot,
                    modifier = Modifier.weight(1f)
                ) { Text("Clear") }
            }
        }
        if (snapshot != null) {
            Text(
                "Captured ${formatTimestamp(snapshot.capturedAt)}",
                color = TextMuted,
                style = MaterialTheme.typography.labelSmall,
                modifier = Modifier.padding(top = 8.dp)
            )
            if (bitmap != null) {
                Image(
                    bitmap = bitmap,
                    contentDescription = "Laptop screen snapshot",
                    contentScale = ContentScale.FillWidth,
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 8.dp)
                        .clip(RoundedCornerShape(10.dp))
                )
            } else {
                Text("Unable to decode snapshot image.", color = AlertRed, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(top = 8.dp))
            }
        }
    }
}

@Composable
private fun BackgroundMonitorCard(
    running: Boolean,
    pushReady: Boolean,
    onToggleMonitorService: (Boolean) -> Unit
) {
    GuardCard {
        Text("Background Alerts", style = MaterialTheme.typography.titleLarge, color = GuardNavy, fontWeight = FontWeight.Bold)
        Text(
            if (pushReady) {
                "Instant push notifications are configured. You can also keep 15-minute WorkManager checks on as a safety net."
            } else {
                "Periodically checks for unlock requests, tamper alerts, and offline laptops every 15 minutes using WorkManager (100% Spark free tier compatible, no foreground service crashes)."
            },
            color = TextMuted,
            modifier = Modifier.padding(top = 6.dp)
        )
        Row(
            Modifier.fillMaxWidth().padding(top = 12.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(Modifier.weight(1f).padding(end = 12.dp)) {
                Text(if (running) "Periodic Checks Active" else "Periodic Checks Off", color = GuardNavy, fontWeight = FontWeight.Bold)
                Text(
                    if (pushReady) "Push status: Ready" else "Push status: Spark mode (WorkManager)",
                    color = TextMuted,
                    style = MaterialTheme.typography.labelSmall
                )
            }
            Switch(checked = running, onCheckedChange = onToggleMonitorService)
        }
    }
}

@Composable
internal fun EventsTab(tamperEvents: List<TamperEvent>) {
    LazyColumn(verticalArrangement = Arrangement.spacedBy(14.dp), contentPadding = PaddingValues(18.dp)) {
        item {
            Text("Events", style = MaterialTheme.typography.headlineSmall, color = GuardNavy, fontWeight = FontWeight.Bold)
            Text("Tamper and protection events from the selected laptop.", color = TextMuted, modifier = Modifier.padding(top = 4.dp))
        }
        if (tamperEvents.isEmpty()) {
            item {
                EmptyPanel("No events", "Tamper and protection events will appear here.")
            }
        }
        items(tamperEvents, key = { it.eventId }) { event ->
            val critical = event.type.contains("disabled", ignoreCase = true) || event.type.contains("risky", ignoreCase = true)
            GuardCard(modifier = Modifier.border(1.dp, if (critical) AlertRed.copy(alpha = 0.35f) else OutlineSoft, RoundedCornerShape(14.dp))) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(42.dp).clip(CircleShape).background(if (critical) ErrorSoft else SurfaceTint), contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Security, contentDescription = null, tint = if (critical) AlertRed else GuardNavy)
                    }
                    Spacer(Modifier.width(12.dp))
                    Column {
                        Text(event.type.ifBlank { "Event" }, color = GuardNavy, fontWeight = FontWeight.Bold)
                        Text(event.message ?: "No details", color = TextMuted)
                        Text("Time: ${formatTimestamp(event.createdAt)}", color = TextMuted, style = MaterialTheme.typography.bodySmall)
                    }
                }
            }
        }
    }
}

internal fun isNewerLaptopVersion(current: String?, latest: String?): Boolean {
    if (latest.isNullOrBlank()) return false
    if (current.isNullOrBlank()) return true
    val curParts = current.trim().removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
    val latParts = latest.trim().removePrefix("v").split('.').map { it.toIntOrNull() ?: 0 }
    val len = maxOf(curParts.size, latParts.size)
    for (i in 0 until len) {
        val c = curParts.getOrElse(i) { 0 }
        val l = latParts.getOrElse(i) { 0 }
        if (l > c) return true
        if (l < c) return false
    }
    return false
}
