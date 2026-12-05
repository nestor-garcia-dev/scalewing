import { compactControlScale } from '@scalewing/tokens';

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
 * Keyboard focus on a choice is one ring round its whole row, the control
 * and its words together, never a ring round the dot or the box: a ring
 * there doubles the mark's own edge and reads as a third state beside
 * chosen and not chosen (a sheet that opens with focus on the chosen
 * option, say). The chosen state stays the filled mark alone. The row
 * states its own corner radius, which the ring follows.
 */
export function choiceRowFocusRules(row: string, input: string): string {
  return `${row}:has(${input}:focus-visible) {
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
