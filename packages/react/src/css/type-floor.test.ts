import { typographyVariants } from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import { cssFieldClasses } from './css-field.js';
import { cssKeyCapClasses } from './css-key-cap.js';
import { cssLabelSheetClasses } from './css-label-sheet.js';
import { cssShelfLabelClasses } from './css-shelf-label.js';
import { generateStylesheet } from './stylesheet.js';

/** The smallest words Scalewing draws: a caption's 13 px. */
const floor = 13;

describe('the type floor', () => {
  it('has no variant under 13 px', () => {
    for (const [name, variant] of Object.entries(typographyVariants))
      expect(variant.fontSize, name).toBeGreaterThanOrEqual(floor);
    expect(typographyVariants.caption.fontSize).toBe(floor);
  });

  it('states no pixel font size under it anywhere in the stylesheet', () => {
    const sizes = [...generateStylesheet().matchAll(/font-size: (\d+)px/g)].map(
      (match) => Number(match[1]),
    );
    expect(sizes.length).toBeGreaterThan(100);
    expect(Math.min(...sizes)).toBe(floor);
  });

  it('draws field help, field errors and key caps at the caption size', () => {
    expect(cssFieldClasses()).toContain(
      `.sw-field-description,\n.sw-field-error {\n  font-family: var(--sw-font-sans);\n  font-size: ${floor}px;`,
    );
    expect(cssKeyCapClasses()).toMatch(
      new RegExp(`\\.sw-key-cap \\{[^}]*font-size: ${floor}px;`),
    );
  });

  it('states print type in points only on paper: a shelf label and its sheet', () => {
    const paper = cssShelfLabelClasses() + cssLabelSheetClasses();
    const rest = generateStylesheet()
      .replace(cssShelfLabelClasses(), '')
      .replace(cssLabelSheetClasses(), '');
    expect(paper).toMatch(
      /font-size: \d+(\.\d+)?pt;|--sw-shelf-label-name: \d+(\.\d+)?pt;/,
    );
    expect(rest).not.toMatch(/font-size: [\d.]+pt/);
    expect(rest).not.toMatch(/: [\d.]+pt;/);
  });
});
