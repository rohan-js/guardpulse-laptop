package com.guardpulse.parentcontrol.parent.feature.settings

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.AccessTime
import androidx.compose.material.icons.outlined.Add
import androidx.compose.material.icons.outlined.Close
import androidx.compose.material.icons.outlined.Remove
import androidx.compose.material3.Button
import androidx.compose.material3.FilledTonalIconButton
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Slider
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.DnsQueryLog
import com.guardpulse.parentcontrol.parent.formatMinuteOfDay
import com.guardpulse.parentcontrol.parent.normalizeCustomDomainForUi
import com.guardpulse.parentcontrol.parent.ui.components.ConfirmActionDialog
import com.guardpulse.parentcontrol.parent.ui.components.SettingsGroupCard
import com.guardpulse.parentcontrol.parent.ui.components.SettingsGroupDivider
import com.guardpulse.parentcontrol.parent.ui.components.TimePickerDialog
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.ControlContentFilter
import com.guardpulse.parentcontrol.shared.ControlGuardFlags
import com.guardpulse.parentcontrol.shared.ControlSiteRule
import kotlin.math.roundToInt
import kotlinx.coroutines.launch

/**
 * Safety & Websites settings screen for Laptop: Guard & Productivity flags
 * (Portable Apps, USB Execution, SafeSearch, Pomodoro stepper/slider),
 * Content Categories, dual-list Custom Blocked Sites & URLs (`customSites` +
 * `customBlockedDomains`), Per-Website Time Limits (`siteRules`), and a collapsible
 * read-only DNS Query Log.
 */
@Composable
fun SafetyWebsitesScreen(
    selectedDeviceId: String?,
    flags: ControlGuardFlags,
    contentFilter: ControlContentFilter,
    customSites: List<String>,
    customBlockedDomains: List<String>,
    siteRules: Map<String, ControlSiteRule>,
    dnsQueries: List<DnsQueryLog>,
    onSaveFlags: (ControlGuardFlags) -> Unit,
    onSaveContentFilter: (ControlContentFilter) -> Unit,
    onSaveCustomSites: (blockedDomains: List<String>, registrySites: List<String>) -> Unit,
    onSaveSiteRules: (Map<String, ControlSiteRule>?) -> Unit,
    controlsEnabled: Boolean = true,
    snackbarHostState: SnackbarHostState? = null,
    modifier: Modifier = Modifier,
    showPageTitle: Boolean = true
) {
    val scope = rememberCoroutineScope()
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors

    var pomodoroMinutes by remember(selectedDeviceId, flags.pomodoroMinutes) {
        mutableIntStateOf(flags.pomodoroMinutes.coerceIn(0, 240))
    }
    var pomodoroSavedHint by remember(selectedDeviceId) { mutableStateOf<String?>(null) }

    val blockedDomainSet = remember(customBlockedDomains) {
        customBlockedDomains.map { it.lowercase() }.toSet()
    }
    val knownSites = remember(customSites, customBlockedDomains) {
        (customSites + customBlockedDomains).map { it.lowercase() }.distinct().sorted()
    }
    var customInput by remember(selectedDeviceId) { mutableStateOf("") }
    var customError by remember(selectedDeviceId) { mutableStateOf<String?>(null) }

    var ruleDomainInput by remember(selectedDeviceId) { mutableStateOf("") }
    var ruleBlocked by remember(selectedDeviceId) { mutableStateOf(true) }
    var ruleLimitInput by remember(selectedDeviceId) { mutableStateOf("") }
    var ruleStartMinute by remember(selectedDeviceId) { mutableStateOf<Int?>(null) }
    var ruleEndMinute by remember(selectedDeviceId) { mutableStateOf<Int?>(null) }
    var ruleError by remember(selectedDeviceId) { mutableStateOf<String?>(null) }
    var showQueryLog by remember(selectedDeviceId) { mutableStateOf(false) }

    var showStartPicker by remember(selectedDeviceId) { mutableStateOf(false) }
    var showEndPicker by remember(selectedDeviceId) { mutableStateOf(false) }

    var confirmDialog by remember(selectedDeviceId) {
        mutableStateOf<SafetyConfirmSpec?>(null)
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
                        text = "Safety & Websites",
                        style = MaterialTheme.typography.headlineSmall,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(
                    text = "Configure laptop guard flags, SafeSearch, Pomodoro breaks, and website rules.",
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
                        text = "Select or pair a laptop before changing safety and website settings.",
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }
            }
            return@LazyColumn
        }

        item {
            SettingsGroupCard(title = "Guard & Productivity Flags") {
                SwitchSettingRow(
                    title = "Block Portable Apps",
                    subtitle = "Prevent standalone executables from running outside installed folders.",
                    checked = flags.blockPortableApps,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveFlags(flags.copy(blockPortableApps = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Block USB Execution",
                    subtitle = "Block launching apps directly from removable USB drives.",
                    checked = flags.blockUsbExecution,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveFlags(flags.copy(blockUsbExecution = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Enforce SafeSearch",
                    subtitle = "Filter explicit search results across supported browsers.",
                    checked = flags.safeSearch,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveFlags(flags.copy(safeSearch = it)) }
                )
                SettingsGroupDivider()
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(Modifier.weight(1f)) {
                            Text(
                                text = "Pomodoro Break",
                                style = MaterialTheme.typography.titleSmall,
                                color = scheme.onSurface,
                                fontWeight = FontWeight.SemiBold
                            )
                            Text(
                                text = if (pomodoroMinutes == 0) "Off" else "$pomodoroMinutes min intervals",
                                style = MaterialTheme.typography.bodySmall,
                                color = scheme.onSurfaceVariant
                            )
                        }
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            FilledTonalIconButton(
                                onClick = {
                                    pomodoroMinutes = (pomodoroMinutes - 5).coerceAtLeast(0)
                                    pomodoroSavedHint = null
                                },
                                enabled = controlsEnabled && pomodoroMinutes > 0,
                                modifier = Modifier.size(36.dp)
                            ) {
                                Icon(Icons.Outlined.Remove, contentDescription = "Decrease Pomodoro break")
                            }
                            Text(
                                text = "${pomodoroMinutes}m",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold,
                                color = scheme.onSurface,
                                modifier = Modifier.padding(horizontal = 6.dp)
                            )
                            FilledTonalIconButton(
                                onClick = {
                                    pomodoroMinutes = (pomodoroMinutes + 5).coerceAtMost(240)
                                    pomodoroSavedHint = null
                                },
                                enabled = controlsEnabled && pomodoroMinutes < 240,
                                modifier = Modifier.size(36.dp)
                            ) {
                                Icon(Icons.Outlined.Add, contentDescription = "Increase Pomodoro break")
                            }
                        }
                    }

                    Slider(
                        value = pomodoroMinutes.toFloat(),
                        onValueChange = {
                            pomodoroMinutes = ((it / 5f).roundToInt() * 5).coerceIn(0, 240)
                            pomodoroSavedHint = null
                        },
                        valueRange = 0f..240f,
                        enabled = controlsEnabled
                    )

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = pomodoroSavedHint ?: "0 disables Pomodoro breaks (max 240 min).",
                            style = MaterialTheme.typography.labelSmall,
                            color = if (pomodoroSavedHint != null) extended.success else scheme.onSurfaceVariant,
                            modifier = Modifier.weight(1f)
                        )
                        Spacer(Modifier.width(8.dp))
                        Button(
                            enabled = controlsEnabled,
                            onClick = {
                                onSaveFlags(flags.copy(pomodoroMinutes = pomodoroMinutes))
                                pomodoroSavedHint = if (pomodoroMinutes == 0) {
                                    "Saved: Pomodoro disabled"
                                } else {
                                    "Saved: ${pomodoroMinutes}m break"
                                }
                                snackbarHostState?.let { host ->
                                    scope.launch { host.showSnackbar("Pomodoro break updated.") }
                                }
                            }
                        ) {
                            Text("Save")
                        }
                    }
                }
            }
        }

        item {
            SettingsGroupCard(title = "Content Categories") {
                SwitchSettingRow(
                    title = "Adult",
                    subtitle = "Block adult and explicit domains",
                    checked = contentFilter.adult,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveContentFilter(contentFilter.copy(adult = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Gambling",
                    subtitle = "Block betting and casino sites",
                    checked = contentFilter.gambling,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveContentFilter(contentFilter.copy(gambling = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Social Media",
                    subtitle = "Block major social networks",
                    checked = contentFilter.social,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveContentFilter(contentFilter.copy(social = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Gaming",
                    subtitle = "Block online game portals and stores",
                    checked = contentFilter.gaming,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveContentFilter(contentFilter.copy(gaming = it)) }
                )
            }
        }

        item {
            TonalSurfaceCard {
                Text(
                    text = "Custom Blocked Sites & URLs",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "Block specific websites and URL paths (e.g. youtube.com/shorts). Max 100. Switch ON = allowed, OFF = blocked.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp)
                )

                Row(
                    modifier = Modifier.padding(top = 12.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    OutlinedTextField(
                        value = customInput,
                        onValueChange = {
                            customInput = it.lowercase().filter { ch ->
                                ch in 'a'..'z' || ch in '0'..'9' || ch == '.' || ch == '-' || ch == '/' || ch == ':' || ch == '_' || ch == '?' || ch == '=' || ch == '&'
                            }.take(253)
                            customError = null
                        },
                        label = { Text("Add domain or URL path") },
                        placeholder = { Text("youtube.com/shorts") },
                        isError = customError != null,
                        enabled = controlsEnabled,
                        singleLine = true,
                        modifier = Modifier.weight(1f)
                    )
                    Button(
                        enabled = controlsEnabled && knownSites.size < 100,
                        onClick = {
                            val normalized = normalizeCustomDomainForUi(customInput)
                            when {
                                normalized == null -> customError = "Enter a valid domain or URL path (e.g. youtube.com/shorts)"
                                normalized in knownSites -> customError = "This site is already in your list"
                                else -> {
                                    customError = null
                                    customInput = ""
                                    onSaveCustomSites(
                                        (customBlockedDomains + normalized).distinct(),
                                        knownSites + normalized
                                    )
                                }
                            }
                        }
                    ) {
                        Text("Add")
                    }
                }
                customError?.let {
                    Text(
                        text = it,
                        color = scheme.error,
                        style = MaterialTheme.typography.labelSmall,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }

                if (knownSites.isEmpty()) {
                    Text(
                        text = "No sites yet. Added sites start blocked; toggle their switch on to allow.",
                        color = scheme.onSurfaceVariant,
                        style = MaterialTheme.typography.bodySmall,
                        modifier = Modifier.padding(top = 10.dp)
                    )
                } else {
                    HorizontalDivider(
                        modifier = Modifier.padding(vertical = 10.dp),
                        color = scheme.outlineVariant.copy(alpha = 0.4f)
                    )
                    knownSites.forEach { domain ->
                        val isBlocked = domain.lowercase() in blockedDomainSet
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(Modifier.weight(1f)) {
                                Text(
                                    text = domain,
                                    color = scheme.onSurface,
                                    style = MaterialTheme.typography.bodyMedium,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                                Text(
                                    text = if (isBlocked) "Blocked" else "Allowed",
                                    color = if (isBlocked) scheme.error else extended.success,
                                    style = MaterialTheme.typography.labelSmall
                                )
                            }
                            IconButton(
                                enabled = controlsEnabled,
                                onClick = {
                                    confirmDialog = SafetyConfirmSpec(
                                        title = "Remove $domain?",
                                        message = "It will be forgotten and unblocked. You can add it back anytime.",
                                        confirmLabel = "Remove",
                                        destructive = true
                                    ) {
                                        onSaveCustomSites(
                                            customBlockedDomains.filterNot { it.equals(domain, ignoreCase = true) },
                                            knownSites - domain
                                        )
                                    }
                                }
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.Close,
                                    contentDescription = "Remove $domain",
                                    tint = scheme.onSurfaceVariant
                                )
                            }
                            Switch(
                                checked = !isBlocked,
                                enabled = controlsEnabled,
                                onCheckedChange = { allowed ->
                                    val nextBlocked = if (allowed) {
                                        customBlockedDomains.filterNot { it.equals(domain, ignoreCase = true) }
                                    } else {
                                        (customBlockedDomains + domain).map { it.lowercase() }.distinct()
                                    }
                                    onSaveCustomSites(nextBlocked, knownSites)
                                }
                            )
                        }
                    }

                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(top = 4.dp),
                        horizontalArrangement = Arrangement.End
                    ) {
                        TextButton(
                            enabled = controlsEnabled,
                            onClick = {
                                confirmDialog = SafetyConfirmSpec(
                                    title = "Clear all custom sites?",
                                    message = "Every saved site will be forgotten and unblocked.",
                                    confirmLabel = "Clear all",
                                    destructive = true
                                ) {
                                    onSaveCustomSites(emptyList(), emptyList())
                                }
                            }
                        ) {
                            Text("Clear all", color = scheme.error)
                        }
                    }
                }
            }
        }

        item {
            TonalSurfaceCard {
                Text(
                    text = "Per-Website Time Limits",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Column(
                    modifier = Modifier.padding(top = 10.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    OutlinedTextField(
                        value = ruleDomainInput,
                        onValueChange = {
                            ruleDomainInput = it
                            ruleError = null
                        },
                        label = { Text("Website domain") },
                        placeholder = { Text("youtube.com") },
                        isError = ruleError != null,
                        enabled = controlsEnabled,
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Block completely",
                            style = MaterialTheme.typography.bodyMedium,
                            color = scheme.onSurface
                        )
                        Switch(
                            enabled = controlsEnabled,
                            checked = ruleBlocked,
                            onCheckedChange = { ruleBlocked = it }
                        )
                    }

                    if (!ruleBlocked) {
                        OutlinedTextField(
                            value = ruleLimitInput,
                            onValueChange = {
                                ruleLimitInput = it.filter(Char::isDigit).take(4)
                                ruleError = null
                            },
                            label = { Text("Daily limit (optional)") },
                            suffix = { Text("min") },
                            enabled = controlsEnabled,
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Number),
                            singleLine = true,
                            modifier = Modifier.fillMaxWidth()
                        )
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            OutlinedButton(
                                onClick = { showStartPicker = true },
                                enabled = controlsEnabled,
                                modifier = Modifier.weight(1f)
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.AccessTime,
                                    contentDescription = null,
                                    modifier = Modifier.size(16.dp)
                                )
                                Spacer(Modifier.width(6.dp))
                                Text(
                                    text = ruleStartMinute?.let { "From ${formatMinuteOfDay(it)}" } ?: "Allow from",
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                            OutlinedButton(
                                onClick = { showEndPicker = true },
                                enabled = controlsEnabled,
                                modifier = Modifier.weight(1f)
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.AccessTime,
                                    contentDescription = null,
                                    modifier = Modifier.size(16.dp)
                                )
                                Spacer(Modifier.width(6.dp))
                                Text(
                                    text = ruleEndMinute?.let { "Until ${formatMinuteOfDay(it)}" } ?: "Until",
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis
                                )
                            }
                        }
                        if (ruleStartMinute != null || ruleEndMinute != null) {
                            TextButton(
                                onClick = {
                                    ruleStartMinute = null
                                    ruleEndMinute = null
                                }
                            ) {
                                Text("Clear time window")
                            }
                        }
                    }

                    ruleError?.let {
                        Text(
                            text = it,
                            color = scheme.error,
                            style = MaterialTheme.typography.labelSmall
                        )
                    }

                    Button(
                        enabled = controlsEnabled,
                        onClick = {
                            val normalized = normalizeCustomDomainForUi(ruleDomainInput)?.substringBefore('/')
                            val limit = if (!ruleBlocked && ruleLimitInput.isNotBlank()) ruleLimitInput.toIntOrNull() else null
                            when {
                                normalized == null -> ruleError = "Enter a valid host domain (e.g. youtube.com)"
                                !ruleBlocked && ruleLimitInput.isNotBlank() && (limit == null || limit !in 1..1440) ->
                                    ruleError = "Daily limit must be 1 to 1440 minutes"
                                !ruleBlocked && (ruleStartMinute != null) != (ruleEndMinute != null) ->
                                    ruleError = "Select both start and end times"
                                !ruleBlocked && ruleStartMinute != null && ruleStartMinute == ruleEndMinute ->
                                    ruleError = "Start and end times cannot match"
                                else -> {
                                    ruleError = null
                                    val updated = siteRules + (
                                        normalized to ControlSiteRule(
                                            domain = normalized,
                                            blocked = ruleBlocked,
                                            dailyLimitMinutes = limit,
                                            startMinute = if (ruleBlocked) null else ruleStartMinute,
                                            endMinute = if (ruleBlocked) null else ruleEndMinute
                                        )
                                        )
                                    onSaveSiteRules(updated)
                                    ruleDomainInput = ""
                                    ruleLimitInput = ""
                                    ruleStartMinute = null
                                    ruleEndMinute = null
                                }
                            }
                        },
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("Save Site Rule")
                    }
                }

                if (siteRules.isNotEmpty()) {
                    HorizontalDivider(
                        modifier = Modifier.padding(vertical = 10.dp),
                        color = scheme.outlineVariant.copy(alpha = 0.4f)
                    )
                    siteRules.values.sortedBy { it.domain }.forEach { rule ->
                        val detail = buildString {
                            if (rule.blocked) append("Blocked")
                            else {
                                append("Limited")
                                rule.dailyLimitMinutes?.let { append(" · ${it}m/day") }
                                if (rule.startMinute != null && rule.endMinute != null) {
                                    append(" · ${formatMinuteOfDay(rule.startMinute!!)}–${formatMinuteOfDay(rule.endMinute!!)}")
                                }
                            }
                        }
                        Row(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(Modifier.weight(1f)) {
                                Text(rule.domain, color = scheme.onSurface, fontWeight = FontWeight.Medium)
                                Text(detail, color = scheme.onSurfaceVariant, style = MaterialTheme.typography.labelSmall)
                            }
                            IconButton(
                                enabled = controlsEnabled,
                                onClick = {
                                    confirmDialog = SafetyConfirmSpec(
                                        title = "Remove site rule?",
                                        message = "Remove the rule for ${rule.domain}?",
                                        confirmLabel = "Remove",
                                        destructive = true
                                    ) {
                                        val remaining = siteRules - rule.domain
                                        onSaveSiteRules(remaining.takeIf { it.isNotEmpty() })
                                    }
                                }
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.Close,
                                    contentDescription = "Remove site rule",
                                    tint = scheme.error
                                )
                            }
                        }
                    }
                }

                if (dnsQueries.isNotEmpty()) {
                    HorizontalDivider(
                        modifier = Modifier.padding(vertical = 8.dp),
                        color = scheme.outlineVariant.copy(alpha = 0.4f)
                    )
                    TextButton(onClick = { showQueryLog = !showQueryLog }) {
                        Text(if (showQueryLog) "Hide DNS Query Log" else "Show DNS Query Log (${dnsQueries.size})")
                    }
                    if (showQueryLog) {
                        dnsQueries.take(25).forEach { entry ->
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 3.dp),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = entry.domain,
                                    color = if (entry.blocked) scheme.error else scheme.onSurface,
                                    style = MaterialTheme.typography.bodySmall,
                                    maxLines = 1,
                                    overflow = TextOverflow.Ellipsis,
                                    modifier = Modifier.weight(1f)
                                )
                                Text(
                                    text = if (entry.blocked) "Blocked" else "Allowed",
                                    color = if (entry.blocked) scheme.error else extended.success,
                                    style = MaterialTheme.typography.labelSmall
                                )
                            }
                        }
                    }
                }
            }
        }

        if (!controlsEnabled) {
            item {
                Text(
                    text = "Synchronized control unavailable — changes are temporarily disabled.",
                    color = scheme.error,
                    style = MaterialTheme.typography.bodySmall,
                    modifier = Modifier.padding(horizontal = 4.dp)
                )
            }
        }
    }

    if (showStartPicker) {
        val current = ruleStartMinute ?: (8 * 60)
        TimePickerDialog(
            title = "Allow from",
            initialHour = current / 60,
            initialMinute = current % 60,
            onDismiss = { showStartPicker = false },
            onConfirm = { hour, minute ->
                ruleStartMinute = hour * 60 + minute
                ruleError = null
                showStartPicker = false
            }
        )
    }

    if (showEndPicker) {
        val current = ruleEndMinute ?: (21 * 60)
        TimePickerDialog(
            title = "Allow until",
            initialHour = current / 60,
            initialMinute = current % 60,
            onDismiss = { showEndPicker = false },
            onConfirm = { hour, minute ->
                ruleEndMinute = hour * 60 + minute
                ruleError = null
                showEndPicker = false
            }
        )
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

@Composable
private fun SwitchSettingRow(
    title: String,
    subtitle: String,
    checked: Boolean,
    enabled: Boolean,
    onCheckedChange: (Boolean) -> Unit
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 12.dp),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Column(Modifier.weight(1f).padding(end = 12.dp)) {
            Text(
                text = title,
                style = MaterialTheme.typography.titleSmall,
                color = MaterialTheme.colorScheme.onSurface,
                fontWeight = FontWeight.Medium
            )
            Text(
                text = subtitle,
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant
            )
        }
        Switch(
            checked = checked,
            enabled = enabled,
            onCheckedChange = onCheckedChange
        )
    }
}

private data class SafetyConfirmSpec(
    val title: String,
    val message: String,
    val confirmLabel: String,
    val destructive: Boolean,
    val onConfirm: () -> Unit
)
