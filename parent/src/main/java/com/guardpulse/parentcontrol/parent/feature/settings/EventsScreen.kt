package com.guardpulse.parentcontrol.parent.feature.settings

import android.content.Intent
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Security
import androidx.compose.material.icons.outlined.Share
import androidx.compose.material.icons.outlined.WarningAmber
import androidx.compose.material3.FilterChip
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.TamperEvent
import com.guardpulse.parentcontrol.parent.formatTimestamp
import com.guardpulse.parentcontrol.parent.ui.components.StatusPill
import com.guardpulse.parentcontrol.parent.ui.components.StatusTone
import com.guardpulse.parentcontrol.parent.ui.components.TonalSurfaceCard
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme

enum class EventFilter(val label: String) {
    ALL("All"),
    CRITICAL("Critical"),
    WARNINGS("Warnings")
}

internal enum class EventSeverity {
    CRITICAL,
    WARNING,
    INFO
}

internal fun classifyEventSeverity(type: String): EventSeverity {
    val normalized = type.lowercase()
    return when {
        normalized.contains("tamper") ||
            normalized.contains("disabled") ||
            normalized.contains("risky") ||
            normalized.contains("error") ||
            normalized.contains("failed") -> EventSeverity.CRITICAL
        normalized.contains("warn") ||
            normalized.contains("offline") ||
            normalized.contains("delayed") ||
            normalized.contains("denied") -> EventSeverity.WARNING
        else -> EventSeverity.INFO
    }
}

/**
 * Dedicated Events & Tamper Log screen with severity filter chips (All / Critical / Warnings).
 */
@Composable
fun EventsScreen(
    tamperEvents: List<TamperEvent>,
    modifier: Modifier = Modifier,
    showPageTitle: Boolean = true
) {
    val context = LocalContext.current
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    var selectedFilter by remember { mutableStateOf(EventFilter.ALL) }

    val filteredEvents = remember(tamperEvents, selectedFilter) {
        when (selectedFilter) {
            EventFilter.ALL -> tamperEvents
            EventFilter.CRITICAL -> tamperEvents.filter { classifyEventSeverity(it.type) == EventSeverity.CRITICAL }
            EventFilter.WARNINGS -> tamperEvents.filter { classifyEventSeverity(it.type) == EventSeverity.WARNING }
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
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                if (showPageTitle) {
                    Text(
                        text = "Events & Tamper Log",
                        style = MaterialTheme.typography.headlineSmall,
                        color = scheme.onSurface,
                        fontWeight = FontWeight.Bold
                    )
                }
                Text(
                    text = "Tamper and protection events reported by the selected laptop.",
                    style = MaterialTheme.typography.bodyMedium,
                    color = scheme.onSurfaceVariant
                )
            }
        }

        item {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    modifier = Modifier
                        .weight(1f)
                        .horizontalScroll(rememberScrollState()),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    EventFilter.entries.forEach { filter ->
                        FilterChip(
                            selected = selectedFilter == filter,
                            onClick = { selectedFilter = filter },
                            label = { Text(filter.label) }
                        )
                    }
                }
                IconButton(
                    enabled = filteredEvents.isNotEmpty(),
                    onClick = {
                        val exportText = buildString {
                            appendLine("GuardPulse Events (${selectedFilter.label}) — ${filteredEvents.size} item(s)")
                            appendLine()
                            filteredEvents.forEach { event ->
                                val severity = classifyEventSeverity(event.type).name
                                appendLine("[${formatTimestamp(event.createdAt)}] [$severity] ${event.type.ifBlank { "Event" }}")
                                appendLine("  ${event.message ?: "No details"}")
                            }
                        }
                        val sendIntent = Intent(Intent.ACTION_SEND).apply {
                            type = "text/plain"
                            putExtra(Intent.EXTRA_SUBJECT, "GuardPulse Tamper Events (${selectedFilter.label})")
                            putExtra(Intent.EXTRA_TEXT, exportText)
                        }
                        context.startActivity(Intent.createChooser(sendIntent, "Share Events"))
                    }
                ) {
                    Icon(
                        imageVector = Icons.Outlined.Share,
                        contentDescription = "Share filtered events",
                        tint = if (filteredEvents.isNotEmpty()) scheme.primary else scheme.onSurfaceVariant.copy(alpha = 0.38f)
                    )
                }
            }
        }

        if (filteredEvents.isEmpty()) {
            item {
                TonalSurfaceCard {
                    Text(
                        text = if (tamperEvents.isEmpty()) "No events yet" else "No matching events",
                        style = MaterialTheme.typography.titleMedium,
                        color = scheme.onSurface
                    )
                    Text(
                        text = if (tamperEvents.isEmpty()) {
                            "Tamper and protection events will appear here."
                        } else {
                            "Try switching the filter chip to view other events."
                        },
                        style = MaterialTheme.typography.bodySmall,
                        color = scheme.onSurfaceVariant,
                        modifier = Modifier.padding(top = 4.dp)
                    )
                }
            }
        }

        items(filteredEvents, key = { it.eventId }) { event ->
            val severity = classifyEventSeverity(event.type)
            val (containerTint, iconTint, tone, badgeLabel) = when (severity) {
                EventSeverity.CRITICAL -> EventVisuals(
                    container = scheme.errorContainer,
                    iconTint = scheme.onErrorContainer,
                    tone = StatusTone.ERROR,
                    label = "Critical"
                )
                EventSeverity.WARNING -> EventVisuals(
                    container = extended.warningContainer,
                    iconTint = extended.onWarningContainer,
                    tone = StatusTone.WARNING,
                    label = "Warning"
                )
                EventSeverity.INFO -> EventVisuals(
                    container = scheme.surfaceContainerHigh,
                    iconTint = scheme.primary,
                    tone = StatusTone.NEUTRAL,
                    label = "Info"
                )
            }

            TonalSurfaceCard(
                border = BorderStroke(
                    1.dp,
                    when (severity) {
                        EventSeverity.CRITICAL -> scheme.error.copy(alpha = 0.45f)
                        EventSeverity.WARNING -> extended.warning.copy(alpha = 0.45f)
                        EventSeverity.INFO -> scheme.outlineVariant.copy(alpha = 0.5f)
                    }
                )
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(40.dp)
                            .clip(CircleShape)
                            .background(containerTint),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = if (severity == EventSeverity.WARNING) {
                                Icons.Outlined.WarningAmber
                            } else {
                                Icons.Outlined.Security
                            },
                            contentDescription = null,
                            tint = iconTint,
                            modifier = Modifier.size(20.dp)
                        )
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = event.type.ifBlank { "Event" },
                                style = MaterialTheme.typography.titleSmall,
                                color = scheme.onSurface,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.weight(1f)
                            )
                            Spacer(Modifier.width(8.dp))
                            StatusPill(label = badgeLabel, tone = tone, showDot = false, pulsing = false)
                        }
                        Text(
                            text = event.message ?: "No details",
                            style = MaterialTheme.typography.bodySmall,
                            color = scheme.onSurfaceVariant,
                            modifier = Modifier.padding(top = 4.dp)
                        )
                        Text(
                            text = formatTimestamp(event.createdAt),
                            style = MaterialTheme.typography.labelSmall,
                            color = scheme.onSurfaceVariant,
                            modifier = Modifier.padding(top = 4.dp)
                        )
                    }
                }
            }
        }
    }
}

private data class EventVisuals(
    val container: Color,
    val iconTint: Color,
    val tone: StatusTone,
    val label: String
)
