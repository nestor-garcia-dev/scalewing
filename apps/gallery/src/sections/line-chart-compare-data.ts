import {
  type ChartLegendItem,
  type LineChartBand,
  type LineChartComparison,
  type LineChartLevel,
  type LineChartMarker,
  type LineChartPoint,
} from '@scalewing/react';

/** An October date, `YYYY-MM-DD`. */
function october(day: number): string {
  return `2026-10-${String(day).padStart(2, '0')}`;
}

/** Herons counted at the estuary each day of October so far. */
export const heronDays: LineChartPoint[] = Array.from(
  { length: 28 },
  (_, index) => ({
    x: october(index + 1),
    y: 40 + ((index * 7) % 23) + (index > 12 && index < 18 ? 25 : 0),
  }),
);

/** Last October's counts, placed on this year's dates, the whole month. */
export const heronsLastYear: LineChartComparison = {
  label: 'Last October',
  points: Array.from({ length: 31 }, (_, index) => ({
    x: october(index + 1),
    y: 38 + ((index * 5) % 19),
  })),
};

export const heronTarget: LineChartLevel = { value: 70, label: 'Target: 70' };

/** The spring tides, shaded. */
export const springTides: LineChartBand[] = [
  { from: october(6), to: october(9), label: 'Spring tide' },
  { from: october(20), to: october(23), label: 'Spring tide' },
];

/** Lettered events: the letter on the chart, the words in the table. */
export const heronEvents: LineChartMarker[] = [
  { x: october(14), label: 'R', description: 'Ringing day', tone: 'accent' },
  { x: october(18), label: 'S', description: 'Storm', tone: 'warning' },
];

export const heronKey: readonly ChartLegendItem[] = [
  { label: 'This October', swatch: 'line', tone: 'accent' },
  { label: 'Last October', swatch: 'comparison', tone: 'accent' },
  { label: 'Target: 70', swatch: 'level', tone: 'neutral' },
  { label: 'Spring tide', swatch: 'band', tone: 'neutral' },
  { label: 'R Ringing day', swatch: 'marker', tone: 'accent' },
  { label: 'S Storm', swatch: 'marker', tone: 'warning' },
];

export const heronTicks = [
  october(1),
  october(8),
  october(15),
  october(22),
  october(29),
];
