import { spacingScale, spacingSteps } from '@scalewing/tokens';

import { tableCellPadding } from './css-table-metrics.js';
import { currentTint } from './current-tint.js';
import { spacingClass } from './spacing-classes.js';

/** How far the tint runs past the words: the padding a flush cell gave up. */
const bleed = tableCellPadding.comfortable.inline;

/** The paddings under that, which leave a card no room for it. */
const narrow = spacingSteps
  .filter((step) => spacingScale[step] < spacingScale[3])
  .flatMap((step) =>
    (['all', 'x', 'left', 'right'] as const).map(
      (axis) => `.${spacingClass('padding', axis, step)}`,
    ),
  )
  .join(', ');

/*
 * A card with room, and no narrow card inside it round the table: with two
 * cards, one in the other, the nearer one decides.
 */
const card = `.sw-card:not(${narrow})`;
const inCard = `:where(${card} *):where(:not(${card} .sw-card:is(${narrow}) *))`;

const ring = 'var(--sw-focus-ring-width)';
const outer = ':is(:first-child, :last-child)';

/** What lies over the tint in a filled row, set on its cells. */
export const currentBleedOverVariable = '--sw-table-bleed-over';

/** A fill past a cell's outer side: a shadow, which takes no room. */
function pastEdge(fill: string): string {
  return ['start', 'end']
    .map((side) => `var(--sw-table-bleed-${side}, 0px) 0 ${fill}`)
    .join(', ');
}

/*
 * Pinned rows draw their glass as far, so the tint passes under them, on
 * their outer cells' `::after` (Chromium paints no shadow of a pinned cell
 * in a collapsed table), which keeps a column rule it may already draw. A
 * row under a `rowSpan` cell is not at the edge and draws none, nor does a
 * bounded region's edge with no rows scrolled out past it. While the
 * region has the focus, its ring is at the new edge: the fills stop short
 * of it, and the pinned cells carry only its top and bottom: the last rule
 * overrides the ring's sides in `focusRules` (`css-table-bounded-edges.ts`)
 * and reads the `--sw-table-ring-block` set there.
 */
function pinnedRules(region: string): string {
  const groups =
    '.sw-table > :is(.sw-table-sticky > thead, .sw-table-footer-sticky)';
  const rows = `${groups} > tr`;
  const focused = `${region}:focus-visible`;
  const covers = (edge: 'top' | 'bottom', group: string) =>
    `:where(${region}:not(.sw-table-bounded:not(.sw-scroll-more-${edge}))) > .sw-table${group} > tr:where(:not(:has(> [rowspan]) ~ tr)) > ${outer}::after`;
  return `${covers('top', '.sw-table-sticky > thead')},
${covers('bottom', ' > .sw-table-footer-sticky')} {
  box-shadow: ${pastEdge('var(--sw-glass-fill)')};
  content: '';
  inset: 0;
  pointer-events: none;
  position: absolute;
}

${focused} { --sw-table-bleed: calc(${ring} - ${bleed}); }

${focused}:dir(rtl) { --sw-table-bleed: calc(${bleed} - ${ring}); }

${focused} > ${groups} > tr:first-child > ${outer}::after { inset-block-start: ${ring}; }

${focused} > ${groups} > tr:last-child > ${outer}::after { inset-block-end: ${ring}; }

${region}.sw-table-bounded:focus-visible > ${rows} > ${outer} {
  box-shadow: var(--sw-table-ring-block, 0 0 transparent);
}`;
}

/*
 * A flush table's outer cells have no outer padding, so the current row's
 * tint would stop at its words. In a Card with room for it, the row and its
 * note draw the tint a spacing step 3 past their outer cells, as a shadow.
 * The region clips at its padding box, so while it holds a current row it
 * takes that much padding and gives it back as margin: no column moves, and
 * a shadow adds nothing to scroll.
 */
export function cssTableCurrentBleed(row: string, note: string): string {
  const region = `.sw-table-wrap:where(:has(> .sw-table-flush > tbody > ${row}))${inCard}`;
  const marked = [row, note]
    .map((one) => `:where(${region} > .sw-table > tbody) > ${one} > ${outer}`)
    .join(',\n');
  return `${region} {
  --sw-table-bleed: calc(-1 * ${bleed});
  box-sizing: content-box;
  margin-inline: calc(-1 * ${bleed});
  padding-inline: ${bleed};
}

${region}:dir(rtl) { --sw-table-bleed: ${bleed}; }

:where(${region} > .sw-table > * > tr) > :first-child {
  --sw-table-bleed-start: var(--sw-table-bleed);
}

:where(${region} > .sw-table > * > tr) > :last-child {
  --sw-table-bleed-end: calc(-1 * var(--sw-table-bleed));
}

${marked} {
  box-shadow: ${pastEdge(`var(${currentBleedOverVariable}, transparent)`)}, ${pastEdge(currentTint)};
}

${pinnedRules(region)}`;
}
