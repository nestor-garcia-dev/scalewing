import { parseHexColor, type Theme } from '@scalewing/tokens';
import { type TextStyle, type ViewStyle } from 'react-native';

/** How much the light page dims behind the sheet: the web scrim's 28% of text. */
export const ACTION_SHEET_SCRIM_ALPHA = 0.28;

/**
 * The dark page dims with black, as iOS does: dark text is near white, so
 * the light scheme's veil would lighten the page and flatten the panels.
 */
export const ACTION_SHEET_DARK_SCRIM_ALPHA = 0.48;

/** A pressed row dims to this, like a quiet button. */
export const ACTION_SHEET_PRESSED_OPACITY = 0.6;

/** The page behind the sheet, dimmed; a tap on it cancels. */
export function mapActionSheetScrimStyle(theme: Theme): ViewStyle {
  const backgroundColor =
    theme.colorScheme === 'dark'
      ? `rgba(0, 0, 0, ${ACTION_SHEET_DARK_SCRIM_ALPHA})`
      : textVeil(theme.colors.text);
  return { backgroundColor, flex: 1, justifyContent: 'flex-end' };
}

function textVeil(text: string): string {
  const [red, green, blue] = parseHexColor(text);
  return `rgba(${red}, ${green}, ${blue}, ${ACTION_SHEET_SCRIM_ALPHA})`;
}

/**
 * The dimmed page above the sheet, which takes the cancelling tap. It
 * keeps the status bar and a band below it clear however long the sheet
 * grows, so there is always page left to tap.
 */
export function mapActionSheetDismissStyle(
  theme: Theme,
  topInset: number,
): ViewStyle {
  return { flex: 1, minHeight: topInset + theme.space[6] };
}

/**
 * The two panels at the bottom, the choices over Cancel. It shrinks when
 * the choices outgrow the window (an accessibility text size), and the
 * choices scroll while Cancel stays put.
 */
export function mapActionSheetStyle(
  theme: Theme,
  bottomInset: number,
): ViewStyle {
  return {
    flexShrink: 1,
    paddingBottom: Math.max(bottomInset, theme.space[2]),
    paddingHorizontal: theme.space[2],
    rowGap: theme.space[2],
  };
}

export function mapActionSheetPanelStyle(theme: Theme): ViewStyle {
  return {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.lg,
    overflow: 'hidden',
  };
}

/** The choices' panel, which gives up height before Cancel does. */
export function mapActionSheetChoicesPanelStyle(theme: Theme): ViewStyle {
  return { ...mapActionSheetPanelStyle(theme), flexShrink: 1 };
}

/** The choices' scroller: as tall as its rows until the panel shrinks. */
export function mapActionSheetChoicesScrollStyle(): ViewStyle {
  return { flexGrow: 0, flexShrink: 1 };
}

export function mapActionSheetHeaderStyle(theme: Theme): ViewStyle {
  return {
    alignItems: 'center',
    borderBottomColor: theme.colors.border,
    borderBottomWidth: 1,
    paddingHorizontal: theme.space[4],
    paddingVertical: theme.space[3],
    rowGap: theme.space[1],
  };
}

/** One choice: a full-width row at least a control tall. */
export function mapActionSheetRowStyle(
  theme: Theme,
  options: { last: boolean; pressed: boolean },
): ViewStyle {
  return {
    alignItems: 'center',
    borderBottomColor: theme.colors.border,
    borderBottomWidth: options.last ? 0 : 1,
    justifyContent: 'center',
    minHeight: theme.control.lg.minHeight,
    opacity: options.pressed ? ACTION_SHEET_PRESSED_OPACITY : 1,
    paddingHorizontal: theme.space[4],
    paddingVertical: theme.space[2],
  };
}

export function mapActionSheetRowLabelStyle(
  theme: Theme,
  options: { cancel: boolean; destructive: boolean },
): TextStyle {
  return {
    color: options.destructive ? theme.colors.danger : theme.colors.accent,
    fontWeight: options.cancel ? '700' : '500',
    textAlign: 'center',
  };
}
