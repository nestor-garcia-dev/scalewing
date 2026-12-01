import { type AccessibleName } from '../../accessible-name.js';
import {
  type DataTablePagedProps,
  type DataTableProps,
} from './data-table-types.js';

/** The table's name, given one way, as `Pagination` and the list take it. */
export function nameOf<Row>(props: DataTableProps<Row>): AccessibleName {
  return props['aria-labelledby'] === undefined
    ? { 'aria-label': props['aria-label']! }
    : { 'aria-labelledby': props['aria-labelledby'] };
}

/** What both widths draw the rows from; each side adds its own. */
export function rowParts<Row>(props: DataTableProps<Row>) {
  return {
    ...nameOf(props),
    columns: props.columns,
    rowKey: props.rowKey,
    onOpen: props.onOpen,
    rowNote: props.rowNote,
  };
}

/** The wide table's flush: `flush` when given, else `inCard` (as in 1.78.0). */
export function wideFlush<Row>(
  props: DataTableProps<Row>,
): boolean | undefined {
  return props.flush ?? props.inCard;
}

export function isPaged<Row>(
  props: DataTableProps<Row>,
): props is DataTablePagedProps<Row> {
  return props.pages !== undefined;
}
