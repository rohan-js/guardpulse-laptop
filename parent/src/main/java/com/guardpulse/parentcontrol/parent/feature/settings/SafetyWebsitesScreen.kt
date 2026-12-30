package com.guardpulse.parentcontrol.parent.feature.settings

import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.rememberScrollState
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
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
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
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TimePickerDialog
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import com.guardpulse.parentcontrol.shared.BrowserProtectionInfo
import com.guardpulse.parentcontrol.shared.ControlContentFilter
import com.guardpulse.parentcontrol.shared.ControlGuardFlags
import com.guardpulse.parentcontrol.shared.ControlSiteRule
import com.guardpulse.parentcontrol.shared.PolicyConstants
import com.guardpulse.parentcontrol.shared.lowercaseHostOnly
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
    browserProtection: Map<String, BrowserProtectionInfo> = emptyMap(),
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
        customBlockedDomains.map { lowercaseHostOnly(it) }.toSet()
    }
    val knownSites = remember(customSites, customBlockedDomains, siteRules) {
        (customSites + customBlockedDomains + siteRules.keys).map { lowercaseHostOnly(it) }.distinct().sorted()
    }
    var ruleDomainInput by remember(selectedDeviceId) { mutableStateOf("") }
    // 0 = Allowed, 1 = Daily Limit, 2 = Always Blocked
    var ruleMode by remember(selectedDeviceId) { mutableIntStateOf(2) }
    var ruleExactHost by remember(selectedDeviceId) { mutableStateOf(false) }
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
                SwitchSettingRow(
                    title = "Strict Browser Guard",
                    subtitle = "Close or block unsupported browsers and enforce extension policies strictly.",
                    checked = flags.strictBrowserGuard,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveFlags(flags.copy(strictBrowserGuard = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Allow-Only Mode",
                    subtitle = "Block all websites except those explicitly allowed in Website Rules.",
                    checked = flags.websiteAllowlistOnly,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveFlags(flags.copy(websiteAllowlistOnly = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Block Other Extensions",
                    subtitle = "Prevent unauthorized browser extensions from running.",
                    checked = flags.blockOtherExtensions,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveFlags(flags.copy(blockOtherExtensions = it)) }
                )
                SettingsGroupDivider()
                SwitchSettingRow(
                    title = "Block Unsupported Browsers",
                    subtitle = "Close browsers that cannot enforce GuardPulse website rules.",
                    checked = flags.blockUnsupportedBrowsers,
                    enabled = controlsEnabled,
                    onCheckedChange = { onSaveFlags(flags.copy(blockUnsupportedBrowsers = it)) }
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
            val protectedCount = PolicyConstants.supportedBrowserKeys.count {
                browserProtection[it]?.status == PolicyConstants.BROWSER_PROTECTION_PROTECTED
            }
            TonalSurfaceCard {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Browser Protection",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.SemiBold
                    )
                    Text(
                        text = "$protectedCount/${PolicyConstants.supportedBrowserKeys.size} protected",
                        style = MaterialTheme.typography.labelSmall,
                        color = if (protectedCount > 0) extended.success else scheme.onSurfaceVariant,
                        fontWeight = FontWeight.Medium
                    )
                }
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 10.dp)
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    PolicyConstants.supportedBrowserKeys.forEach { browserKey ->
                        val (statusLabel, tone) = browserProtectionBadge(browserProtection[browserKey])
                        StatusPill(
                            label = "${browserDisplayName(browserKey)}: $statusLabel",
                            tone = tone,
                            pulsing = false
                        )
                    }
                }
            }
        }

        item {
            TonalSurfaceCard {
                Text(
                    text = "Website Rules",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.SemiBold
                )
                Text(
                    text = "Manage domains and optional /path rules in one place: Allowed, Daily Limit, or Always Blocked.",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant,
                    modifier = Modifier.padding(top = 4.dp)
                )
                Column(
                    modifier = Modifier.padding(top = 12.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    OutlinedTextField(
                        value = ruleDomainInput,
                        onValueChange = {
                            ruleDomainInput = it.filter { ch ->
                                ch in 'a'..'z' || ch in 'A'..'Z' || ch in '0'..'9' || ch == '.' || ch == '-' || ch == '/' || ch == ':' || ch == '_' || ch == '?' || ch == '=' || ch == '&' || ch == '%'
                            }.take(253)
                            ruleError = null
                        },
                        label = { Text("Domain or /path") },
                        placeholder = { Text("youtube.com or youtube.com/shorts") },
                        isError = ruleError != null,
                        enabled = controlsEnabled,
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth()
                    )

                    SingleChoiceSegmentedButtonRow(modifier = Modifier.fillMaxWidth()) {
                        listOf("Allowed", "Daily Limit", "Blocked").forEachIndexed { index, label ->
                            SegmentedButton(
                                selected = ruleMode == index,
                                onClick = {
                                    ruleMode = index
                                    ruleError = null
                                },
                                enabled = controlsEnabled,
                                shape = SegmentedButtonDefaults.itemShape(index = index, count = 3)
                            ) {
                                Text(label, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            }
                        }
                    }

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column(Modifier.weight(1f).padding(end = 12.dp)) {
                            Text(
                                text = "Exact host only",
                                style = MaterialTheme.typography.bodyMedium,
                                color = scheme.onSurface,
                                fontWeight = FontWeight.Medium
                            )
                            Text(
                                text = "Off matches subdomains too (e.g. m.youtube.com).",
                                style = MaterialTheme.typography.labelSmall,
                                color = scheme.onSurfaceVariant
                            )
                        }
                        Switch(
                            checked = ruleExactHost,
                            enabled = controlsEnabled,
                            onCheckedChange = { ruleExactHost = it }
                        )
                    }

                    if (ruleMode == 1) {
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
                        enabled = controlsEnabled && knownSites.size < 100,
                        onClick = {
                            val normalized = normalizeCustomDomainForUi(ruleDomainInput)
                            val limit = if (ruleMode == 1 && ruleLimitInput.isNotBlank()) ruleLimitInput.toIntOrNull() else null
                            when {
                                normalized == null -> ruleError = "Enter a valid domain or /path (e.g. youtube.com/shorts)"
                                ruleMode == 1 && ruleLimitInput.isNotBlank() && (limit == null || limit !in 1..1440) ->
                                    ruleError = "Daily limit must be 1 to 1440 minutes"
                                ruleMode == 1 && (ruleStartMinute != null) != (ruleEndMinute != null) ->
                                    ruleError = "Select both start and end times"
                                ruleMode == 1 && ruleStartMinute != null && ruleStartMinute == ruleEndMinute ->
                                    ruleError = "Start and end times cannot match"
                                else -> {
                                    ruleError = null
                                    val nextRegistry = (knownSites + normalized).map { lowercaseHostOnly(it) }.distinct()
                                    val normalizedKey = lowercaseHostOnly(normalized)
                                    when (ruleMode) {
                                        0 -> {
                                            // Allowed
                                            val nextBlocked = customBlockedDomains.filterNot { lowercaseHostOnly(it) == normalizedKey }
                                            onSaveCustomSites(nextBlocked, nextRegistry)
                                            val existingRule = siteRules.entries.firstOrNull { lowercaseHostOnly(it.key) == normalizedKey }
                                            if (ruleExactHost) {
                                                val updated = siteRules.filterKeys { lowercaseHostOnly(it) != normalizedKey } + (
                                                    normalized to ControlSiteRule(
                                                        domain = normalized,
                                                        blocked = false,
                                                        exactHost = true
                                                    )
                                                    )
                                                onSaveSiteRules(updated)
                                            } else if (existingRule != null) {
                                                val remaining = siteRules.filterKeys { lowercaseHostOnly(it) != normalizedKey }
                                                onSaveSiteRules(remaining.takeIf { it.isNotEmpty() })
                                            }
                                        }
                                        1 -> {
                                            // Daily limit / time window
                                            val nextBlocked = customBlockedDomains.filterNot { lowercaseHostOnly(it) == normalizedKey }
                                            onSaveCustomSites(nextBlocked, nextRegistry)
                                            val updated = siteRules.filterKeys { lowercaseHostOnly(it) != normalizedKey } + (
                                                normalized to ControlSiteRule(
                                                    domain = normalized,
                                                    blocked = false,
                                                    dailyLimitMinutes = limit,
                                                    startMinute = ruleStartMinute,
                                                    endMinute = ruleEndMinute,
                                                    exactHost = ruleExactHost
                                                )
                                                )
                                            onSaveSiteRules(updated)
                                        }
                                        else -> {
                                            // Always blocked
                                            val nextBlocked = (customBlockedDomains + normalized).map { lowercaseHostOnly(it) }.distinct()
                                            onSaveCustomSites(nextBlocked, nextRegistry)
                                            val existingRule = siteRules.entries.firstOrNull { lowercaseHostOnly(it.key) == normalizedKey }
                                            if (ruleExactHost || existingRule != null) {
                                                val updated = siteRules.filterKeys { lowercaseHostOnly(it) != normalizedKey } + (
                                                    normalized to ControlSiteRule(
                                                        domain = normalized,
                                                        blocked = true,
                                                        exactHost = ruleExactHost
                                                    )
                                                    )
                                                onSaveSiteRules(updated)
                                            }
                                        }
                                    }
                                    ruleDomainInput = ""
                                    ruleLimitInput = ""
                                    ruleExactHost = false
                                    ruleStartMinute = null
                                    ruleEndMinute = null
                                }
                            }
                        },
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Text("Save Website Rule")
                    }
                }

                if (knownSites.isEmpty()) {
                    Text(
                        text = "No website rules yet. Add a domain or /path above to allow, limit, or block it.",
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
                        val domainKey = lowercaseHostOnly(domain)
                        val rule = siteRules[domain] ?: siteRules.entries.firstOrNull { lowercaseHostOnly(it.key) == domainKey }?.value
                        val isBlocked = (domainKey in blockedDomainSet) || (rule?.blocked == true)
                        val exactHost = rule?.exactHost == true
                        val statusText = buildString {
                            when {
                                isBlocked -> append("Always Blocked")
                                rule != null && (rule.dailyLimitMinutes != null || (rule.startMinute != null && rule.endMinute != null)) -> {
                                    append("Daily Limit")
                                    rule.dailyLimitMinutes?.let { append(" · ${it}m/day") }
                                    if (rule.startMinute != null && rule.endMinute != null) {
                                        append(" · ${formatMinuteOfDay(rule.startMinute!!)}–${formatMinuteOfDay(rule.endMinute!!)}")
                                    }
                                }
                                else -> append("Allowed")
                            }
                            if (exactHost) append(" · Exact host")
                        }
                        val statusColor = when {
                            isBlocked -> scheme.error
                            rule != null && !rule.blocked && (rule.dailyLimitMinutes != null || rule.startMinute != null) -> extended.warning
                            else -> extended.success
                        }
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(vertical = 4.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Column(Modifier.weight(1f)) {
                                    Text(
                                        text = domain,
                                        color = scheme.onSurface,
                                        style = MaterialTheme.typography.bodyMedium,
                                        fontWeight = FontWeight.Medium,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                    Text(
                                        text = statusText,
                                        color = statusColor,
                                        style = MaterialTheme.typography.labelSmall
                                    )
                                }
                                IconButton(
                                    enabled = controlsEnabled,
                                    onClick = {
                                        confirmDialog = SafetyConfirmSpec(
                                            title = "Remove $domain?",
                                            message = "Its rule will be removed and the site will be unblocked.",
                                            confirmLabel = "Remove",
                                            destructive = true
                                        ) {
                                            onSaveCustomSites(
                                                customBlockedDomains.filterNot { lowercaseHostOnly(it) == domainKey },
                                                knownSites - domain
                                            )
                                            if (rule != null) {
                                                val remaining = siteRules.filterKeys { lowercaseHostOnly(it) != domainKey }
                                                onSaveSiteRules(remaining.takeIf { it.isNotEmpty() })
                                            }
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
                                            customBlockedDomains.filterNot { lowercaseHostOnly(it) == domainKey }
                                        } else {
                                            (customBlockedDomains + domain).map { lowercaseHostOnly(it) }.distinct()
                                        }
                                        onSaveCustomSites(nextBlocked, knownSites)
                                        if (rule != null) {
                                            val updated = siteRules.filterKeys { lowercaseHostOnly(it) != domainKey } + (
                                                rule.domain to rule.copy(blocked = !allowed)
                                                )
                                            onSaveSiteRules(updated)
                                        }
                                    }
                                )
                            }
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(start = 2.dp, bottom = 2.dp),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Text(
                                    text = "Exact host only",
                                    style = MaterialTheme.typography.labelSmall,
                                    color = scheme.onSurfaceVariant
                                )
                                Switch(
                                    checked = exactHost,
                                    enabled = controlsEnabled,
                                    onCheckedChange = { exactOnly ->
                                        val baseRule = rule ?: ControlSiteRule(
                                            domain = domain,
                                            blocked = isBlocked
                                        )
                                        val updated = siteRules.filterKeys { lowercaseHostOnly(it) != domainKey } + (
                                            baseRule.domain to baseRule.copy(exactHost = exactOnly)
                                            )
                                        onSaveSiteRules(updated)
                                    }
                                )
                            }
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
                                    title = "Clear all website rules?",
                                    message = "Every saved website and time limit will be removed and unblocked.",
                                    confirmLabel = "Clear all",
                                    destructive = true
                                ) {
                                    onSaveCustomSites(emptyList(), emptyList())
                                    onSaveSiteRules(null)
                                }
                            }
                        ) {
                            Text("Clear all", color = scheme.error)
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
