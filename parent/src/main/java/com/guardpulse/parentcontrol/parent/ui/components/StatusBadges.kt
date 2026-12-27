package com.guardpulse.parentcontrol.parent.ui.components

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.CheckCircle
import androidx.compose.material.icons.outlined.ErrorOutline
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.outlined.Sync
import androidx.compose.material.icons.outlined.WarningAmber
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.semantics.LiveRegionMode
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.liveRegion
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme

enum class StatusTone {
    SUCCESS,
    WARNING,
    ERROR,
    INFO,
    LIVE,
    NEUTRAL
}

@Composable
private fun toneColors(tone: StatusTone): Pair<Color, Color> {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    return when (tone) {
        StatusTone.SUCCESS -> extended.successContainer to extended.onSuccessContainer
        StatusTone.WARNING -> extended.warningContainer to extended.onWarningContainer
        StatusTone.ERROR -> scheme.errorContainer to scheme.onErrorContainer
        StatusTone.INFO -> extended.infoContainer to extended.info
        StatusTone.LIVE -> extended.liveContainer to extended.live
        StatusTone.NEUTRAL -> scheme.surfaceContainerHigh to scheme.onSurfaceVariant
    }
}

/**
 * Compact rounded status pill with leading dot or optional icon.
 */
@Composable
fun StatusPill(
    label: String,
    modifier: Modifier = Modifier,
    tone: StatusTone = StatusTone.NEUTRAL,
    icon: ImageVector? = null,
    showDot: Boolean = icon == null,
    pulsing: Boolean = tone == StatusTone.LIVE
) {
    val (container, content) = toneColors(tone)
    Row(
        modifier = modifier
            .clip(CircleShape)
            .background(container)
            .padding(horizontal = 10.dp, vertical = 5.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.spacedBy(6.dp)
    ) {
        when {
            icon != null -> Icon(
                imageVector = icon,
                contentDescription = null,
                tint = content,
                modifier = Modifier.size(14.dp)
            )
            showDot && pulsing -> LivePulseDot(
                color = content,
                size = 7.dp
            )
            showDot -> Box(
                modifier = Modifier
                    .size(7.dp)
                    .clip(CircleShape)
                    .background(content)
            )
        }
        Text(
            text = label,
            style = MaterialTheme.typography.labelMedium,
            color = content,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis
        )
    }
}

/**
 * Subtle infinite pulsing indicator dot used for LIVE / active states.
 */
@Composable
fun LivePulseDot(
    modifier: Modifier = Modifier,
    color: Color = GuardPulseTheme.extendedColors.live,
    size: Dp = 8.dp
) {
    val transition = rememberInfiniteTransition(label = "livePulse")
    val pulseScale by transition.animateFloat(
        initialValue = 1f,
        targetValue = 1.9f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1100, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "pulseScale"
    )
    val pulseAlpha by transition.animateFloat(
        initialValue = 0.55f,
        targetValue = 0f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1100, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "pulseAlpha"
    )

    Box(
        modifier = modifier
            .size(size)
            .semantics { contentDescription = "Live" },
        contentAlignment = Alignment.Center
    ) {
        Box(
            modifier = Modifier
                .size(size)
                .scale(pulseScale)
                .alpha(pulseAlpha)
                .clip(CircleShape)
                .background(color)
        )
        Box(
            modifier = Modifier
                .size(size)
                .clip(CircleShape)
                .background(color)
        )
    }
}

/**
 * Semantic health badge for laptop agent readiness (service, session agent, watchdog, heartbeat).
 */
@Composable
fun HealthBadge(
    label: String,
    healthy: Boolean,
    modifier: Modifier = Modifier,
    warning: Boolean = false
) {
    val tone = when {
        healthy -> StatusTone.SUCCESS
        warning -> StatusTone.WARNING
        else -> StatusTone.ERROR
    }
    val icon = when {
        healthy -> Icons.Outlined.CheckCircle
        warning -> Icons.Outlined.WarningAmber
        else -> Icons.Outlined.ErrorOutline
    }
    StatusPill(
        label = label,
        modifier = modifier,
        tone = tone,
        icon = icon,
        showDot = false,
        pulsing = false
    )
}

/**
 * Inline banner communicating background sync status (syncing, synced, warning, or error).
 */
@Composable
fun SyncStatusBanner(
    message: String,
    modifier: Modifier = Modifier,
    tone: StatusTone = StatusTone.INFO,
    syncing: Boolean = false,
    onAction: (() -> Unit)? = null,
    actionLabel: String? = null
) {
    val (container, content) = toneColors(tone)
    val icon = when (tone) {
        StatusTone.SUCCESS -> Icons.Outlined.CheckCircle
        StatusTone.WARNING -> Icons.Outlined.WarningAmber
        StatusTone.ERROR -> Icons.Outlined.ErrorOutline
        StatusTone.LIVE -> Icons.Outlined.Sync
        StatusTone.INFO, StatusTone.NEUTRAL -> Icons.Outlined.Info
    }

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .semantics { liveRegion = LiveRegionMode.Polite },
        shape = RoundedCornerShape(14.dp),
        color = container
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 14.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            if (syncing) {
                CircularProgressIndicator(
                    modifier = Modifier.size(16.dp),
                    strokeWidth = 2.dp,
                    color = content
                )
            } else {
                Icon(
                    imageVector = icon,
                    contentDescription = null,
                    tint = content,
                    modifier = Modifier.size(18.dp)
                )
            }
            Text(
                text = message,
                style = MaterialTheme.typography.bodySmall,
                color = content,
                modifier = Modifier.weight(1f)
            )
            if (onAction != null && actionLabel != null) {
                Surface(
                    onClick = onAction,
                    shape = CircleShape,
                    color = content.copy(alpha = 0.14f)
                ) {
                    Text(
                        text = actionLabel,
                        style = MaterialTheme.typography.labelMedium,
                        color = content,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp)
                    )
                }
            }
        }
    }
}
