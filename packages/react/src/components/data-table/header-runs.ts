import { isBlankText } from '../../blank-text.js';
import { type DataTableColumn } from './data-table-types.js';

/** A wide header's top-row cell: a column on its own, or a group's run of columns. */
export type HeaderRun<Row> =
  | { kind: 'single'; column: DataTableColumn<Row> }
  | { kind: 'group'; label: string; columns: DataTableColumn<Row>[] };

/** Refuses a column group with a blank label, on every render. */
export function assertColumnGroups<Row>(
  columns: readonly DataTableColumn<Row>[],
): void {
  for (const column of columns)
    if (column.group !== undefined && isBlankText(column.group.label))
      throw new RangeError(
        `A DataTable column group label must be non-empty text: ${column.id}`,
      );
}

/**
 * The columns as header runs, in order: adjacent columns with one group
 * `label` share a run.
 */
export function headerRuns<Row>(
  columns: readonly DataTableColumn<Row>[],
): HeaderRun<Row>[] {
  const runs: HeaderRun<Row>[] = [];
  for (const column of columns) {
    const last = runs.at(-1);
    if (column.group === undefined) {
      runs.push({ kind: 'single', column });
      continue;
    }
    if (last?.kind === 'group' && last.label === column.group.label)
      last.columns.push(column);
    else
      runs.push({
        kind: 'group',
        label: column.group.label,
        columns: [column],
      });
  }
  return runs;
}
