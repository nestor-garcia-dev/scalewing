import {
  contrastRatio,
  darkTheme,
  focusRing,
  lightTheme,
} from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import {
  CLOSE_DISC_SIZE,
  mapClearDiscStyle,
  mapClearStrokeStyle,
} from './map-clear-mark-style.js';

describe('clear mark', () => {
  it('draws the search clear cross from tokens on a muted disc', () => {
    expect(mapClearDiscStyle(lightTheme, 'search')).toMatchObject({
      backgroundColor: lightTheme.colors.muted,
      height: lightTheme.space[4],
      width: lightTheme.space[4],
    });
    expect(mapClearStrokeStyle(lightTheme, 'search', '-45deg')).toMatchObject({
      backgroundColor: lightTheme.colors.surface,
      height: focusRing.width,
      transform: [{ rotate: '-45deg' }],
      width: lightTheme.space[2],
    });
  });

  it('draws the close cross larger, muted on a quiet disc', () => {
    expect(mapClearDiscStyle(lightTheme, 'close')).toMatchObject({
      backgroundColor: lightTheme.colors.subtle,
      height: CLOSE_DISC_SIZE,
      width: CLOSE_DISC_SIZE,
    });
    const stroke = mapClearStrokeStyle(lightTheme, 'close', '45deg');
    expect(stroke.backgroundColor).toBe(lightTheme.colors.muted);
    expect(stroke.width).toBeGreaterThan(lightTheme.space[2]);
    expect(CLOSE_DISC_SIZE).toBeLessThan(lightTheme.control.md.minHeight);
  });

  it('keeps the close cross visible on its disc in both schemes', () => {
    for (const { colors } of [lightTheme, darkTheme]) {
      expect(contrastRatio(colors.muted, colors.subtle)).toBeGreaterThanOrEqual(
        3,
      );
    }
  });
});
