import { type ChartStrokeTone, chartStrokeTones } from './css/chart-tones.js';
import { isOneOf } from './is-one-of.js';
import type { LineChartPoint } from './line-chart-input.js';

/**
 * A second, lighter series to compare the line with, such as the same
 * days last year placed on this year's dates: its name and its points by
 * date, in date order.
 */
export type LineChartComparison = {
  label: string;
  points: readonly LineChartPoint[];
};

/** A level across the plot, drawn dashed, such as a goal: its value and name. */
export type LineChartLevel = {
  value: number;
  label: string;
  /** The dashes' tone (default `neutral`, the muted colour). */
  tone?: ChartStrokeTone;
};

/** A span of dates shaded behind the line, such as a sale: its first and last dates and name. */
export type LineChartBand = {
  from: string;
  to: string;
  label: string;
  /** The shade's tone (default `neutral`). */
  tone?: ChartStrokeTone;
};

export type LineChartOverlays = {
  comparison?: LineChartComparison;
  level?: LineChartLevel;
  bands: readonly LineChartBand[];
  bandsLabel?: string;
};

type Refuse = (message: string) => never;
type Day = (what: string, value: string) => number;

/**
 * Refuses overlays a line chart cannot draw: a comparison or a level or a
 * band without words, a comparison with no points, comparison points out of date order, two on one
 * date (the table holds one comparison value a date) or not finite,
 * a level that is not finite, a band that ends before it starts, bands
 * without `bandsLabel`, and an unknown tone.
 */
export function assertLineChartOverlays(
  input: LineChartOverlays,
  {
    assertWords,
    day,
    refuse,
  }: {
    assertWords: (what: string, value: unknown) => void;
    day: Day;
    refuse: Refuse;
  },
): void {
  const assertTone = (what: string, tone: unknown) => {
    if (tone !== undefined && !isOneOf(chartStrokeTones, tone))
      refuse(
        `${what} must be one of ${chartStrokeTones.join(', ')}; received ${String(tone)}`,
      );
  };
  if (input.comparison) {
    assertWords('comparison label', input.comparison.label);
    if (input.comparison.points.length === 0)
      refuse('comparison must have points');
    let previous = -Infinity;
    for (const point of input.comparison.points) {
      const current = day('comparison x', point.x);
      if (current < previous)
        refuse(
          `comparison points must be in date order: ${point.x} comes after a later date`,
        );
      if (current === previous)
        refuse(`comparison must have one point a date: ${point.x}`);
      previous = current;
      if (typeof point.y !== 'number' || !Number.isFinite(point.y))
        refuse(`comparison y must be a finite number: ${String(point.y)}`);
    }
  }
  if (input.level) {
    assertWords('level label', input.level.label);
    if (
      typeof input.level.value !== 'number' ||
      !Number.isFinite(input.level.value)
    )
      refuse(
        `level value must be a finite number: ${String(input.level.value)}`,
      );
    assertTone('level tone', input.level.tone);
  }
  if (input.bands.length > 0) assertWords('bandsLabel', input.bandsLabel);
  for (const band of input.bands) {
    assertWords('band label', band.label);
    if (day('band to', band.to) < day('band from', band.from))
      refuse(`band must not end before it starts: ${band.label}`);
    assertTone('band tone', band.tone);
  }
}
