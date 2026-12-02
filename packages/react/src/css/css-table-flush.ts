/*
 * A flush table (`Table flush`) sits inside a Card's padding: the first
 * cell of every row loses its inline-start padding and the last its
 * inline-end padding, so the columns share the card title's edges. Rows
 * keep their own block padding and hairlines. A selected row's accent bar
 * is drawn in the first cell's padding, which a flush table has not, so do
 * not pair it with selected rows.
 *
 * A flush table must fit its card, so its text never forces the table
 * wider: a text cell wraps even in a `min` column (which elsewhere keeps
 * its text on one line at the least width), and such a column shares the
 * room like any other. Figures wrap or keep one line as in any table.
 * A sortable header's button reaches a step into its cell's padding for
 * its focus ring; at a flush edge there is no padding, so there it keeps
 * to the cell, or it would widen the table past its card. Its edge then
 * meets the scroll region's, which would clip a ring drawn outside it, so
 * there the ring is drawn inside the button and stays inside the table.
 */
export function cssTableFlushClasses(): string {
  return `.sw-table-flush :is(th, td):first-child {
  padding-inline-start: 0;
}

.sw-table-flush :is(th, td):last-child {
  padding-inline-end: 0;
}

.sw-table-flush .sw-table-col-min:not(.sw-table-numeric) {
  white-space: normal;
  width: auto;
}

.sw-table-flush th:first-child .sw-table-sort {
  margin-inline-start: 0;
  padding-inline-start: 0;
}

.sw-table-flush th:last-child .sw-table-sort {
  margin-inline-end: 0;
  padding-inline-end: 0;
}

.sw-table-flush :is(th:first-child, th:last-child) .sw-table-sort:focus-visible {
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}`;
}

/*
 * Group headers: a header cell over several columns
 * (`TableCell as="th" scope="colgroup" colSpan={n}`) is centred over them,
 * and the hairline under it spans only them. A header beside the group
 * that spans both header rows (`rowSpan={2}`) sits on the lower row's line,
 * with its column's names.
 */
export function cssTableGroupHeaderClasses(): string {
  return `.sw-table th[scope='colgroup'] {
  text-align: center;
}

.sw-table thead th[rowspan] {
  vertical-align: bottom;
}`;
}

export function tableFlushClassCatalog(): string[] {
  return ['sw-table-flush'];
}
