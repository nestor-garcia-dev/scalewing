import { pressedRingGap, pressedRingWidth } from './css-button.js';

const pressed = `:where(.sw-table) .sw-button[aria-pressed='true']`;
const ring = pressedRingWidth - pressedRingGap;

/*
 * A table's region clips at its own edges, and a control in the first or
 * the last column may end right on them, where a ring drawn outside it is
 * cut. So in a table a field's and a stepper's focus ring is drawn just
 * inside the control's edge, in every column alike. So is a pressed
 * button's ring, which is also then not a focus ring's shape; `:where`
 * leaves a button group's own pressed look to its own rules.
 */
export function cssTableFocusClasses(): string {
  return `[data-theme] .sw-table :is(.sw-field > :is(input, select, textarea), input.sw-stepper-input):focus-visible,
.sw-table :is(.sw-field-adorned, .sw-stepper-count):focus-within {
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}

${pressed} { box-shadow: inset 0 0 0 ${ring}px var(--sw-color-accent); }

${pressed}:focus-visible { outline-offset: var(--sw-focus-ring-offset); }

@media (forced-colors: active) {
  ${pressed}::after { inset: -1px; }
}`;
}
