package com.guardpulse.parentcontrol.parent

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.SegmentedButton
import androidx.compose.material3.SegmentedButtonDefaults
import androidx.compose.material3.SingleChoiceSegmentedButtonRow
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.components.AppMonogram
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

internal data class DailyUsageBucket(
    val dayKey: String,
    val label: String,
    val totalMs: Long,
    val appBreakdownMs: Map<String, Long>
)

internal data class HourlyUsageBucket(
    val hour: Int,
    val totalMs: Long
)

internal data class AppUsageSummary(
    val packageName: String,
    val appLabel: String,
    val totalMs: Long
)

internal data class WeeklyDigestSummary(
    val totalMs: Long,
    val dailyAverageMs: Long,
    val topAppLabel: String?,
    val peakDayLabel: String?,
    val activeDays: Int
)

private const val MAX_RECORD_SPAN_MS = 31L * 24L * 60L * 60_000L

@Composable
private fun rememberChartPalette(): List<Color> {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    return listOf(
        scheme.primary,
        extended.success,
        extended.warning,
        scheme.tertiary,
        extended.live,
        scheme.outline
    )
}

private fun mergeIntervals(intervals: List<Pair<Long, Long>>): List<Pair<Long, Long>> {
    if (intervals.isEmpty()) return emptyList()
    val sorted = intervals.filter { it.second > it.first }.sortedBy { it.first }
    if (sorted.isEmpty()) return emptyList()
    val merged = ArrayList<Pair<Long, Long>>(sorted.size)
    var currentStart = sorted[0].first
    var currentEnd = sorted[0].second
    for (i in 1 until sorted.size) {
        val (s, e) = sorted[i]
        if (s <= currentEnd) {
            if (e > currentEnd) currentEnd = e
        } else {
            merged += currentStart to currentEnd
            currentStart = s
            currentEnd = e
        }
    }
    merged += currentStart to currentEnd
    return merged
}

private fun recordDisplayName(packageName: String, apps: Map<String, ParentApp>, fallback: String? = null): String {
    apps[packageName]?.label?.takeIf { it.isNotBlank() }?.let { return it }
    fallback?.takeIf { it.isNotBlank() }?.let { return it }
    val normalized = packageName.replace('/', '\\')
    return normalized.substringAfterLast('\\').ifBlank { packageName }
}

internal fun buildDailyBuckets(
    records: List<ActivityHistoryEntry>,
    serverNow: Long,
    days: Int = 7
): List<DailyUsageBucket> {
    val safeDays = days.coerceIn(1, 30)
    val dayFormat = SimpleDateFormat("yyyy-MM-dd", Locale.US)
    val labelFormat = SimpleDateFormat(if (safeDays <= 7) "EEE" else "dd/MM", Locale.getDefault())
    val cal = Calendar.getInstance().apply {
        timeInMillis = serverNow
        set(Calendar.HOUR_OF_DAY, 0)
        set(Calendar.MINUTE, 0)
        set(Calendar.SECOND, 0)
        set(Calendar.MILLISECOND, 0)
        add(Calendar.DAY_OF_YEAR, -(safeDays - 1))
    }

    val buckets = ArrayList<DailyUsageBucket>(safeDays)
    repeat(safeDays) {
        val dayStart = cal.timeInMillis
        cal.add(Calendar.DAY_OF_YEAR, 1)
        val dayEnd = cal.timeInMillis
        val key = dayFormat.format(Date(dayStart))
        val label = labelFormat.format(Date(dayStart))

        val allIntervals = ArrayList<Pair<Long, Long>>()
        val appIntervals = linkedMapOf<String, MutableList<Pair<Long, Long>>>()
        for (record in records) {
            val endAt = if (record.endedAt > record.startedAt) record.endedAt
                else if (record.type == "media") continue
                else record.startedAt + (record.durationMs ?: 0L)
            if (endAt <= dayStart || record.startedAt >= dayEnd) continue
            val clippedStart = record.startedAt.coerceAtLeast(dayStart)
            val clippedEnd = endAt.coerceAtMost(dayEnd)
            if (clippedEnd <= clippedStart) continue
            allIntervals += clippedStart to clippedEnd
            appIntervals.getOrPut(record.appKey) { ArrayList() } += clippedStart to clippedEnd
        }
        val dayTotal = mergeIntervals(allIntervals).sumOf { it.second - it.first }
        val appTotals = appIntervals.mapValues { (_, list) ->
            mergeIntervals(list).sumOf { it.second - it.first }
        }
        buckets += DailyUsageBucket(
            dayKey = key,
            label = label,
            totalMs = dayTotal,
            appBreakdownMs = appTotals
        )
    }
    return buckets
}

internal fun buildHourlyDistribution(records: List<ActivityHistoryEntry>): List<HourlyUsageBucket> {
    val totals = LongArray(24)
    val cal = Calendar.getInstance()
    for (record in records) {
        var cursor = record.startedAt
        val rawEnd = if (record.endedAt > record.startedAt) record.endedAt
            else if (record.type == "media") continue
            else record.startedAt + (record.durationMs ?: 0L)
        val end = rawEnd.coerceAtMost(record.startedAt + MAX_RECORD_SPAN_MS)
        if (end <= cursor) continue
        while (cursor < end) {
            cal.timeInMillis = cursor
            val hour = cal.get(Calendar.HOUR_OF_DAY).coerceIn(0, 23)
            cal.set(Calendar.MINUTE, 0)
            cal.set(Calendar.SECOND, 0)
            cal.set(Calendar.MILLISECOND, 0)
            cal.add(Calendar.HOUR_OF_DAY, 1)
            val hourEnd = cal.timeInMillis
            if (hourEnd <= cursor) break
            val sliceEnd = end.coerceAtMost(hourEnd)
            if (sliceEnd <= cursor) break
            val delta = (sliceEnd - cursor).coerceAtLeast(0L)
            totals[hour] += delta
            cursor = sliceEnd
        }
    }
    return (0..23).map { hour -> HourlyUsageBucket(hour = hour, totalMs = totals[hour]) }
}

internal fun buildTopApps(
    records: List<ActivityHistoryEntry>,
    limit: Int = 5
): List<AppUsageSummary> {
    if (records.isEmpty()) return emptyList()
    val appIntervals = linkedMapOf<String, MutableList<Pair<Long, Long>>>()
    val labels = linkedMapOf<String, String>()
    for (record in records) {
        val rawEnd = if (record.endedAt > record.startedAt) record.endedAt
            else if (record.type == "media") continue
            else record.startedAt + (record.durationMs ?: 0L)
        val safeEnd = rawEnd.coerceAtMost(record.startedAt + MAX_RECORD_SPAN_MS)
        if (safeEnd <= record.startedAt) continue
        appIntervals.getOrPut(record.appKey) { ArrayList() } += record.startedAt to safeEnd
        if (!labels.containsKey(record.appKey)) {
            labels[record.appKey] = record.appLabel.ifBlank { record.appKey }
        }
    }
    return appIntervals.entries
        .map { (pkg, intervals) -> pkg to mergeIntervals(intervals).sumOf { it.second - it.first } }
        .filter { it.second > 0L }
        .sortedByDescending { it.second }
        .take(limit.coerceAtLeast(1))
        .map { (pkg, ms) ->
            AppUsageSummary(
                packageName = pkg,
                appLabel = labels[pkg] ?: pkg,
                totalMs = ms
            )
        }
}

internal fun buildWeeklyDigest(
    buckets: List<DailyUsageBucket>,
    records: List<ActivityHistoryEntry>
): WeeklyDigestSummary {
    val totalMs = buckets.sumOf { it.totalMs }
    val activeDays = buckets.count { it.totalMs > 0L }
    val avgMs = if (buckets.isEmpty()) 0L else totalMs / buckets.size
    val peakDay = buckets.maxByOrNull { it.totalMs }?.takeIf { it.totalMs > 0L }?.label
    val topApp = buildTopApps(records, limit = 1).firstOrNull()?.appLabel
    return WeeklyDigestSummary(
        totalMs = totalMs,
        dailyAverageMs = avgMs,
        topAppLabel = topApp,
        peakDayLabel = peakDay,
        activeDays = activeDays
    )
}

@OptIn(ExperimentalMaterial3Api::class)
@Composable
internal fun UsageChartsSection(
    activityHistory: List<ActivityHistoryEntry>,
    apps: Map<String, ParentApp>,
    serverNow: Long
) {
    val scheme = MaterialTheme.colorScheme
    var rangeDays by remember { mutableIntStateOf(7) }
    val buckets = remember(activityHistory, serverNow, rangeDays) {
        buildDailyBuckets(activityHistory, serverNow, rangeDays)
    }
    val cutoffMs = remember(serverNow, rangeDays) {
        serverNow - rangeDays * 24L * 60L * 60_000L
    }
    val windowRecords = remember(activityHistory, cutoffMs) {
        activityHistory.filter { it.endedAt >= cutoffMs }
    }
    val topApps = remember(windowRecords) { buildTopApps(windowRecords, limit = 5) }
    val hourlyBuckets = remember(windowRecords) { buildHourlyDistribution(windowRecords) }
    val digest = remember(buckets, windowRecords) { buildWeeklyDigest(buckets, windowRecords) }
    val palette = rememberChartPalette()

    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        TonalSurfaceCard {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    text = "Usage Insights",
                    style = MaterialTheme.typography.titleLarge,
                    fontWeight = FontWeight.Bold,
                    color = scheme.onSurface,
                    modifier = Modifier.weight(1f).padding(end = 8.dp)
                )
                SingleChoiceSegmentedButtonRow {
                    listOf(7 to "7d", 30 to "30d").forEachIndexed { index, (days, label) ->
                        SegmentedButton(
                            selected = rangeDays == days,
                            onClick = { rangeDays = days },
                            shape = SegmentedButtonDefaults.itemShape(index = index, count = 2)
                        ) {
                            Text(label)
                        }
                    }
                }
            }
            Spacer(Modifier.height(12.dp))
            StackedDailyUsageChart(
                buckets = buckets,
                topPackageOrder = topApps.map { it.packageName },
                apps = apps,
                palette = palette
            )
        }

        WeeklyDigestCard(digest = digest, rangeDays = rangeDays)

        TonalSurfaceCard {
            Text(
                text = "Hourly Usage Distribution",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface
            )
            Text(
                text = "Tap any bar to inspect screen time by hour (${rangeDays}d)",
                style = MaterialTheme.typography.bodySmall,
                color = scheme.onSurfaceVariant
            )
            Spacer(Modifier.height(12.dp))
            HourlyUsageChart(hourlyBuckets = hourlyBuckets)
        }

        if (topApps.isNotEmpty()) {
            TopAppsBreakdownCard(topApps = topApps, apps = apps, palette = palette)
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun StackedDailyUsageChart(
    buckets: List<DailyUsageBucket>,
    topPackageOrder: List<String>,
    apps: Map<String, ParentApp>,
    palette: List<Color>
) {
    val scheme = MaterialTheme.colorScheme
    val totalWindowMs = buckets.sumOf { it.totalMs }
    if (buckets.isEmpty() || totalWindowMs <= 0L) {
        Text(
            text = "No screen time recorded for this period yet.",
            style = MaterialTheme.typography.bodySmall,
            color = scheme.onSurfaceVariant
        )
        return
    }
    var selectedDayIndex by remember(buckets) { mutableIntStateOf(-1) }
    val selectedBucket = buckets.getOrNull(selectedDayIndex)
    val maxMs = (buckets.maxOfOrNull { it.totalMs } ?: 0L).coerceAtLeast(60_000L)

    Row(
        modifier = Modifier.fillMaxWidth(),
        horizontalArrangement = Arrangement.SpaceBetween,
        verticalAlignment = Alignment.CenterVertically
    ) {
        Text(
            text = "Peak: ${formatUsage(maxMs)}",
            style = MaterialTheme.typography.labelSmall,
            color = scheme.onSurfaceVariant
        )
        if (selectedBucket != null) {
            Surface(
                shape = CircleShape,
                color = scheme.secondaryContainer
            ) {
                Text(
                    text = "${selectedBucket.label}: ${formatUsage(selectedBucket.totalMs)}",
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = FontWeight.SemiBold,
                    color = scheme.onSecondaryContainer,
                    modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp)
                )
            }
        }
    }

    Spacer(Modifier.height(8.dp))

    Canvas(
        modifier = Modifier
            .fillMaxWidth()
            .height(140.dp)
            .pointerInput(buckets) {
                detectTapGestures { offset ->
                    val slotWidth = size.width / buckets.size.toFloat()
                    val hit = (offset.x / slotWidth).toInt().coerceIn(0, buckets.lastIndex)
                    selectedDayIndex = if (hit == selectedDayIndex) -1 else hit
                }
            }
            .semantics {
                contentDescription = "Daily usage chart for ${buckets.size} days, peak ${formatUsage(maxMs)}, total ${formatUsage(totalWindowMs)}"
            }
    ) {
        val barSpacing = size.width / buckets.size.toFloat()
        val barWidth = (barSpacing * 0.62f).coerceAtLeast(4.dp.toPx())
        val cornerPx = 4.dp.toPx()
        buckets.forEachIndexed { index, bucket ->
            val x = index * barSpacing + (barSpacing - barWidth) / 2f
            val dimmed = selectedDayIndex != -1 && selectedDayIndex != index
            var currentTop = size.height
            val orderedEntries = topPackageOrder.mapNotNull { pkg ->
                val ms = bucket.appBreakdownMs[pkg] ?: 0L
                if (ms > 0L) pkg to ms else null
            }
            val otherMs = (bucket.totalMs - orderedEntries.sumOf { it.second }).coerceAtLeast(0L)
            orderedEntries.forEach { (pkg, ms) ->
                val segHeight = (ms.toFloat() / maxMs.toFloat()) * size.height
                val baseColor = palette[topPackageOrder.indexOf(pkg).coerceIn(0, palette.lastIndex)]
                currentTop -= segHeight
                drawRoundRect(
                    color = if (dimmed) baseColor.copy(alpha = 0.35f) else baseColor,
                    topLeft = Offset(x, currentTop),
                    size = Size(barWidth, segHeight),
                    cornerRadius = CornerRadius(cornerPx, cornerPx)
                )
            }
            if (otherMs > 0L) {
                val segHeight = (otherMs.toFloat() / maxMs.toFloat()) * size.height
                val baseColor = palette.last()
                currentTop -= segHeight
                drawRoundRect(
                    color = if (dimmed) baseColor.copy(alpha = 0.35f) else baseColor,
                    topLeft = Offset(x, currentTop),
                    size = Size(barWidth, segHeight),
                    cornerRadius = CornerRadius(cornerPx, cornerPx)
                )
            }
        }
    }

    Spacer(Modifier.height(6.dp))
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
        if (buckets.size <= 7) {
            buckets.forEach { bucket ->
                Text(
                    text = bucket.label,
                    style = MaterialTheme.typography.labelSmall,
                    color = scheme.onSurfaceVariant
                )
            }
        } else {
            Text(buckets.first().label, style = MaterialTheme.typography.labelSmall, color = scheme.onSurfaceVariant)
            Text(buckets[buckets.size / 2].label, style = MaterialTheme.typography.labelSmall, color = scheme.onSurfaceVariant)
            Text(buckets.last().label, style = MaterialTheme.typography.labelSmall, color = scheme.onSurfaceVariant)
        }
    }

    if (topPackageOrder.isNotEmpty()) {
        Spacer(Modifier.height(10.dp))
        FlowRow(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            topPackageOrder.take(5).forEachIndexed { idx, pkg ->
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(
                        Modifier
                            .size(8.dp)
                            .clip(CircleShape)
                            .background(palette[idx.coerceIn(0, palette.lastIndex)])
                    )
                    Spacer(Modifier.width(5.dp))
                    Text(
                        text = recordDisplayName(pkg, apps),
                        style = MaterialTheme.typography.labelSmall,
                        color = scheme.onSurfaceVariant,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }
            }
        }
    }
}

@Composable
private fun HourlyUsageChart(hourlyBuckets: List<HourlyUsageBucket>) {
    val scheme = MaterialTheme.colorScheme
    val totalMs = hourlyBuckets.sumOf { it.totalMs }
    if (hourlyBuckets.isEmpty() || totalMs <= 0L) {
        Text(
            text = "No hourly usage data recorded yet.",
            style = MaterialTheme.typography.bodySmall,
            color = scheme.onSurfaceVariant
        )
        return
    }
    var selectedHour by remember(hourlyBuckets) { mutableIntStateOf(-1) }
    val activeBucket = hourlyBuckets.getOrNull(selectedHour)
    val maxMs = (hourlyBuckets.maxOfOrNull { it.totalMs } ?: 0L).coerceAtLeast(60_000L)
    val peakHour = hourlyBuckets.maxByOrNull { it.totalMs }?.hour ?: 0
    val barActiveColor = scheme.primary
    val barEmptyColor = scheme.surfaceContainerHighest

    if (activeBucket != null) {
        Surface(
            shape = CircleShape,
            color = scheme.secondaryContainer,
            modifier = Modifier.padding(bottom = 8.dp)
        ) {
            Text(
                text = String.format(Locale.US, "%02d:00–%02d:59 · %s", activeBucket.hour, activeBucket.hour, formatUsage(activeBucket.totalMs)),
                style = MaterialTheme.typography.labelSmall,
                fontWeight = FontWeight.SemiBold,
                color = scheme.onSecondaryContainer,
                modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp)
            )
        }
    }

    Canvas(
        modifier = Modifier
            .fillMaxWidth()
            .height(96.dp)
            .pointerInput(hourlyBuckets) {
                detectTapGestures { offset ->
                    val slotWidth = size.width / 24f
                    val hit = (offset.x / slotWidth).toInt().coerceIn(0, 23)
                    selectedHour = if (hit == selectedHour) -1 else hit
                }
            }
            .semantics {
                contentDescription = "Hourly usage distribution chart, peak hour $peakHour:00 with ${formatUsage(maxMs)}"
            }
    ) {
        val slotWidth = size.width / 24f
        val barWidth = (slotWidth * 0.65f).coerceAtLeast(3.dp.toPx())
        val minBarPx = 2.dp.toPx()
        val cornerPx = 3.dp.toPx()
        hourlyBuckets.forEach { bucket ->
            val h = (bucket.totalMs.toFloat() / maxMs.toFloat()) * size.height
            val x = bucket.hour * slotWidth + (slotWidth - barWidth) / 2f
            val dimmed = selectedHour != -1 && selectedHour != bucket.hour
            val color = when {
                bucket.totalMs <= 0L -> barEmptyColor
                dimmed -> barActiveColor.copy(alpha = 0.35f)
                else -> barActiveColor
            }
            drawRoundRect(
                color = color,
                topLeft = Offset(x, size.height - h.coerceAtLeast(minBarPx)),
                size = Size(barWidth, h.coerceAtLeast(minBarPx)),
                cornerRadius = CornerRadius(cornerPx, cornerPx)
            )
        }
    }
    Spacer(Modifier.height(4.dp))
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
        listOf("00", "06", "12", "18", "23").forEach { label ->
            Text(label, style = MaterialTheme.typography.labelSmall, color = scheme.onSurfaceVariant)
        }
    }
}

@Composable
private fun TopAppsBreakdownCard(
    topApps: List<AppUsageSummary>,
    apps: Map<String, ParentApp>,
    palette: List<Color>
) {
    val scheme = MaterialTheme.colorScheme
    val maxMs = topApps.maxOfOrNull { it.totalMs }?.coerceAtLeast(1L) ?: 1L
    TonalSurfaceCard {
        Text(
            text = "Top Apps",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = scheme.onSurface
        )
        Spacer(Modifier.height(10.dp))
        Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
            topApps.forEachIndexed { index, item ->
                val label = recordDisplayName(item.packageName, apps, item.appLabel)
                val fraction = (item.totalMs.toFloat() / maxMs.toFloat()).coerceIn(0f, 1f)
                val barColor = palette[index.coerceIn(0, palette.lastIndex)]
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    AppMonogram(label = label, packageName = item.packageName, size = 34.dp)
                    Column(modifier = Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = label,
                                style = MaterialTheme.typography.bodyMedium,
                                fontWeight = FontWeight.Medium,
                                color = scheme.onSurface,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                                modifier = Modifier.weight(1f)
                            )
                            Spacer(Modifier.width(8.dp))
                            Text(
                                text = formatUsage(item.totalMs),
                                style = MaterialTheme.typography.labelMedium,
                                color = scheme.onSurfaceVariant
                            )
                        }
                        LinearProgressIndicator(
                            progress = { fraction },
                            color = barColor,
                            trackColor = scheme.surfaceContainerHighest,
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(6.dp)
                                .clip(RoundedCornerShape(3.dp))
                        )
                    }
                }
            }
        }
    }
}

@Composable
private fun WeeklyDigestCard(digest: WeeklyDigestSummary, rangeDays: Int) {
    val scheme = MaterialTheme.colorScheme
    TonalSurfaceCard {
        Text(
            text = "${rangeDays}-Day Digest",
            style = MaterialTheme.typography.titleMedium,
            fontWeight = FontWeight.Bold,
            color = scheme.onSurface
        )
        Spacer(Modifier.height(10.dp))
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            KpiTile("Total", formatUsage(digest.totalMs), Modifier.weight(1f))
            KpiTile("Daily Avg", formatUsage(digest.dailyAverageMs), Modifier.weight(1f))
        }
        Spacer(Modifier.height(10.dp))
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            KpiTile("Top App", digest.topAppLabel ?: "None", Modifier.weight(1f))
            KpiTile("Peak Day", digest.peakDayLabel ?: "None", Modifier.weight(1f))
        }
        Spacer(Modifier.height(10.dp))
        KpiTile("Active Days", "${digest.activeDays} / $rangeDays days", Modifier.fillMaxWidth())
    }
}

@Composable
private fun KpiTile(label: String, value: String, modifier: Modifier = Modifier) {
    val scheme = MaterialTheme.colorScheme
    Surface(
        modifier = modifier,
        shape = MaterialTheme.shapes.medium,
        color = scheme.surfaceContainerHigh
    ) {
        Column(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 10.dp),
            verticalArrangement = Arrangement.spacedBy(2.dp)
        ) {
            Text(
                text = label,
                style = MaterialTheme.typography.labelSmall,
                color = scheme.onSurfaceVariant
            )
            Text(
                text = value,
                style = MaterialTheme.typography.titleSmall,
                fontWeight = FontWeight.Bold,
                color = scheme.onSurface,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis
            )
        }
    }
}
