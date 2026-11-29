import { darkTheme } from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import { crestInitials, mapCrestStyle } from './map-crest-style.js';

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
