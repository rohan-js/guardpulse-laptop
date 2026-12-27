package com.guardpulse.parentcontrol.parent

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Check
import androidx.compose.material.icons.outlined.Insights
import androidx.compose.material.icons.outlined.Laptop
import androidx.compose.material.icons.outlined.PlayArrow
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.ListItem
import androidx.compose.material3.ListItemDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.heading
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.components.AppMonogram
import com.guardpulse.parentcontrol.parent.ui.components.HeroStatusCard
import com.guardpulse.parentcontrol.parent.ui.components.LivePulseDot
import com.guardpulse.parentcontrol.parent.ui.components.ShimmerList
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

private enum class ActivitySubTab(val label: String) {
    ACTIVITY("Activity"),
    INSIGHTS("Insights")
}

private const val ACTIVITY_STALE_MS = 90_000L

private fun isActivityStale(current: DeviceActivity, serverNow: Long): Boolean =
    current.updatedAt <= 0L || (serverNow - current.updatedAt).coerceAtLeast(0L) >= ACTIVITY_STALE_MS

private fun interpolatedMediaPositionMs(current: DeviceActivity, serverNow: Long): Long? {
    val base = current.positionMs ?: return null
    val capturedAt = current.positionCapturedAt ?: return base
    if (current.playbackState != "playing") return base
    val speed = if (current.playbackSpeed > 0f) current.playbackSpeed else 1f
    val elapsed = (serverNow - capturedAt).coerceAtLeast(0L)
    val extrapolated = base + (elapsed * speed).toLong()
    val duration = current.durationMs
    return if (duration != null && duration > 0L) extrapolated.coerceIn(0L, duration) else extrapolated.coerceAtLeast(0L)
}

/**
 * Activity & Insights tab with a segmented toggle between live laptop activity feed
 * (including browser tabs, today by site, and DNS log) and interactive usage analytics.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun ActivityTab(
    selectedDevice: ParentDevice?,
    selectedDeviceId: String?,
    loadingDeviceDetails: Boolean,
    activityCurrent: DeviceActivity?,
    activityHistory: List<ActivityHistoryEntry>,
    apps: Map<String, ParentApp>,
    serverNow: Long,
    browser: BrowserState? = null,
    dnsQueries: List<DnsQueryLog> = emptyList(),
    onQuickBlockDomain: ((String) -> Unit)? = null
) {
    val scheme = MaterialTheme.colorScheme
    val todayKey = remember(serverNow) { activityDayKey(serverNow) }
    var subTab by remember(selectedDeviceId) { mutableStateOf(ActivitySubTab.ACTIVITY) }
    var userSelectedDay by remember(selectedDeviceId) { mutableStateOf(false) }
    var selectedDay by remember(selectedDeviceId) { mutableStateOf(todayKey) }
    var appFilter by remember(selectedDeviceId) { mutableStateOf<String?>(null) }

    LaunchedEffect(todayKey) {
        if (!userSelectedDay && selectedDay != todayKey) {
            selectedDay = todayKey
        }
    }

    val liveNow by visibleUsageClock(serverNow)
    val (windowStart, windowEnd) = remember(selectedDay) { dayWindow(selectedDay) }
    val dayRecords = remember(activityHistory, windowStart, windowEnd) {
        activityHistory.filter { it.endedAt > windowStart && it.startedAt < windowEnd }
    }
    val visibleRecords = remember(dayRecords, appFilter) {
        dayRecords
            .filter { appFilter == null || it.appKey == appFilter }
            .sortedByDescending { it.startedAt }
    }
    val totalScreenTimeMs = remember(dayRecords) {
        dayRecords.sumOf { (it.endedAt - it.startedAt).coerceAtLeast(0L) }
    }
    val activeAppCount = remember(dayRecords) {
        dayRecords.map { it.appKey }.toSet().size
    }
    val sitesVisitedCount = remember(browser) {
        browser?.let { topDomains(it, limit = Int.MAX_VALUE).size } ?: 0
    }

    LazyColumn(
        modifier = Modifier.fillMaxSize(),
        contentPadding = PaddingValues(horizontal = 16.dp, vertical = 14.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        if (selectedDeviceId == null) {
            item(key = "no_laptop") {
                TonalSurfaceCard {
                    Column(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(vertical = 12.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Outlined.Laptop,
                            contentDescription = null,
                            tint = scheme.onSurfaceVariant,
                            modifier = Modifier.size(32.dp)
                        )
                        Text(
                            text = "No laptop selected",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.SemiBold,
                            color = scheme.onSurface
                        )
                        Text(
                            text = "Pick a laptop on the Devices tab to see its activity and insights.",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant
                        )
                    }
                }
            }
            return@LazyColumn
        }

        item(key = "header") {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Activity",
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface,
                    modifier = Modifier
                        .weight(1f)
                        .semantics { heading() }
                )
                selectedDevice?.label?.let { label ->
                    Text(
                        text = label,
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }

        item(key = "segmented") {
            SingleChoiceSegmentedButtonRow(modifier = Modifier.fillMaxWidth()) {
                ActivitySubTab.entries.forEachIndexed { index, tab ->
                    SegmentedButton(
                        selected = subTab == tab,
                        onClick = { subTab = tab },
                        shape = SegmentedButtonDefaults.itemShape(
                            index = index,
                            count = ActivitySubTab.entries.size
                        ),
                        icon = {
                            Icon(
                                imageVector = if (tab == ActivitySubTab.ACTIVITY) {
                                    Icons.Outlined.Laptop
                                } else {
                                    Icons.Outlined.Insights
                                },
                                contentDescription = null,
                                modifier = Modifier.size(16.dp)
                            )
                        }
                    ) {
                        Text(tab.label)
                    }
                }
            }
        }

        if (loadingDeviceDetails) {
            item(key = "loading_shimmer") {
                ShimmerList(count = 4)
            }
        }

        when (subTab) {
            ActivitySubTab.INSIGHTS -> {
                item(key = "insights") {
                    UsageChartsSection(
                        activityHistory = activityHistory,
                        apps = apps,
                        serverNow = serverNow
                    )
                }
            }

            ActivitySubTab.ACTIVITY -> {
                item(key = "now_on_laptop") {
                    NowOnLaptopCard(activityCurrent, liveNow)
                }
                if (browser != null) {
                    item(key = "browser_now") {
                        BrowserNowCard(
                            browser = browser,
                            now = liveNow,
                            onQuickBlockDomain = onQuickBlockDomain
                        )
                    }
                }
                if (browser != null && topDomains(browser).isNotEmpty()) {
                    item(key = "today_by_site") {
                        TodayBySiteCard(
                            browser = browser,
                            now = liveNow,
                            onQuickBlockDomain = onQuickBlockDomain
                        )
                    }
                }
                if (dnsQueries.isNotEmpty()) {
                    item(key = "dns_query_log") {
                        DnsQueryLogCard(dnsQueries = dnsQueries)
                    }
                }
                item(key = "day_picker") {
                    DayPicker(
                        history = activityHistory,
                        todayKey = todayKey,
                        selectedDay = selectedDay,
                        onSelect = { day ->
                            userSelectedDay = true
                            selectedDay = day
                            appFilter = null
                        }
                    )
                }
                if (dayRecords.isNotEmpty() || sitesVisitedCount > 0) {
                    item(key = "today_summary_strip") {
                        TodaySummaryStrip(
                            totalScreenTimeMs = totalScreenTimeMs,
                            activeAppCount = activeAppCount,
                            sitesVisitedCount = sitesVisitedCount
                        )
                    }
                }
                item(key = "timeline") {
                    TimelineCard(dayRecords, windowStart, windowEnd)
                }
                item(key = "app_filter") {
                    AppFilterRow(
                        records = dayRecords,
                        selected = appFilter,
                        onSelect = { filter -> appFilter = if (appFilter == filter) null else filter }
                    )
                }
                if (visibleRecords.isEmpty()) {
                    item(key = "empty_records") {
                        TonalSurfaceCard {
                            Column(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .padding(vertical = 10.dp),
                                horizontalAlignment = Alignment.CenterHorizontally,
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Icon(
                                    imageVector = Icons.Outlined.PlayArrow,
                                    contentDescription = null,
                                    tint = scheme.onSurfaceVariant,
                                    modifier = Modifier.size(28.dp)
                                )
                                Text(
                                    text = "Nothing recorded",
                                    style = MaterialTheme.typography.titleMedium,
                                    fontWeight = FontWeight.SemiBold,
                                    color = scheme.onSurface
                                )
                                Text(
                                    text = if (selectedDay == todayKey) {
                                        "Sessions appear here as the laptop reports app or browser activity."
                                    } else {
                                        "No sessions were recorded on this day (history is kept 7 days)."
                                    },
                                    style = MaterialTheme.typography.bodySmall,
                                    color = scheme.onSurfaceVariant
                                )
                            }
                        }
                    }
                } else {
                    item(key = "session_header") {
                        Text(
                            text = "${visibleRecords.size} ${if (visibleRecords.size == 1) "session" else "sessions"}",
                            style = MaterialTheme.typography.labelMedium,
                            color = scheme.onSurfaceVariant,
                            modifier = Modifier.padding(horizontal = 4.dp)
                        )
                    }
                    itemsIndexed(
                        items = visibleRecords,
                        key = { _, record -> record.id }
                    ) { index, record ->
                        ActivityRecordRow(record)
                        if (index < visibleRecords.lastIndex) {
                            HorizontalDivider(
                                modifier = Modifier.padding(start = 68.dp, end = 12.dp),
                                color = scheme.outlineVariant.copy(alpha = 0.45f)
                            )
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun NowOnLaptopCard(current: DeviceActivity?, serverNow: Long) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    val stale = current == null || isActivityStale(current, serverNow)
    val isLocked = current?.overlayState == "locked"
    val isActiveNow = current != null && !stale && !isLocked

    HeroStatusCard(
        containerColor = when {
            isLocked -> scheme.errorContainer
            isActiveNow -> scheme.primaryContainer
            else -> scheme.surfaceContainerLow
        },
        contentColor = when {
            isLocked -> scheme.onErrorContainer
            isActiveNow -> scheme.onPrimaryContainer
            else -> scheme.onSurface
        }
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                if (isActiveNow) {
                    LivePulseDot(color = extended.live, size = 8.dp)
                }
                Text(
                    text = if (isActiveNow) "ACTIVE NOW" else "LAPTOP ACTIVITY",
                    style = MaterialTheme.typography.labelMedium,
                    fontWeight = FontWeight.Bold
                )
            }
            when {
                current == null -> StatusPill(label = "Idle", tone = StatusTone.NEUTRAL)
                stale -> StatusPill(
                    label = formatAge(current.updatedAt, serverNow),
                    tone = StatusTone.NEUTRAL
                )
                isLocked -> StatusPill(
                    label = "Locked",
                    tone = StatusTone.ERROR
                )
                current.playbackState == "playing" -> StatusPill(
                    label = "Live",
                    tone = StatusTone.LIVE
                )
                else -> StatusPill(label = "Active", tone = StatusTone.INFO)
            }
        }

        Spacer(Modifier.height(12.dp))

        when {
            current == null || current.appLabel.isBlank() -> {
                Text(
                    text = "Waiting for the laptop to report its current app.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
            }

            stale -> {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    AppMonogram(
                        label = current.appLabel,
                        packageName = current.appKey,
                        size = 44.dp
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = current.appLabel,
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.SemiBold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        current.mediaTitle?.takeIf { it.isNotBlank() }?.let {
                            Text(
                                text = it,
                                style = MaterialTheme.typography.bodySmall,
                                color = scheme.onSurfaceVariant,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
            }

            else -> {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(12.dp)
                ) {
                    AppMonogram(
                        label = current.appLabel,
                        packageName = current.appKey,
                        size = 48.dp
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(
                            text = current.appLabel,
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                        val shownTitle = current.mediaTitle?.takeIf { it.isNotBlank() }
                        if (shownTitle != null) {
                            Text(
                                text = shownTitle,
                                style = MaterialTheme.typography.bodyMedium,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                        current.mediaSubtitle?.takeIf { it.isNotBlank() }?.let { subtitle ->
                            Text(
                                text = subtitle,
                                style = MaterialTheme.typography.bodySmall,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                    }
                }
                val durationMs = current.durationMs
                val positionMs = interpolatedMediaPositionMs(current, serverNow)
                if (durationMs != null && durationMs > 0L && positionMs != null) {
                    val progress = (positionMs.toFloat() / durationMs.toFloat()).coerceIn(0f, 1f)
                    Spacer(Modifier.height(12.dp))
                    LinearProgressIndicator(
                        progress = { progress },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(6.dp)
                            .clip(RoundedCornerShape(3.dp))
                    )
                    Spacer(Modifier.height(4.dp))
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = formatUsage(positionMs),
                            style = MaterialTheme.typography.labelSmall
                        )
                        Text(
                            text = formatUsage(durationMs),
                            style = MaterialTheme.typography.labelSmall
                        )
                    }
                } else if (current.appStartedAt > 0L) {
                    Spacer(Modifier.height(10.dp))
                    Text(
                        text = "Session: ${formatUsage((serverNow - current.appStartedAt).coerceAtLeast(0L))}",
                        style = MaterialTheme.typography.labelSmall
                    )
                }
            }
        }
    }
}

@Composable
private fun DayPicker(
    history: List<ActivityHistoryEntry>,
    todayKey: String,
    selectedDay: String,
    onSelect: (String) -> Unit
) {
    val isoFormatter = remember { SimpleDateFormat("yyyy-MM-dd", Locale.US) }
    val dayFormatter = remember { SimpleDateFormat("EEE dd MMM", Locale.getDefault()) }
    val days = remember(history, todayKey) {
        val seen = history.map { activityDayKey(it.startedAt) }.toSet() + todayKey
        seen.sortedDescending().take(7)
    }
    LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        items(days, key = { it }) { day ->
            val selected = day == selectedDay
            val label = remember(day, todayKey) {
                if (day == todayKey) {
                    "Today"
                } else {
                    val parsed = runCatching { isoFormatter.parse(day) }.getOrNull()
                    parsed?.let { dayFormatter.format(it) } ?: day
                }
            }
            FilterChip(
                selected = selected,
                onClick = { onSelect(day) },
                label = { Text(label) },
                leadingIcon = if (selected) {
                    {
                        Icon(
                            imageVector = Icons.Outlined.Check,
                            contentDescription = null,
                            modifier = Modifier.size(16.dp)
                        )
                    }
                } else null
            )
        }
    }
}

@Composable
private fun TodaySummaryStrip(
    totalScreenTimeMs: Long,
    activeAppCount: Int,
    sitesVisitedCount: Int
) {
    val scheme = MaterialTheme.colorScheme
    Surface(
        shape = MaterialTheme.shapes.medium,
        color = scheme.surfaceContainerLow,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 10.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            SummaryMetric(
                label = "Screen time",
                value = if (totalScreenTimeMs > 0L) formatUsage(totalScreenTimeMs) else "0m",
                modifier = Modifier.weight(1f)
            )
            SummaryMetric(
                label = "Apps used",
                value = "$activeAppCount",
                modifier = Modifier.weight(1f)
            )
            SummaryMetric(
                label = "Sites visited",
                value = "$sitesVisitedCount",
                modifier = Modifier.weight(1f)
            )
        }
    }
}

@Composable
private fun SummaryMetric(
    label: String,
    value: String,
    modifier: Modifier = Modifier
) {
    val scheme = MaterialTheme.colorScheme
    Column(
        modifier = modifier,
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(2.dp)
    ) {
        Text(
            text = value,
            style = MaterialTheme.typography.titleSmall,
            fontWeight = FontWeight.Bold,
            color = scheme.onSurface,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = scheme.onSurfaceVariant,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun TimelineCard(
    dayRecords: List<ActivityHistoryEntry>,
    windowStart: Long,
    windowEnd: Long
) {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    val segments = remember(dayRecords, windowStart, windowEnd) {
        buildTimelineSegments(dayRecords, windowStart, windowEnd)
    }
    val hourFormatter = remember { SimpleDateFormat("HH:mm", Locale.getDefault()) }
    var selectedSegmentIndex by remember(dayRecords, windowStart) { mutableIntStateOf(-1) }
    val activeSegment = segments.getOrNull(selectedSegmentIndex)?.takeIf { it.packageName.isNotEmpty() }

    val videoColor = scheme.primary
    val appColor = extended.info
    val lockColor = scheme.error
    val trackColor = scheme.surfaceContainerHighest

    TonalSurfaceCard {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Timeline",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface
            )
            Text(
                text = "24h window",
                style = MaterialTheme.typography.labelSmall,
                color = scheme.onSurfaceVariant
            )
        }

        Spacer(Modifier.height(10.dp))

        if (activeSegment != null) {
            val segStartMs = windowStart + (activeSegment.startFraction * (windowEnd - windowStart)).toLong()
            val segEndMs = windowStart + (activeSegment.endFraction * (windowEnd - windowStart)).toLong()
            val segLabel = when {
                activeSegment.hasOverlay -> "Lock overlay"
                activeSegment.isMedia -> "Video"
                else -> activeSegment.appLabel.ifBlank { "App" }
            }
            Surface(
                shape = MaterialTheme.shapes.small,
                color = scheme.surfaceContainerHigh,
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(bottom = 8.dp)
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 6.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "$segLabel · ${hourFormatter.format(Date(segStartMs))}–${hourFormatter.format(Date(segEndMs))}",
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = FontWeight.Medium,
                        color = scheme.onSurface,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                        modifier = Modifier.weight(1f)
                    )
                    Spacer(Modifier.width(8.dp))
                    Text(
                        text = formatUsage((segEndMs - segStartMs).coerceAtLeast(0L)),
                        style = MaterialTheme.typography.labelSmall,
                        color = scheme.onSurfaceVariant
                    )
                }
            }
        }

        Canvas(
            modifier = Modifier
                .fillMaxWidth()
                .height(28.dp)
                .clip(RoundedCornerShape(8.dp))
                .background(trackColor)
                .pointerInput(segments) {
                    detectTapGestures { offset ->
                        val frac = (offset.x / size.width.toFloat()).coerceIn(0f, 1f)
                        val hit = segments.indexOfFirst {
                            it.packageName.isNotEmpty() && frac in it.startFraction..it.endFraction
                        }
                        selectedSegmentIndex = if (hit == selectedSegmentIndex) -1 else hit
                    }
                }
                .semantics {
                    contentDescription = "Activity timeline from ${hourFormatter.format(Date(windowStart))} to ${hourFormatter.format(Date((windowEnd - 1L).coerceAtLeast(windowStart)))} with ${segments.count { it.packageName.isNotEmpty() }} sessions"
                }
        ) {
            segments.forEachIndexed { idx, segment ->
                if (segment.packageName.isEmpty()) return@forEachIndexed
                val startPx = segment.startFraction.coerceIn(0f, 1f) * size.width
                val endPx = segment.endFraction.coerceIn(0f, 1f) * size.width
                val widthPx = (endPx - startPx).coerceAtLeast(3.dp.toPx())
                val color = when {
                    segment.hasOverlay -> lockColor
                    segment.isMedia -> videoColor
                    else -> appColor
                }
                val isSelected = idx == selectedSegmentIndex
                drawRect(
                    color = if (selectedSegmentIndex == -1 || isSelected) color else color.copy(alpha = 0.45f),
                    topLeft = Offset(startPx, 0f),
                    size = Size(widthPx, size.height)
                )
            }
        }

        Spacer(Modifier.height(4.dp))
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            listOf("00", "06", "12", "18", "24").forEach { tick ->
                Text(
                    text = tick,
                    style = MaterialTheme.typography.labelSmall,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        Spacer(Modifier.height(8.dp))
        FlowRow(
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            LegendDot(videoColor, "Video")
            LegendDot(appColor, "App")
            LegendDot(lockColor, "Lock overlay")
        }
    }
}

@Composable
private fun LegendDot(color: Color, label: String) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Box(
            modifier = Modifier
                .size(8.dp)
                .clip(CircleShape)
                .background(color)
        )
        Spacer(Modifier.width(5.dp))
        Text(
            text = label,
            style = MaterialTheme.typography.labelSmall,
            color = MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}

@Composable
private fun AppFilterRow(
    records: List<ActivityHistoryEntry>,
    selected: String?,
    onSelect: (String) -> Unit
) {
    val apps = remember(records) {
        records.groupBy { it.appKey }
            .map { (pkg, rows) -> pkg to rows.first().appLabel.ifBlank { pkg } }
            .sortedBy { it.second.lowercase() }
    }
    if (apps.size < 2) return
    LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        items(apps, key = { it.first }) { (pkg, label) ->
            val active = pkg == selected
            FilterChip(
                selected = active,
                onClick = { onSelect(pkg) },
                label = { Text(label, maxLines = 1, overflow = TextOverflow.Ellipsis) },
                leadingIcon = if (active) {
                    {
                        Icon(
                            imageVector = Icons.Outlined.Check,
                            contentDescription = null,
                            modifier = Modifier.size(16.dp)
                        )
                    }
                } else null
            )
        }
    }
}

@Composable
private fun ActivityRecordRow(record: ActivityHistoryEntry) {
    val scheme = MaterialTheme.colorScheme
    val timeFormatter = remember { SimpleDateFormat("h:mm a", Locale.getDefault()) }
    val supporting = remember(record) {
        buildString {
            append(record.appLabel.ifBlank { record.appKey })
            append(" · ")
            append(timeFormatter.format(Date(record.startedAt)))
            append("–")
            append(timeFormatter.format(Date(record.endedAt)))
            if (record.type == "media") {
                record.durationMs?.let { append(" · ").append(formatUsage(it)) }
            } else if (!record.url.isNullOrBlank()) {
                append(" · ").append(record.url)
            }
        }
    }

    ListItem(
        colors = ListItemDefaults.colors(containerColor = Color.Transparent),
        leadingContent = {
            AppMonogram(
                label = record.appLabel.ifBlank { record.appKey },
                packageName = record.appKey,
                size = 40.dp
            )
        },
        headlineContent = {
            Text(
                text = record.title ?: record.appLabel.ifBlank { record.appKey },
                style = MaterialTheme.typography.bodyMedium,
                fontWeight = FontWeight.SemiBold,
                color = scheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        },
        supportingContent = {
            Text(
                text = supporting,
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        },
        trailingContent = if (record.type == "media" && record.playbackState == "playing") {
            {
                StatusPill(
                    label = "Playing",
                    tone = StatusTone.SUCCESS
                )
            }
        } else {
            {
                Text(
                    text = formatUsage((record.endedAt - record.startedAt).coerceAtLeast(0L)),
                    style = MaterialTheme.typography.labelMedium,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.onSurfaceVariant
                )
            }
        }
    )
}

/** Inclusive start / exclusive end of the local calendar day for an ISO day key. */
internal fun dayWindow(dayKey: String): Pair<Long, Long> {
    val parsed = runCatching {
        SimpleDateFormat("yyyy-MM-dd", Locale.US).apply { isLenient = false }.parse(dayKey)
    }.getOrNull()
    val cal = Calendar.getInstance().apply {
        if (parsed != null) time = parsed
        set(Calendar.HOUR_OF_DAY, 0)
        set(Calendar.MINUTE, 0)
        set(Calendar.SECOND, 0)
        set(Calendar.MILLISECOND, 0)
    }
    val start = cal.timeInMillis
    cal.add(Calendar.DAY_OF_MONTH, 1)
    return start to cal.timeInMillis
}
