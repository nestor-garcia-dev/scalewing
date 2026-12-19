/** The row that has a note under it, and the note's own row. */
export const tableRowNotedClass = 'sw-table-row-noted';
export const tableNoteClass = 'sw-table-note';

/*
 * A row's note (`DataTable rowNote`): the noted row drops the hairline
 * under its cells, and the note's own row starts with no block padding
 * above, so the row and its line read as one row under one hairline. The
 * note is one cell across every column; a selection puts an empty check
 * cell before it. The note keeps the cell's inline padding (none
 * at the edges of a flush table) and its words the body text.
 */
export function cssTableNoteClasses(): string {
  return `.sw-table .${tableRowNotedClass} > :is(th, td) {
  border-bottom: 0;
}

.sw-table .${tableNoteClass} > td {
  padding-block-start: 0;
}`;
}

export function tableNoteClassCatalog(): string[] {
  return [tableRowNotedClass, tableNoteClass];
}
