import { cx } from '../../class-names.js';
import { hideClass } from '../../css/breakpoints.js';
import { levelGridLevelClass } from '../../css/css-level-grid.js';
import {
  type LevelGridCell,
  type LevelGridRow,
} from '../../level-grid-input.js';

/**
 * A cell's value on its surface pill: the value, or with a compact form the
 * value from `md` and the compact form below it, one shown at a time (the
 * other is `display: none`, so it is never read).
 */
function LevelGridValue({ cell }: { cell: LevelGridCell }) {
  if (!cell.value) return null;
  if (!cell.compactValue)
    return <span className="sw-level-grid-value">{cell.value}</span>;
  return (
    <>
      <span className={cx('sw-level-grid-value', hideClass('below', 'md'))}>
        {cell.value}
      </span>
      <span className={cx('sw-level-grid-value', hideClass('from', 'md'))}>
        {cell.compactValue}
      </span>
    </>
  );
}

export type LevelGridTableProps = {
  caption: string;
  columns: readonly string[];
  rows: readonly LevelGridRow[];
  levels: readonly string[];
  className?: string;
};

/**
 * The grid as a table: its caption kept for assistive technology, a header
 * per column and per row, and each cell its level's tile holding its value
 * and, hidden, its level's name, so a screen reader reads the value and
 * the level ("$1,240, Busy") and the level is never colour alone.
 */
export function LevelGridTable({
  caption,
  className,
  columns,
  levels,
  rows,
}: LevelGridTableProps) {
  return (
    <table className={cx('sw-level-grid-table', className)}>
      <caption className="sw-sr-only">{caption}</caption>
      <thead>
        <tr>
          <td />
          {columns.map((column, index) => (
            <th key={`${column}-${index}`} scope="col">
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, rowIndex) => (
          <tr key={`${row.label}-${rowIndex}`}>
            <th scope="row">{row.label}</th>
            {row.cells.map((cell, index) => (
              <td key={index}>
                <span
                  className={cx(
                    'sw-level-grid-cell',
                    levelGridLevelClass(cell.level),
                  )}
                >
                  <LevelGridValue cell={cell} />
                  <span className="sw-sr-only">
                    {cell.value
                      ? `, ${levels[cell.level]}`
                      : levels[cell.level]}
                  </span>
                </span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
