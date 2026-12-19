import { Fragment, type ReactNode, useId } from 'react';

import { isBlankText } from '../../blank-text.js';
import {
  tableNoteClass,
  tableRowNotedClass,
} from '../../css/css-table-note.js';
import { hasSlot } from '../slot.js';
import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableRow,
  TableSelectCell,
} from '../Table.js';
import { DataTableHeader } from './DataTableHeader.js';
import {
  type DataTableBaseProps,
  type DataTableColumn,
} from './data-table-types.js';
import { type DataTableSelectionParts, rowBox } from './selection.js';

type DataTableWideProps<Row> = Pick<
  DataTableBaseProps<Row>,
  | 'aria-label'
  | 'aria-labelledby'
  | 'columns'
  | 'rowKey'
  | 'onOpen'
  | 'rowNote'
  | 'currentRowKey'
  | 'columnRules'
  | 'verticalAlign'
  | 'flush'
> & {
  rows: readonly Row[];
  /** Bounds a table with a total to this many rows; a page pins its header to the page instead. */
  maxRows?: number;
  /** Draws the total row from the columns' `total`. */
  totalRow: boolean;
  /**
   * The total's title (`totalItem`), drawn in the first total cell when the
   * first column gives no `total`, so both widths name the total alike.
   */
  totalTitle?: string;
  /** The check column's boxes (`selectionParts`); none draws no column. */
  selection?: DataTableSelectionParts<Row>;
};

/** `min` keeps a column's text on one line, so it goes on every cell; a size is the header's alone. */
function oneLine<Row>(column: DataTableColumn<Row>): 'min' | undefined {
  return column.width === 'min' ? 'min' : undefined;
}

/** No total in a column: none, or blank words; anything else draws as is. */
function noTotal(total: ReactNode): boolean {
  return total == null || (typeof total === 'string' && isBlankText(total));
}

/**
 * The wide screen's table: a header of the columns (two rows under group
 * headers) and a row per row, its first cell the row header, the whole row
 * pressing with `onOpen`, the row whose key is `currentRowKey` drawn
 * current. A row's note is a row of its own under it and starts at the
 * first column, past the check column. The total is pinned under the rows.
 * A table with a total is bounded to `maxRows`; a page pins its header to
 * the page. A selection adds the check column before the first, a chosen
 * row drawn selected (in a flush table its checked box alone, as the bar
 * needs the padding flush drops).
 */
export function DataTableWide<Row>({
  columns,
  rows,
  rowKey,
  onOpen,
  rowNote,
  currentRowKey,
  columnRules,
  verticalAlign,
  flush,
  maxRows,
  totalRow,
  totalTitle,
  selection,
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
          className={noted ? tableRowNotedClass : undefined}
          current={key === currentRowKey}
          pressable={Boolean(onOpen)}
          // A flush table's first cell (the check cell) has no start
          // padding for the selected bar, so there the box alone shows it.
          selected={flush ? undefined : selection?.isSelected(key)}
        >
          {selection ? (
            <TableSelectCell {...rowBox(selection, row, key)} />
          ) : null}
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
          <TableRow className={tableNoteClass}>
            {selection ? <TableCell /> : null}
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
      verticalAlign={verticalAlign}
      {...(maxRows === undefined
        ? { stickyHeader: 'page' as const }
        : { maxHeight: { rows: maxRows } })}
    >
      <DataTableHeader all={selection?.all} columns={columns} />
      <TableBody>{body}</TableBody>
      {totalRow ? (
        <TableFooter sticky>
          <TableRow>
            {selection ? <TableCell /> : null}
            {columns.map((column, index) => (
              <TableCell
                key={column.id}
                numeric={column.numeric}
                tone={column.totalTone}
                width={oneLine(column)}
                {...(index === 0 ? { as: 'th' as const, scope: 'row' } : {})}
              >
                {index === 0 && noTotal(column.total)
                  ? totalTitle
                  : column.total}
              </TableCell>
            ))}
          </TableRow>
        </TableFooter>
      ) : null}
    </Table>
  );
}
