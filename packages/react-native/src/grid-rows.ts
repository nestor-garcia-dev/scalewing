/**
 * Items in rows of `columns`; the last row may be short. Shared by the
 * private grids (select pills, item cells).
 */
export function gridRows<T>(items: readonly T[], columns: number): T[][] {
  const rows: T[][] = [];
  for (let start = 0; start < items.length; start += columns) {
    rows.push(items.slice(start, start + columns));
  }
  return rows;
}
