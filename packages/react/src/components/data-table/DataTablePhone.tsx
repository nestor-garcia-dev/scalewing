import { type ReactNode } from 'react';

import { Checkbox } from '../Checkbox.js';
import { ListGroup } from '../ListGroup.js';
import { ListRow } from '../ListRow.js';
import { hasSlot } from '../slot.js';
import { Stack } from '../Stack.js';
import {
  type DataTableBaseProps,
  type DataTableListRow,
} from './data-table-types.js';
import { phoneRow } from './phone-line.js';
import { type DataTablePhonePlan, phoneGridColumns } from './phone-plan.js';
import { type DataTableSelectionParts, rowBox } from './selection.js';

type DataTablePhoneProps<Row> = Pick<
  DataTableBaseProps<Row>,
  | 'aria-label'
  | 'aria-labelledby'
  | 'rowKey'
  | 'listRow'
  | 'onOpen'
  | 'rowNote'
  | 'inCard'
> & {
  rows: readonly Row[];
  /** Which column fills each part of a row (`phonePlan`). */
  plan: DataTablePhonePlan<Row>;
  /** Bounds the list to this many rows (a table with a total). */
  maxRows?: number;
  /** The total row's own slots and title (`totalItem`), pinned under the list. */
  total?: DataTableListRow;
  /** Each row's box at its end and the box over every row (`selectionParts`). */
  selection?: DataTableSelectionParts<Row>;
};

/**
 * A row's box at its end, as its `action` (outside its press area), which
 * a row's own `action` from `listRow` would take: that is a `RangeError`.
 */
function rowAction<Row>(
  row: Row,
  key: string,
  action: ReactNode,
  selection: DataTableSelectionParts<Row> | undefined,
): ReactNode {
  if (selection === undefined) return action;
  if (hasSlot(action))
    throw new RangeError(
      "DataTable selection draws a phone row's box as its action; listRow gives no action with it",
    );
  return <Checkbox {...rowBox(selection, row, key)} labelVisuallyHidden />;
}

/**
 * A phone's list: a `ListRow` per row built by the columns' phone roles
 * (or `listRow` alone without them) and its note, a grid's cells under a
 * pinned header, and the total pinned under the rows by the same roles.
 * A selection puts a box at each row's end and, over the list, the box
 * over every row with its name drawn.
 */
export function DataTablePhone<Row>({
  plan,
  rows,
  rowKey,
  listRow,
  onOpen,
  rowNote,
  inCard,
  maxRows,
  total,
  selection,
  ...name
}: DataTablePhoneProps<Row>) {
  const item = (row: Row, key: string): ReactNode => {
    const { onPress, action, ...words } = listRow?.(row) ?? {};
    return (
      <ListRow
        key={key}
        {...phoneRow(plan, words, (column) => ({
          value: column.cell(row),
          tone: column.tone?.(row),
        }))}
        action={rowAction(row, key, action, selection)}
        note={rowNote?.(row)}
        onPress={onOpen ? () => onOpen(row) : onPress}
      />
    );
  };
  const totalRow = (): ReactNode => {
    if (total === undefined) return undefined;
    const { onPress, ...words } = total;
    return (
      <ListRow
        {...phoneRow(plan, words, (column) => ({
          value: column.total,
          tone: column.totalTone,
        }))}
        onPress={onPress}
      />
    );
  };
  const list = (
    <ListGroup
      {...name}
      columns={phoneGridColumns(plan)}
      footer={totalRow()}
      maxHeight={maxRows === undefined ? undefined : { rows: maxRows }}
      variant={inCard ? 'plain' : 'panel'}
    >
      {rows.map((row, index) => item(row, rowKey(row, index)))}
    </ListGroup>
  );
  if (selection === undefined) return list;
  const { all } = selection;
  return (
    <Stack gap={3}>
      <Checkbox
        checked={all.checked}
        indeterminate={all.indeterminate}
        label={all.label}
        onCheckedChange={all.onCheckedChange}
      />
      {list}
    </Stack>
  );
}
