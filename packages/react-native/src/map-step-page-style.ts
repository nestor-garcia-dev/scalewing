import { type Theme } from '@scalewing/tokens';
import { type ViewStyle } from 'react-native';

/** A progress segment's thickness: a hairline bar that still reads at arm's length. */
export const STEP_SEGMENT_HEIGHT = 4;

/**
 * The title wraps rather than growing past this text size multiplier: the
 * headline is already the page's largest words, and past this a two-line
 * title would push the questions under the fold, as iOS caps its own large
 * titles. The questions and answers below it are not capped.
 */
export const STEP_TITLE_MAX_FONT_SCALE = 1.6;

export type StepInsets = { top: number; bottom: number };

export function mapStepPageStyle(theme: Theme): ViewStyle {
  return { backgroundColor: theme.colors.background, flex: 1 };
}

/** The top band: progress row, optional header, and the title. */
export function mapStepTopBandStyle(
  theme: Theme,
  insets: StepInsets,
): ViewStyle {
  return {
    paddingHorizontal: theme.space[5],
    paddingTop: insets.top + theme.space[2],
    paddingBottom: theme.space[3],
    rowGap: theme.space[3],
  };
}

export function mapStepProgressRowStyle(theme: Theme): ViewStyle {
  return {
    alignItems: 'center',
    columnGap: theme.space[3],
    flexDirection: 'row',
    minHeight: theme.control.md.minHeight,
  };
}

export function mapStepSegmentsStyle(theme: Theme): ViewStyle {
  return { columnGap: theme.space[1], flex: 1, flexDirection: 'row' };
}

/** Pages up to and including this one are reached: drawn in `accent`. */
export function mapStepSegmentStyle(theme: Theme, reached: boolean): ViewStyle {
  return {
    backgroundColor: reached ? theme.colors.accent : theme.colors.border,
    borderRadius: theme.radius.pill,
    flex: 1,
    height: STEP_SEGMENT_HEIGHT,
  };
}

/** The close mark's 44-point target at the progress row's end. */
export function mapStepCloseStyle(theme: Theme, pressed: boolean): ViewStyle {
  const target = theme.control.md.minHeight;
  return {
    alignItems: 'center',
    height: target,
    justifyContent: 'center',
    // The disc lines up with the page margin; its target reaches past it.
    marginEnd: -(target - theme.space[5]) / 2,
    // Matches a quiet Button's pressed dim (QUIET_PRESSED_OPACITY).
    opacity: pressed ? 0.6 : 1,
    width: target,
  };
}

/** Takes the room left in a row or column: the body, or the progress row's gap. */
export function mapStepFillStyle(): ViewStyle {
  return { flex: 1 };
}

export function mapStepBodyStyle(theme: Theme): ViewStyle {
  return {
    paddingBottom: theme.space[5],
    paddingHorizontal: theme.space[5],
    rowGap: theme.space[5],
  };
}

/**
 * The bottom band: the page's action, and its quiet choice under it. With
 * the keyboard up the keyboard already covers the home indicator's inset,
 * so the band keeps only its own spacing above the keys.
 */
export function mapStepBottomBandStyle(
  theme: Theme,
  insets: StepInsets,
  keyboardShown = false,
): ViewStyle {
  return {
    paddingBottom: keyboardShown
      ? theme.space[3]
      : Math.max(insets.bottom, theme.space[3]),
    rowGap: theme.space[1],
  };
}

export function mapStepQuietSlotStyle(theme: Theme): ViewStyle {
  return { alignItems: 'center', paddingHorizontal: theme.space[5] };
}
