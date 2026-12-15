import { parseHexColor, type Theme } from '@scalewing/tokens';
import { type ViewStyle } from 'react-native';

/** `lg` is a step page's one action, on the `lg` control. */
export type FloatingActionSize = 'md' | 'lg';

/** The page colour at zero alpha, so the fade starts from clear page. */
function clearBackground(theme: Theme): string {
  const [red, green, blue] = parseHexColor(theme.colors.background);
  return `rgba(${red}, ${green}, ${blue}, 0)`;
}

/**
 * The band the capsule sits in: a fade from clear to the page colour, so
 * content scrolling under it fades out instead of cutting off.
 */
export function mapFloatingActionBandStyle(
  theme: Theme,
  size: FloatingActionSize = 'md',
): ViewStyle {
  return {
    experimental_backgroundImage: `linear-gradient(to bottom, ${clearBackground(
      theme,
    )}, ${theme.colors.background} 40%)`,
    paddingBottom: theme.space[3],
    // A step page's action spans its column, on the page's own margin.
    paddingHorizontal: size === 'lg' ? theme.space[5] : theme.space[6],
    paddingTop: theme.space[5],
  };
}

/**
 * The capsule: the primary action as a lifted pill in thumb reach. `lg`
 * is a step page's one action, on the `lg` control with its glyph beside
 * the words.
 */
export function mapFloatingActionCapsuleStyle(
  theme: Theme,
  options: { disabled: boolean; pressed: boolean; size?: FloatingActionSize },
): ViewStyle {
  const large = options.size === 'lg';
  return {
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius.pill,
    columnGap: theme.space[2],
    elevation: 4,
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: large
      ? theme.control.lg.minHeight
      : theme.control.md.minHeight + theme.space[1],
    opacity: options.disabled
      ? theme.disabledOpacity
      : options.pressed
        ? 0.85
        : 1,
    paddingHorizontal: large
      ? theme.control.lg.paddingInline
      : theme.control.md.paddingInline,
    shadowColor: theme.colors.primary,
    shadowOffset: { height: 6, width: 0 },
    shadowOpacity: options.disabled ? 0 : 0.28,
    shadowRadius: 18,
  };
}
