import { listTileGap } from './css-list-tiles.js';
import { listCountedRowHeight } from './list-row-metrics.js';

const region = '.sw-list-group-tiles > .sw-list-group-scroll';

/* How deep the fade at an edge is, as a bounded list's and table's shade. */
const fadeDepth = 'var(--sw-space-5)';

/* One counted row of tiles: the counted row inside its tile's two hairlines. */
const tileRow = `(${listCountedRowHeight} + 2px)`;

/* The tiles' alpha from an edge: clear at it, whole a fade's depth in. */
function fadeFrom(edge: 'top' | 'bottom'): string {
  const direction = edge === 'top' ? 'bottom' : 'top';
  return `linear-gradient(to ${direction}, transparent, black ${fadeDepth})`;
}

const fadeBoth = `linear-gradient(to bottom, transparent, black ${fadeDepth}, black calc(100% - ${fadeDepth}), transparent)`;

/*
 * A bounded grid of tiles (`variant="tiles"` with `maxHeight`) is the
 * same named scroll region as a bounded list, its grid scrolling inside
 * it. `rows` counts rows of tiles: each the counted row (a title and one
 * detail line) inside its tile's two hairlines, with the grid's gap
 * between them, so a phone's one column counts its tiles one by one;
 * `rows: 'fit'` is the measured `--sw-list-fit-height` of the whole rows
 * the window has room for.
 *
 * The tiles stand on the page, so the cue that more lie past an edge is
 * the tiles themselves fading into whatever is behind them: while
 * `ScrollRegion` marks more past the top or bottom, a mask clears the
 * region's content over a space-5 strip at that edge, whatever the page's
 * colour. No band is painted and no tile moves. A classic scrollbar
 * fades with it at that edge: Chromium masks a scroll container's
 * scrollbar with its padding box, so mask layers cannot leave it out, and
 * a mask on an inner box would scroll with the tiles; the fade is a strip
 * a spacing step deep and the thumb stays whole elsewhere. The region's
 * own focus ring is drawn whole: a region focused from the keyboard drops
 * the fade.
 *
 * Focus scrolling keeps a space-5 margin at either edge
 * (`scroll-padding-block`), so a tile focused from the keyboard is
 * scrolled fully into view, clear of the fade, its ring whole. The
 * margin is clamped to half of what the region has over one counted row
 * of tiles, so a region one row tall (`rows: 1`) keeps no margin (never a
 * negative one): its focused tile is scrolled fully into view, whole and
 * with its ring, but may sit under both fades, which leave it no room to
 * clear them. Forced colours draw no fade (the system's scrollbar is the
 * cue); printed, every tile shows.
 */
export function cssListTilesBoundedClasses(): string {
  const rows = 'var(--sw-list-max-rows)';
  const top = `${region}.sw-scroll-more-top`;
  const bottom = `${region}.sw-scroll-more-bottom`;
  const both = `${top}.sw-scroll-more-bottom`;
  const faded = [top, bottom, both];
  return `${region} {
  max-height: var(--sw-list-fit-height, calc(${rows} * ${tileRow} + (${rows} - 1) * ${listTileGap}));
  scroll-padding-block: max(0px, min(${fadeDepth}, calc((100% - ${tileRow}) / 2)));
}

${top} { mask-image: ${fadeFrom('top')}; }

${bottom} { mask-image: ${fadeFrom('bottom')}; }

${both} { mask-image: ${fadeBoth}; }

${faded.map((selector) => `${selector}:focus-visible`).join(',\n')} { mask-image: none; }

@media (forced-colors: active) {
  ${faded.join(',\n  ')} { mask-image: none; }
}

@media print {
  ${region} { max-height: none; }
}`;
}
