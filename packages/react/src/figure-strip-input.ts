import { type ReactNode } from 'react';

import { isBlankNode } from './blank-node.js';
import {
  figureStripColumnLimit,
  figureStripSecondaryValueLimit,
} from './figure-strip-limits.js';
import {
  assertStatTileChange,
  type StatTileChange,
} from './components/stat-tile/StatTileChange.js';

export { figureStripColumnLimit, figureStripSecondaryValueLimit };

/**
 * A column's second row: a label, up to two figures in aligned cells (an
 * amount and a percent), and a change, such as "Margin $4,175 26.5%
 * ▲ 0.4 pts". With no figures it is the label alone, such as a line that
 * says why there is none.
 */
export type FigureStripSecondary = {
  label: ReactNode;
  values?: readonly ReactNode[];
  change?: StatTileChange;
};

/** One column of a figure strip. */
export type FigureStripColumn = {
  /** What the figure is, such as "This week". */
  label: ReactNode;
  /** Muted words after the label, such as the days it covers ("Mon–Sat"). */
  span?: ReactNode;
  /** The figure, already formatted; tabular numerals. */
  value: ReactNode;
  /** How it moved against what it is compared with (StatTile's change). */
  change?: StatTileChange;
  /** The row under a hairline, such as the margin. */
  secondary?: FigureStripSecondary;
};

/**
 * Refuses a strip it cannot draw, with a `RangeError`: no columns or more
 * than four, a blank label or value, a secondary with a blank label or
 * more than two figures, and a change StatTile would refuse.
 */
export function assertFigureStripColumns(
  columns: readonly FigureStripColumn[],
): void {
  if (columns.length === 0 || columns.length > figureStripColumnLimit)
    throw new RangeError(
      `FigureStrip columns must number 1 to ${figureStripColumnLimit}; received ${columns.length}`,
    );
  for (const column of columns) {
    if (isBlankNode(column.label) || isBlankNode(column.value))
      throw new RangeError(
        'FigureStrip column label and value must not be empty',
      );
    if (column.change) assertStatTileChange('change', column.change);
    const secondary = column.secondary;
    if (!secondary) continue;
    if (isBlankNode(secondary.label))
      throw new RangeError('FigureStrip secondary label must not be empty');
    if ((secondary.values?.length ?? 0) > figureStripSecondaryValueLimit)
      throw new RangeError(
        `FigureStrip secondary values must number at most ${figureStripSecondaryValueLimit}`,
      );
    if (secondary.change)
      assertStatTileChange('secondary change', secondary.change);
  }
}
