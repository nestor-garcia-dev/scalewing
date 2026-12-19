/*
 * A control at the end of a Field's frame, such as a Select of the value's
 * unit. The frame is the one edge: the Select inside drops its own edge and
 * fill, is as tall as the frame, and reads in the muted colour as
 * a suffix does. One ring at a time: the trailing control's own, inside the
 * frame, while it has the focus.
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
  padding-inline: var(--sw-space-1) var(--sw-space-3);
}

.sw-field-trailing .sw-select-trigger:focus-visible {
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}

.sw-field-adorned:has(> .sw-field-trailing :focus-visible) {
  outline: none;
}`;
}

export function fieldTrailingClassCatalog(): string[] {
  return ['sw-field-trailing'];
}
