import { contrastRatio } from '@scalewing/tokens';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { LevelGrid, levelGridLevels } from './components/LevelGrid.js';
import { levelGridShares } from './css/css-level-grid.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { forEveryTheme, tintOver } from './every-theme.test-support.js';
import { type LevelGridRow } from './level-grid-input.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const levels = ['Quiet', 'Steady', 'Busy', 'Busiest'];
const columns = ['Dawn', 'Noon', 'Dusk'];
const rows: LevelGridRow[] = [
  {
    label: 'Mon',
    cells: [{ level: 0 }, { level: 2, value: '14' }, { level: 3, value: '31' }],
  },
  {
    label: 'Tue',
    cells: [{ level: 1 }, { level: 1, value: '6' }, { level: 2, value: '12' }],
  },
];

describe('LevelGrid', () => {
  it('is a captioned table with a header per column and row, each cell its value and hidden level name', () => {
    render(
      <LevelGrid
        columns={columns}
        label="Sightings by hour"
        levels={levels}
        rows={rows}
      />,
    );
    const table = screen.getByRole('table', { name: 'Sightings by hour' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Dawn', 'Noon', 'Dusk']);
    expect(
      within(table)
        .getAllByRole('rowheader')
        .map((cell) => cell.textContent),
    ).toEqual(['Mon', 'Tue']);
    const cells = within(table)
      .getAllByRole('cell')
      .filter((cell) => cell.querySelector('.sw-level-grid-cell'));
    expect(cells.map((cell) => cell.textContent)).toEqual([
      'Quiet',
      '14, Busy',
      '31, Busiest',
      'Steady',
      '6, Steady',
      '12, Busy',
    ]);
    const tile = cells[1]!.querySelector('.sw-level-grid-cell');
    expect(tile?.className).toBe('sw-level-grid-cell sw-level-grid-level-2');
    expect(tile?.querySelector('.sw-sr-only')?.textContent).toBe(', Busy');
  });

  it('keys the four levels, lowest first, each swatch in its level’s fill', () => {
    render(
      <LevelGrid
        columns={columns}
        label="Sightings by hour"
        levels={levels}
        rows={rows}
      />,
    );
    const key = screen.getByRole('list');
    const items = within(key).getAllByRole('listitem');
    expect(items.map((item) => item.textContent)).toEqual(levels);
    expect(items[3]?.className).toBe(
      'sw-chart-legend-item sw-level-grid-level-3',
    );
    expect(
      items[0]
        ?.querySelector('.sw-chart-legend-bar')
        ?.getAttribute('aria-hidden'),
    ).toBe('true');
  });

  it('turns below md on request: a second table with columns and rows swapped, each shown on one side', () => {
    const { container } = render(
      <LevelGrid
        columns={columns}
        label="Sightings by hour"
        levels={levels}
        rows={rows}
        transposeBelow="md"
      />,
    );
    const [wide, turned] = Array.from(container.querySelectorAll('table'));
    expect(wide?.className).toBe('sw-level-grid-table sw-hide-below-md');
    expect(turned?.className).toBe('sw-level-grid-table sw-hide-from-md');
    expect(
      Array.from(turned!.querySelectorAll('th[scope="col"]')).map(
        (cell) => cell.textContent,
      ),
    ).toEqual(['Mon', 'Tue']);
    expect(
      Array.from(turned!.querySelectorAll('tbody tr')).map(
        (row) => row.textContent,
      ),
    ).toEqual([
      'DawnQuietSteady',
      'Noon14, Busy6, Steady',
      'Dusk31, Busiest12, Busy',
    ]);
    expect(container.querySelectorAll('table')).toHaveLength(2);
  });

  it('draws one table without transposeBelow', () => {
    const { container } = render(
      <LevelGrid columns={columns} label="L" levels={levels} rows={rows} />,
    );
    expect(container.querySelectorAll('table')).toHaveLength(1);
    expect(container.querySelector('table')?.className).toBe(
      'sw-level-grid-table',
    );
  });

  it('refuses blank words, a levels list that is not four names, a short row, a level out of range and an unknown breakpoint', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const draw = (props: Partial<Parameters<typeof LevelGrid>[0]>) =>
      render(
        <LevelGrid
          columns={columns}
          label="L"
          levels={levels}
          rows={rows}
          {...props}
        />,
      );
    expect(() => draw({ label: ' ' })).toThrow(
      'LevelGrid label must not be empty',
    );
    expect(() => draw({ levels: ['A', 'B', 'C'] })).toThrow(
      'LevelGrid levels must name 4 levels, lowest first; received 3',
    );
    expect(() => draw({ levels: ['A', 'B', '', 'D'] })).toThrow(
      'LevelGrid level name must not be empty',
    );
    expect(() => draw({ columns: ['Dawn', ''] })).toThrow(
      'LevelGrid column must not be empty',
    );
    expect(() =>
      draw({ rows: [{ label: 'Wed', cells: [{ level: 0 }] }] }),
    ).toThrow('LevelGrid row Wed must have a cell per column (3); received 1');
    expect(() =>
      draw({
        rows: [
          {
            label: 'Wed',
            cells: [{ level: 4 as never }, { level: 0 }, { level: 0 }],
          },
        ],
      }),
    ).toThrow('LevelGrid cell level must be one of 0, 1, 2, 3; received 4');
    expect(() =>
      draw({
        rows: [
          {
            label: 'Wed',
            cells: [{ level: 0, value: '' }, { level: 0 }, { level: 0 }],
          },
        ],
      }),
    ).toThrow('LevelGrid cell value must not be empty');
    expect(() => draw({ rows: [{ label: '', cells: [] }] })).toThrow(
      'LevelGrid row label must not be empty',
    );
    expect(() => draw({ transposeBelow: 'lg' as never })).toThrow(
      'LevelGrid transposeBelow must be md; received lg',
    );
  });
});

describe('LevelGrid colours', () => {
  it('lists four levels and hands each its fill, with no hex', () => {
    expect(levelGridLevels).toEqual([0, 1, 2, 3]);
    const css = generateStylesheet();
    const strong =
      'color-mix(in srgb, var(--sw-color-accent) 65%, var(--sw-color-text))';
    expect(css).toContain(
      `.sw-level-grid-level-1 { --sw-chart-fill: color-mix(in srgb, ${strong} 30%, var(--sw-color-surface)); }`,
    );
    expect(css).toContain(
      `.sw-level-grid-level-3 { --sw-chart-fill: ${strong}; }`,
    );
    expect(css).toContain(
      '.sw-level-grid-value {\n  background: var(--sw-color-surface);',
    );
    for (const name of [
      'sw-level-grid',
      'sw-level-grid-table',
      'sw-level-grid-cell',
      'sw-level-grid-value',
      ...levelGridLevels.map((level) => `sw-level-grid-level-${level}`),
    ])
      expect(utilityClassCatalog()).toContain(name);
  });

  it('draws each level a step of its own in forced colours, cells and swatches alike', () => {
    const css = generateStylesheet();
    for (const rule of [
      '.sw-level-grid-cell.sw-level-grid-level-0,\n  .sw-level-grid-level-0 .sw-chart-legend-swatch { background: Canvas; border: 1px solid CanvasText; }',
      '.sw-level-grid-cell.sw-level-grid-level-1,\n  .sw-level-grid-level-1 .sw-chart-legend-swatch { background: Canvas; border: 3px solid CanvasText; }',
      '.sw-level-grid-cell.sw-level-grid-level-2,\n  .sw-level-grid-level-2 .sw-chart-legend-swatch { background: GrayText; }',
      '.sw-level-grid-cell.sw-level-grid-level-3,\n  .sw-level-grid-level-3 .sw-chart-legend-swatch { background: Highlight; }',
      '.sw-level-grid-value { background: Canvas; color: CanvasText; }',
    ])
      expect(css).toContain(rule);
  });

  it('steps each level apart from the one before it by lightness, the highest 3:1 on the surface, in every palette', () => {
    forEveryTheme((colors, label) => {
      const strong = tintOver(colors.accent, 0.65, colors.text);
      const fills = levelGridLevels.map((level) =>
        tintOver(strong, levelGridShares[level], colors.surface),
      );
      expect(
        contrastRatio(fills[0]!, colors.surface),
        `${label} level 0`,
      ).toBeGreaterThanOrEqual(1.1);
      for (let level = 1; level < fills.length; level += 1)
        expect(
          contrastRatio(fills[level]!, fills[level - 1]!),
          `${label} levels ${level - 1} and ${level}`,
        ).toBeGreaterThanOrEqual(1.3);
      expect(
        contrastRatio(fills[3]!, colors.surface),
        `${label} level 3`,
      ).toBeGreaterThanOrEqual(3);
    });
  });
});
