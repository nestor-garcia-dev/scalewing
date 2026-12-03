import { tableCellTones } from './css-table-ledger.js';
import { mutedReadsAsText, quietFill } from './quiet-fill.js';

const row = '.sw-table-row-current';
const press = `${row}.sw-table-row-press`;

/**
 * How much of the accent the current row's tint mixes into the surface.
 * Not the accent tint (`accentSubtle`), which some palettes thin to nothing
 * to keep accent words readable on it; the row's words are not accent.
 */
export const currentRowAccentShare = 0.08;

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

const tint = `color-mix(in srgb, var(--sw-color-accent) ${currentRowAccentShare * 100}%, var(--sw-color-surface))`;
const muted = `color-mix(in srgb, var(--sw-color-muted) ${currentRowMutedShare * 100}%, var(--sw-color-text))`;

function filledRules(filled: string): string {
  const cells = `.sw-table ${filled} > :is(td, th)`;
  return `${cells} {
  background-image: linear-gradient(${quietFill}, ${quietFill});
}

${mutedReadsAsText([`${cells} *`])}

.sw-table ${filled} > [class*='sw-table-tone-'],
.sw-table ${filled}.sw-table-row-struck > :is(td, th) {
  color: var(--sw-color-text);
}`;
}

/*
 * The current row: a quiet accent tint on every cell, so it runs edge to
 * edge. Muted words in it (a muted cell's, the muted parts inside its
 * cells, a struck row's) and toned cells move toward the text colour. A
 * pressable one hovered, held or focused lays the quiet fill over the tint;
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
  return `.sw-table ${row} {
  --sw-table-current-muted: ${muted};
}

.sw-table ${row} > :is(td, th) {
  background: ${tint};
}

.sw-table ${row} > :is(td, th) * {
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
