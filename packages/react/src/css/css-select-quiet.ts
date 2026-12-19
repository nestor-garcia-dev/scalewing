import { typographyVariants } from '@scalewing/tokens';

const label = typographyVariants.label;

/** At rest: no pointer, no focus, closed, or turned off. `:where` adds no weight. */
const atRest =
  ":where(:disabled, :not(:hover, :focus-visible, [aria-expanded='true']))";

const words = '.sw-select-quiet:not(.sw-select-xs)';

/*
 * A quiet Select: its words and chevron with no frame at rest, the usual
 * frame with the pointer, the focus or its list open. The rule comes before
 * the invalid one and weighs the same, so an error keeps its edge. In a
 * table cell the trigger steps out by its own padding and hairline, so its
 * words start on the line of the column's header. Its words are the label
 * type, so a name in it and the same name as `Text variant="label"` in the
 * next row are one; the figure after them keeps the trigger's type, and an
 * xs one the caption's size.
 */
export function cssSelectQuietClasses(): string {
  return `${words} .sw-select-value-label,
${words} .sw-select-value-sizer::before {
  font-size: ${label.fontSize}px;
  font-weight: ${label.fontWeight};
  letter-spacing: ${label.letterSpacing}px;
  line-height: ${label.lineHeight}px;
}

.sw-select-quiet .sw-select-trigger${atRest} {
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
