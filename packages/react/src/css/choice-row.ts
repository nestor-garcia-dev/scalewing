import { compactControlScale } from '@scalewing/tokens';

import { currentTint } from './current-tint.js';
import { mutedReadsAsText } from './quiet-fill.js';

/**
 * How tall a RadioGroup's or a Checkbox's row is: `comfortable` (the
 * default) is the md control height; `compact` (opt-in, on a fine pointer
 * only) is the compact scale's md height, 36 px, for a list of options in
 * a sheet.
 */
export const choiceDensities = ['comfortable', 'compact'] as const;

export type ChoiceDensity = (typeof choiceDensities)[number];

export function assertChoiceDensity(
  component: string,
  density: unknown,
): asserts density is ChoiceDensity {
  if (!(choiceDensities as readonly unknown[]).includes(density))
    throw new RangeError(`Unknown ${component} density: ${String(density)}`);
}

/**
 * A choice row's least height: the md control height unless a compact
 * group or checkbox restates the private variable.
 */
export const choiceRowMinHeight =
  'var(--sw-choice-row-min-height, var(--sw-control-md-min-height))';

/*
 * Keyboard focus on a choice row is the current tint behind the control
 * and its words, with a bar in the accent, the focus ring's width, down
 * its start edge. No ring: a ring round a row reads as a box drawn on the
 * sheet every time one opens with the focus on its chosen option. The
 * tint alone would not be a focus mark (1.24:1 against the surface at
 * most, and WCAG 1.4.11 asks 3:1 of a focus indicator); the bar is the
 * mark that passes (the accent is 4.24:1 or more against the surface and
 * 3.76:1 or more against the tint, in every palette), and the tint says
 * which words it belongs to. The chosen state stays the filled mark alone.
 *
 * Both are one `::before` behind the row's content, a step past the row's
 * sides, so nothing moves and the words keep clear of the tint's edge.
 * Muted words in the row (an option's description) fall under 4.5:1 on
 * the tint in some palettes, so while it shows they read as text.
 * The bar is a border, which forced colours keep (in Highlight). The step
 * past the sides needs that much room at the row's start, which a Card's,
 * a Dialog's or a cell's padding gives (the ring before it stood outside
 * the row by its offset in the same way).
 */
export function choiceRowFocusRules(row: string, input: string): string {
  const focused = `${row}:has(${input}:focus-visible)`;
  return `${row} {
  isolation: isolate;
  position: relative;
}

${focused}::before {
  background: ${currentTint};
  border-inline-start: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  border-radius: var(--sw-radius-sm);
  box-sizing: border-box;
  content: '';
  inset-block: 0;
  inset-inline: calc(-1 * var(--sw-space-2));
  pointer-events: none;
  position: absolute;
  z-index: -1;
}

${mutedReadsAsText([`${focused} *`])}

@media (forced-colors: active) {
  ${focused}::before { border-inline-start-color: Highlight; }
}`;
}

/*
 * A choice that is its own bordered box (a tile Checkbox, a box whose
 * label is hidden) has no row to tint: it takes the ring every other
 * control takes.
 */
export function choiceRingFocusRules(focused: string): string {
  return `${focused} {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: var(--sw-focus-ring-offset);
}`;
}

export const radioGroupCompactClass = 'sw-radio-group-compact';
export const checkboxCompactClass = 'sw-checkbox-compact';

/** The classes a compact RadioGroup and a compact Checkbox carry. */
export const compactChoiceClasses = [
  radioGroupCompactClass,
  checkboxCompactClass,
] as const;

/*
 * The compact rows. It is emitted inside the density block's one
 * fine-pointer query (`css-density.ts`), so a touch screen keeps the 44 px
 * target, as with `ThemeProvider density="compact"`, whose own md height
 * the rows already follow.
 */
export function compactChoiceRowRule(): string {
  const scope = compactChoiceClasses.map((name) => `.${name}`).join(', ');
  return `${scope} { --sw-choice-row-min-height: ${compactControlScale.md.minHeight}px; }`;
}
