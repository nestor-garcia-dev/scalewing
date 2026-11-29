import { type Theme } from '@scalewing/tokens';
import { type ViewStyle } from 'react-native';

import { isAccessibilityTextScale } from './text-scale.js';

/** Two equal columns, or one at accessibility text sizes. */
export type SummaryGridColumns = 1 | 2;

/** One column at accessibility text sizes, where half a row is too narrow. */
export function summaryGridColumns(fontScale: number): SummaryGridColumns {
  return isAccessibilityTextScale(fontScale) ? 1 : 2;
}

/**
 * The cards' indexes row by row, like a two-column CSS grid with no dense
 * packing: two cards share a row, a wide card takes a row of its own, and a
 * card left alone before a wide one keeps its half of the row. One column
 * puts every card on its own row.
 */
export function summaryGridRows(
  wide: readonly boolean[],
  columns: SummaryGridColumns,
): number[][] {
  const rows: number[][] = [];
  let pending: number[] = [];
  wide.forEach((isWide, index) => {
    if (columns === 1) {
      rows.push([index]);
      return;
    }
    if (isWide) {
      if (pending.length > 0) rows.push(pending);
      pending = [];
      rows.push([index]);
      return;
    }
    pending.push(index);
    if (pending.length === columns) {
      rows.push(pending);
      pending = [];
    }
  });
  if (pending.length > 0) rows.push(pending);
  return rows;
}

/** The rows, one standard gap apart. */
export function mapSummaryGridStyle(theme: Theme): ViewStyle {
  return { alignSelf: 'stretch', gap: theme.space[3] };
}

/** One row of cells the same height, the same gap between them. */
export function mapSummaryGridRowStyle(theme: Theme): ViewStyle {
  return {
    alignItems: 'stretch',
    columnGap: theme.space[3],
    flexDirection: 'row',
  };
}

/** Every cell takes an equal share of its row, filled or empty. */
export function mapSummaryGridCellStyle(): ViewStyle {
  return { flexBasis: 0, flexGrow: 1, minWidth: 0 };
}
