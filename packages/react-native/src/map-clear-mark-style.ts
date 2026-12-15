import { focusRing, type Theme } from '@scalewing/tokens';
import { type ViewStyle } from 'react-native';

/**
 * Where the × is drawn: `search` is a field's small clear disc, `close`
 * the larger quiet disc that closes a step page.
 */
export type ClearMarkTone = 'search' | 'close';

/** The close disc: a 30-point quiet circle inside its 44-point target. */
export const CLOSE_DISC_SIZE = 30;

/** The close cross's arms: long enough to read as an × at 30 points. */
const CLOSE_STROKE_LENGTH = 14;

/** The disc behind the cross. */
export function mapClearDiscStyle(
  theme: Theme,
  tone: ClearMarkTone,
): ViewStyle {
  const size = tone === 'close' ? CLOSE_DISC_SIZE : theme.space[4];
  return {
    alignItems: 'center',
    backgroundColor:
      tone === 'close' ? theme.colors.subtle : theme.colors.muted,
    borderRadius: theme.radius.pill,
    height: size,
    justifyContent: 'center',
    width: size,
  };
}

/** One stroke of the cross; the other is the same stroke turned the other way. */
export function mapClearStrokeStyle(
  theme: Theme,
  tone: ClearMarkTone,
  turn: '45deg' | '-45deg',
): ViewStyle {
  return {
    backgroundColor:
      tone === 'close' ? theme.colors.muted : theme.colors.surface,
    borderRadius: focusRing.width,
    height: focusRing.width,
    position: 'absolute',
    transform: [{ rotate: turn }],
    width: tone === 'close' ? CLOSE_STROKE_LENGTH : theme.space[2],
  };
}
