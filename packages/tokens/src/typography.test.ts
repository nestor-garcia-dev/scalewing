import { describe, expect, it } from 'vitest';

import {
  compactTypographyVariants,
  displayFaceFamilies,
  fontFamily,
  typographyVariants,
} from './typography.js';

describe('compact typography', () => {
  it('steps the titles down and keeps them above a card title', () => {
    expect(Object.keys(compactTypographyVariants)).toEqual([
      'figureLg',
      'figure',
      'hero',
      'display',
      'headline',
      'heading',
      'lead',
    ]);
    for (const [name, compact] of Object.entries(compactTypographyVariants)) {
      const full = typographyVariants[name as keyof typeof typographyVariants];
      expect(compact.fontSize).toBeLessThan(full.fontSize);
      expect(compact.lineHeight).toBeLessThan(full.lineHeight);
      if (name === 'lead') continue;
      expect(compact.fontSize).toBeGreaterThan(
        typographyVariants.title.fontSize,
      );
    }
  });

  it("steps a lead down to the body's size", () => {
    const { lead } = compactTypographyVariants;
    expect(lead.fontSize).toBe(typographyVariants.body.fontSize);
    expect(lead.lineHeight).toBe(typographyVariants.body.lineHeight);
    expect(lead.letterSpacing).toBe(typographyVariants.body.letterSpacing);
  });
});

describe('showcase sizes', () => {
  it('places hero above display and headline between display and heading', () => {
    const { display, heading, headline, hero } = typographyVariants;
    expect(hero.fontSize).toBeGreaterThan(display.fontSize);
    expect(headline.fontSize).toBeGreaterThan(heading.fontSize);
    expect(headline.fontSize).toBeLessThan(display.fontSize);
  });

  it("sets a lead at a card title's size in the body's weight, with more leading", () => {
    const { body, lead, title } = typographyVariants;
    expect(lead.fontSize).toBe(title.fontSize);
    expect(lead.fontWeight).toBe(body.fontWeight);
    expect(lead.lineHeight).toBeGreaterThan(title.lineHeight);
  });
});

describe('figures', () => {
  it('sets both in tabular numerals at weight 600, the sizes a screen is read at from a step away', () => {
    expect(typographyVariants.figure).toEqual({
      fontSize: 64,
      lineHeight: 72,
      fontWeight: 600,
      letterSpacing: -1.9,
      tabularNums: true,
    });
    expect(typographyVariants.figureLg).toEqual({
      fontSize: 128,
      lineHeight: 136,
      fontWeight: 600,
      letterSpacing: -4,
      tabularNums: true,
    });
  });

  it('steps a large figure down to a figure on a phone', () => {
    const { fontSize, lineHeight, letterSpacing } = typographyVariants.figure;
    expect(compactTypographyVariants.figure).toEqual({
      fontSize: 40,
      lineHeight: 48,
      letterSpacing: -0.8,
    });
    expect(compactTypographyVariants.figureLg).toEqual({
      fontSize,
      lineHeight,
      letterSpacing,
    });
  });
});

describe('display faces', () => {
  it('keeps the body face for system and names a narrow fallback for condensed', () => {
    expect(Object.keys(displayFaceFamilies)).toEqual(['system', 'condensed']);
    expect(displayFaceFamilies.system).toBe(fontFamily);
    expect(displayFaceFamilies.condensed).toBe(
      '"Barlow Condensed", "Arial Narrow", sans-serif',
    );
  });
});

describe('step page type', () => {
  it('opens an app between a display title and a public hero', () => {
    const { display, hero, opening } = typographyVariants;
    expect(opening).toEqual({
      fontSize: 46,
      lineHeight: 50,
      fontWeight: 800,
      letterSpacing: -0.9,
    });
    expect(opening.fontSize).toBeGreaterThan(display.fontSize);
    expect(opening.fontSize).toBeLessThan(hero.fontSize);
  });

  it('sets an eyebrow small, bold, spaced and in capitals', () => {
    expect(typographyVariants.eyebrow).toEqual({
      fontSize: 13,
      lineHeight: 18,
      fontWeight: 700,
      letterSpacing: 1,
      textTransform: 'uppercase',
    });
    expect(typographyVariants.eyebrow.fontSize).toBe(
      typographyVariants.caption.fontSize,
    );
  });

  it('sets a large action between a label and a card title', () => {
    const { actionLg, label, title } = typographyVariants;
    expect(actionLg.fontSize).toBeGreaterThan(label.fontSize);
    expect(actionLg.fontSize).toBeLessThan(title.fontSize);
    expect(actionLg.fontWeight).toBe(700);
  });
});
