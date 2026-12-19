import { contrastRatio } from '@scalewing/tokens';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { FilterChips, filterChipsSizes } from './components/FilterChips.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { forEveryTheme } from './every-theme.test-support.js';

afterEach(() => cleanup());

const css = generateStylesheet();
const chips = {
  label: 'Habitat',
  onChange: () => undefined,
  options: [
    { value: 'all', label: 'All' },
    { value: 'reef', label: 'Reef' },
  ],
  value: 'all',
} as const;

describe('FilterChips selectedStyle neutral', () => {
  it('marks the group', () => {
    render(<FilterChips {...chips} selectedStyle="neutral" />);
    expect(screen.getByRole('group').className).toBe(
      'sw-filter-chips sw-filter-chips-selected-neutral',
    );
    expect(utilityClassCatalog()).toContain('sw-filter-chips-selected-neutral');
  });

  it('fills the chosen chip with the text colour, its words the surface, at the chosen chip specificity', () => {
    const neutral =
      ':where(.sw-filter-chips-selected-neutral) .sw-filter-chip-input:checked + .sw-filter-chip-face {\n  background: var(--sw-color-text);\n  border-color: var(--sw-color-text);\n  color: var(--sw-color-surface);\n}';
    const at = css.indexOf(neutral);
    expect(at).toBeGreaterThan(0);
    // An error's edge and forced colours come after it and still win.
    expect(
      css.indexOf(
        ".sw-filter-chips[aria-invalid='true'] .sw-filter-chip-face {",
      ),
    ).toBeGreaterThan(at);
  });

  it('reads at 4.5:1 in every palette and scheme', () => {
    forEveryTheme((colors, label) => {
      expect(
        contrastRatio(colors.surface, colors.text),
        label,
      ).toBeGreaterThanOrEqual(4.5);
    });
  });
});

describe('FilterChips size', () => {
  it('adds no class unset, and its size class when set', () => {
    render(<FilterChips {...chips} />);
    expect(screen.getByRole('group').className).toBe('sw-filter-chips');
    cleanup();
    render(<FilterChips {...chips} size="sm" />);
    expect(screen.getByRole('group').className).toBe(
      'sw-filter-chips sw-filter-chips-sm',
    );
    expect(filterChipsSizes).toEqual(['sm', 'md']);
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining(['sw-filter-chips-sm', 'sw-filter-chips-md']),
    );
  });

  it('holds md at the md control height in every density and sm at the sm one, 44 px on touch', () => {
    expect(css).toContain(
      '.sw-filter-chips-md .sw-filter-chip-face {\n  min-height: var(--sw-control-md-min-height);\n}',
    );
    expect(css).toContain(
      '.sw-filter-chips-sm .sw-filter-chip-face {\n  min-height: var(--sw-control-sm-min-height);',
    );
    expect(css).toContain(
      '@media (pointer: coarse) {\n  .sw-filter-chip-face { justify-content: center; min-width: var(--sw-control-md-min-height); }\n  .sw-filter-chips-sm .sw-filter-chip-face { min-height: var(--sw-control-md-min-height); }\n}',
    );
    // It follows the base rule's min-width of 0, which would win after it.
    const base = css.indexOf('.sw-filter-chip-face {\n  align-items');
    expect(base).toBeGreaterThan(-1);
    expect(
      css.indexOf('.sw-filter-chip-face { justify-content: center;'),
    ).toBeGreaterThan(base);
  });

  it('throws on an unknown size', () => {
    expect(() =>
      render(
        // @ts-expect-error an unknown size
        <FilterChips {...chips} size="lg" />,
      ),
    ).toThrow(RangeError);
  });
});
