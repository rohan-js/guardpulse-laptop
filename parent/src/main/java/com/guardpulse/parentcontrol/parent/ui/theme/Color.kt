package com.guardpulse.parentcontrol.parent.ui.theme

import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.ui.graphics.Color

// GuardPulse Brand Anchors — Deep Navy + Action Blue
val GuardNavy900 = Color(0xFF031636)
val GuardNavy800 = Color(0xFF0F172A)
val GuardNavy700 = Color(0xFF1A2B4C)
val ElectricBlue600 = Color(0xFF2563EB)
val ElectricBlue500 = Color(0xFF316BF3)
val ElectricBlue400 = Color(0xFF3B82F6)
val ElectricBlue300 = Color(0xFF60A5FA)
val ElectricBlue200 = Color(0xFF93C5FD)
val ElectricBlue100 = Color(0xFFDBEAFE)
val ElectricBlue50 = Color(0xFFE5EEFF)

// Light palette tokens
internal val LightPrimary = Color(0xFF316BF3)
internal val LightOnPrimary = Color(0xFFFFFFFF)
internal val LightPrimaryContainer = Color(0xFFE5EEFF)
internal val LightOnPrimaryContainer = Color(0xFF031636)

internal val LightSecondary = Color(0xFF1A2B4C)
internal val LightOnSecondary = Color(0xFFFFFFFF)
internal val LightSecondaryContainer = Color(0xFFDBEAFE)
internal val LightOnSecondaryContainer = Color(0xFF0F172A)

internal val LightTertiary = Color(0xFF0D9488)
internal val LightOnTertiary = Color(0xFFFFFFFF)
internal val LightTertiaryContainer = Color(0xFFCCFBF1)
internal val LightOnTertiaryContainer = Color(0xFF115E59)

internal val LightError = Color(0xFFBA1A1A)
internal val LightOnError = Color(0xFFFFFFFF)
internal val LightErrorContainer = Color(0xFFFFDAD6)
internal val LightOnErrorContainer = Color(0xFF410002)

internal val LightBackground = Color(0xFFF6F8FC)
internal val LightOnBackground = Color(0xFF0F172A)
internal val LightSurface = Color(0xFFF6F8FC)
internal val LightOnSurface = Color(0xFF0F172A)
internal val LightOnSurfaceVariant = Color(0xFF475569)

internal val LightSurfaceDim = Color(0xFFD8DEEA)
internal val LightSurfaceBright = Color(0xFFFFFFFF)
internal val LightSurfaceContainerLowest = Color(0xFFFFFFFF)
internal val LightSurfaceContainerLow = Color(0xFFF1F5FB)
internal val LightSurfaceContainer = Color(0xFFEAEFF8)
internal val LightSurfaceContainerHigh = Color(0xFFE2E8F4)
internal val LightSurfaceContainerHighest = Color(0xFFD9E1EF)

internal val LightOutline = Color(0xFF7B8597)
internal val LightOutlineVariant = Color(0xFFCBD5E1)
internal val LightInverseSurface = Color(0xFF0F172A)
internal val LightInverseOnSurface = Color(0xFFF1F5F9)
internal val LightInversePrimary = Color(0xFF93C5FD)
internal val LightScrim = Color(0xFF000000)

// Dark palette tokens
internal val DarkPrimary = Color(0xFF93C5FD)
internal val DarkOnPrimary = Color(0xFF08224D)
internal val DarkPrimaryContainer = Color(0xFF1E3A8A)
internal val DarkOnPrimaryContainer = Color(0xFFDBEAFE)

internal val DarkSecondary = Color(0xFFB4C5E4)
internal val DarkOnSecondary = Color(0xFF13223D)
internal val DarkSecondaryContainer = Color(0xFF1E2E4A)
internal val DarkOnSecondaryContainer = Color(0xFFE2E8F0)

internal val DarkTertiary = Color(0xFF5EEAD4)
internal val DarkOnTertiary = Color(0xFF003731)
internal val DarkTertiaryContainer = Color(0xFF115E59)
internal val DarkOnTertiaryContainer = Color(0xFFCCFBF1)

internal val DarkError = Color(0xFFFFB4AB)
internal val DarkOnError = Color(0xFF690005)
internal val DarkErrorContainer = Color(0xFF93000A)
internal val DarkOnErrorContainer = Color(0xFFFFDAD6)

internal val DarkBackground = Color(0xFF0B1220)
internal val DarkOnBackground = Color(0xFFE5EAF2)
internal val DarkSurface = Color(0xFF0B1220)
internal val DarkOnSurface = Color(0xFFE5EAF2)
internal val DarkOnSurfaceVariant = Color(0xFFA0AEC0)

internal val DarkSurfaceDim = Color(0xFF080E1A)
internal val DarkSurfaceBright = Color(0xFF28354E)
internal val DarkSurfaceContainerLowest = Color(0xFF060B15)
internal val DarkSurfaceContainerLow = Color(0xFF111A2C)
internal val DarkSurfaceContainer = Color(0xFF162035)
internal val DarkSurfaceContainerHigh = Color(0xFF1D2940)
internal val DarkSurfaceContainerHighest = Color(0xFF26344F)

internal val DarkOutline = Color(0xFF64748B)
internal val DarkOutlineVariant = Color(0xFF334155)
internal val DarkInverseSurface = Color(0xFFE5EAF2)
internal val DarkInverseOnSurface = Color(0xFF0F172A)
internal val DarkInversePrimary = Color(0xFF316BF3)
internal val DarkScrim = Color(0xFF000000)

val GuardPulseLightColorScheme = lightColorScheme(
    primary = LightPrimary,
    onPrimary = LightOnPrimary,
    primaryContainer = LightPrimaryContainer,
    onPrimaryContainer = LightOnPrimaryContainer,
    secondary = LightSecondary,
    onSecondary = LightOnSecondary,
    secondaryContainer = LightSecondaryContainer,
    onSecondaryContainer = LightOnSecondaryContainer,
    tertiary = LightTertiary,
    onTertiary = LightOnTertiary,
    tertiaryContainer = LightTertiaryContainer,
    onTertiaryContainer = LightOnTertiaryContainer,
    error = LightError,
    onError = LightOnError,
    errorContainer = LightErrorContainer,
    onErrorContainer = LightOnErrorContainer,
    background = LightBackground,
    onBackground = LightOnBackground,
    surface = LightSurface,
    onSurface = LightOnSurface,
    surfaceVariant = LightSurfaceContainerHigh,
    onSurfaceVariant = LightOnSurfaceVariant,
    surfaceDim = LightSurfaceDim,
    surfaceBright = LightSurfaceBright,
    surfaceContainerLowest = LightSurfaceContainerLowest,
    surfaceContainerLow = LightSurfaceContainerLow,
    surfaceContainer = LightSurfaceContainer,
    surfaceContainerHigh = LightSurfaceContainerHigh,
    surfaceContainerHighest = LightSurfaceContainerHighest,
    outline = LightOutline,
    outlineVariant = LightOutlineVariant,
    inverseSurface = LightInverseSurface,
    inverseOnSurface = LightInverseOnSurface,
    inversePrimary = LightInversePrimary,
    scrim = LightScrim
)

val GuardPulseDarkColorScheme = darkColorScheme(
    primary = DarkPrimary,
    onPrimary = DarkOnPrimary,
    primaryContainer = DarkPrimaryContainer,
    onPrimaryContainer = DarkOnPrimaryContainer,
    secondary = DarkSecondary,
    onSecondary = DarkOnSecondary,
    secondaryContainer = DarkSecondaryContainer,
    onSecondaryContainer = DarkOnSecondaryContainer,
    tertiary = DarkTertiary,
    onTertiary = DarkOnTertiary,
    tertiaryContainer = DarkTertiaryContainer,
    onTertiaryContainer = DarkOnTertiaryContainer,
    error = DarkError,
    onError = DarkOnError,
    errorContainer = DarkErrorContainer,
    onErrorContainer = DarkOnErrorContainer,
    background = DarkBackground,
    onBackground = DarkOnBackground,
    surface = DarkSurface,
    onSurface = DarkOnSurface,
    surfaceVariant = DarkSurfaceContainerHigh,
    onSurfaceVariant = DarkOnSurfaceVariant,
    surfaceDim = DarkSurfaceDim,
    surfaceBright = DarkSurfaceBright,
    surfaceContainerLowest = DarkSurfaceContainerLowest,
    surfaceContainerLow = DarkSurfaceContainerLow,
    surfaceContainer = DarkSurfaceContainer,
    surfaceContainerHigh = DarkSurfaceContainerHigh,
    surfaceContainerHighest = DarkSurfaceContainerHighest,
    outline = DarkOutline,
    outlineVariant = DarkOutlineVariant,
    inverseSurface = DarkInverseSurface,
    inverseOnSurface = DarkInverseOnSurface,
    inversePrimary = DarkInversePrimary,
    scrim = DarkScrim
)
