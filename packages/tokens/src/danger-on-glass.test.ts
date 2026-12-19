import { describe, expect, it } from 'vitest';

import { mixHexColors } from './color-mix.js';
import { contrastRatio } from './contrast.js';
import { createTheme } from './create-theme.js';
import { dangerOnGlass, quietFillShare } from './danger-on-glass.js';
import { glassOnPage } from './glass.js';
import { paletteIds } from './palettes.js';

describe('dangerOnGlass', () => {
  it('reads at 4.5:1 over whatever a menu opens on, in every palette', () => {
    for (const palette of paletteIds)
      for (const colorScheme of ['light', 'dark'] as const) {
        const theme = createTheme({ colorScheme, palette });
        const { background, muted, subtle, surface } = theme.colors;
        const { active, rest } = dangerOnGlass(theme);
        for (const ground of [
          surface,
          ...[background, surface, subtle].map((beneath) =>
            glassOnPage(theme.glass, beneath),
          ),
        ]) {
          const where = `${palette} ${colorScheme} on ${ground}`;
          expect(contrastRatio(rest, ground), where).toBeGreaterThanOrEqual(
            4.5,
          );
          expect(
            contrastRatio(active, mixHexColors(ground, muted, quietFillShare)),
            `${where}, pointed at`,
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
  });

  it('keeps the danger colour where it reads already, as in every light palette', () => {
    for (const palette of paletteIds) {
      const theme = createTheme({ colorScheme: 'light', palette });
      expect(dangerOnGlass(theme).rest, palette).toBe(theme.colors.danger);
    }
  });
});
