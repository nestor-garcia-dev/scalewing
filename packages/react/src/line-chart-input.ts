import { dayNumber } from './chart-dates.js';
import { type ChartStrokeTone, chartStrokeTones } from './css/chart-tones.js';
import { isOneOf } from './is-one-of.js';
import {
  assertLineChartOverlays,
  type LineChartOverlays,
} from './line-chart-overlays.js';
import { type ChartDomain, chartDomains } from './chart-scale-fit.js';
import { type LineChartCurve, lineChartCurves } from './line-chart-path.js';

/** A value on a date (`YYYY-MM-DD`). */
export type LineChartPoint = { x: string; y: number };

/**
 * A downward triangle on the line at one of its points' dates, with words:
 * a word or a letter ("P") drawn beside it, and optionally the longer
 * words the table says instead ("Price change").
 */
export type LineChartMarker = {
  x: string;
  label: string;
  tone: ChartStrokeTone;
  description?: string;
};

/** A period to box, from its first date to its last. */
export type LineChartPeriod = { from: string; to: string };

export type LineChartInput = LineChartOverlays & {
  label: string;
  valueLabel?: string;
  points: readonly LineChartPoint[];
  curve: LineChartCurve;
  domain: ChartDomain;
  tone: ChartStrokeTone;
  markers: readonly LineChartMarker[];
  markersLabel?: string;
  ticks?: readonly string[];
  highlight?: LineChartPeriod;
};

function refuse(message: string): never {
  throw new RangeError(`LineChart ${message}`);
}

function assertWords(what: string, value: unknown): void {
  if (typeof value !== 'string' || value.trim() === '')
    refuse(`${what} must not be empty`);
}

/** A date's day count, or a refusal naming what it was. */
export function lineChartDay(what: string, value: string): number {
  const day = typeof value === 'string' ? dayNumber(value) : null;
  if (day === null)
    refuse(`${what} must be a YYYY-MM-DD date: ${String(value)}`);
  return day;
}

function assertTone(what: string, tone: unknown): void {
  if (!isOneOf(chartStrokeTones, tone))
    refuse(
      `${what} must be one of ${chartStrokeTones.join(', ')}; received ${String(tone)}`,
    );
}

/**
 * The first and last day the time axis spans: the line's points and the
 * comparison's together, or none when neither has a point.
 */
export function lineChartDomain(
  input: Pick<LineChartInput, 'points' | 'comparison'>,
): { first: number; last: number } | null {
  const dates = [
    input.points[0]?.x,
    input.points.at(-1)?.x,
    input.comparison?.points[0]?.x,
    input.comparison?.points.at(-1)?.x,
  ].filter((date): date is string => date !== undefined);
  if (dates.length === 0) return null;
  const days = dates.map((date) => lineChartDay('x', date));
  return { first: Math.min(...days), last: Math.max(...days) };
}

/**
 * The dates the time axis labels when the consumer names none: the first
 * and last of the dates drawn, the line's and the comparison's together.
 */
export function lineChartDefaultTicks(
  input: Pick<LineChartInput, 'points' | 'comparison'>,
): string[] {
  const domain = lineChartDomain(input);
  if (domain === null) return [];
  const ends = [...input.points, ...(input.comparison?.points ?? [])]
    .map((point) => point.x)
    .filter((date) => {
      const day = lineChartDay('x', date);
      return day === domain.first || day === domain.last;
    });
  return [...new Set(ends)].sort();
}

/**
 * Refuses what a line chart cannot draw, with a `RangeError`: empty words, a
 * date that is not `YYYY-MM-DD`, points out of date order, a value that is
 * not finite, an unknown curve, domain or tone, a marker off the points'
 * dates or markers without `markersLabel`, a blank marker description, a
 * tick outside the dates drawn, a period that ends before it starts, and the
 * overlays' own refusals (`line-chart-overlays.ts`).
 */
export function assertLineChartInput(input: LineChartInput): void {
  assertWords('label', input.label);
  if (input.valueLabel !== undefined)
    assertWords('valueLabel', input.valueLabel);
  if (!isOneOf(lineChartCurves, input.curve))
    refuse(
      `curve must be one of ${lineChartCurves.join(', ')}; received ${String(input.curve)}`,
    );
  if (!isOneOf(chartDomains, input.domain))
    refuse(
      `domain must be one of ${chartDomains.join(', ')}; received ${String(input.domain)}`,
    );
  assertTone('tone', input.tone);
  let previous = -Infinity;
  for (const point of input.points) {
    const day = lineChartDay('point x', point.x);
    if (day < previous)
      refuse(
        `points must be in date order: ${point.x} comes after a later date`,
      );
    previous = day;
    if (typeof point.y !== 'number' || !Number.isFinite(point.y))
      refuse(`point y must be a finite number: ${String(point.y)}`);
  }
  const dates = new Set(input.points.map((point) => point.x));
  if (input.markers.length > 0) assertWords('markersLabel', input.markersLabel);
  for (const marker of input.markers) {
    if (!dates.has(marker.x))
      refuse(`marker x must be one of the points' dates: ${String(marker.x)}`);
    assertWords('marker label', marker.label);
    if (marker.description !== undefined)
      assertWords('marker description', marker.description);
    assertTone('marker tone', marker.tone);
  }
  assertLineChartOverlays(input, { assertWords, day: lineChartDay, refuse });
  const domain = lineChartDomain(input);
  for (const tick of input.ticks ?? []) {
    const day = lineChartDay('tick', tick);
    if (domain === null || day < domain.first || day > domain.last)
      refuse(`tick must fall within the dates drawn: ${tick}`);
  }
  if (input.highlight) {
    const from = lineChartDay('highlight from', input.highlight.from);
    const to = lineChartDay('highlight to', input.highlight.to);
    if (to < from) refuse('highlight must not end before it starts');
  }
}
