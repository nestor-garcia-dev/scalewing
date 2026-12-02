import { isBlankText } from '../../blank-text.js';
import { isOneOf } from '../../is-one-of.js';
import {
  assertListColumns,
  type ListGroupColumn,
  listRowFactLimit,
} from '../../list-line.js';
import {
  type DataTableBaseProps,
  type DataTableColumn,
  type DataTablePhoneLayout,
  type DataTablePhoneRole,
} from './data-table-types.js';

export const dataTablePhoneRoles: readonly DataTablePhoneRole[] = [
  'title',
  'subtitle',
  'figure',
  'fact',
  'hidden',
];

const phoneLayouts: readonly DataTablePhoneLayout[] = ['facts', 'grid'];

/** The roles one column at most may take. */
type SingleRole = 'title' | 'subtitle' | 'figure';
const singleRoles: readonly SingleRole[] = ['title', 'subtitle', 'figure'];

/**
 * Which column fills each part of a phone's row. `roles` is false for a
 * table with no role and a `facts` layout: its `listRow` is the whole row.
 */
export type DataTablePhonePlan<Row> = {
  roles: boolean;
  title?: DataTableColumn<Row>;
  subtitle?: DataTableColumn<Row>;
  figure?: DataTableColumn<Row>;
  facts: DataTableColumn<Row>[];
  cells: DataTableColumn<Row>[];
};

/** A phone fact's or cell's label. */
export function phoneLabelOf<Row>(column: DataTableColumn<Row>): string {
  return column.phoneLabel ?? column.header;
}

/** The columns' ids, for a refusal that names them. */
export function idsOf<Row>(columns: readonly DataTableColumn<Row>[]): string {
  return columns.map((column) => column.id).join(', ');
}

function assertRole<Row>(column: DataTableColumn<Row>): void {
  if (column.phone !== undefined && !isOneOf(dataTablePhoneRoles, column.phone))
    throw new RangeError(
      `Unknown DataTable column phone: ${String(column.phone)} (${column.id})`,
    );
}

/**
 * The plan of a phone's row from the columns and the layout, refusing
 * what a phone cannot draw: an unknown role or layout, a second title,
 * subtitle or figure, more than three facts, a `fact` in a grid, a grid's
 * cells outside two to eight, a fact or cell with a blank label, and no
 * title from a column or `listRow`.
 */
export function phonePlan<Row>(
  props: Pick<DataTableBaseProps<Row>, 'columns' | 'phoneLayout' | 'listRow'>,
): DataTablePhonePlan<Row> {
  const { columns, phoneLayout = 'facts', listRow } = props;
  if (!isOneOf(phoneLayouts, phoneLayout))
    throw new RangeError(
      `Unknown DataTable phoneLayout: ${String(phoneLayout)}`,
    );
  const grid = phoneLayout === 'grid';
  const plan: DataTablePhonePlan<Row> = {
    roles: grid || columns.some((column) => column.phone !== undefined),
    facts: [],
    cells: [],
  };
  for (const column of columns) {
    assertRole(column);
    const role = column.phone;
    if (role !== undefined && isOneOf(singleRoles, role)) {
      if (plan[role] !== undefined)
        throw new RangeError(
          `A DataTable has one phone ${role} column; ${column.id} is a second`,
        );
      plan[role] = column;
    } else if (role === 'fact') {
      if (grid)
        throw new RangeError(
          `A grid DataTable's cells are its columns without a role; ${column.id} is marked fact`,
        );
      plan.facts.push(column);
    } else if (role === undefined && grid) plan.cells.push(column);
  }
  if (plan.facts.length > listRowFactLimit)
    throw new RangeError(
      `A DataTable marks at most ${listRowFactLimit} phone fact columns; received ${plan.facts.length}: ${idsOf(plan.facts)}`,
    );
  for (const column of [...plan.facts, ...plan.cells])
    if (isBlankText(phoneLabelOf(column)))
      throw new RangeError(
        `A DataTable phone fact or cell needs a label (phoneLabel or header): ${column.id}`,
      );
  if (grid && plan.cells.length === 0)
    throw new RangeError(
      "A grid DataTable's cells are its columns without a role; it has none",
    );
  if (grid) assertListColumns(phoneGridColumns(plan) ?? []);
  if (plan.title === undefined && listRow === undefined)
    throw new RangeError(
      "A DataTable names a phone's rows with listRow or a column with phone 'title'",
    );
  return plan;
}

/** The pinned header of a grid's list from its cells; none for facts. */
export function phoneGridColumns<Row>(
  plan: DataTablePhonePlan<Row>,
): ListGroupColumn[] | undefined {
  if (plan.cells.length === 0) return undefined;
  return plan.cells.map((column) => ({
    label: phoneLabelOf(column),
    align: column.numeric ? 'end' : 'start',
  }));
}
