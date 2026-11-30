import { cx } from '../../class-names.js';
import { levelGridLevelClass } from '../../css/css-level-grid.js';
import { type LevelGridRow } from '../../level-grid-input.js';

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
                  {cell.value ? (
                    <span className="sw-level-grid-value">{cell.value}</span>
                  ) : null}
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
