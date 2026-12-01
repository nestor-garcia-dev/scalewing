import { Fragment, type ReactNode, useId } from 'react';

import { hasSlot } from '../slot.js';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHeader,
  TableRow,
} from '../Table.js';
import {
  type DataTableBaseProps,
  type DataTableColumn,
} from './data-table-types.js';

type DataTableWideProps<Row> = Pick<
  DataTableBaseProps<Row>,
  | 'aria-label'
  | 'aria-labelledby'
  | 'columns'
  | 'rowKey'
  | 'onOpen'
  | 'rowNote'
  | 'columnRules'
  | 'flush'
> & {
  rows: readonly Row[];
  /** Bounds a table with a total to this many rows; a page pins its header to the page instead. */
  maxRows?: number;
  /** Draws the total row from the columns' `total`. */
  totalRow: boolean;
};

/** `min` keeps a column's text on one line, so it goes on every cell; a size is the header's alone. */
function oneLine<Row>(column: DataTableColumn<Row>): 'min' | undefined {
  return column.width === 'min' ? 'min' : undefined;
}

function HeaderCell<Row>({ column }: { column: DataTableColumn<Row> }) {
  const shared = {
    as: 'th' as const,
    scope: 'col',
    numeric: column.numeric,
    width: column.width,
  };
  if (column.onSort)
    return (
      <TableCell {...shared} onSort={column.onSort} sort={column.sort}>
        {column.header}
      </TableCell>
    );
  return (
    <TableCell {...shared}>
      {column.headerHidden ? (
        <span className="sw-sr-only">{column.header}</span>
      ) : (
        column.header
      )}
    </TableCell>
  );
}

/**
 * The wide screen's table: a header of the columns, a row per row (its
 * first cell the row header, the whole row pressing with `onOpen`), a
 * row's note on a row of its own under it, and the total pinned under the
 * rows. A table with a total is bounded to `maxRows`; a page pins its
 * header to the page.
 */
export function DataTableWide<Row>({
  columns,
  rows,
  rowKey,
  onOpen,
  rowNote,
  columnRules,
  flush,
  maxRows,
  totalRow,
  'aria-label': label,
  'aria-labelledby': labelledBy,
}: DataTableWideProps<Row>) {
  const noteId = useId();
  const body = rows.map((row, place) => {
    const key = rowKey(row, place);
    const note: ReactNode = rowNote?.(row);
    const noted = hasSlot(note);
    const id = `${noteId}-${place}`;
    return (
      <Fragment key={key}>
        <TableRow
          aria-describedby={noted ? id : undefined}
          className={noted ? 'sw-table-row-noted' : undefined}
          pressable={Boolean(onOpen)}
        >
          {columns.map((column, index) => (
            <TableCell
              key={column.id}
              numeric={column.numeric}
              tone={column.tone?.(row)}
              width={oneLine(column)}
              {...(index === 0
                ? {
                    as: 'th' as const,
                    scope: 'row',
                    onPress: onOpen ? () => onOpen(row) : undefined,
                  }
                : {})}
            >
              {column.cell(row)}
            </TableCell>
          ))}
        </TableRow>
        {noted ? (
          <TableRow className="sw-table-note">
            <TableCell colSpan={columns.length} id={id}>
              {note}
            </TableCell>
          </TableRow>
        ) : null}
      </Fragment>
    );
  });
  return (
    <Table
      aria-label={label}
      aria-labelledby={labelledBy}
      columnRules={columnRules}
      flush={flush}
      {...(maxRows === undefined
        ? { stickyHeader: 'page' as const }
        : { maxHeight: { rows: maxRows } })}
    >
      <TableHeader>
        <TableRow>
          {columns.map((column) => (
            <HeaderCell column={column} key={column.id} />
          ))}
        </TableRow>
      </TableHeader>
      <TableBody>{body}</TableBody>
      {totalRow ? (
        <TableFooter sticky>
          <TableRow>
            {columns.map((column, index) => (
              <TableCell
                key={column.id}
                numeric={column.numeric}
                tone={column.totalTone}
                width={oneLine(column)}
                {...(index === 0 ? { as: 'th' as const, scope: 'row' } : {})}
              >
                {column.total}
              </TableCell>
            ))}
          </TableRow>
        </TableFooter>
      ) : null}
    </Table>
  );
}
