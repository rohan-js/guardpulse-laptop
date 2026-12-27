package com.guardpulse.parentcontrol.parent.ui.theme

import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color

/**
 * Semantic color roles beyond the core Material 3 [androidx.compose.material3.ColorScheme].
 */
@Immutable
data class ExtendedColors(
    val success: Color,
    val onSuccess: Color,
    val successContainer: Color,
    val onSuccessContainer: Color,
    val warning: Color,
    val onWarning: Color,
    val warningContainer: Color,
    val onWarningContainer: Color,
    val live: Color,
    val liveContainer: Color,
    val info: Color,
    val infoContainer: Color
)

val LightExtendedColors = ExtendedColors(
    success = Color(0xFF047857),
    onSuccess = Color(0xFFFFFFFF),
    successContainer = Color(0xFFDCFCE7),
    onSuccessContainer = Color(0xFF065F46),
    warning = Color(0xFFB45309),
    onWarning = Color(0xFFFFFFFF),
    warningContainer = Color(0xFFFEF3C7),
    onWarningContainer = Color(0xFF78350F),
    live = Color(0xFFE11D48),
    liveContainer = Color(0xFFFFE4E6),
    info = Color(0xFF2563EB),
    infoContainer = Color(0xFFDBEAFE)
)

val DarkExtendedColors = ExtendedColors(
    success = Color(0xFF6EE7B7),
    onSuccess = Color(0xFF022C22),
    successContainer = Color(0xFF064E3B),
    onSuccessContainer = Color(0xFFD1FAE5),
    warning = Color(0xFFFCD34D),
    onWarning = Color(0xFF451A03),
    warningContainer = Color(0xFF78350F),
    onWarningContainer = Color(0xFFFEF3C7),
    live = Color(0xFFFB7185),
    liveContainer = Color(0xFF4C0519),
    info = Color(0xFF93C5FD),
    infoContainer = Color(0xFF1E3A8A)
)

val LocalExtendedColors = staticCompositionLocalOf { LightExtendedColors }
