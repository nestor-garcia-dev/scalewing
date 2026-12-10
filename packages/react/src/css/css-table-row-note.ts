import { typographyVariants } from '@scalewing/tokens';

import { currentRowToneShare } from './css-table-current.js';
import { tableCellPadding } from './css-table-metrics.js';

const data = typographyVariants.data;

/**
 * The tones of a row's note (`TableRow noteTone`): `success` for good news
 * such as a deal and its saving, `warning` for something to look at,
 * `muted` (the default) for a quiet fact.
 */
export const tableRowNoteTones = ['muted', 'success', 'warning'] as const;
export type TableRowNoteTone = (typeof tableRowNoteTones)[number];

export function assertTableRowNoteTone(tone: unknown): void {
  if (!tableRowNoteTones.includes(tone as TableRowNoteTone))
    throw new RangeError(`Unknown TableRow noteTone: ${String(tone)}`);
}

export const tableRowNoteClass = 'sw-table-row-note';
export const tableCellNestedClass = 'sw-table-cell-nested';

/** The note's class in a tone. */
export function tableRowNoteToneClass(tone: TableRowNoteTone): string {
  return `${tableRowNoteClass}-${tone}`;
}

/** How far a nested row's first cell sits in from its column's edge. */
const nestIndent = 'var(--sw-space-5)';

function toneRules(): string {
  return tableRowNoteTones
    .map(
      (tone) => `.${tableRowNoteToneClass(tone)} {
  color: var(--sw-color-${tone});
}`,
    )
    .join('\n\n');
}

/** Toned notes on the current row's tint, moved toward the text colour. */
function currentToneRules(): string {
  return tableRowNoteTones
    .filter((tone) => tone !== 'muted')
    .map(
      (
        tone,
      ) => `.sw-table .sw-table-row-current .${tableRowNoteToneClass(tone)} {
  color: color-mix(in srgb, var(--sw-color-${tone}) ${currentRowToneShare * 100}%, var(--sw-color-text));
}`,
    )
    .join('\n\n');
}

/*
 * A row's note: one quiet line under the first cell's own content, inside
 * that cell, so it is part of the row (a press, a choice or a removal
 * takes the row with its note) and is read with the cell. The data type
 * (13 px at weight 500, tabular figures) in its tone; the words carry the
 * meaning, never the colour alone.
 *
 * On the current row's tint a toned note moves toward the text colour as
 * a toned cell does; on a pressable row's quiet fill it reads as text. A
 * muted note reads the muted token, which those rows already darken. A
 * struck row's note is muted and struck with the row.
 */
function noteRules(): string {
  const toned = tableRowNoteTones
    .filter((tone) => tone !== 'muted')
    .map((tone) => `.${tableRowNoteToneClass(tone)}`)
    .join(', ');
  const press = '.sw-table .sw-table-row-press';
  return `.${tableRowNoteClass} {
  display: block;
  font-family: var(--sw-font-sans);
  font-size: ${data.fontSize}px;
  font-variant-numeric: tabular-nums;
  font-weight: ${data.fontWeight};
  letter-spacing: ${data.letterSpacing}px;
  line-height: ${data.lineHeight}px;
}

${toneRules()}

${currentToneRules()}

@media (hover: hover) {
  ${press}:hover :is(${toned}) { color: var(--sw-color-text); }
}

${press}:is(:active, :has(:focus-visible)) :is(${toned}) {
  color: var(--sw-color-text);
}

.sw-table .sw-table-row-struck .${tableRowNoteClass} {
  color: var(--sw-color-muted);
}`;
}

/*
 * A nested row belongs to the row above, such as a coupon under its line:
 * its first content cell sits a space-5 step further in than the column's
 * edge, in every density and in a flush table. Nothing else changes, so it
 * is chosen, pressed and removed as any row is.
 */
function nestedRules(): string {
  const { comfortable, compact } = tableCellPadding;
  // Only the row's first such cell, should a first child draw several
  // (`table/first-cell.tsx` draws the note in the first only, in React).
  const cell = `.${tableCellNestedClass}:not(.${tableCellNestedClass} ~ .${tableCellNestedClass})`;
  return `.sw-table ${cell} {
  padding-inline-start: calc(${comfortable.inline} + ${nestIndent});
}

.sw-table-compact ${cell} {
  padding-inline-start: calc(${compact.inline} + ${nestIndent});
}

.sw-table-flush ${cell}:first-child {
  padding-inline-start: ${nestIndent};
}`;
}

export function cssTableRowNoteClasses(): string {
  return `${noteRules()}

${nestedRules()}`;
}

export function tableRowNoteClassCatalog(): string[] {
  return [
    tableRowNoteClass,
    ...tableRowNoteTones.map(tableRowNoteToneClass),
    tableCellNestedClass,
  ];
}
