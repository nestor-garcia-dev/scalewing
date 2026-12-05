import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Checkbox } from './components/Checkbox.js';
import { RadioGroup } from './components/RadioGroup.js';
import { choiceDensities } from './css/choice-row.js';
import { cssCheckboxClasses } from './css/css-checkbox.js';
import { cssDensityClasses } from './css/css-density.js';
import { cssRadioGroupClasses } from './css/css-radio-group.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const options = [
  { value: 'reeds', label: 'Reed bed' },
  { value: 'shore', label: 'Open shore' },
];

const ring =
  'outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);\n  outline-offset: var(--sw-focus-ring-offset);';

describe('a choice row keyboard focus', () => {
  it('rings a RadioGroup option row, never its dot', () => {
    const css = cssRadioGroupClasses();
    expect(css).toContain(
      `.sw-radio-group-option:has(.sw-radio-group-input:focus-visible) {\n  ${ring}\n}`,
    );
    expect(css).not.toContain('focus-visible + .sw-radio-group-mark');
    // The ring follows the row's own corners.
    expect(css).toMatch(
      /\.sw-radio-group-option \{[^}]*border-radius: var\(--sw-radius-sm\);/,
    );
  });

  it('rings a Checkbox row, the tile of a tile, and the box only where it stands alone', () => {
    const css = cssCheckboxClasses();
    expect(css).toContain(
      `.sw-checkbox:not(.sw-checkbox-tile) > .sw-checkbox-label:not(.sw-checkbox-label-hidden):has(.sw-checkbox-input:focus-visible) {\n  ${ring}\n}`,
    );
    expect(css).toContain(
      `.sw-checkbox-tile:has(.sw-checkbox-input:focus-visible) {\n  ${ring}\n}`,
    );
    expect(css).toContain(
      `.sw-checkbox-label-hidden .sw-checkbox-input:focus-visible + .sw-checkbox-mark {\n  ${ring}\n}`,
    );
    // No ring round the box of a checkbox whose words are drawn.
    expect(css).not.toContain(
      '\n.sw-checkbox-input:focus-visible + .sw-checkbox-mark',
    );
  });

  it('marks a chosen option with its filled mark alone', () => {
    const css = cssRadioGroupClasses();
    expect(css).toContain(
      '.sw-radio-group-input:checked + .sw-radio-group-mark {\n  background: var(--sw-color-accent);\n  border-color: var(--sw-color-accent);\n}',
    );
    // Nothing paints or edges the row of a checked option.
    expect(css).not.toMatch(/sw-radio-group-option:has\([^)]*:checked/);
    expect(cssCheckboxClasses()).not.toMatch(
      /sw-checkbox-label[^{]*:has\([^)]*:checked/,
    );
  });
});

describe('a choice row density', () => {
  it('is comfortable by default and compact on request', () => {
    render(
      <>
        <RadioGroup
          legend="Hide"
          onChange={() => undefined}
          options={options}
          value="reeds"
        />
        <RadioGroup
          density="compact"
          legend="Blind"
          onChange={() => undefined}
          options={options}
          value="reeds"
        />
        <Checkbox checked label="Ringed" onCheckedChange={() => undefined} />
        <Checkbox
          checked={false}
          density="compact"
          label="Juvenile"
          onCheckedChange={() => undefined}
        />
      </>,
    );
    expect(screen.getByRole('group', { name: 'Hide' }).className).toBe(
      'sw-radio-group',
    );
    expect(screen.getByRole('group', { name: 'Blind' }).className).toBe(
      'sw-radio-group sw-radio-group-compact',
    );
    const box = (name: string) =>
      screen.getByRole('checkbox', { name }).closest('.sw-checkbox')!;
    expect(box('Ringed').className).toBe('sw-checkbox');
    expect(box('Juvenile').className).toBe('sw-checkbox sw-checkbox-compact');
    expect(choiceDensities).toEqual(['comfortable', 'compact']);
  });

  it('reads every row height from one variable the compact classes restate', () => {
    const css = generateStylesheet();
    const height =
      'min-height: var(--sw-choice-row-min-height, var(--sw-control-md-min-height));';
    expect(css).toMatch(
      new RegExp(
        `\\.sw-radio-group-option \\{[^}]*${height.replace(/[()]/g, '\\$&')}`,
      ),
    );
    expect(css).toMatch(
      new RegExp(
        `\\.sw-checkbox-label \\{[^}]*${height.replace(/[()]/g, '\\$&')}`,
      ),
    );
    // On a fine pointer only: the one density block holds it.
    expect(cssDensityClasses()).toContain(
      '  .sw-radio-group-compact, .sw-checkbox-compact { --sw-choice-row-min-height: 36px; }',
    );
    expect(css.split('--sw-choice-row-min-height: ')).toHaveLength(2);
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining(['sw-radio-group-compact', 'sw-checkbox-compact']),
    );
  });

  it('fails closed on an unknown density and on a compact tile', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <RadioGroup
          // @ts-expect-error a density RadioGroup does not have
          density="tight"
          legend="Hide"
          onChange={() => undefined}
          options={options}
          value=""
        />,
      ),
    ).toThrow(new RangeError('Unknown RadioGroup density: tight'));
    expect(() =>
      render(
        <Checkbox
          checked
          // @ts-expect-error a density Checkbox does not have
          density="tight"
          label="Ringed"
          onCheckedChange={() => undefined}
        />,
      ),
    ).toThrow(new RangeError('Unknown Checkbox density: tight'));
    expect(() =>
      render(
        <Checkbox
          appearance="tile"
          checked
          density="compact"
          label="Ringed"
          onCheckedChange={() => undefined}
        />,
      ),
    ).toThrow(new RangeError('A tile Checkbox takes no compact density'));
  });
});
