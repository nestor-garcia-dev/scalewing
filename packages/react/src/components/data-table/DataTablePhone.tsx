import { type ReactNode } from 'react';

import { ListGroup } from '../ListGroup.js';
import { ListRow } from '../ListRow.js';
import {
  type DataTableBaseProps,
  type DataTableListRow,
} from './data-table-types.js';
import { phoneRow } from './phone-line.js';
import { type DataTablePhonePlan, phoneGridColumns } from './phone-plan.js';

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
};

/**
 * A phone's list: a `ListRow` per row built by the columns' phone roles
 * (or `listRow` alone without them) and its note, a grid's cells under a
 * pinned header, and the total pinned under the rows by the same roles.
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
  ...name
}: DataTablePhoneProps<Row>) {
  const item = (row: Row, key: string): ReactNode => {
    const { onPress, ...words } = listRow?.(row) ?? {};
    return (
      <ListRow
        key={key}
        {...phoneRow(plan, words, (column) => ({
          value: column.cell(row),
          tone: column.tone?.(row),
        }))}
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
  return (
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
}
