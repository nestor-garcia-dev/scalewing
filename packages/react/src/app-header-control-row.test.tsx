import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import {
  AppHeader,
  appHeaderControlRows,
  type AppHeaderControlRow,
} from './components/AppHeader.js';
import { cssAppHeaderRowClasses } from './css/css-app-header-row.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { coarsePointerQuery, touchTarget } from './css/touch-target.js';

afterEach(() => cleanup());

describe('AppHeader controlRow', () => {
  it('takes the Button sizes', () => {
    expect(appHeaderControlRows).toEqual(['xs', 'sm', 'md']);
  });

  it('is off by default', () => {
    render(
      <AppHeader appearance="bar" sticky={false}>
        Brand
      </AppHeader>,
    );
    expect(screen.getByRole('banner').className).not.toContain(
      'sw-app-header-row',
    );
  });

  it.each(appHeaderControlRows)('holds a row of %s controls', (size) => {
    render(
      <AppHeader appearance="bar" controlRow={size} sticky={false}>
        Brand
      </AppHeader>,
    );
    expect(screen.getByRole('banner').className).toBe(
      `sw-padding-4 sw-app-header sw-app-header-bar sw-app-header-row sw-app-header-row-${size}`,
    );
  });

  it('fails closed on an unknown size', () => {
    expect(() =>
      render(<AppHeader controlRow={'lg' as AppHeaderControlRow} />),
    ).toThrow(RangeError);
  });

  it('generates the row from the control variables and the touch target', () => {
    const css = generateStylesheet();
    const rules = cssAppHeaderRowClasses();
    expect(css).toContain(rules);
    for (const size of appHeaderControlRows) {
      expect(utilityClassCatalog()).toContain(`sw-app-header-row-${size}`);
      expect(rules).toContain(
        `.sw-app-header-row-${size} { min-block-size: var(--sw-control-${size}-min-height); }`,
      );
    }
    // On a coarse pointer the touch target, after the sizes so it wins.
    const coarse = `@media ${coarsePointerQuery} {
  .sw-app-header-row { min-block-size: ${touchTarget}; }
}`;
    expect(rules).toContain(coarse);
    expect(rules.indexOf(coarse)).toBeGreaterThan(
      rules.indexOf('.sw-app-header-row-md {'),
    );
  });

  it('sizes the content box at class level, beating a page-wide border-box', () => {
    const rules = cssAppHeaderRowClasses();
    expect(rules).toMatch(
      /(^|\n)\.sw-app-header-row \{ box-sizing: content-box; \}/,
    );
    const frame = /:where\(\.sw-app-header-row\) \{([^}]*)\}/.exec(rules);
    expect(frame?.[1]).not.toContain('box-sizing');
  });

  it('centres its content in a zero-specificity flex frame', () => {
    const rules = cssAppHeaderRowClasses();
    expect(rules).toContain(`:where(.sw-app-header-row) {
  display: flex;
  flex-direction: column;
  justify-content: center;
}`);
    // Logical sizes only: nothing physical to flip in RTL.
    expect(rules).not.toMatch(/\b(min-height|height|top|bottom|left|right):/);
  });

  it('lets a Box hide class still hide the header', () => {
    // Every rule that sets display is in :where() (0,0,0), so a sw-hide-*
    // class (0,1,0) wins whatever the emission order.
    const rules = cssAppHeaderRowClasses();
    const displayRules = [...rules.matchAll(/([^{}\n]+)\{[^}]*display:/g)].map(
      (match) => match[1]!.trim(),
    );
    expect(displayRules).toEqual([':where(.sw-app-header-row)']);
    const css = generateStylesheet();
    expect(css).toContain('.sw-hide-below-md { display: none; }');
  });
});
