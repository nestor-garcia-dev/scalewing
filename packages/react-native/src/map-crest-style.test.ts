import {
  categoricalColorFor,
  categoricalGlyphMinContrast,
  categoricalHues,
  contrastRatio,
  darkTheme,
  lightTheme,
  onCategorical,
} from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import {
  crestInitials,
  mapCrestInitialsStyle,
  mapCrestStyle,
} from './map-crest-style.js';

describe('crestInitials', () => {
  it('takes the first letter of the first two words', () => {
    expect(crestInitials('Seaport FC')).toBe('SF');
    expect(crestInitials('  north   end rovers ')).toBe('NE');
  });

  it('takes the first two letters of a one-word name', () => {
    expect(crestInitials('Heron')).toBe('HE');
    expect(crestInitials('Ñu')).toBe('ÑU');
  });

  it('is empty for an empty name', () => {
    expect(crestInitials('   ')).toBe('');
  });
});

describe('mapCrestStyle', () => {
  it('draws a round mark on the border grey', () => {
    expect(mapCrestStyle(darkTheme)).toMatchObject({
      backgroundColor: darkTheme.colors.border,
      borderRadius: darkTheme.radius.pill,
      height: darkTheme.space[6],
      overflow: 'hidden',
      width: darkTheme.space[6],
    });
  });
});

describe('a toned and small crest mark', () => {
  it('fills with a categorical tone and draws a small mark', () => {
    expect(
      mapCrestStyle(lightTheme, { size: 'sm', tone: 'rose' }),
    ).toMatchObject({
      backgroundColor: categoricalColorFor('rose', 'light'),
      height: lightTheme.space[5],
      width: lightTheme.space[5],
    });
  });

  it('draws the initials white on a tone and in text colour on grey', () => {
    expect(mapCrestInitialsStyle(lightTheme, 'blue').color).toBe(onCategorical);
    expect(mapCrestInitialsStyle(darkTheme, undefined).color).toBe(
      darkTheme.colors.text,
    );
  });

  it("keeps the initials at a glyph's 3:1 on every tone in both schemes", () => {
    for (const theme of [lightTheme, darkTheme])
      for (const tone of categoricalHues)
        expect(
          contrastRatio(
            onCategorical,
            categoricalColorFor(tone, theme.colorScheme),
          ),
        ).toBeGreaterThanOrEqual(categoricalGlyphMinContrast);
  });
});
