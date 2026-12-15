import {
  categoricalColorFor,
  onCategorical,
  type CategoricalColor,
  type Theme,
} from '@scalewing/tokens';
import { type ReactNode } from 'react';
import { type TextStyle, type ViewStyle } from 'react-native';

/** A team shown by its round mark. */
export type CrestSide = {
  /**
   * The consumer's crest image, drawn in the round mark; it should fill
   * the mark (width and height `100%`). Without it the mark shows initials.
   */
  crest?: ReactNode;
  /** The mark's letters; without them, the first letters of the name. */
  initials?: string;
  name: string;
};

/**
 * Up to two letters for a team's round mark: the first letter of each of
 * the first two words, or the first two letters of a one-word name.
 */
export function crestInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  const letters =
    words.length >= 2
      ? words.slice(0, 2).map((word) => Array.from(word)[0] ?? '')
      : Array.from(words[0] ?? '').slice(0, 2);
  return letters.join('').toLocaleUpperCase();
}

/** `md` on a match page; `sm` inside a list cell. */
export type CrestMarkSize = 'md' | 'sm';

/** The round mark's width and height: spacing step 6, or 5 when small. */
export function crestSize(theme: Theme, size: CrestMarkSize = 'md'): number {
  return size === 'sm' ? theme.space[5] : theme.space[6];
}

/**
 * The round mark that holds a crest or initials, as on a match page: a
 * fixed size on the `border` grey, or on a categorical `tone` that tells a
 * list's teams apart, its image clipped to the circle.
 */
export function mapCrestStyle(
  theme: Theme,
  options: { size?: CrestMarkSize; tone?: CategoricalColor } = {},
): ViewStyle {
  const size = crestSize(theme, options.size);
  return {
    alignItems: 'center',
    backgroundColor: options.tone
      ? categoricalColorFor(options.tone, theme.colorScheme)
      : theme.colors.border,
    borderRadius: theme.radius.pill,
    flexShrink: 0,
    height: size,
    justifyContent: 'center',
    overflow: 'hidden',
    width: size,
  };
}

/**
 * The initials' look: the text colour on the grey, and the categorical
 * scale's white glyph on a tone (3:1 or more, a graphical object's
 * minimum; initials are decorative, the team is named in words beside),
 * bold so one small letter still reads.
 */
export function mapCrestInitialsStyle(
  theme: Theme,
  tone: CategoricalColor | undefined,
): TextStyle {
  return {
    color: tone ? onCategorical : theme.colors.text,
    fontWeight: '700',
  };
}
