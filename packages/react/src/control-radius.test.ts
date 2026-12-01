import { radiusScale } from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import { controlRadiusStep } from './css/css-variables.js';
import { generateStylesheet } from './css/stylesheet.js';

const css = generateStylesheet();

/** The declarations of the first rule whose selector is exactly `selector`. */
function rule(selector: string): string {
  const start = css.indexOf(`\n${selector} {\n`);
  expect(start, selector).toBeGreaterThanOrEqual(0);
  return css.slice(start, css.indexOf('}', start));
}

describe('the control radius', () => {
  it('is one variable, the small radius, in both schemes', () => {
    expect(controlRadiusStep).toBe('sm');
    expect(radiusScale[controlRadiusStep]).toBe(8);
    const declarations = css.match(/--sw-control-radius: [^;]+;/g) ?? [];
    expect(declarations).toEqual([
      '--sw-control-radius: var(--sw-radius-sm);',
      '--sw-control-radius: var(--sw-radius-sm);',
    ]);
  });

  it('rounds every field frame', () => {
    for (const selector of [
      '.sw-select-trigger',
      '.sw-multi-select-trigger',
      '.sw-button.sw-date-field-calendar-entry',
      '.sw-date-field .sw-date-field-control > .sw-date-field-input',
    ])
      expect(rule(selector), selector).toContain(
        'border-radius: var(--sw-control-radius);',
      );
    // Native text controls, the search frame and the stepper share one frame.
    expect(css).toMatch(
      /border: 1px solid var\(--sw-color-border\);\n\s+border-radius: var\(--sw-control-radius\);\n\s+color: inherit;/,
    );
  });
});
