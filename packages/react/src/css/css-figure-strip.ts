import { typographyVariants } from '@scalewing/tokens';

import { figureStripColumnLimit } from '../figure-strip-limits.js';
import { equalColumnsRule } from './css-grid.js';
import { breakpointQuery } from './breakpoints.js';

const title = typographyVariants.title;
const caption = typographyVariants.caption;

const counts = Array.from(
  { length: figureStripColumnLimit },
  (_, index) => index + 1,
);

/*
 * The strip is one card (the surface, the hairline, the large radius).
 * From md its columns share one grid: each column spans its four rows by
 * subgrid (label, figure, change, secondary), so a column without a
 * change keeps its secondary level with its neighbours', and a hairline
 * divides the columns. The secondary row sits under a hairline: its label
 * takes the free width and its figures and change follow in tabular
 * numerals. One column puts its secondary at the end beside the figure.
 * Below md each column is a row: label over secondary at the start, figure
 * over change at the end, the figure at the title size, a hairline between
 * rows. The footer is muted caption words under a hairline.
 */
export function cssFigureStripClasses(): string {
  const columnCounts = counts
    .map((count) => equalColumnsRule(`sw-figure-strip-columns-${count}`, count))
    .join('\n');
  return `.sw-figure-strip {
  background: var(--sw-color-surface);
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-radius-lg);
  color: var(--sw-color-text);
  overflow: clip;
}

.sw-figure-strip-columns {
  display: grid;
  grid-template-rows: repeat(4, auto);
}

${columnCounts}

.sw-figure-strip-column {
  column-gap: var(--sw-space-3);
  display: grid;
  grid-row: span 4;
  grid-template-rows: subgrid;
  min-width: 0;
  padding: var(--sw-space-4) var(--sw-space-5);
  row-gap: 0;
}

.sw-figure-strip-column + .sw-figure-strip-column {
  border-inline-start: 1px solid var(--sw-color-border);
}

.sw-figure-strip-label { grid-row: 1; }
.sw-figure-strip-value { font-variant-numeric: tabular-nums; grid-row: 2; overflow-wrap: anywhere; }
.sw-figure-strip-change { grid-row: 3; }

.sw-figure-strip-span { font-weight: 400; }

.sw-figure-strip-secondary {
  align-items: baseline;
  border-top: 1px solid var(--sw-color-border);
  column-gap: var(--sw-space-3);
  display: flex;
  flex-wrap: wrap;
  grid-row: 4;
  margin-top: var(--sw-space-3);
  padding-top: var(--sw-space-3);
}

.sw-figure-strip-secondary-label { flex: 1 1 auto; }

.sw-figure-strip-secondary-value {
  color: var(--sw-color-text);
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  white-space: nowrap;
}

.sw-figure-strip-single .sw-figure-strip-column {
  grid-template-columns: minmax(0, 1fr) minmax(0, auto);
}

.sw-figure-strip-single .sw-figure-strip-secondary {
  align-self: center;
  border-top: 0;
  grid-column: 2;
  grid-row: 1 / span 3;
  margin-top: 0;
  padding-top: 0;
}

.sw-figure-strip-footer {
  border-top: 1px solid var(--sw-color-border);
  color: var(--sw-color-muted);
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  line-height: ${caption.lineHeight}px;
  padding: var(--sw-space-3) var(--sw-space-5);
}

@media ${breakpointQuery('below', 'md')} {
  .sw-figure-strip-columns { display: block; }
  .sw-figure-strip .sw-figure-strip-column {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    padding: var(--sw-space-3) var(--sw-space-4);
  }
  .sw-figure-strip-column + .sw-figure-strip-column {
    border-inline-start: 0;
    border-top: 1px solid var(--sw-color-border);
  }
  .sw-figure-strip-label { grid-column: 1; grid-row: 1; }
  .sw-figure-strip-value {
    font-size: ${title.fontSize}px;
    grid-column: 2;
    grid-row: 1;
    letter-spacing: ${title.letterSpacing}px;
    line-height: ${title.lineHeight}px;
    text-align: end;
  }
  .sw-figure-strip-change { grid-column: 2; grid-row: 2; justify-self: end; }
  .sw-figure-strip .sw-figure-strip-secondary {
    align-self: start;
    border-top: 0;
    grid-column: 1;
    grid-row: 2;
    margin-top: 0;
    padding-top: 0;
  }
  .sw-figure-strip-secondary-label { flex: none; }
  .sw-figure-strip-footer { padding-inline: var(--sw-space-4); }
}

@media (forced-colors: active) {
  .sw-figure-strip,
  .sw-figure-strip-column,
  .sw-figure-strip-secondary,
  .sw-figure-strip-footer { border-color: CanvasText; }
}`;
}

export function figureStripClassCatalog(): string[] {
  return [
    'sw-figure-strip',
    'sw-figure-strip-single',
    'sw-figure-strip-columns',
    ...counts.map((count) => `sw-figure-strip-columns-${count}`),
    'sw-figure-strip-column',
    'sw-figure-strip-label',
    'sw-figure-strip-span',
    'sw-figure-strip-value',
    'sw-figure-strip-change',
    'sw-figure-strip-secondary',
    'sw-figure-strip-secondary-label',
    'sw-figure-strip-secondary-value',
    'sw-figure-strip-footer',
  ];
}
