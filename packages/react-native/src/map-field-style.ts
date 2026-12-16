import { quietOpacity, type Theme } from '@scalewing/tokens';
import { type TextStyle, type ViewStyle } from 'react-native';

import {
  mapControlFrameStyle,
  type ControlFrameState,
} from './map-control-frame-style.js';

/**
 * Native text inputs size their own line box. A fixed `lineHeight` inside the
 * 44-point control clips glyphs on iOS, so the input takes the body font
 * without one and drops Android's extra font padding.
 */
export function mapFieldTextStyle(theme: Theme): TextStyle {
  const type = theme.typography.body;
  return {
    color: theme.colors.text,
    fontSize: type.fontSize,
    fontWeight: String(type.fontWeight) as TextStyle['fontWeight'],
    includeFontPadding: false,
    letterSpacing: type.letterSpacing,
  };
}

/** The outlined input: the shared control frame around the body text. */
export function mapFieldInputStyle(
  theme: Theme,
  state: ControlFrameState,
  rows = 1,
): TextStyle {
  const frame = mapControlFrameStyle(theme, state);
  const single = rows <= 1;

  return {
    ...frame,
    ...mapFieldTextStyle(theme),
    minHeight: single ? frame.minHeight : fieldRowsHeight(theme, rows),
    paddingVertical: theme.space[2],
    textAlignVertical: single ? 'center' : 'top',
  };
}

/**
 * The height that shows `rows` lines of body text inside the frame's
 * padding; a multi-line field starts there and grows with its text.
 */
export function fieldRowsHeight(theme: Theme, rows: number): number {
  return theme.typography.body.lineHeight * rows + theme.space[2] * 2;
}

/** The size of a field's trailing action, the native minimum target. */
export function fieldTrailingActionSize(theme: Theme): number {
  return theme.control.md.minHeight;
}

/**
 * The trailing action sits inside the box at its end, over the frame's
 * border, centered on the single line (the box is the 44-point control);
 * if Dynamic Type makes the box taller, it stays at the top. The input
 * keeps room for it, so typed text never runs under.
 */
export function mapFieldTrailingActionStyle(
  theme: Theme,
  state: { disabled: boolean; pressed: boolean },
): ViewStyle {
  const size = fieldTrailingActionSize(theme);
  return {
    alignItems: 'center',
    height: size,
    justifyContent: 'center',
    opacity: state.disabled
      ? theme.disabledOpacity
      : state.pressed
        ? quietOpacity
        : 1,
    position: 'absolute',
    right: 0,
    top: 0,
    width: size,
  };
}
