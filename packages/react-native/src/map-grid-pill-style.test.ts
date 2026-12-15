import {
  contrastRatio,
  createTheme,
  lightTheme,
  paletteIds,
} from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import {
  GRID_PRESSED_OPACITY,
  GRID_SELECTED_BORDER_WIDTH,
  GRID_TILE_MIN_HEIGHT,
  gridColumnsAt,
  gridPillDetailColor,
  gridPillLabelLines,
  gridPillLabelColor,
  mapGridPillLabelStyle,
  mapGridPillStyle,
} from './map-grid-pill-style.js';
import { gridRows } from './grid-rows.js';

const rest = { disabled: false, pressed: false, selected: false, tile: false };

describe('grid pill style', () => {
  it('outlines an unchosen pill on the control height', () => {
    expect(mapGridPillStyle(lightTheme, rest)).toMatchObject({
      backgroundColor: 'transparent',
      borderColor: lightTheme.colors.border,
      borderRadius: lightTheme.radius.pill,
      borderWidth: 1,
      flex: 1,
      minHeight: lightTheme.control.md.minHeight,
    });
    expect(gridPillLabelColor(false)).toBe('text');
  });

  it('fills a chosen pill with the primary fill and an accent edge', () => {
    expect(
      mapGridPillStyle(lightTheme, { ...rest, selected: true }),
    ).toMatchObject({
      backgroundColor: lightTheme.colors.primary,
      borderColor: lightTheme.colors.accent,
      borderWidth: GRID_SELECTED_BORDER_WIDTH,
    });
    expect(gridPillLabelColor(true)).toBe('onPrimary');
    expect(mapGridPillLabelStyle(true, false).fontWeight).toBe('700');
    expect(mapGridPillLabelStyle(false, false).fontWeight).toBe('600');
  });

  it('dims when pressed or disabled', () => {
    expect(
      mapGridPillStyle(lightTheme, { ...rest, pressed: true }).opacity,
    ).toBe(GRID_PRESSED_OPACITY);
    expect(
      mapGridPillStyle(lightTheme, { ...rest, disabled: true }).opacity,
    ).toBe(lightTheme.disabledOpacity);
  });

  it('draws a tile taller, rounded, and start aligned', () => {
    expect(mapGridPillStyle(lightTheme, { ...rest, tile: true })).toMatchObject(
      {
        alignItems: 'flex-start',
        borderRadius: lightTheme.radius.md,
        minHeight: GRID_TILE_MIN_HEIGHT,
      },
    );
    expect(mapGridPillLabelStyle(false, true).textAlign).toBe('left');
    expect(gridPillDetailColor(false)).toBe('muted');
    expect(gridPillDetailColor(true)).toBe('onPrimary');
  });

  it('shows the chosen state without colour in every palette: the edge stands off the page', () => {
    for (const palette of paletteIds) {
      for (const colorScheme of ['light', 'dark'] as const) {
        const { colors } = createTheme({ colorScheme, palette });
        expect(
          contrastRatio(colors.accent, colors.background),
          `${palette}/${colorScheme}`,
        ).toBeGreaterThanOrEqual(3);
        expect(
          contrastRatio(colors.onPrimary, colors.primary),
          `${palette}/${colorScheme}`,
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});

describe('grid layout', () => {
  it('halves the columns at an accessibility text size, rounding up', () => {
    expect([5, 4, 3, 2].map((n) => gridColumnsAt(n, 1))).toEqual([5, 4, 3, 2]);
    expect([5, 4, 3, 2].map((n) => gridColumnsAt(n, 1.35))).toEqual([
      3, 2, 2, 1,
    ]);
  });

  it('caps a label at two lines, and not at all at an accessibility text size', () => {
    expect(gridPillLabelLines(1)).toBe(2);
    expect(gridPillLabelLines(1.34)).toBe(2);
    expect(gridPillLabelLines(1.35)).toBeUndefined();
    expect(gridPillLabelLines(3.1)).toBeUndefined();
  });

  it('cuts items into rows, the last one short', () => {
    expect(gridRows(['a', 'b', 'c', 'd', 'e', 'f', 'g'], 3)).toEqual([
      ['a', 'b', 'c'],
      ['d', 'e', 'f'],
      ['g'],
    ]);
    expect(gridRows([], 3)).toEqual([]);
  });
});
