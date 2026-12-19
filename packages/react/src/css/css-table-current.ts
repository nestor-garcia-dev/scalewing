import { currentRowAccentShare, currentTint } from './current-tint.js';
import {
  cssTableCurrentBleed,
  currentBleedOverVariable,
} from './css-table-current-bleed.js';
import { tableCellTones } from './css-table-ledger.js';
import { tableNoteClass, tableRowNotedClass } from './css-table-note.js';
import { mutedReadsAsText, quietFill, quietFillOver } from './quiet-fill.js';

const row = '.sw-table-row-current';
const press = `${row}.sw-table-row-press`;
/** Its note (`DataTable rowNote`), a row of its own that reads as part of it. */
const note = `${row}.${tableRowNotedClass} + .${tableNoteClass}`;
/** Both, each with its own weight: in one `:is` the row would take the note's. */
const marked = (cells = '') =>
  `.sw-table ${row}${cells},\n.sw-table ${note}${cells}`;

export { currentRowAccentShare };

/**
 * How much of the muted colour a muted word keeps on the tint, toward the
 * text colour (4.5:1 in every theme).
 */
export const currentRowMutedShare = 0.7;

/** The tones a cell keeps a colour of its own in; `muted` has its own share. */
export const currentRowTones = tableCellTones.filter(
  (tone) => tone !== 'muted',
);

/** How much of its colour a toned cell keeps on the tint, toward the text colour. */
export const currentRowToneShare = 0.65;

const muted = `color-mix(in srgb, var(--sw-color-muted) ${currentRowMutedShare * 100}%, var(--sw-color-text))`;

function filledRules(filled: string): string {
  const cells = `.sw-table ${filled} > :is(td, th)`;
  return `${cells} {
  ${currentBleedOverVariable}: ${quietFill};
  background-image: linear-gradient(${quietFill}, ${quietFill});
}

${mutedReadsAsText([`${cells} *`])}

.sw-table ${filled} > [class*='sw-table-tone-'],
.sw-table ${filled}.sw-table-row-struck > :is(td, th) {
  color: var(--sw-color-text);
}`;
}

/*
 * A Stepper's buttons in the row: their subtle fill is the tint's own
 * lightness, so they take the quiet grey, and twice that under the pointer.
 * The greys are set on the row, where the muted colour is still the theme's:
 * darkened with the row's words, the fill would take the signs under 3:1 in
 * some dark palettes.
 */
const button = `${row} .sw-stepper-button`;

function buttonRules(): string {
  return `${button} { background: var(--sw-table-current-button); }

${button}:hover:not(:disabled) { background: var(--sw-table-current-button-over); }`;
}

/*
 * The current row: a quiet accent tint on every cell, so it runs edge to
 * edge, its note's row included, and past a flush table's edges
 * (`css-table-current-bleed.ts`). Muted words in it (a muted cell's, the
 * muted parts inside its cells, a struck row's) and toned cells move toward
 * the text colour. A pressable one hovered, held or focused lays the quiet
 * fill over the tint, on the row that is pressed and not on its note;
 * on both, only the text colour keeps 4.5:1 in every palette, so muted,
 * struck and toned cells read as text. Forced colours drop fills, so the
 * row is outlined in the system highlight.
 */
export function cssTableCurrentClasses(): string {
  const tones = currentRowTones
    .map(
      (tone) => `.sw-table ${row} > .sw-table-tone-${tone} {
  color: color-mix(in srgb, var(--sw-color-${tone}) ${currentRowToneShare * 100}%, var(--sw-color-text));
}`,
    )
    .join('\n\n');
  return `${marked()} {
  --sw-table-current-muted: ${muted};
  --sw-table-current-button: ${quietFill};
  --sw-table-current-button-over: ${quietFillOver(quietFill)};
}

${marked(' > :is(td, th)')} {
  background: ${currentTint};
}

${marked(' > :is(td, th) *')} {
  --sw-color-muted: var(--sw-table-current-muted);
}

${tones}

.sw-table ${row} > .sw-table-tone-muted,
.sw-table ${row}.sw-table-row-struck > :is(td, th) {
  color: var(--sw-table-current-muted);
}

@media (hover: hover) {
${filledRules(`${press}:hover`)}
}

${filledRules(`${press}:is(:active, :has(:focus-visible))`)}

${cssTableCurrentBleed(row, note)}

${buttonRules()}

@media (forced-colors: active) {
  ${row} {
    outline: var(--sw-focus-ring-width) solid Highlight;
    outline-offset: calc(-1 * var(--sw-focus-ring-width));
  }
}`;
}

export function tableCurrentClassCatalog(): string[] {
  return ['sw-table-row-current'];
}
