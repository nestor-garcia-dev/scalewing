import {
  contrastRatio,
  darkTheme,
  lightTheme,
  quietOpacity,
} from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import { mapCardViewStyle } from './map-card-style.js';
import {
  mapSummaryCardCrestsStyle,
  mapSummaryCardStyle,
  summaryCardCrestLimit,
  summaryCardCrestMarks,
  summaryCardName,
  type SummaryCardTone,
} from './map-summary-card-style.js';

const teams = ['Heron', 'Otter', 'Lynx', 'Badger', 'Fox', 'Wren'].map(
  (name) => ({ name }),
);

describe('summaryCardCrestMarks', () => {
  it('draws every crest up to the limit', () => {
    expect(summaryCardCrestMarks(teams.slice(0, 2))).toEqual({
      more: 0,
      shown: teams.slice(0, 2),
    });
    expect(summaryCardCrestMarks(teams.slice(0, 4)).shown).toHaveLength(4);
  });

  it('past the limit, keeps one mark for the rest', () => {
    const marks = summaryCardCrestMarks(teams);
    expect(marks.shown).toEqual(teams.slice(0, 3));
    expect(marks.more).toBe(3);
    expect(marks.shown.length + 1).toBe(summaryCardCrestLimit);
  });
});

describe('summaryCardName', () => {
  it('joins the label, value, and detail', () => {
    expect(
      summaryCardName({
        detail: 'Two to answer',
        label: 'Needs you',
        value: '3',
      }),
    ).toBe('Needs you, 3, Two to answer');
  });

  it('skips what the card does not show', () => {
    expect(summaryCardName({ label: 'Enter a code', value: '' })).toBe(
      'Enter a code',
    );
  });
});

describe('mapSummaryCardStyle', () => {
  it("draws the filled card's surface and quiets while pressed", () => {
    for (const theme of [lightTheme, darkTheme]) {
      const rest = mapSummaryCardStyle(theme, {
        inGrid: false,
        pressed: false,
      });
      expect(rest).toMatchObject(mapCardViewStyle(theme, 'filled'));
      expect(rest.opacity).toBe(1);
      expect(
        mapSummaryCardStyle(theme, { inGrid: false, pressed: true }).opacity,
      ).toBe(quietOpacity);
    }
  });

  it("fills its grid cell's height only inside a grid", () => {
    expect(
      mapSummaryCardStyle(lightTheme, { inGrid: true, pressed: false })
        .flexGrow,
    ).toBe(1);
    expect(
      mapSummaryCardStyle(lightTheme, { inGrid: false, pressed: false })
        .flexGrow,
    ).toBeUndefined();
  });

  it('lets its crests wrap on a narrow card', () => {
    expect(mapSummaryCardCrestsStyle(lightTheme)).toMatchObject({
      flexDirection: 'row',
      flexWrap: 'wrap',
    });
  });

  it('keeps every tone and the detail readable on the fill', () => {
    const colors: readonly (SummaryCardTone | 'muted')[] = [
      'accent',
      'warning',
      'success',
      'muted',
    ];
    for (const theme of [lightTheme, darkTheme]) {
      for (const color of colors) {
        expect(
          contrastRatio(theme.colors[color], theme.colors.subtle),
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });
});
