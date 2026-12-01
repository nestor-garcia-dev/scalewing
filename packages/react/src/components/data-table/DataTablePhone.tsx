import { type ReactNode } from 'react';

import { ListGroup } from '../ListGroup.js';
import { ListRow } from '../ListRow.js';
import {
  type DataTableBaseProps,
  type DataTableListRow,
} from './data-table-types.js';
import { phoneCellColumns, phoneLine } from './phone-line.js';

type DataTablePhoneProps<Row> = Pick<
  DataTableBaseProps<Row>,
  | 'aria-label'
  | 'aria-labelledby'
  | 'columns'
  | 'rowKey'
  | 'listRow'
  | 'onOpen'
  | 'rowNote'
  | 'inCard'
> & {
  rows: readonly Row[];
  /** Bounds the list to this many rows (a table with a total). */
  maxRows?: number;
  /** The total row, pinned under the list. */
  total?: DataTableListRow;
};

/**
 * A phone's list: a `ListRow` per row with the marked columns as its facts
 * or cells (under a pinned header of the cell columns) and its note, and
 * the total pinned under the rows with the columns' totals.
 */
export function DataTablePhone<Row>({
  columns,
  rows,
  rowKey,
  listRow,
  onOpen,
  rowNote,
  inCard,
  maxRows,
  total,
  ...name
}: DataTablePhoneProps<Row>) {
  const item = (row: Row, key: string): ReactNode => {
    const { onPress, ...words } = listRow(row);
    return (
      <ListRow
        key={key}
        {...words}
        {...phoneLine(columns, words, (column) => ({
          value: column.cell(row),
          tone: column.tone?.(row),
        }))}
        note={rowNote?.(row)}
        onPress={onOpen ? () => onOpen(row) : onPress}
      />
    );
  };
  return (
    <ListGroup
      {...name}
      columns={phoneCellColumns(columns)}
      footer={
        total ? (
          <ListRow
            {...total}
            {...phoneLine(columns, total, (column) => ({
              value: column.total,
              tone: column.totalTone,
            }))}
          />
        ) : undefined
      }
      maxHeight={maxRows === undefined ? undefined : { rows: maxRows }}
      variant={inCard ? 'plain' : 'panel'}
    >
      {rows.map((row, index) => item(row, rowKey(row, index)))}
    </ListGroup>
  );
}
