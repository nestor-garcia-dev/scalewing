import { type AccessibleName } from '../../accessible-name.js';
import {
  type DataTablePagedProps,
  type DataTableProps,
} from './data-table-types.js';
import {
  type DataTableSelectionParts,
  pagedSelectionKeys,
  selectionParts,
} from './selection.js';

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

/** The selection's parts over every key the list holds, or none. */
export function selectionOf<Row>(
  props: DataTableProps<Row>,
): DataTableSelectionParts<Row> | undefined {
  const { selection } = props;
  if (selection === undefined) return undefined;
  if (isPaged(props))
    return selectionParts(selection, pagedSelectionKeys(selection));
  return selectionParts(
    selection,
    selection.keys ?? props.rows.map(props.rowKey),
  );
}
