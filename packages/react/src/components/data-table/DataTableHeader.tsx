import { TableCell, TableHeader, TableRow, TableSelectCell } from '../Table.js';
import { type DataTableColumn } from './data-table-types.js';
import { headerRuns } from './header-runs.js';
import { type DataTableAllBox } from './selection.js';

/** The check column's header: the box over every row, spanning the header's rows. */
function AllBox({ all, rowSpan }: { all?: DataTableAllBox; rowSpan?: number }) {
  if (all === undefined) return null;
  return (
    <TableSelectCell
      as="th"
      checked={all.checked}
      indeterminate={all.indeterminate}
      label={all.label}
      onCheckedChange={all.onCheckedChange}
      rowSpan={rowSpan}
    />
  );
}

/** A column's heading cell: its group's short header under a group, else its `header`. */
function HeaderCell<Row>({
  column,
  rowSpan,
}: {
  column: DataTableColumn<Row>;
  rowSpan?: number;
}) {
  const header = column.group?.header ?? column.header;
  const shared = {
    as: 'th' as const,
    scope: 'col',
    rowSpan,
    numeric: column.numeric,
    width: column.width,
  };
  if (column.onSort)
    return (
      <TableCell {...shared} onSort={column.onSort} sort={column.sort}>
        {header}
      </TableCell>
    );
  return (
    <TableCell {...shared}>
      {column.headerHidden ? (
        <span className="sw-sr-only">{header}</span>
      ) : (
        header
      )}
    </TableCell>
  );
}

/**
 * The wide table's header: one row of the columns' headings, or, once a
 * column has a `group`, two: each group's header over its columns
 * (`scope="colgroup"`), the other headings spanning both rows, and the
 * grouped columns' short headers in the second. A selection's box over
 * every row leads it.
 */
export function DataTableHeader<Row>({
  columns,
  all,
}: {
  columns: readonly DataTableColumn<Row>[];
  all?: DataTableAllBox;
}) {
  const runs = headerRuns(columns);
  if (runs.every((run) => run.kind === 'single'))
    return (
      <TableHeader>
        <TableRow>
          <AllBox all={all} />
          {columns.map((column) => (
            <HeaderCell column={column} key={column.id} />
          ))}
        </TableRow>
      </TableHeader>
    );
  return (
    <TableHeader>
      <TableRow>
        <AllBox all={all} rowSpan={2} />
        {runs.map((run) =>
          run.kind === 'single' ? (
            <HeaderCell column={run.column} key={run.column.id} rowSpan={2} />
          ) : (
            <TableCell
              as="th"
              colSpan={run.columns.length}
              key={`group-${run.columns[0]!.id}`}
              numeric={run.columns.every((column) => column.numeric)}
              scope="colgroup"
            >
              {run.label}
            </TableCell>
          ),
        )}
      </TableRow>
      <TableRow>
        {runs.flatMap((run) =>
          run.kind === 'group'
            ? run.columns.map((column) => (
                <HeaderCell column={column} key={column.id} />
              ))
            : [],
        )}
      </TableRow>
    </TableHeader>
  );
}
