import { lightTheme } from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import {
  mapSummaryGridCellStyle,
  mapSummaryGridRowStyle,
  summaryGridColumns,
  summaryGridRows,
} from './summary-grid-layout.js';
import { accessibilityTextScale } from './text-scale.js';

describe('summaryGridColumns', () => {
  it('drops to one column at accessibility text sizes', () => {
    expect(summaryGridColumns(1)).toBe(2);
    expect(summaryGridColumns(accessibilityTextScale - 0.01)).toBe(2);
    expect(summaryGridColumns(accessibilityTextScale)).toBe(1);
  });
});

describe('summaryGridRows', () => {
  it('pairs cards and gives a wide card its own row', () => {
    expect(summaryGridRows([false, false, true], 2)).toEqual([[0, 1], [2]]);
    expect(summaryGridRows([false, false, false, false], 2)).toEqual([
      [0, 1],
      [2, 3],
    ]);
  });

  it('leaves a card alone before a wide one, as a grid would', () => {
    expect(summaryGridRows([false, true, false], 2)).toEqual([[0], [1], [2]]);
  });

  it('puts every card on its own row in one column', () => {
    expect(summaryGridRows([false, false, true], 1)).toEqual([[0], [1], [2]]);
  });

  it('is empty without cards', () => {
    expect(summaryGridRows([], 2)).toEqual([]);
  });
});

describe('summary grid styles', () => {
  it('shares each row equally, cells the same height', () => {
    expect(mapSummaryGridRowStyle(lightTheme)).toMatchObject({
      alignItems: 'stretch',
      columnGap: lightTheme.space[3],
      flexDirection: 'row',
    });
    expect(mapSummaryGridCellStyle()).toEqual({
      flexBasis: 0,
      flexGrow: 1,
      minWidth: 0,
    });
  });
});
