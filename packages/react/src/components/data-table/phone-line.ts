import { type ReactNode } from 'react';

import { isBlankText } from '../../blank-text.js';
import {
  type ListGroupColumn,
  type ListRowCell,
  type ListRowFact,
} from '../../list-line.js';
import {
  type DataTableColumn,
  type DataTableListRow,
  type DataTablePhoneShape,
} from './data-table-types.js';

/** The columns a phone shows, as `fact` or `cell`. */
export function phoneColumns<Row>(
  columns: readonly DataTableColumn<Row>[],
  shape: DataTablePhoneShape,
): DataTableColumn<Row>[] {
  return columns.filter((column) => column.phone === shape);
}

/** The pinned header of a phone's list from its `cell` columns; none without them. */
export function phoneCellColumns<Row>(
  columns: readonly DataTableColumn<Row>[],
): ListGroupColumn[] | undefined {
  const cells = phoneColumns(columns, 'cell');
  if (cells.length === 0) return undefined;
  return cells.map((column) => ({
    label: column.header,
    align: column.numeric ? 'end' : 'start',
  }));
}

/** A column's cell and tone for one row, or for the total row. */
type PhoneValue<Row> = (column: DataTableColumn<Row>) => {
  value: ReactNode;
  tone: ListRowFact['tone'];
};

/**
 * A phone column's words: text, or nothing (`null` or `undefined`, such as
 * a missing total), which reads as blank. Anything else is refused.
 */
function phoneText<Row>(
  column: DataTableColumn<Row>,
  value: ReactNode,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value === 'string') return value;
  throw new RangeError(
    `A DataTable phone column's cell and total must be text: ${column.id}`,
  );
}

/**
 * A phone row's line from the marked columns: facts (a blank one left out,
 * none at all when every one is blank) or cells (a blank one, or a missing
 * total, an empty cell); without marked columns, the facts the row gives
 * itself. A row's own facts beside marked columns are refused.
 */
export function phoneLine<Row>(
  columns: readonly DataTableColumn<Row>[],
  item: DataTableListRow,
  valueOf: PhoneValue<Row>,
): { facts?: readonly ListRowFact[]; cells?: readonly ListRowCell[] } {
  const factColumns = phoneColumns(columns, 'fact');
  const cellColumns = phoneColumns(columns, 'cell');
  const marked = factColumns.length > 0 || cellColumns.length > 0;
  if (marked && item.facts !== undefined)
    throw new RangeError(
      'A DataTable row gives its own facts only when no column is marked phone',
    );
  if (factColumns.length > 0) {
    const facts = factColumns.flatMap((column) => {
      const { value, tone } = valueOf(column);
      const text = phoneText(column, value);
      return text === undefined || isBlankText(text)
        ? []
        : [{ label: column.header, value: text, tone }];
    });
    return facts.length === 0 ? {} : { facts };
  }
  if (cellColumns.length > 0)
    return {
      cells: cellColumns.map((column) => {
        const { value, tone } = valueOf(column);
        // A blank cell or a missing total is an empty cell in its column.
        return { value: phoneText(column, value) ?? '', tone };
      }),
    };
  return item.facts === undefined ? {} : { facts: item.facts };
}
