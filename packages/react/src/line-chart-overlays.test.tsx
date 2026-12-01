import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { contrastRatio } from '@scalewing/tokens';

import {
  chartComparisonShare,
  chartStrokeColors,
  chartStrokeTones,
} from './css/chart-tones.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import {
  chartSourceColor,
  forEveryTheme,
  tintOver,
} from './every-theme.test-support.js';
import { ChartLegend, LineChart, type LineChartProps } from './index.js';
import { lineChartLayout } from './line-chart-layout.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

// This year's counts on Oct 5 to 7; last year's placed on the same dates,
// running a day further.
const points = [
  { x: '2026-10-05', y: 40 },
  { x: '2026-10-06', y: 60 },
  { x: '2026-10-07', y: 30 },
];
const comparison = {
  label: 'Last year',
  points: [
    { x: '2026-10-05', y: 35 },
    { x: '2026-10-06', y: 50 },
    { x: '2026-10-07', y: 45 },
    { x: '2026-10-08', y: 55 },
  ],
};
const short = (date: string) => `Oct ${Number(date.slice(8))}`;

function chart(props: Partial<LineChartProps> = {}) {
  return render(
    <LineChart
      bands={[{ from: '2026-10-06', to: '2026-10-07', label: 'Spring tide' }]}
      bandsLabel="Tide"
      comparison={comparison}
      formatDate={short}
      label="Herons counted"
      level={{ value: 80, label: 'Target' }}
      markers={[
        {
          x: '2026-10-06',
          label: 'R',
          description: 'Ringing day',
          tone: 'warning',
        },
      ]}
      markersLabel="Event"
      points={points}
      valueLabel="This year"
      {...props}
    />,
  );
}

function refusal(props: Partial<LineChartProps>): unknown {
  vi.spyOn(console, 'error').mockImplementation(() => undefined);
  try {
    chart(props);
    return null;
  } catch (error) {
    return error;
  }
}

describe('LineChart comparison, level, bands and lettered markers', () => {
  it('puts each in the hidden table: a column apiece, a row for every date either series has', () => {
    chart();
    const table = screen.getByRole('table', { name: 'Herons counted' });
    expect(
      within(table)
        .getAllByRole('columnheader')
        .map((cell) => cell.textContent),
    ).toEqual(['This year', 'Last year', 'Target', 'Tide', 'Event']);
    const rows = within(table)
      .getAllByRole('row')
      .slice(1)
      .map((row) =>
        Array.from(row.children).map((cell) => cell.textContent ?? ''),
      );
    expect(rows).toEqual([
      ['Oct 5', '40', '35', '80', '', ''],
      ['Oct 6', '60', '50', '80', 'Spring tide', 'Ringing day'],
      ['Oct 7', '30', '45', '80', 'Spring tide', ''],
      ['Oct 8', '', '55', '80', '', ''],
    ]);
  });

  it('names a band between dated rows on a row of its own first date', () => {
    chart({
      bands: [{ from: '2026-10-09', to: '2026-10-09', label: 'Neap tide' }],
      comparison: undefined,
      points: [
        { x: '2026-10-05', y: 40 },
        { x: '2026-10-12', y: 60 },
      ],
      markers: [],
    });
    const table = screen.getByRole('table', { name: 'Herons counted' });
    expect(
      within(table)
        .getAllByRole('row')
        .slice(1)
        .map((row) => row.textContent),
    ).toEqual(['Oct 54080', 'Oct 980Neap tide', 'Oct 126080']);
  });

  it('gives no row to a band outside the dates drawn', () => {
    chart({
      bands: [{ from: '2025-10-09', to: '2025-10-09', label: 'Old tide' }],
      comparison: undefined,
      markers: [],
    });
    const table = screen.getByRole('table', { name: 'Herons counted' });
    expect(within(table).getAllByRole('row')).toHaveLength(4);
    expect(table.textContent).not.toContain('Old tide');
  });

  it('draws the band under the grid, the level dashed, and the comparison lighter under the line', () => {
    const { container } = chart();
    const svg = container.querySelector('svg')!;
    const marks = Array.from(svg.children).map(
      (node) => node.getAttribute('class') ?? node.tagName,
    );
    // The band is drawn first, the level before the line's group.
    expect(marks[0]).toBe('sw-chart-band sw-chart-tone-neutral');
    expect(marks.indexOf('sw-chart-level sw-chart-tone-neutral')).toBeLessThan(
      marks.indexOf('sw-chart-tone-accent'),
    );
    const group = svg.querySelector('g.sw-chart-tone-accent')!;
    expect(group.firstElementChild?.getAttribute('class')).toBe(
      'sw-chart-comparison',
    );
    expect(
      group.querySelector('.sw-chart-comparison')?.getAttribute('points'),
    ).toMatch(/^(\S+,\S+ ){3}\S+,\S+$/);
    expect(svg.querySelectorAll('.sw-chart-marker')).toHaveLength(1);
    expect(svg.querySelector('.sw-chart-marker-label')?.textContent).toBe('R');
  });

  it('takes the level and the band in a tone of their own', () => {
    const { container } = chart({
      bands: [
        {
          from: '2026-10-05',
          to: '2026-10-05',
          label: 'Flood',
          tone: 'danger',
        },
      ],
      level: { value: 20, label: 'Floor', tone: 'success' },
    });
    expect(
      container.querySelector('.sw-chart-band')?.getAttribute('class'),
    ).toBe('sw-chart-band sw-chart-tone-danger');
    expect(
      container.querySelector('.sw-chart-level')?.getAttribute('class'),
    ).toBe('sw-chart-level sw-chart-tone-success');
  });

  it('labels the first and last dates of both series by default', () => {
    const { container } = chart();
    expect(
      Array.from(container.querySelectorAll('.sw-chart-category')).map(
        (node) => node.textContent,
      ),
    ).toEqual(['Oct 5', 'Oct 8']);
  });

  it('refuses overlays it cannot draw, saying what', () => {
    expect(refusal({ comparison: { label: 'Last year', points: [] } })).toEqual(
      new RangeError('LineChart comparison must have points'),
    );
    expect(refusal({ comparison: { label: ' ', points } })).toEqual(
      new RangeError('LineChart comparison label must not be empty'),
    );
    expect(
      refusal({
        comparison: { label: 'Last year', points: [...points].reverse() },
      }),
    ).toEqual(
      new RangeError(
        'LineChart comparison points must be in date order: 2026-10-06 comes after a later date',
      ),
    );
    expect(
      refusal({
        comparison: {
          label: 'Last year',
          points: [
            { x: '2026-10-05', y: 1 },
            { x: '2026-10-05', y: 2 },
          ],
        },
      }),
    ).toEqual(
      new RangeError(
        'LineChart comparison must have one point a date: 2026-10-05',
      ),
    );
    expect(
      refusal({
        comparison: {
          label: 'Last year',
          points: [{ x: '2026-10-05', y: Number.NaN }],
        },
      }),
    ).toEqual(
      new RangeError('LineChart comparison y must be a finite number: NaN'),
    );
    expect(refusal({ level: { value: Infinity, label: 'Target' } })).toEqual(
      new RangeError('LineChart level value must be a finite number: Infinity'),
    );
    expect(refusal({ level: { value: 1, label: '' } })).toEqual(
      new RangeError('LineChart level label must not be empty'),
    );
    expect(
      refusal({ level: { value: 1, label: 'T', tone: 'blue' as never } }),
    ).toEqual(
      new RangeError(
        'LineChart level tone must be one of accent, success, warning, danger, neutral; received blue',
      ),
    );
    expect(refusal({ bandsLabel: undefined })).toEqual(
      new RangeError('LineChart bandsLabel must not be empty'),
    );
    expect(
      refusal({
        bands: [{ from: '2026-10-07', to: '2026-10-06', label: 'Tide' }],
      }),
    ).toEqual(
      new RangeError('LineChart band must not end before it starts: Tide'),
    );
    expect(
      refusal({
        markers: [
          { x: '2026-10-06', label: 'R', description: ' ', tone: 'accent' },
        ],
      }),
    ).toEqual(new RangeError('LineChart marker description must not be empty'));
    expect(refusal({ ticks: ['2026-10-09'] })).toEqual(
      new RangeError(
        'LineChart tick must fall within the dates drawn: 2026-10-09',
      ),
    );
    // A tick on a date only the comparison has is drawn.
    expect(refusal({ ticks: ['2026-10-08'] })).toBeNull();
  });
});

describe('line chart layout with overlays', () => {
  const base = {
    width: 800,
    points: [
      { day: 100, y: 10 },
      { day: 102, y: 30 },
    ],
    curve: 'linear',
    domain: 'zero',
    area: false,
    markers: [],
    ticks: [],
    highlight: null,
    endLabel: '30',
    formatTick: String,
  } as const;

  it('spans both series on the time axis and takes the level into the scale', () => {
    const plain = lineChartLayout({
      ...base,
      comparison: [],
      level: null,
      bands: [],
    });
    const layout = lineChartLayout({
      ...base,
      comparison: [
        { day: 100, y: 5 },
        { day: 104, y: 20 },
      ],
      level: 90,
      bands: [{ from: 101, to: 101 }],
    });
    // The line ends half way: the comparison runs two days further.
    const end = layout.path.at(-1)!.x;
    const right = layout.comparison.at(-1)!.x;
    expect(end - layout.plot.left).toBeCloseTo((right - layout.plot.left) / 2);
    // The last value sits beside the line's end, not the comparison's.
    expect(layout.end?.x).toBeLessThan(right);
    // The level sits inside the plot, so the scale grew past 30 to hold it.
    expect(layout.level).toBeGreaterThanOrEqual(layout.plot.top);
    expect(Math.max(...layout.ticks.map((tick) => tick.value))).toBeGreaterThan(
      Math.max(...plain.ticks.map((tick) => tick.value)),
    );
    // The band covers day 101, half a day either side.
    const dayWidth = (right - layout.plot.left) / 4;
    expect(layout.bands[0]?.width).toBeCloseTo(dayWidth);
    expect(plain.comparison).toEqual([]);
    // With no comparison the line ends at the plot's end.
    expect(plain.path.at(-1)!.x).toBe(plain.plot.right);
    expect(plain.level).toBeNull();
  });

  it('draws no band that falls outside the dates drawn', () => {
    const layout = lineChartLayout({
      ...base,
      comparison: [],
      level: null,
      bands: [{ from: 200, to: 210 }],
    });
    expect(layout.bands).toEqual([null]);
  });
});

describe('LineChart overlay CSS and legend swatches', () => {
  it('keeps a comparison 1.5:1 on the surface and apart from its line, in every tone, palette and scheme', () => {
    forEveryTheme((colors, label, theme) => {
      for (const tone of chartStrokeTones) {
        const stroke = chartSourceColor(chartStrokeColors[tone], colors, theme);
        const lighter = tintOver(stroke, chartComparisonShare, colors.surface);
        expect(
          contrastRatio(lighter, colors.surface),
          `${label} ${tone} on the surface`,
        ).toBeGreaterThanOrEqual(1.5);
        expect(
          contrastRatio(lighter, stroke),
          `${label} ${tone} against its line`,
        ).toBeGreaterThanOrEqual(1.3);
      }
    });
  });

  it('draws the comparison lighter, the level dashed and the band as a quiet shade', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '.sw-chart-comparison {\n  fill: none;\n  stroke: color-mix(in srgb, var(--sw-chart-stroke) 45%, var(--sw-color-surface));',
    );
    expect(css).toContain(
      '.sw-chart-level {\n  stroke: var(--sw-chart-stroke);\n  stroke-dasharray: 5 4;\n  stroke-width: 1.5;\n}',
    );
    expect(css).toContain(
      '.sw-chart-band {\n  fill: color-mix(in srgb, var(--sw-chart-stroke) 14%, transparent);\n}',
    );
    expect(css).toContain(
      '.sw-chart-legend-level {\n  border-top: 1.5px dashed var(--sw-chart-stroke);',
    );
    expect(css).toContain(
      '.sw-chart-legend-band {\n  background: color-mix(in srgb, var(--sw-chart-stroke) 14%, transparent);\n  border: 1px solid color-mix(in srgb, var(--sw-chart-stroke) 40%, transparent);',
    );
    for (const name of [
      'sw-chart-comparison',
      'sw-chart-level',
      'sw-chart-band',
      'sw-chart-legend-comparison',
      'sw-chart-legend-level',
      'sw-chart-legend-band',
    ])
      expect(utilityClassCatalog()).toContain(name);
  });

  it('keys each overlay in the legend, in the tone the chart draws it', () => {
    render(
      <ChartLegend
        items={[
          { label: 'This year', swatch: 'line', tone: 'accent' },
          { label: 'Last year', swatch: 'comparison', tone: 'accent' },
          { label: 'Target', swatch: 'level', tone: 'neutral' },
          { label: 'Spring tide', swatch: 'band', tone: 'neutral' },
          { label: 'R Ringing day', swatch: 'marker', tone: 'warning' },
        ]}
      />,
    );
    const items = screen.getAllByRole('listitem');
    expect(
      items.map(
        (item) =>
          item.querySelector('.sw-chart-legend-swatch')?.className ?? '',
      ),
    ).toEqual([
      'sw-chart-legend-swatch sw-chart-legend-line',
      'sw-chart-legend-swatch sw-chart-legend-comparison',
      'sw-chart-legend-swatch sw-chart-legend-level',
      'sw-chart-legend-swatch sw-chart-legend-band',
      'sw-chart-legend-swatch sw-chart-legend-marker',
    ]);
    expect(items[2]?.className).toBe(
      'sw-chart-legend-item sw-chart-tone-neutral',
    );
  });
});
