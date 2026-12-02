import { type ReactNode } from 'react';

import { isBlankText } from '../../blank-text.js';
import { type ListRowCell, type ListRowFact } from '../../list-line.js';
import { type ListRowProps } from '../ListRow.js';
import {
  type DataTableColumn,
  type DataTableListRow,
} from './data-table-types.js';
import { type DataTablePhonePlan, idsOf, phoneLabelOf } from './phone-plan.js';

/** A column's cell and tone for one row, or for the total row. */
export type PhoneValue<Row> = (column: DataTableColumn<Row>) => {
  value: ReactNode;
  tone: ListRowFact['tone'];
};

/** A phone row's words and slots, its title always given. */
export type PhoneRow = Omit<DataTableListRow, 'title' | 'onPress'> & {
  title: string;
  cells?: readonly ListRowCell[];
};

/**
 * A role's words: text, or nothing (`null`, `undefined` or white space,
 * such as a missing total). Anything else is refused.
 */
function phoneText<Row>(
  column: DataTableColumn<Row>,
  value: ReactNode,
): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== 'string')
    throw new RangeError(
      `A DataTable phone column's cell and total must be text: ${column.id}`,
    );
  return isBlankText(value) ? undefined : value;
}

/** The slots each single role fills in a ListRow. */
const roleSlots = {
  title: ['title'],
  subtitle: ['detail'],
  figure: ['value', 'valueTone', 'valueBadge'],
} as const satisfies Record<string, readonly (keyof DataTableListRow)[]>;

/**
 * A single role's slot: the column's words when it has them, else what
 * the row gives itself; both is a contradiction.
 */
function roleSlot<Row>(
  role: keyof typeof roleSlots,
  column: DataTableColumn<Row> | undefined,
  item: DataTableListRow,
  valueOf: PhoneValue<Row>,
): Partial<ListRowProps> {
  if (column === undefined) return {};
  const { value, tone } = valueOf(column);
  const text = phoneText(column, value);
  if (text === undefined) return {};
  if (roleSlots[role].some((slot) => item[slot] !== undefined))
    throw new RangeError(
      `A DataTable row gives its own ${roleSlots[role].join(' or ')} beside the phone ${role} column ${column.id}`,
    );
  if (role === 'title') return { title: text };
  if (role === 'subtitle') return { detail: text };
  return { value: text, valueTone: tone };
}

/** The labelled facts (a blank one left out, none when all are) or the grid's cells. */
function roleLine<Row>(
  plan: DataTablePhonePlan<Row>,
  valueOf: PhoneValue<Row>,
): { facts?: readonly ListRowFact[]; cells?: readonly ListRowCell[] } {
  if (plan.cells.length > 0)
    return {
      cells: plan.cells.map((column) => {
        const { value, tone } = valueOf(column);
        // A blank cell or a missing total is an empty cell in its column.
        return { value: phoneText(column, value) ?? '', tone };
      }),
    };
  const facts = plan.facts.flatMap((column) => {
    const { value, tone } = valueOf(column);
    const text = phoneText(column, value);
    return text === undefined
      ? []
      : [{ label: phoneLabelOf(column), value: text, tone }];
  });
  return facts.length === 0 ? {} : { facts };
}

/** The columns that have a phone role, which a refusal names. */
function roleColumns<Row>(plan: DataTablePhonePlan<Row>): string {
  const columns = [plan.title, plan.subtitle, plan.figure, ...plan.facts];
  return idsOf(
    columns.filter((column) => column !== undefined).concat(plan.cells),
  );
}

/**
 * A phone row from the plan: without roles, the row as it gives itself;
 * with them, the title, subtitle, figure and facts or cells from the
 * columns, and the row's own slots that no role fills. A row's own facts
 * beside roles, a slot given both ways, and a row with no title are
 * refused.
 */
export function phoneRow<Row>(
  plan: DataTablePhonePlan<Row>,
  item: Omit<DataTableListRow, 'onPress'>,
  valueOf: PhoneValue<Row>,
): PhoneRow {
  let row: Partial<PhoneRow> = item;
  if (plan.roles) {
    if (item.facts !== undefined)
      throw new RangeError(
        `A DataTable row gives its own facts only when no column has a phone role; these do: ${roleColumns(plan)}`,
      );
    row = {
      ...item,
      ...roleSlot('title', plan.title, item, valueOf),
      ...roleSlot('subtitle', plan.subtitle, item, valueOf),
      ...roleSlot('figure', plan.figure, item, valueOf),
      ...roleLine(plan, valueOf),
    };
  }
  if (row.title === undefined || isBlankText(row.title))
    throw new RangeError(
      "A DataTable phone row needs a title, from listRow or the phone 'title' column",
    );
  return row as PhoneRow;
}

/**
 * The total row's own slots with its title, from exactly one of:
 * `total`'s own title (a blank one counts as none); else the phone title
 * column's `total` (which the row's roles fill in); else the wide total's
 * label, the first column's `total` when it is words. A title given both
 * by `total` and by the title column's `total` is refused, as any slot
 * given both ways, and so is a total none of them names (a non-text first
 * total names nothing), since a `ListRow` needs words for its title.
 */
export function totalItem<Row>(
  columns: readonly DataTableColumn<Row>[],
  plan: DataTablePhonePlan<Row>,
  total: DataTableListRow,
): DataTableListRow {
  const byColumn = plan.title !== undefined && !isBlankText(plan.title.total);
  if (!isBlankText(total.title)) {
    if (byColumn)
      throw new RangeError(
        `A DataTable total gives its own title beside the phone title column ${plan.title!.id}'s total`,
      );
    return total;
  }
  // A blank title of the total's own counts as none.
  const rest = { ...total, title: undefined };
  if (byColumn) return rest;
  const first = columns[0];
  // Only words name the phone's total row; a non-text first total does not.
  if (typeof first?.total === 'string' && !isBlankText(first.total))
    return { ...rest, title: first.total };
  throw new RangeError(
    `A DataTable total row needs a title: total's title, the phone title column's total, or the first column's total (${first?.id ?? 'none'})`,
  );
}
