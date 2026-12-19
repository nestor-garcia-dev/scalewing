import { contrastRatio } from '@scalewing/tokens';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Checkbox } from './components/Checkbox.js';
import { RadioGroup } from './components/RadioGroup.js';
import { choiceDensities } from './css/choice-row.js';
import { cssCheckboxClasses } from './css/css-checkbox.js';
import { cssDensityClasses } from './css/css-density.js';
import { cssRadioGroupClasses } from './css/css-radio-group.js';
import { cssRadioGroupGridClasses } from './css/css-radio-group-grid.js';
import { cssTableCurrentClasses } from './css/css-table-current.js';
import { currentRowAccentShare, currentTint } from './css/current-tint.js';
import { forEveryTheme, tintOver } from './every-theme.test-support.js';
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

/** A RadioGroup's rows; its grid of filled pills has its own marks and ring. */
const radioRowCss = () =>
  cssRadioGroupClasses().replace(cssRadioGroupGridClasses(), '');

/** The focus mark of a choice row: the current tint and the accent bar. */
const tintAndBar = (row: string) =>
  `${row}::before {\n  background: color-mix(in srgb, var(--sw-color-accent) 8%, var(--sw-color-surface));\n  border-inline-start: var(--sw-focus-ring-width) solid var(--sw-color-accent);\n  border-radius: var(--sw-radius-sm);\n  box-sizing: border-box;\n  content: '';\n  inset-block: 0;\n  inset-inline: calc(-1 * var(--sw-space-2));\n  pointer-events: none;\n  position: absolute;\n  z-index: -1;\n}`;

describe('a choice row keyboard focus', () => {
  it('tints a RadioGroup option row behind its dot and words, with no ring', () => {
    const css = radioRowCss();
    expect(css).toContain(
      tintAndBar(
        '.sw-radio-group-option:has(.sw-radio-group-input:focus-visible)',
      ),
    );
    // The mark is behind the row's content and inside its own stacking.
    expect(css).toContain(
      '.sw-radio-group-option {\n  isolation: isolate;\n  position: relative;\n}',
    );
    expect(css).not.toContain('outline:');
    expect(css).not.toContain('focus-visible + .sw-radio-group-mark');
  });

  it('tints a Checkbox row, and rings only a tile and a box that stands alone', () => {
    const css = cssCheckboxClasses();
    expect(css).toContain(
      tintAndBar(
        '.sw-checkbox:not(.sw-checkbox-tile) > .sw-checkbox-label:not(.sw-checkbox-label-hidden):has(.sw-checkbox-input:focus-visible)',
      ),
    );
    expect(css).toContain(
      `.sw-checkbox-tile:has(.sw-checkbox-input:focus-visible) {\n  ${ring}\n}`,
    );
    expect(css).toContain(
      `.sw-checkbox-label-hidden .sw-checkbox-input:focus-visible + .sw-checkbox-mark {\n  ${ring}\n}`,
    );
    // Those two are the only rings.
    expect(css.split('outline:')).toHaveLength(3);
  });

  it('is the tint a Table marks its current row with', () => {
    expect(currentTint).toBe(
      `color-mix(in srgb, var(--sw-color-accent) ${currentRowAccentShare * 100}%, var(--sw-color-surface))`,
    );
    expect(cssTableCurrentClasses()).toContain(
      `.sw-table .sw-table-row-current > :is(td, th),\n.sw-table .sw-table-row-current.sw-table-row-noted + .sw-table-note > :is(td, th) {\n  background: ${currentTint};\n}`,
    );
    expect(cssRadioGroupClasses()).toContain(`background: ${currentTint};`);
  });

  it('keeps its bar at 3:1 against the surface, the page and the tint, and its words at 4.5:1, in every theme', () => {
    let faintest = 0;
    forEveryTheme((colors, label) => {
      const tint = tintOver(
        colors.accent,
        currentRowAccentShare,
        colors.surface,
      );
      // The tint alone is no focus mark (WCAG 1.4.11): the bar is.
      faintest = Math.max(faintest, contrastRatio(tint, colors.surface));
      expect(
        contrastRatio(colors.accent, colors.surface),
        label,
      ).toBeGreaterThan(3);
      expect(
        contrastRatio(colors.accent, colors.background),
        label,
      ).toBeGreaterThan(3);
      expect(contrastRatio(colors.accent, tint), label).toBeGreaterThan(3);
      expect(contrastRatio(colors.text, tint), label).toBeGreaterThan(4.5);
    });
    expect(faintest).toBeLessThan(3);
  });

  it('reads muted words in the focused row as text, which muted itself does not keep on the tint', () => {
    for (const css of [cssRadioGroupClasses(), cssCheckboxClasses()])
      expect(css).toMatch(
        /:has\(\.sw-(radio-group|checkbox)-input:focus-visible\) \* \{\n {2}--sw-color-muted: var\(--sw-color-text\);\n\}/,
      );
    const below: string[] = [];
    forEveryTheme((colors, label) => {
      const tint = tintOver(
        colors.accent,
        currentRowAccentShare,
        colors.surface,
      );
      if (contrastRatio(colors.muted, tint) < 4.5) below.push(label);
    });
    // Why the rule exists: muted on the tint is short somewhere.
    expect(below).toContain('harvest dark');
  });

  it('keeps the bar in forced colours, in Highlight', () => {
    expect(cssRadioGroupClasses()).toContain(
      '  .sw-radio-group-option:has(.sw-radio-group-input:focus-visible)::before { border-inline-start-color: Highlight; }',
    );
  });

  it('stands a drawn legend a step above the first option, a hidden one not', () => {
    expect(cssRadioGroupClasses()).toContain(
      '.sw-radio-group-legend:not(.sw-sr-only) {\n  margin-block-end: var(--sw-space-2);\n}',
    );
  });

  it('leaves a grid of pills to its own focus ring', () => {
    expect(radioRowCss()).not.toContain('sw-radio-group-grid');
    expect(cssRadioGroupGridClasses()).toContain('outline:');
  });

  it('marks a chosen option with its filled mark alone', () => {
    const css = radioRowCss();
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
