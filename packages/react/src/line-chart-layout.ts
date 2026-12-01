import {
  type ChartPlot,
  type ChartTick,
  endGutter,
  labelGutter,
  labelInside,
  valueTicks,
  valueY,
} from './chart-axis.js';
import {
  chartCompactWidth,
  chartGap,
  chartPlotHeight,
  chartTextWidth,
  chartType,
} from './chart-metrics.js';
import { chartScale, extentThroughZero } from './chart-scale.js';
import {
  type ChartDomain,
  extentOf,
  fittedChartScale,
} from './chart-scale-fit.js';
import { placeMarkers, type PlacedMarker } from './line-chart-markers.js';
import { spanBox, type SpanBox } from './line-chart-spans.js';
import { closingIndexes } from './line-chart-points.js';
import {
  areaPath,
  type ChartPoint,
  type LineChartCurve,
  linePath,
} from './line-chart-path.js';

export type LineChartLayoutInput = {
  width: number;
  /** The points as day counts, in date order. */
  points: readonly { day: number; y: number }[];
  /** The comparison's points as day counts, in date order; none without one. */
  comparison: readonly { day: number; y: number }[];
  /** The level's value, or none. */
  level: number | null;
  /** Each shaded band's first and last days. */
  bands: readonly { from: number; to: number }[];
  curve: LineChartCurve;
  /** `zero` runs the value axis through zero; `fit` fits it to the values. */
  domain: ChartDomain;
  area: boolean;
  /** Each marker's day (one of the points') and words. */
  markers: readonly { day: number; label: string }[];
  /** The days to label on the time axis, and their words. */
  ticks: readonly { day: number; text: string }[];
  /** The boxed period's first and last days. */
  highlight: { from: number; to: number } | null;
  /** The words at the line's last value, or none. */
  endLabel: string | null;
  formatTick: (value: number) => string;
};

export type LineChartLayout = {
  width: number;
  height: number;
  compact: boolean;
  plot: ChartPlot;
  ticks: ChartTick[];
  path: ChartPoint[];
  comparison: ChartPoint[];
  /** The level line's height, or none. */
  level: number | null;
  /** Each band's box, in band order (null when it falls outside the dates drawn). */
  bands: (SpanBox | null)[];
  area: ChartPoint[];
  last: ChartPoint | null;
  end: { x: number; y: number; text: string } | null;
  dateLabels: { day: number; x: number; y: number; text: string }[];
  highlight: SpanBox | null;
  markers: PlacedMarker[];
};

/**
 * The time axis's labels: each asked-for day at its place, kept inside the
 * chart, and thinned from the last back so no two meet.
 */
function dateLabels(
  ticks: LineChartLayoutInput['ticks'],
  x: (day: number) => number,
  width: number,
  y: number,
): LineChartLayout['dateLabels'] {
  const kept: LineChartLayout['dateLabels'] = [];
  const sorted = [...ticks].sort((a, b) => b.day - a.day);
  for (const tick of sorted) {
    const centre = labelInside(x(tick.day), tick.text, width);
    const half = chartTextWidth(tick.text) / 2;
    const next = kept[0];
    if (
      next &&
      centre + half + chartGap * 2 > next.x - chartTextWidth(next.text) / 2
    )
      continue;
    kept.unshift({ day: tick.day, x: centre, y, text: tick.text });
  }
  return kept;
}

/**
 * Lays a line chart out at a width: its value axis on the left (through
 * zero, or fitted to the values), the line through its points by date
 * (straight or in steps), the area under it, its last value beside the
 * plot's end, the time axis's labels (fewer when they would meet), the boxed
 * period, and each marker's triangle and words. A compact chart (under
 * `chartCompactWidth`) has a shorter plot.
 */
export function lineChartLayout(input: LineChartLayoutInput): LineChartLayout {
  const { width, points } = input;
  const compact = width < chartCompactWidth;
  const values = [
    ...points.map((p) => p.y),
    ...input.comparison.map((p) => p.y),
    ...(input.level === null ? [] : [input.level]),
  ];
  const scale =
    input.domain === 'fit'
      ? fittedChartScale(extentOf(values))
      : chartScale(extentThroughZero(values));
  const left = labelGutter(scale.ticks.map(input.formatTick));
  const right = Math.max(
    left + 1,
    width -
      endGutter({ width, left, axisWords: [], endLabel: input.endLabel })
        .gutter,
  );
  const top = chartGap + chartType.lineHeight / 2;
  const plot: ChartPlot = {
    left,
    right,
    top,
    bottom: top + chartPlotHeight(compact),
  };

  // The time axis spans the line's and the comparison's dates together.
  const days = [...points, ...input.comparison].map((p) => p.day);
  const first = days.length > 0 ? Math.min(...days) : 0;
  const span = days.length > 0 ? Math.max(...days) - first : 0;
  const dayWidth = span > 0 ? (right - left) / span : right - left;
  const x = (day: number) =>
    span > 0 ? left + (day - first) * dayWidth : (left + right) / 2;
  const placed = points.map((p) => ({
    x: x(p.day),
    y: valueY(p.y, scale, plot),
  }));
  const path = linePath(placed, input.curve);
  const comparison = linePath(
    input.comparison.map((p) => ({ x: x(p.day), y: valueY(p.y, scale, plot) })),
    input.curve,
  );
  const box = (period: { from: number; to: number }) =>
    days.length > 0
      ? spanBox(period, { first, span, x, dayWidth, plot })
      : null;
  const last = placed.at(-1) ?? null;

  // A marker sits on its day's last point, the day's closing value.
  const closing = closingIndexes(points.map((p) => p.day));
  const markerPoints = input.markers.map((marker) => ({
    x: x(marker.day),
    y: placed[closing.get(marker.day) ?? -1]?.y ?? plot.bottom,
    label: marker.label,
  }));

  return {
    width,
    height: plot.bottom + chartGap + chartType.lineHeight,
    compact,
    plot,
    ticks: valueTicks(scale, plot, input.formatTick),
    path,
    comparison,
    level: input.level === null ? null : valueY(input.level, scale, plot),
    bands: input.bands.map((band) => box(band)),
    // The area closes along zero, or the axis's nearer end when a fitted
    // axis does not reach zero.
    area: input.area
      ? areaPath(
          path,
          valueY(Math.min(Math.max(0, scale.min), scale.max), scale, plot),
        )
      : [],
    last,
    end:
      last && input.endLabel
        ? // Beside the line's own end, which comes before the plot's
          // when a comparison runs further; a chart of one date keeps it
          // past the plot, its lone point being in the middle.
          {
            x: (span > 0 ? last.x : right) + chartGap,
            y: last.y,
            text: input.endLabel,
          }
        : null,
    dateLabels: dateLabels(
      input.ticks,
      x,
      width,
      plot.bottom + chartGap + chartType.fontSize,
    ),
    highlight: input.highlight ? box(input.highlight) : null,
    markers: placeMarkers(markerPoints, plot),
  };
}
