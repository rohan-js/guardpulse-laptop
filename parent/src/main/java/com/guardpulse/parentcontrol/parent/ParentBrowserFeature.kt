package com.guardpulse.parentcontrol.parent

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Dns
import androidx.compose.material.icons.outlined.Laptop
import androidx.compose.material.icons.outlined.PlayArrow
import androidx.compose.material.icons.outlined.Public
import androidx.compose.material.icons.rounded.Block
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import java.nio.charset.StandardCharsets
import java.util.Base64

/**
 * Laptop-only Realtime Database paths for browser tab state.
 *
 * Deliberately kept in the parent feature package (not shared/) so TV code can
 * never reference them: only Windows laptop agents write `state/browser`.
 */
internal object ParentBrowserPaths {
    const val STATE_BROWSER = "state/browser"

    fun deviceStateBrowser(deviceId: String) = "devices/$deviceId/state/browser"
}

data class BrowserTabInfo(
    val title: String,
    val url: String? = null
)

data class BrowserState(
    val browser: String,
    val label: String? = null,
    val activeTab: String? = null,
    val activeUrl: String? = null,
    val tabCount: Int = 0,
    val tabs: List<BrowserTabInfo> = emptyList(),
    val domainsToday: Map<String, Long> = emptyMap(),
    val updatedAt: Long = 0L
) {
    companion object {
        /**
         * Defensive parser for the `devices/{deviceId}/state/browser` node.
         * Never throws; tolerates missing or wrongly-typed fields. Returns
         * null only when no browser executable is present (nothing to show).
         */
        fun fromMap(map: Map<*, *>): BrowserState? {
            return try {
                val browser = stringField(map, "browser") ?: return null
                BrowserState(
                    browser = browser,
                    label = stringField(map, "label"),
                    activeTab = stringField(map, "activeTab"),
                    activeUrl = stringField(map, "activeUrl"),
                    tabCount = (longField(map, "tabCount") ?: 0L).toInt().coerceAtLeast(0),
                    tabs = tabsFromMap(map),
                    domainsToday = domainsTodayFromMap(map),
                    updatedAt = longField(map, "updatedAt") ?: 0L
                )
            } catch (_: Exception) {
                null
            }
        }
    }
}

/**
 * Decodes a `domainsToday` key (BASE64URL of the domain, because RTDB keys
 * cannot contain '.'). Falls back to the raw key on any failure or when the
 * decoded bytes are not printable text.
 */
internal fun decodeDomainKey(key: String): String {
    if (key.isEmpty()) return key
    return try {
        val normalized = key.replace('-', '+').replace('_', '/')
        val padded = normalized + "=".repeat((4 - normalized.length % 4) % 4)
        val decoded = String(Base64.getDecoder().decode(padded), StandardCharsets.UTF_8)
        if (decoded.any { it.isISOControl() }) key else decoded
    } catch (_: Exception) {
        key
    }
}

/** Top sites by screen-time today, sorted by milliseconds descending. */
internal fun topDomains(browser: BrowserState, limit: Int = 8): List<Pair<String, Long>> {
    if (limit <= 0) return emptyList()
    val merged = LinkedHashMap<String, Long>()
    browser.domainsToday.forEach { (key, ms) ->
        val domain = decodeDomainKey(key)
        merged[domain] = (merged[domain] ?: 0L) + ms
    }
    return merged.entries
        .sortedByDescending { it.value }
        .take(limit)
        .map { it.key to it.value }
}

/** True when the given package is the laptop's current browser executable. */
internal fun isBrowserApp(packageName: String, browser: BrowserState?): Boolean {
    val current = browser ?: return false
    return packageName.equals(current.browser, ignoreCase = true)
}

@Composable
internal fun BrowserNowLines(browser: BrowserState, modifier: Modifier = Modifier) {
    val scheme = MaterialTheme.colorScheme
    Column(modifier = modifier, verticalArrangement = Arrangement.spacedBy(2.dp)) {
        Text(
            text = "On: ${browser.activeTab ?: browser.label ?: "Unknown"}",
            color = scheme.onSurfaceVariant,
            style = MaterialTheme.typography.labelSmall,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Text(
            text = if (browser.tabCount == 1) "1 tab open" else "${browser.tabCount} tabs open",
            color = scheme.onSurfaceVariant,
            style = MaterialTheme.typography.labelSmall,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@Composable
internal fun BrowserNowCard(
    browser: BrowserState?,
    now: Long,
    modifier: Modifier = Modifier,
    onQuickBlockDomain: ((String) -> Unit)? = null
) {
    if (browser == null) return
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    var showBrowserTabs by remember { mutableStateOf(false) }
    val fresh = now - browser.updatedAt < 5 * 60_000L

    TonalSurfaceCard(modifier = modifier) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(
                text = "Browsing now",
                style = MaterialTheme.typography.titleMedium,
                color = scheme.onSurface,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.weight(1f)
            )
            Text(
                text = browser.label ?: "Browser",
                color = scheme.onSurfaceVariant,
                style = MaterialTheme.typography.labelSmall,
                modifier = Modifier.padding(end = 8.dp)
            )
            StatusPill(
                label = if (fresh) "Live" else "Stale",
                tone = if (fresh) StatusTone.LIVE else StatusTone.NEUTRAL
            )
        }
        Spacer(Modifier.height(12.dp))
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth()
        ) {
            Box(
                modifier = Modifier
                    .size(48.dp)
                    .clip(RoundedCornerShape(14.dp))
                    .background(extended.infoContainer),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Outlined.Public,
                    contentDescription = null,
                    tint = extended.info,
                    modifier = Modifier.size(26.dp)
                )
            }
            Spacer(Modifier.width(12.dp))
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = browser.activeTab ?: browser.label ?: "Browsing",
                    style = MaterialTheme.typography.titleMedium,
                    color = scheme.onSurface,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                if (!browser.activeUrl.isNullOrBlank()) {
                    Text(
                        text = browser.activeUrl,
                        color = scheme.onSurfaceVariant,
                        style = MaterialTheme.typography.bodySmall,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
        Spacer(Modifier.height(12.dp))
        Surface(
            shape = MaterialTheme.shapes.medium,
            color = scheme.surfaceContainerHigh,
            modifier = Modifier.fillMaxWidth()
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 12.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Tabs open",
                    style = MaterialTheme.typography.bodySmall,
                    color = scheme.onSurfaceVariant
                )
                Text(
                    text = "${browser.tabCount}",
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface
                )
            }
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.End
        ) {
            TextButton(onClick = { showBrowserTabs = true }) {
                Text(
                    text = "View all tabs",
                    style = MaterialTheme.typography.labelLarge
                )
            }
        }
    }

    if (showBrowserTabs) {
        BrowserTabListDialog(
            browser = browser,
            onDismiss = { showBrowserTabs = false },
            onQuickBlockDomain = onQuickBlockDomain
        )
    }
}

@Composable
internal fun TodayBySiteCard(
    browser: BrowserState?,
    now: Long,
    modifier: Modifier = Modifier,
    onQuickBlockDomain: ((String) -> Unit)? = null
) {
    if (browser == null) return
    val domains = remember(browser) { topDomains(browser) }
    if (domains.isEmpty()) return
    val scheme = MaterialTheme.colorScheme

    TonalSurfaceCard(modifier = modifier) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(
                text = "Today by site",
                style = MaterialTheme.typography.titleMedium,
                color = scheme.onSurface,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.weight(1f)
            )
            StatusPill(
                label = "${domains.size} ${if (domains.size == 1) "site" else "sites"}",
                tone = StatusTone.INFO,
                showDot = false
            )
        }
        Spacer(Modifier.height(10.dp))
        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            domains.forEachIndexed { index, (domain, ms) ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = domain,
                        color = scheme.onSurface,
                        style = MaterialTheme.typography.bodyMedium,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f)
                    )
                    Spacer(Modifier.width(8.dp))
                    Text(
                        text = formatUsage(ms),
                        color = scheme.onSurfaceVariant,
                        style = MaterialTheme.typography.labelMedium
                    )
                    if (onQuickBlockDomain != null) {
                        Spacer(Modifier.width(4.dp))
                        IconButton(
                            onClick = { onQuickBlockDomain(domain) },
                            modifier = Modifier.size(32.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Block,
                                contentDescription = "Block $domain",
                                tint = scheme.error,
                                modifier = Modifier.size(18.dp)
                            )
                        }
                    }
                }
                if (index < domains.lastIndex) {
                    HorizontalDivider(color = scheme.outlineVariant.copy(alpha = 0.4f))
                }
            }
        }
    }
}

@Composable
internal fun DnsQueryLogCard(dnsQueries: List<DnsQueryLog>, modifier: Modifier = Modifier) {
    if (dnsQueries.isEmpty()) return
    val scheme = MaterialTheme.colorScheme

    TonalSurfaceCard(modifier = modifier) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Icon(
                imageVector = Icons.Outlined.Dns,
                contentDescription = null,
                tint = scheme.primary,
                modifier = Modifier.size(20.dp)
            )
            Text(
                text = "DNS Query Log",
                style = MaterialTheme.typography.titleMedium,
                color = scheme.onSurface,
                fontWeight = FontWeight.Bold,
                modifier = Modifier.weight(1f)
            )
            StatusPill(
                label = "${dnsQueries.size}",
                tone = StatusTone.NEUTRAL,
                showDot = false
            )
        }
        Text(
            text = "Recent DNS lookups when the local DNS proxy is active.",
            color = scheme.onSurfaceVariant,
            style = MaterialTheme.typography.bodySmall,
            modifier = Modifier.padding(top = 4.dp, bottom = 10.dp)
        )
        Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
            val visibleQueries = dnsQueries.take(25)
            visibleQueries.forEachIndexed { index, query ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .padding(end = 8.dp)
                    ) {
                        Text(
                            text = query.domain,
                            color = scheme.onSurface,
                            style = MaterialTheme.typography.bodyMedium,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        if (query.timestampMs > 0L) {
                            Text(
                                text = formatTimestamp(query.timestampMs),
                                color = scheme.onSurfaceVariant,
                                style = MaterialTheme.typography.labelSmall
                            )
                        }
                    }
                    StatusPill(
                        label = if (query.blocked) "BLOCKED" else "ALLOWED",
                        tone = if (query.blocked) StatusTone.ERROR else StatusTone.SUCCESS,
                        showDot = false
                    )
                }
                if (index < visibleQueries.lastIndex) {
                    HorizontalDivider(color = scheme.outlineVariant.copy(alpha = 0.4f))
                }
            }
        }
    }
}

/** A tab as displayed in the dialog: active entry first, then the reported rest. */
private data class DisplayTab(val title: String, val url: String?, val isActive: Boolean)

/**
 * Builds the display list for the tab dialog.
 *
 * The active tab is always entry #1, sourced from the snapshot's top-level
 * [BrowserState.activeTab]/[BrowserState.activeUrl] — those are the
 * authoritative fields, and the agent does not guarantee the active tab is
 * present in `tabs` (browser UIA strips truncate long titles; the array caps
 * at 25). Remaining reported tabs follow, skipping any that duplicate the
 * active entry by title or URL so it never appears twice.
 */
private fun browserDisplayList(browser: BrowserState): List<DisplayTab> {
    val result = ArrayList<DisplayTab>()
    val activeTitle = browser.activeTab
    val activeUrl = browser.activeUrl?.takeIf { it.isNotBlank() }
    if (!activeTitle.isNullOrBlank()) {
        result += DisplayTab(activeTitle, activeUrl, true)
    }
    browser.tabs.forEach { tab ->
        val isActive = (activeTitle != null && tab.title == activeTitle) ||
            (activeUrl != null && tab.url != null && tab.url == activeUrl)
        if (!isActive) {
            result += DisplayTab(tab.title, tab.url, false)
        }
    }
    return result
}

@Composable
internal fun BrowserTabListDialog(
    browser: BrowserState,
    onDismiss: () -> Unit,
    onQuickBlockDomain: ((String) -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme
    val domains = remember(browser) { topDomains(browser) }
    val displayTabs = remember(browser) { browserDisplayList(browser) }

    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = scheme.surfaceContainerHigh,
        title = {
            Column {
                Text(
                    text = "${browser.label ?: "Browser"} — tabs",
                    color = scheme.onSurface,
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = if (browser.tabCount == 1) "1 tab open" else "${browser.tabCount} tabs open",
                    color = scheme.onSurfaceVariant,
                    style = MaterialTheme.typography.labelSmall
                )
            }
        },
        text = {
            Column(
                modifier = Modifier.verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                if (displayTabs.isEmpty()) {
                    Text(
                        text = "No tabs reported yet.",
                        color = scheme.onSurfaceVariant,
                        style = MaterialTheme.typography.bodySmall
                    )
                }
                displayTabs.forEachIndexed { index, tab ->
                    Row(verticalAlignment = Alignment.Top) {
                        Text(
                            text = "${index + 1}.",
                            color = scheme.onSurface,
                            style = MaterialTheme.typography.bodyMedium,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.width(28.dp)
                        )
                        Column(modifier = Modifier.weight(1f)) {
                            Text(
                                text = tab.title,
                                color = scheme.onSurface,
                                style = MaterialTheme.typography.bodyMedium,
                                fontWeight = if (tab.isActive) FontWeight.Bold else FontWeight.Medium
                            )
                            tab.url?.let {
                                Text(
                                    text = it,
                                    color = scheme.onSurfaceVariant,
                                    style = MaterialTheme.typography.labelSmall
                                )
                            }
                        }
                        if (tab.isActive) {
                            Spacer(Modifier.width(8.dp))
                            StatusPill(
                                label = "Active",
                                tone = StatusTone.INFO,
                                showDot = false
                            )
                        }
                        if (onQuickBlockDomain != null) {
                            val host = extractDomainHost(tab.url)
                            if (host != null) {
                                Spacer(Modifier.width(4.dp))
                                IconButton(
                                    onClick = { onQuickBlockDomain(host) },
                                    modifier = Modifier.size(30.dp)
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.Block,
                                        contentDescription = "Block $host",
                                        tint = scheme.error,
                                        modifier = Modifier.size(16.dp)
                                    )
                                }
                            }
                        }
                    }
                }
                HorizontalDivider(
                    modifier = Modifier.padding(top = 4.dp),
                    color = scheme.outlineVariant.copy(alpha = 0.5f)
                )
                Text(
                    text = "Today by site",
                    color = scheme.onSurface,
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold
                )
                if (domains.isEmpty()) {
                    Text(
                        text = "No site usage recorded yet.",
                        color = scheme.onSurfaceVariant,
                        style = MaterialTheme.typography.bodySmall
                    )
                } else {
                    domains.forEach { (domain, ms) ->
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = domain,
                                color = scheme.onSurface,
                                style = MaterialTheme.typography.bodyMedium,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.weight(1f)
                            )
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = formatTabDuration(ms),
                                color = scheme.onSurfaceVariant,
                                style = MaterialTheme.typography.labelSmall
                            )
                            if (onQuickBlockDomain != null) {
                                Spacer(Modifier.width(4.dp))
                                TextButton(
                                    onClick = { onQuickBlockDomain(domain) }
                                ) {
                                    Icon(
                                        imageVector = Icons.Rounded.Block,
                                        contentDescription = null,
                                        tint = scheme.error,
                                        modifier = Modifier.size(14.dp)
                                    )
                                    Spacer(Modifier.width(4.dp))
                                    Text(
                                        text = "Block",
                                        color = scheme.error,
                                        style = MaterialTheme.typography.labelSmall
                                    )
                                }
                            }
                        }
                    }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = onDismiss) {
                Text("Close")
            }
        }
    )
}

@Composable
internal fun BrowserTimelineIcon(type: String): ImageVector = when (type) {
    "tab" -> Icons.Outlined.Public
    "media" -> Icons.Outlined.PlayArrow
    else -> Icons.Outlined.Laptop
}

private fun stringField(map: Map<*, *>, key: String): String? =
    (map[key] as? String)?.trim()?.takeIf { it.isNotEmpty() }

private fun longField(map: Map<*, *>, key: String): Long? = when (val raw = map[key]) {
    is Number -> raw.toLong()
    is String -> raw.trim().toLongOrNull()
    else -> null
}

private fun tabsFromMap(map: Map<*, *>): List<BrowserTabInfo> {
    val raw = map["tabs"] as? List<*> ?: return emptyList()
    return raw.mapNotNull { entry ->
        when (entry) {
            is Map<*, *> -> BrowserTabInfo(
                title = stringField(entry, "title") ?: "Untitled",
                url = stringField(entry, "url")
            )
            is String -> BrowserTabInfo(title = entry)
            else -> null
        }
    }
}

private fun domainsTodayFromMap(map: Map<*, *>): Map<String, Long> {
    val raw = map["domainsToday"] as? Map<*, *> ?: return emptyMap()
    val result = LinkedHashMap<String, Long>()
    raw.forEach { (key, value) ->
        val domainKey = key as? String ?: return@forEach
        val ms = when (value) {
            is Number -> value.toLong()
            is String -> value.toLongOrNull()
            else -> null
        } ?: return@forEach
        if (ms > 0L) result[domainKey] = ms
    }
    return result
}

private fun extractDomainHost(url: String?): String? {
    val raw = url?.trim()?.takeIf { it.isNotEmpty() } ?: return null
    val normalized = if ("://" in raw) raw else "https://$raw"
    return runCatching {
        java.net.URI(normalized).host
            ?.lowercase()
            ?.removePrefix("www.")
            ?.takeIf { it.isNotBlank() && '.' in it }
    }.getOrNull()
}

private fun formatTabDuration(ms: Long): String {
    val totalSeconds = ms.coerceAtLeast(0L) / 1_000L
    val hours = totalSeconds / 3_600L
    val minutes = (totalSeconds % 3_600L) / 60L
    val seconds = totalSeconds % 60L
    return when {
        hours > 0L -> "${hours}h ${minutes}m"
        minutes > 0L -> "${minutes}m ${seconds}s"
        else -> "${seconds}s"
    }
}
