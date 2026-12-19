import { describe, expect, it } from 'vitest';

import {
  secondaryActionBorder,
  strongActionBorder,
  strongActionBorderMinContrast,
} from './action-colors.js';
import { contrastRatio } from './contrast.js';
import { createTheme } from './create-theme.js';
import { glassOnPage } from './glass.js';
import { groupedCanvasColor } from './grouped-canvas.js';
import { paletteIds } from './palettes.js';

describe('secondaryActionBorder', () => {
  it('outlines a secondary that sits on the surface', () => {
    const { colors } = createTheme({ colorScheme: 'light' });
    expect(secondaryActionBorder(colors)).toBe(colors.border);
  });

  it('shows no ring around a solid secondary', () => {
    for (const colorScheme of ['light', 'dark'] as const) {
      const { colors } = createTheme({ colorScheme, palette: 'signal' });
      expect(secondaryActionBorder(colors)).toBe(colors.secondary);
    }
  });
});

describe('strongActionBorder', () => {
  it('is clear on either canvas and on every card, in every palette', () => {
    for (const palette of paletteIds)
      for (const colorScheme of ['light', 'dark'] as const) {
        const theme = createTheme({ colorScheme, palette });
        const { colors, glass } = theme;
        const edge = strongActionBorder(theme);
        for (const around of [
          colors.background,
          groupedCanvasColor(colors, colorScheme),
          colors.surface,
          colors.subtle,
          glassOnPage(glass, colors.background),
        ])
          expect(
            contrastRatio(edge, around),
            `${palette} ${colorScheme} on ${around}`,
          ).toBeGreaterThanOrEqual(strongActionBorderMinContrast);
      }
  });

  it('stays quieter than the words, and keeps a hairline that is clear already', () => {
    const theme = createTheme({ colorScheme: 'light' });
    const { colors } = theme;
    const edge = strongActionBorder(theme);
    expect(contrastRatio(edge, colors.surface)).toBeLessThan(
      contrastRatio(colors.text, colors.surface),
    );
    expect(
      strongActionBorder({ ...theme, colors: { ...colors, border: edge } }),
    ).toBe(edge);
  });

  it('keeps the edge of a secondary that is filled solid', () => {
    for (const colorScheme of ['light', 'dark'] as const) {
      const theme = createTheme({ colorScheme, palette: 'signal' });
      expect(strongActionBorder(theme)).toBe(theme.colors.secondary);
    }
  });
});
