/** At rest: no pointer, no focus, closed, or turned off. `:where` adds no weight. */
const atRest =
  ":where(:disabled, :not(:hover, :focus-visible, [aria-expanded='true']))";

/*
 * A quiet Select: its words and chevron with no frame at rest, the usual
 * frame with the pointer, the focus or its list open. The rule comes before
 * the invalid one and weighs the same, so an error keeps its edge. In a
 * table cell the trigger steps out by its own padding and hairline, so its
 * words start on the line of the column's header.
 */
export function cssSelectQuietClasses(): string {
  return `.sw-select-quiet .sw-select-trigger${atRest} {
  background-color: transparent;
  border-color: transparent;
}

.sw-table .sw-select-quiet {
  margin-inline-start: calc(-1px - var(--sw-select-padding-inline));
  max-width: none;
}

.sw-table .sw-select-quiet.sw-select-full {
  width: calc(100% + 1px + var(--sw-select-padding-inline));
}

.sw-select-quiet {
  --sw-select-padding-inline: var(--sw-control-md-padding-inline);
}

.sw-select-quiet.sw-select-xs {
  --sw-select-padding-inline: var(--sw-control-xs-padding-inline);
}`;
}

export function selectQuietClassCatalog(): string[] {
  return ['sw-select-quiet'];
}
