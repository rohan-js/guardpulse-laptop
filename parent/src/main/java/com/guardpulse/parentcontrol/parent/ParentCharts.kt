package com.guardpulse.parentcontrol.parent

import androidx.compose.foundation.Canvas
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.time.format.DateTimeFormatter
import java.util.Locale

private data class DailyScreenBucket(
    val date: LocalDate,
    val appMs: Long,
    val browserMs: Long
) {
    val totalMs: Long get() = appMs + browserMs
}

@Composable
internal fun ParentChartsCard(
    history: List<ActivityHistoryEntry>,
    browser: BrowserState?,
    serverNow: Long,
    modifier: Modifier = Modifier
) {
    var daysWindow by remember { mutableIntStateOf(7) }
    val zone = remember { ZoneId.systemDefault() }
    val today = remember(serverNow) {
        Instant.ofEpochMilli(serverNow).atZone(zone).toLocalDate()
    }
    val buckets = remember(history, browser, today, daysWindow) {
        buildDailyBuckets(history, browser, today, daysWindow, zone)
    }
    val totalAppMs = buckets.sumOf { it.appMs }
    val totalBrowserMs = buckets.sumOf { it.browserMs }
    val totalMs = totalAppMs + totalBrowserMs
    val maxDayMs = (buckets.maxOfOrNull { it.totalMs } ?: 0L).coerceAtLeast(60_000L)

    GuardCard(modifier = modifier) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text(
                    "Screen-Time Trends",
                    style = MaterialTheme.typography.titleLarge,
                    color = GuardNavy,
                    fontWeight = FontWeight.Bold
                )
                Text(
                    "Total (${daysWindow}d): ${formatUsage(totalMs)}",
                    color = TextMuted,
                    style = MaterialTheme.typography.labelMedium
                )
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                listOf(7, 30).forEach { days ->
                    FilterChip(
                        selected = daysWindow == days,
                        onClick = { daysWindow = days },
                        label = { Text("${days}d") },
                        colors = FilterChipDefaults.filterChipColors(
                            selectedContainerColor = ActionBlue,
                            selectedLabelColor = Color.White
                        )
                    )
                }
            }
        }

        Spacer(Modifier.height(14.dp))

        if (totalMs == 0L) {
            Text(
                "No screen-time history recorded in the last $daysWindow days.",
                color = TextMuted,
                style = MaterialTheme.typography.bodySmall
            )
        } else {
            // Daily stacked bar chart (App + Browser)
            Canvas(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(140.dp)
            ) {
                val count = buckets.size.coerceAtLeast(1)
                val slotWidth = size.width / count
                val barWidth = (slotWidth * 0.62f).coerceAtLeast(3f)
                val xOffset = (slotWidth - barWidth) / 2f
                val chartHeight = size.height

                // Horizontal reference lines (50% and 100%)
                drawLine(
                    color = OutlineSoft.copy(alpha = 0.6f),
                    start = Offset(0f, chartHeight * 0.5f),
                    end = Offset(size.width, chartHeight * 0.5f),
                    strokeWidth = 1.5f
                )
                drawLine(
                    color = OutlineSoft,
                    start = Offset(0f, chartHeight - 1f),
                    end = Offset(size.width, chartHeight - 1f),
                    strokeWidth = 2f
                )

                buckets.forEachIndexed { index, bucket ->
                    val x = index * slotWidth + xOffset
                    val totalRatio = (bucket.totalMs.toFloat() / maxDayMs.toFloat()).coerceIn(0f, 1f)
                    val totalBarHeight = totalRatio * (chartHeight - 6f)
                    if (totalBarHeight > 0f) {
                        val browserRatio = if (bucket.totalMs > 0L) {
                            bucket.browserMs.toFloat() / bucket.totalMs.toFloat()
                        } else {
                            0f
                        }
                        val browserHeight = totalBarHeight * browserRatio
                        val appHeight = totalBarHeight - browserHeight

                        if (appHeight > 0f) {
                            drawRoundRect(
                                color = GuardNavy,
                                topLeft = Offset(x, chartHeight - totalBarHeight),
                                size = Size(barWidth, appHeight + if (browserHeight > 0f) 2f else 0f),
                                cornerRadius = CornerRadius(4f, 4f)
                            )
                        }
                        if (browserHeight > 0f) {
                            drawRoundRect(
                                color = ActionBlue,
                                topLeft = Offset(x, chartHeight - browserHeight),
                                size = Size(barWidth, browserHeight),
                                cornerRadius = CornerRadius(4f, 4f)
                            )
                        }
                    }
                }
            }

            // Axis labels
            val labelFormatter = remember { DateTimeFormatter.ofPattern("MM/dd", Locale.US) }
            val startLabel = buckets.firstOrNull()?.date?.format(labelFormatter).orEmpty()
            val endLabel = buckets.lastOrNull()?.date?.format(labelFormatter).orEmpty()
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 4.dp),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                Text(startLabel, color = TextMuted, style = MaterialTheme.typography.labelSmall)
                Text("Peak: ${formatUsage(maxDayMs)}", color = TextMuted, style = MaterialTheme.typography.labelSmall)
                Text(endLabel, color = TextMuted, style = MaterialTheme.typography.labelSmall)
            }

            Spacer(Modifier.height(14.dp))

            // App vs Browser breakdown bar
            Text(
                "App vs Browser Breakdown",
                style = MaterialTheme.typography.labelLarge,
                color = GuardNavy,
                fontWeight = FontWeight.SemiBold
            )
            Spacer(Modifier.height(6.dp))
            Canvas(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(14.dp)
            ) {
                val appFraction = if (totalMs > 0L) totalAppMs.toFloat() / totalMs.toFloat() else 1f
                val appWidth = size.width * appFraction.coerceIn(0f, 1f)
                drawRoundRect(
                    color = ActionBlue,
                    topLeft = Offset.Zero,
                    size = size,
                    cornerRadius = CornerRadius(size.height / 2f, size.height / 2f)
                )
                if (appWidth > 0f) {
                    drawRoundRect(
                        color = GuardNavy,
                        topLeft = Offset.Zero,
                        size = Size(appWidth, size.height),
                        cornerRadius = CornerRadius(size.height / 2f, size.height / 2f)
                    )
                }
            }
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(top = 8.dp),
                horizontalArrangement = Arrangement.SpaceBetween
            ) {
                LegendChip(color = GuardNavy, label = "Apps: ${formatUsage(totalAppMs)}")
                LegendChip(color = ActionBlue, label = "Browser: ${formatUsage(totalBrowserMs)}")
            }
        }
    }
}

@Composable
private fun LegendChip(color: Color, label: String) {
    Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(6.dp)) {
        Box(
            modifier = Modifier
                .size(10.dp)
                .clip(CircleShape)
                .background(color)
        )
        Text(label, color = TextMuted, style = MaterialTheme.typography.labelMedium)
    }
}

private fun buildDailyBuckets(
    history: List<ActivityHistoryEntry>,
    browser: BrowserState?,
    today: LocalDate,
    daysWindow: Int,
    zone: ZoneId
): List<DailyScreenBucket> {
    val startDate = today.minusDays((daysWindow - 1).toLong())
    val appByDay = mutableMapOf<LocalDate, Long>()
    val browserByDay = mutableMapOf<LocalDate, Long>()

    history.forEach { entry ->
        val ts = if (entry.startedAt > 0L) entry.startedAt else entry.endedAt
        if (ts <= 0L) return@forEach
        val date = Instant.ofEpochMilli(ts).atZone(zone).toLocalDate()
        if (date.isBefore(startDate) || date.isAfter(today)) return@forEach
        val duration = (entry.durationMs ?: (entry.endedAt - entry.startedAt)).coerceAtLeast(0L)
        if (entry.type.equals("browser", ignoreCase = true) ||
            entry.captureSource.equals("browser", ignoreCase = true) ||
            !entry.url.isNullOrBlank()
        ) {
            browserByDay[date] = (browserByDay[date] ?: 0L) + duration
        } else {
            appByDay[date] = (appByDay[date] ?: 0L) + duration
        }
    }

    // If browser todayDomains has extra duration not yet in history, include as floor for today
    val todayBrowserMs = browser?.domainsToday?.values?.sum() ?: 0L
    if (todayBrowserMs > (browserByDay[today] ?: 0L)) {
        browserByDay[today] = todayBrowserMs
    }

    return (0 until daysWindow).map { offset ->
        val date = startDate.plusDays(offset.toLong())
        DailyScreenBucket(
            date = date,
            appMs = appByDay[date] ?: 0L,
            browserMs = browserByDay[date] ?: 0L
        )
    }
}
