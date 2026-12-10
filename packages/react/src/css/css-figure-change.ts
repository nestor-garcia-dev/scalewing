import { typographyVariants } from '@scalewing/tokens';

import { currentRowToneShare } from './css-table-current.js';

const caption = typographyVariants.caption;

/**
 * How a before-and-after figure is drawn: `arrow`, the old figure, an
 * arrow and the new one ("14.40 → 13.20", in a table cell); `was`, a line
 * under a field that holds the new figure ("↑ was 18.00"); `struck`, the
 * old figure struck through before the new one in bold.
 */
export const figureChangeVariants = ['arrow', 'was', 'struck'] as const;
export type FigureChangeVariant = (typeof figureChangeVariants)[number];

/** Which way the figure moved: up is amber (warning), down green (success). */
export const figureChangeDirections = ['up', 'down'] as const;
export type FigureChangeDirection = (typeof figureChangeDirections)[number];

/** The tone a direction is drawn in. */
export const figureChangeDirectionTones = {
  up: 'warning',
  down: 'success',
} as const satisfies Record<FigureChangeDirection, string>;

export const figureChangeClass = 'sw-figure-change';

export function figureChangeVariantClass(variant: FigureChangeVariant): string {
  return `${figureChangeClass}-${variant}`;
}

export function figureChangeDirectionClass(
  direction: FigureChangeDirection,
): string {
  return `${figureChangeClass}-${direction}`;
}

function directionRules(): string {
  return figureChangeDirections
    .map((direction) => {
      const tone = `var(--sw-color-${figureChangeDirectionTones[direction]})`;
      const root = `.${figureChangeDirectionClass(direction)}`;
      return `${root} .sw-figure-change-to,
${root}.${figureChangeVariantClass('was')} {
  color: ${tone};
}`;
    })
    .join('\n\n');
}

/** A toned part of a change in one direction: the new figure, or the was line. */
function tonedParts(direction: FigureChangeDirection): string {
  const root = `.${figureChangeDirectionClass(direction)}`;
  return `${root} .sw-figure-change-to, ${root}.${figureChangeVariantClass('was')}`;
}

/*
 * In a table's current row the tones move toward the text colour, as a
 * toned cell does, and on a pressable row's quiet fill they read as text.
 * A struck row mutes them with the rest of the row.
 */
function tableRowRules(): string {
  const current = figureChangeDirections
    .map(
      (
        direction,
      ) => `.sw-table .sw-table-row-current :is(${tonedParts(direction)}) {
  color: color-mix(in srgb, var(--sw-color-${figureChangeDirectionTones[direction]}) ${currentRowToneShare * 100}%, var(--sw-color-text));
}`,
    )
    .join('\n\n');
  const toned = figureChangeDirections.map(tonedParts).join(', ');
  const press = '.sw-table .sw-table-row-press';
  return `${current}

@media (hover: hover) {
  ${press}:hover :is(${toned}) { color: var(--sw-color-text); }
}

${press}:is(:active, :has(:focus-visible)) :is(${toned}) {
  color: var(--sw-color-text);
}

.sw-table .sw-table-row-struck :is(${toned}) {
  color: var(--sw-color-muted);
}`;
}

/*
 * One before-and-after figure, inline, so it sits in a table cell (a
 * numeric one ends it on the column's edge), a product's own cell or under a
 * field, on one line in tabular figures.
 *
 * arrow: the old figure muted, a muted arrow, the new figure at weight
 * 600, in the direction's tone when it has one. The arrow points to the
 * new figure, mirrored right to left. was: one caption line in the
 * direction's tone (muted with none): an up or down arrow, the consumer's
 * word and the old figure. struck: the old figure muted and struck
 * through (an `s`, a figure no longer right), then the new one at weight
 * 600, in the direction's tone when it has one.
 *
 * The parts are apart by spaces, so the figures are read and copied as
 * two. Every arrow is decorative: the direction is the consumer's words for
 * assistive technology, the arrow for the eye and the tone beside both,
 * never the colour alone. Forced colours drop the tones; the arrows and
 * the strike stay.
 */
export function cssFigureChangeClasses(): string {
  const root = `.${figureChangeClass}`;
  return `${root} {
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

${root} .sw-figure-change-from {
  color: var(--sw-color-muted);
  font-weight: 400;
}

${root} .sw-figure-change-to {
  font-weight: 600;
}

.sw-figure-change-sign {
  color: var(--sw-color-muted);
  display: inline-block;
}

[dir='rtl'] .${figureChangeVariantClass('arrow')} .sw-figure-change-sign {
  transform: scaleX(-1);
}

.${figureChangeVariantClass('struck')} .sw-figure-change-from {
  text-decoration: line-through;
}

.${figureChangeVariantClass('was')} {
  color: var(--sw-color-muted);
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
}

.${figureChangeVariantClass('was')} .sw-figure-change-from {
  color: inherit;
}

.${figureChangeVariantClass('was')} .sw-figure-change-sign {
  color: inherit;
}

${directionRules()}

${tableRowRules()}`;
}

export function figureChangeClassCatalog(): string[] {
  return [
    figureChangeClass,
    ...figureChangeVariants.map(figureChangeVariantClass),
    ...figureChangeDirections.map(figureChangeDirectionClass),
    'sw-figure-change-from',
    'sw-figure-change-to',
    'sw-figure-change-sign',
  ];
}
