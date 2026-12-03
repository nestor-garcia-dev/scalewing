export const tableHiddenHeadingClass = 'sw-table-heading-hidden';

const hidden = `.${tableHiddenHeadingClass}`;
/* A header row in which every heading is hidden. */
const row = `.sw-table > thead > tr:not(:has(> :not(${hidden})))`;

/*
 * A column heading that is read but not drawn (`TableCell
 * labelVisuallyHidden`): its words are visually hidden inside the cell,
 * which keeps its place and its width. A row of only hidden headings takes
 * no room: no padding and no rule. Pinned, it still casts the scroll
 * shade from there.
 */
export function cssTableHiddenHeadingClasses(): string {
  return `${row} > th {
  border-bottom: 0;
  padding-block: 0;
}

${row} > th::before,
.sw-table-bounded.sw-scroll-more-top > .sw-table-sticky${row} > th::before {
  border-width: 0;
}

.sw-table-bounded:has(> ${row}) {
  --sw-table-head-block: 0px;
}`;
}

export function tableHiddenHeadingClassCatalog(): string[] {
  return [tableHiddenHeadingClass];
}
