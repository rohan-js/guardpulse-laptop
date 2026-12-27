package com.guardpulse.parentcontrol.parent.ui.components

import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * Animated shimmer brush derived from the active Material 3 surface container tokens.
 */
@Composable
fun rememberShimmerBrush(): Brush {
    val transition = rememberInfiniteTransition(label = "shimmer")
    val translate by transition.animateFloat(
        initialValue = -400f,
        targetValue = 1200f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1150, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "shimmerOffset"
    )
    val base = MaterialTheme.colorScheme.surfaceContainerHigh
    val highlight = MaterialTheme.colorScheme.surfaceContainerLowest
    return Brush.linearGradient(
        colors = listOf(base, highlight, base),
        start = Offset(translate, 0f),
        end = Offset(translate + 360f, 180f)
    )
}

@Composable
private fun ShimmerBlock(
    brush: Brush,
    modifier: Modifier = Modifier,
    shape: Shape = RoundedCornerShape(8.dp)
) {
    Box(
        modifier = modifier
            .clip(shape)
            .background(brush)
    )
}

/**
 * Placeholder skeleton card shown while remote device data is loading.
 */
@Composable
fun ShimmerCard(
    modifier: Modifier = Modifier,
    height: Dp = 112.dp
) {
    val brush = rememberShimmerBrush()
    TonalSurfaceCard(
        modifier = modifier.semantics { contentDescription = "Loading content" }
    ) {
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .height((height - 32.dp).coerceAtLeast(48.dp)),
            verticalArrangement = Arrangement.SpaceBetween
        ) {
            ShimmerBlock(
                brush = brush,
                modifier = Modifier
                    .fillMaxWidth(0.42f)
                    .height(14.dp)
            )
            ShimmerBlock(
                brush = brush,
                modifier = Modifier
                    .fillMaxWidth(0.85f)
                    .height(22.dp)
            )
            ShimmerBlock(
                brush = brush,
                modifier = Modifier
                    .fillMaxWidth(0.60f)
                    .height(12.dp)
            )
        }
    }
}

/**
 * Placeholder skeleton row mirroring an app entry with monogram, title, subtitle, and toggle.
 */
@Composable
fun ShimmerAppRow(
    modifier: Modifier = Modifier
) {
    val brush = rememberShimmerBrush()
    Row(
        modifier = modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 12.dp)
            .semantics { contentDescription = "Loading app" },
        verticalAlignment = Alignment.CenterVertically
    ) {
        ShimmerBlock(
            brush = brush,
            modifier = Modifier.size(40.dp),
            shape = RoundedCornerShape(12.dp)
        )
        Spacer(modifier = Modifier.width(12.dp))
        Column(
            modifier = Modifier.weight(1f),
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            ShimmerBlock(
                brush = brush,
                modifier = Modifier
                    .fillMaxWidth(0.55f)
                    .height(14.dp)
            )
            ShimmerBlock(
                brush = brush,
                modifier = Modifier
                    .fillMaxWidth(0.35f)
                    .height(10.dp)
            )
        }
        Spacer(modifier = Modifier.width(12.dp))
        ShimmerBlock(
            brush = brush,
            modifier = Modifier
                .width(44.dp)
                .height(26.dp),
            shape = RoundedCornerShape(50)
        )
    }
}

/**
 * Vertical stack of skeleton app rows inside a rounded container.
 */
@Composable
fun ShimmerList(
    count: Int = 5,
    modifier: Modifier = Modifier
) {
    SettingsGroupCard(modifier = modifier) {
        repeat(count.coerceAtLeast(1)) { index ->
            ShimmerAppRow()
            if (index < count - 1) {
                SettingsGroupDivider()
            }
        }
    }
}
