import {
  type BadgeAppearance,
  type BadgeSize,
  type BadgeTone,
  badgeAppearances,
  badgeClassNames,
  badgeSizes,
  badgeTones,
} from '../css/css-data.js';
import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

import { cx } from '../class-names.js';

export { badgeAppearances, badgeSizes, badgeTones };
export type { BadgeAppearance, BadgeSize, BadgeTone };

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  children: ReactNode;
  /**
   * `md` (the default) is the control-height pill; `sm` has no least
   * height, so it never makes a table row or a line of text taller: use it
   * in a table cell and beside words.
   */
  size?: BadgeSize;
  tone?: BadgeTone;
  /**
   * `outline` (the default) is the pill with its tone on its edge; `dot` a
   * quiet status, a dot in the tone before words in the text colour, no
   * edge or fill; `soft` the tone's tint with its words in the tone's ink,
   * a filled marker after a row's name.
   */
  appearance?: BadgeAppearance;
};

/**
 * A short status or count as a pill. It keeps its own shape wherever it
 * sits: one height per `size` and as wide as its words, never stretched by
 * a parent that stretches its children (a Stack's column, a grid's cell, a
 * row), so in a table cell or a list it stays a compact pill at the start.
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  {
    appearance = 'outline',
    children,
    className,
    size = 'md',
    tone = 'neutral',
    ...rest
  },
  ref,
) {
  if (!(badgeAppearances as readonly unknown[]).includes(appearance))
    throw new RangeError(`Unknown Badge appearance: ${String(appearance)}`);
  return (
    <span
      ref={ref}
      className={cx(...badgeClassNames(tone, size, appearance), className)}
      {...rest}
    >
      {children}
    </span>
  );
});
