/** The most labelled facts one row shows; more belong on the row's own page. */
export const listRowFactLimit = 3;

/** The column counts a ListGroup's `columns` may have. */
export const listColumnCounts = [2, 3, 4, 5, 6, 7, 8] as const;
export type ListColumnCount = (typeof listColumnCounts)[number];
