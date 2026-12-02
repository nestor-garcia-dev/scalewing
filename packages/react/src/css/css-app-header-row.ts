import { buttonSizes, type ControlSize } from '@scalewing/tokens';

import { coarsePointerQuery, touchTarget } from './touch-target.js';

/**
 * The control sizes an AppHeader's `controlRow` takes: the Button sizes,
 * whose heights the row holds.
 */
export const appHeaderControlRows = buttonSizes;

export type AppHeaderControlRow = ControlSize;

const rowClass = 'sw-app-header-row';

export function appHeaderRowClassNames(size: AppHeaderControlRow): string[] {
  return [rowClass, `${rowClass}-${size}`];
}

/*
 * A header holding one row of controls keeps one height as they come and
 * go: its content box (inside its padding, whatever the page's box-sizing)
 * is at least the size's control height on a fine pointer, from the same
 * control variables a Button of that size reads (so the compact density
 * steps it with them), and the 44 px touch target on a coarse pointer, as
 * every Button grows to there. The content-box sizing is a class rule
 * (0,1,0), so a page-wide `* { box-sizing: border-box }` does not fold the
 * padding into the least height. The content is centred in it on the block
 * axis and keeps the full inline size. Only the flex frame is in :where(),
 * so a Box `hideBelow`/`hideFrom` class wins whatever the order and still hides the
 * header. The coarse rule follows the sizes, which it outranks by order.
 * No colour, so forced colours change nothing; logical sizes only, so RTL
 * changes nothing either.
 */
export function cssAppHeaderRowClasses(): string {
  const sizes = appHeaderControlRows
    .map(
      (size) =>
        `.${rowClass}-${size} { min-block-size: var(--sw-control-${size}-min-height); }`,
    )
    .join('\n');
  return `.${rowClass} { box-sizing: content-box; }
:where(.${rowClass}) {
  display: flex;
  flex-direction: column;
  justify-content: center;
}
${sizes}
@media ${coarsePointerQuery} {
  .${rowClass} { min-block-size: ${touchTarget}; }
}`;
}

export function appHeaderRowClassCatalog(): string[] {
  return [
    rowClass,
    ...appHeaderControlRows.map((size) => `${rowClass}-${size}`),
  ];
}
