package com.guardpulse.parentcontrol.parent.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Language
import androidx.compose.material.icons.outlined.Laptop
import androidx.compose.material.icons.outlined.LiveTv
import androidx.compose.material.icons.outlined.Movie
import androidx.compose.material.icons.outlined.PlayArrow
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material.icons.outlined.SportsEsports
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.guardpulse.parentcontrol.parent.ui.theme.GuardPulseTheme
import kotlin.math.abs

private data class AppBadgeSpec(
    val icon: ImageVector?,
    val paletteIndex: Int
)

/**
 * Deterministic circular or squircle monogram badge for a laptop app.
 * Uses smart category icons for known streaming, browser, game, and settings apps,
 * and falls back to crisp initials derived from the app label.
 * Colors come exclusively from the active Material 3 color scheme and extended tokens.
 */
@Composable
fun AppMonogram(
    label: String,
    packageName: String,
    modifier: Modifier = Modifier,
    size: Dp = 40.dp,
    squircle: Boolean = true
) {
    val spec = resolveAppBadgeSpec(label = label, packageName = packageName)
    val (containerColor, contentColor) = resolveBadgePalette(spec.paletteIndex)
    val shape = if (squircle) RoundedCornerShape(size * 0.30f) else CircleShape
    val iconSize = size * 0.54f

    Box(
        modifier = modifier
            .size(size)
            .clip(shape)
            .background(containerColor),
        contentAlignment = Alignment.Center
    ) {
        if (spec.icon != null) {
            Icon(
                imageVector = spec.icon,
                contentDescription = null,
                tint = contentColor,
                modifier = Modifier.size(iconSize)
            )
        } else {
            val monogram = buildMonogram(label, packageName)
            Text(
                text = monogram,
                style = if (size >= 46.dp) {
                    MaterialTheme.typography.titleMedium
                } else {
                    MaterialTheme.typography.titleSmall
                },
                fontWeight = FontWeight.Bold,
                color = contentColor,
                maxLines = 1
            )
        }
    }
}

private fun resolveAppBadgeSpec(label: String, packageName: String): AppBadgeSpec {
    val key = "${packageName.lowercase()} ${label.lowercase()}"
    return when {
        "youtube" in key || "smarttube" in key || "newpipe" in key ->
            AppBadgeSpec(icon = Icons.Outlined.PlayArrow, paletteIndex = 0)
        "netflix" in key ->
            AppBadgeSpec(icon = Icons.Outlined.Movie, paletteIndex = 0)
        "hotstar" in key || "disney" in key || "jiocinema" in key ->
            AppBadgeSpec(icon = Icons.Outlined.LiveTv, paletteIndex = 1)
        "prime" in key || "amazon.avod" in key ->
            AppBadgeSpec(icon = Icons.Outlined.LiveTv, paletteIndex = 2)
        "stremio" in key || "nuvio" in key || "kodi" in key || "plex" in key || "jellyfin" in key ->
            AppBadgeSpec(icon = Icons.Outlined.Laptop, paletteIndex = 3)
        "game" in key || "arcade" in key || "retroarch" in key || "minecraft" in key || "roblox" in key || "steam" in key ->
            AppBadgeSpec(icon = Icons.Outlined.SportsEsports, paletteIndex = 4)
        "browser" in key || "chrome" in key || "firefox" in key || "brave" in key || "edge" in key || "opera" in key ->
            AppBadgeSpec(icon = Icons.Outlined.Language, paletteIndex = 5)
        "settings" in key || "installer" in key || "systemui" in key ->
            AppBadgeSpec(icon = Icons.Outlined.Settings, paletteIndex = 6)
        else -> {
            val seed = if (packageName.isNotBlank()) packageName else label
            AppBadgeSpec(icon = null, paletteIndex = abs(seed.hashCode()) % 7)
        }
    }
}

@Composable
private fun resolveBadgePalette(index: Int): Pair<Color, Color> {
    val scheme = MaterialTheme.colorScheme
    val extended = GuardPulseTheme.extendedColors
    return when (index) {
        0 -> extended.liveContainer to extended.live
        1 -> scheme.primaryContainer to scheme.onPrimaryContainer
        2 -> extended.infoContainer to extended.info
        3 -> scheme.tertiaryContainer to scheme.onTertiaryContainer
        4 -> extended.warningContainer to extended.onWarningContainer
        5 -> extended.successContainer to extended.onSuccessContainer
        else -> scheme.secondaryContainer to scheme.onSecondaryContainer
    }
}

private fun buildMonogram(label: String, packageName: String): String {
    val cleaned = label.trim().ifBlank {
        packageName.substringAfterLast('.').trim()
    }
    if (cleaned.isEmpty()) return "?"
    val words = cleaned.split(Regex("\\s+")).filter { it.isNotEmpty() }
    return when {
        words.size >= 2 -> "${words[0].first()}${words[1].first()}".uppercase()
        cleaned.length >= 2 -> cleaned.take(2).uppercase()
        else -> cleaned.uppercase()
    }
}
