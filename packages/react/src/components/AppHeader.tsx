'use client';

import { type Ref } from 'react';

import { cx } from '../class-names.js';
import {
  type AppHeaderAppearance,
  appHeaderAppearances,
  appHeaderBarClass,
} from '../css/css-app-header-bar.js';
import {
  type AppHeaderControlRow,
  appHeaderControlRows,
  appHeaderRowClassNames,
} from '../css/css-app-header-row.js';
import { Box, type BoxProps } from './Box.js';

export {
  appHeaderAppearances,
  appHeaderControlRows,
  type AppHeaderAppearance,
  type AppHeaderControlRow,
};

export type AppHeaderProps = Omit<BoxProps, 'as'> & {
  /** The `header` element, such as for measuring the bar. */
  ref?: Ref<HTMLElement>;
  sticky?: boolean;
  /**
   * `bar` draws the header as a full-width band of the solid surface with
   * a hairline under it and no rounding; `glass` (the default) is the
   * rounded frosted card.
   */
  appearance?: AppHeaderAppearance;
  /**
   * The header holds one row of controls of this size, so it keeps one
   * height as they come and go (a Badge, a Button, nothing): its content
   * box, inside its padding, is at least that control height on a fine
   * pointer and the 44 px touch target on a coarse one, its content
   * centred on the block axis. Put the gutter on the header's own padding,
   * not on a Box inside it. Off by default.
   */
  controlRow?: AppHeaderControlRow;
};

export function AppHeader({
  appearance = 'glass',
  className,
  controlRow,
  padding = 4,
  sticky = true,
  ...rest
}: AppHeaderProps) {
  if (!(appHeaderAppearances as readonly unknown[]).includes(appearance))
    throw new RangeError(`Unknown AppHeader appearance: ${String(appearance)}`);
  if (
    controlRow !== undefined &&
    !(appHeaderControlRows as readonly unknown[]).includes(controlRow)
  )
    throw new RangeError(`Unknown AppHeader controlRow: ${String(controlRow)}`);
  return (
    <Box
      as="header"
      className={cx(
        'sw-app-header',
        appearance === 'bar' && appHeaderBarClass,
        sticky && 'sw-app-header-sticky',
        ...(controlRow ? appHeaderRowClassNames(controlRow) : []),
        className,
      )}
      padding={padding}
      {...rest}
    />
  );
}
