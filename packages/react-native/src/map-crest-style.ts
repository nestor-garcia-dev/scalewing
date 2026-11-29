import { type Theme } from '@scalewing/tokens';
import { type ReactNode } from 'react';
import { type ViewStyle } from 'react-native';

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

/** The round mark's width and height: spacing step 6. */
export function crestSize(theme: Theme): number {
  return theme.space[6];
}

/**
 * The round mark that holds a crest or initials, as on a match page: a
 * fixed size on the `border` grey, its image clipped to the circle.
 */
export function mapCrestStyle(theme: Theme): ViewStyle {
  const size = crestSize(theme);
  return {
    alignItems: 'center',
    backgroundColor: theme.colors.border,
    borderRadius: theme.radius.pill,
    flexShrink: 0,
    height: size,
    justifyContent: 'center',
    overflow: 'hidden',
    width: size,
  };
}
