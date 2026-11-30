import { type ChartPlot, periodBox } from './chart-axis.js';

/** A span of the plot, such as the boxed period or a shaded band. */
export type SpanBox = { x: number; y: number; width: number; height: number };

/**
 * A span of days on the time axis as a box: its days, half a day past each
 * end, clipped to the plot. On a chart of one date it is the whole plot
 * when the span holds that date and nothing otherwise; a span wholly
 * outside the dates drawn is nothing.
 */
export function spanBox(
  period: { from: number; to: number },
  axis: {
    first: number;
    span: number;
    x: (day: number) => number;
    dayWidth: number;
    plot: ChartPlot;
  },
): SpanBox | null {
  const { first, span, x, dayWidth, plot } = axis;
  if (span === 0 && (period.from > first || period.to < first)) return null;
  const from = Math.max(x(period.from) - dayWidth / 2, plot.left);
  const to = Math.min(x(period.to) + dayWidth / 2, plot.right);
  if (to < from) return null;
  return periodBox(from, to - from, plot, 0);
}
