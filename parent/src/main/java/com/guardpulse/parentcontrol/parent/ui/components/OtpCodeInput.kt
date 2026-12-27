package com.guardpulse.parentcontrol.parent.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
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
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp

/**
 * Accessible 6-digit pairing OTP input with rounded digit boxes and a 3+3 dash divider.
 * Scales cleanly to fit 360dp-wide phones while supporting full paste and TalkBack announcements.
 */
@Composable
fun OtpCodeInput(
    value: String,
    onValueChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    length: Int = 6,
    isError: Boolean = false,
    enabled: Boolean = true,
    onComplete: (() -> Unit)? = null
) {
    var focused by remember { mutableStateOf(false) }
    val digits = remember(value, length) { value.filter { it.isDigit() }.take(length) }
    val spokenDescription = if (digits.isEmpty()) {
        "Pairing code, $length digits required, empty"
    } else {
        "Pairing code, ${digits.length} of $length digits entered"
    }

    BasicTextField(
        value = digits,
        onValueChange = { incoming ->
            val sanitized = incoming.filter { it.isDigit() }.take(length)
            if (sanitized != digits) {
                onValueChange(sanitized)
                if (sanitized.length == length) {
                    onComplete?.invoke()
                }
            }
        },
        enabled = enabled,
        singleLine = true,
        cursorBrush = SolidColor(MaterialTheme.colorScheme.primary),
        keyboardOptions = KeyboardOptions(
            keyboardType = KeyboardType.Number,
            imeAction = ImeAction.Done
        ),
        keyboardActions = KeyboardActions(
            onDone = {
                if (digits.length == length) {
                    onComplete?.invoke()
                }
            }
        ),
        modifier = modifier
            .fillMaxWidth()
            .onFocusChanged { focused = it.isFocused }
            .semantics { contentDescription = spokenDescription },
        decorationBox = {
            val scheme = MaterialTheme.colorScheme
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(6.dp, Alignment.CenterHorizontally),
                verticalAlignment = Alignment.CenterVertically
            ) {
                val activeIndex = digits.length.coerceAtMost(length - 1)
                repeat(length) { index ->
                    val char = digits.getOrNull(index)
                    val isActiveBox = focused && enabled && index == activeIndex
                    val borderColor = when {
                        isError -> scheme.error
                        isActiveBox -> scheme.primary
                        char != null -> scheme.primary.copy(alpha = 0.55f)
                        else -> scheme.outlineVariant
                    }
                    val containerColor = when {
                        isError -> scheme.errorContainer.copy(alpha = 0.35f)
                        isActiveBox -> scheme.primaryContainer.copy(alpha = 0.35f)
                        char != null -> scheme.surfaceContainerLowest
                        else -> scheme.surfaceContainerLow
                    }

                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .aspectRatio(0.86f)
                            .clip(RoundedCornerShape(12.dp))
                            .background(containerColor)
                            .border(
                                width = if (isActiveBox || isError) 2.dp else 1.dp,
                                color = borderColor,
                                shape = RoundedCornerShape(12.dp)
                            ),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            text = char?.toString().orEmpty(),
                            style = MaterialTheme.typography.headlineSmall.copy(
                                fontWeight = FontWeight.Bold,
                                fontFeatureSettings = "tnum"
                            ),
                            color = if (isError) scheme.error else scheme.onSurface,
                            textAlign = TextAlign.Center
                        )
                    }

                    if (length == 6 && index == 2) {
                        Box(
                            modifier = Modifier
                                .padding(horizontal = 2.dp)
                                .width(10.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = "\u2013",
                                style = MaterialTheme.typography.titleLarge,
                                color = scheme.outline
                            )
                        }
                    }
                }
            }
        }
    )
}
