import { forwardRef, type HTMLAttributes } from 'react';

import { cx } from '../class-names.js';
import { hideClass } from '../css/breakpoints.js';
import {
  type LevelGridLevel,
  levelGridLevelClass,
  levelGridLevels,
} from '../css/css-level-grid.js';
import {
  assertLevelGridInput,
  type LevelGridCell,
  type LevelGridRow,
  transposeLevelGrid,
} from '../level-grid-input.js';
import { LevelGridTable } from './level-grid/LevelGridTable.js';

export type { LevelGridCell, LevelGridLevel, LevelGridRow };
export { levelGridLevels };

export type LevelGridProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> & {
  /** Names the grid: its table's caption. */
  label: string;
  /** The columns' headers, in order. */
  columns: readonly string[];
  /** The rows, each a header and a cell per column. */
  rows: readonly LevelGridRow[];
  /** The four levels' names, lowest first: the key's words and each cell's hidden name. */
  levels: readonly string[];
  /** Below this breakpoint the grid is turned: its columns become rows, for a phone. */
  transposeBelow?: 'md';
};

/**
 * A grid of rows by columns whose cells are each at one of four levels,
 * such as how busy each hour of each weekday is: a table whose cells are
 * tiles in their level's fill, optionally holding a value, with a key of
 * the levels under it. The table is the text equivalent: every cell reads
 * as its value and its level's name. `transposeBelow` turns it on a phone,
 * and a cell's `compactValue` takes its value's place below `md`. A value
 * stays on one line.
 * Input it cannot draw throws a `RangeError`.
 */
export const LevelGrid = forwardRef<HTMLDivElement, LevelGridProps>(
  function LevelGrid(
    { className, columns, label, levels, rows, transposeBelow, ...rest },
    ref,
  ) {
    assertLevelGridInput({ label, columns, rows, levels });
    if (transposeBelow !== undefined && transposeBelow !== 'md')
      throw new RangeError(
        `LevelGrid transposeBelow must be md; received ${String(transposeBelow)}`,
      );
    const turned = transposeBelow ? transposeLevelGrid(columns, rows) : null;
    return (
      <div ref={ref} className={cx('sw-level-grid', className)} {...rest}>
        <LevelGridTable
          caption={label}
          className={turned ? hideClass('below', 'md') : undefined}
          columns={columns}
          levels={levels}
          rows={rows}
        />
        {turned ? (
          <LevelGridTable
            caption={label}
            className={hideClass('from', 'md')}
            columns={turned.columns}
            levels={levels}
            rows={turned.rows}
          />
        ) : null}
        {/* ChartLegend's classes, not ChartLegend: its items take tones, a level is not one. */}
        <ul className="sw-chart-legend" role="list">
          {levelGridLevels.map((level) => (
            <li
              className={cx('sw-chart-legend-item', levelGridLevelClass(level))}
              key={level}
            >
              <span
                aria-hidden="true"
                className="sw-chart-legend-swatch sw-chart-legend-bar"
              />
              {levels[level]}
            </li>
          ))}
        </ul>
      </div>
    );
  },
);
