import { assertListColumns, listRowFactLimit } from '../../list-line.js';
import { type DataTableColumn } from './data-table-types.js';
import { phoneCellColumns, phoneColumns } from './phone-line.js';

/**
 * Refuses columns a phone cannot draw: an unknown `phone`, facts and cells
 * marked in one table, more fact columns than a row shows, and cell
 * columns a ListGroup header cannot hold.
 */
export function assertDataTableColumns<Row>(
  columns: readonly DataTableColumn<Row>[],
): void {
  for (const column of columns)
    if (
      column.phone !== undefined &&
      column.phone !== 'fact' &&
      column.phone !== 'cell'
    )
      throw new RangeError(
        `Unknown DataTable column phone: ${String(column.phone)}`,
      );
  const facts = phoneColumns(columns, 'fact').length;
  const cells = phoneCellColumns(columns);
  if (facts > 0 && cells !== undefined)
    throw new RangeError('A DataTable marks phone facts or cells, not both');
  if (facts > listRowFactLimit)
    throw new RangeError(
      `A DataTable marks at most ${listRowFactLimit} phone fact columns; received ${facts}`,
    );
  if (cells !== undefined) assertListColumns(cells);
}
