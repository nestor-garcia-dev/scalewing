/** Whether a trailing Select keeps the room of a short unit word or only its own. */
export const fieldTrailingWidths = ['unit', 'content'] as const;
export type FieldTrailingWidth = (typeof fieldTrailingWidths)[number];

export const fieldTrailingContentClass = 'sw-field-trailing-content';

export function assertFieldTrailingWidth(width: unknown): void {
  if (
    width !== undefined &&
    !(fieldTrailingWidths as readonly unknown[]).includes(width)
  )
    throw new RangeError(`Unknown Field trailingWidth: ${String(width)}`);
}

/** Room for a unit of seven characters, such as "/unidad", and the chevron. */
const unitWidth = 5.75;

/*
 * A control at the end of a Field's frame, such as a Select of the value's
 * unit. The frame is the one edge: the Select inside drops its own edge and
 * fill, is as tall as the frame, and reads in the muted colour as
 * a suffix does. One ring at a time: the trailing control's own, inside the
 * frame, while it has the focus. The Select is at least as wide as a short
 * unit word needs, the word at its start and the chevron at its end, so in a
 * column of fields the figures end on one edge whatever units each offers; a
 * longer word still widens its own. In a field with a `width` it asks for no
 * more than half of it, so an xs, sm or md one leaves its figure room.
 */
export function cssFieldTrailingClasses(): string {
  return `.sw-field-adorned:has(> .sw-field-trailing) {
  padding-inline-end: 0;
}

.sw-field-trailing {
  align-items: center;
  align-self: stretch;
  cursor: default;
  display: inline-flex;
  flex: none;
}

.sw-field-trailing .sw-select-trigger {
  background-color: transparent;
  border-color: transparent;
  color: var(--sw-color-muted);
  gap: var(--sw-space-2);
  /* Over the frame's hairlines, so the whole control height is its target. */
  margin-block: -1px;
  min-height: var(--sw-control-md-min-height);
  min-inline-size: min(${unitWidth}rem, var(--sw-field-width, ${2 * unitWidth}rem) / 2);
  padding-inline: var(--sw-space-1) var(--sw-space-3);
}

.${fieldTrailingContentClass} .sw-select-trigger { min-inline-size: 0; }

.sw-field-trailing .sw-select-trigger:focus-visible {
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}

.sw-field-adorned:has(> .sw-field-trailing :focus-visible) {
  outline: none;
}`;
}

export function fieldTrailingClassCatalog(): string[] {
  return ['sw-field-trailing', fieldTrailingContentClass];
}
