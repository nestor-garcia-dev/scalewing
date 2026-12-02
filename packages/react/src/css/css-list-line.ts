import { typographyVariants } from '@scalewing/tokens';

import { listColumnCounts, listRowFactLimit } from '../list-line-limits.js';
import { equalColumnsRule } from './css-grid.js';
import { zIndex } from './stacking.js';

const caption = typographyVariants.caption;
const label = typographyVariants.label;
const body = typographyVariants.body;

/**
 * A Text of any variant inside a note, under `scope` (none, or a root such
 * as compact density's, whose own Text rule would otherwise outrank it):
 * it keeps its colour and takes the note's type.
 */
export function listRowNoteTextRule(scope = ''): string {
  const selector = Object.keys(typographyVariants)
    .map((name) => `${scope}.sw-list-row-note .sw-text-${name}`)
    .join(', ');
  return `${selector} { font-size: inherit; font-weight: inherit; letter-spacing: inherit; line-height: inherit; }`;
}

/** The header and row cells' shared columns: equal, never wider than the row. */
function columnCountRules(): string {
  return listColumnCounts
    .map((count) => equalColumnsRule(`sw-list-columns-${count}`, count))
    .join('\n');
}

/*
 * A row with a line (facts or cells) wraps it under the title and the
 * value, across the whole row, a space-1 under them. Facts sit in three
 * fixed columns whatever their count, so they line up from row to row: a
 * muted caption label over its value, the third at the column's end. Cells
 * sit in the group's columns, figures at the end (start when the column
 * says so), in tabular numerals at the label size. The header over them is
 * the table header's type, on the surface, pinned to the top of the page or
 * of the group's own scroll region with the row padding's inset, so its
 * columns are the rows' columns. A note runs across the row under all of
 * it, in the row's own text: the label size at the body weight, never
 * larger than the title, a Text inside it (such as a muted one) keeping its
 * colour and taking that type.
 *
 * The line and the note wrap to lines of their own, but the top line is
 * an unlined row's: the label starts from no width (it still grows to fill
 * the line and wraps its words), so a long detail never pushes the tag or
 * the value under the title.
 */
export function cssListLineClasses(): string {
  return `.sw-list-row-lined { flex-wrap: wrap; row-gap: var(--sw-space-1); }

.sw-list-row-lined > .sw-list-row-label { flex-basis: 0; }

.sw-list-row-facts,
.sw-list-row-cells {
  display: grid;
  flex: 1 0 100%;
  gap: var(--sw-space-2);
  min-width: 0;
}

${equalColumnsRule('sw-list-row-facts', listRowFactLimit)}

.sw-list-row-note {
  flex: 1 0 100%;
  font-size: ${label.fontSize}px;
  font-weight: ${body.fontWeight};
  letter-spacing: ${label.letterSpacing}px;
  line-height: ${label.lineHeight}px;
  min-width: 0;
  overflow-wrap: anywhere;
}

${listRowNoteTextRule()}

.sw-list-row-fact {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.sw-list-row-fact:nth-child(${listRowFactLimit}) { align-items: flex-end; text-align: end; }

.sw-list-row-fact-label {
  color: var(--sw-color-muted);
  font-size: ${caption.fontSize}px;
  line-height: ${caption.lineHeight}px;
}

.sw-list-row-fact-value,
.sw-list-row-cell {
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}

.sw-list-row-cell { text-align: end; }

.sw-list-columns-head {
  background: var(--sw-color-surface);
  border-bottom: 1px solid var(--sw-color-border);
  color: var(--sw-color-muted);
  display: grid;
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  font-weight: 600;
  gap: var(--sw-space-2);
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
  padding: var(--sw-space-2) var(--sw-space-4);
  position: sticky;
  top: 0;
  ${zIndex('stickyCell')}
}

.sw-list-group-plain .sw-list-columns-head { padding-inline: 0; }

.sw-list-column { min-width: 0; overflow-wrap: anywhere; text-align: end; }

.sw-list-columns-head .sw-list-cell-start,
.sw-list-row-cells .sw-list-cell-start { text-align: start; }

.sw-list-row-cells { font-size: ${label.fontSize}px; }

${columnCountRules()}`;
}

export function listLineClassCatalog(): string[] {
  return [
    'sw-list-row-lined',
    'sw-list-row-facts',
    'sw-list-row-fact',
    'sw-list-row-fact-label',
    'sw-list-row-fact-value',
    'sw-list-row-cells',
    'sw-list-row-cell',
    'sw-list-row-note',
    'sw-list-columns-head',
    'sw-list-column',
    'sw-list-cell-start',
    ...listColumnCounts.map((count) => `sw-list-columns-${count}`),
  ];
}
