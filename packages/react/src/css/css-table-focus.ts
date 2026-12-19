/*
 * A table's region clips at its own edges, and a control in the first or
 * the last column may end right on them, where a ring drawn outside it is
 * cut. So in a table a field's and a stepper's focus ring is drawn just
 * inside the control's edge, in every column alike.
 */
export function cssTableFocusClasses(): string {
  return `[data-theme] .sw-table :is(.sw-field > :is(input, select, textarea), input.sw-stepper-input):focus-visible,
.sw-table :is(.sw-field-adorned, .sw-stepper-count):focus-within {
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}`;
}
