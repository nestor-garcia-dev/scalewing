import {
  type ChartScale,
  chartScaleSteps,
  niceStep,
  tidyScaleValue,
} from './chart-scale.js';

/**
 * A value axis's reach: `zero` (the default) always runs through zero, so
 * a figure's height is its size; `fit` runs from just under the least value
 * to just over the greatest, so a line that moves a little (a percent
 * between 26.1 and 26.5) shows its movement.
 */
export const chartDomains = ['zero', 'fit'] as const;
export type ChartDomain = (typeof chartDomains)[number];

/** The share of the values' span a fitted axis leaves above and below them. */
export const fittedScalePadding = 0.1;

/** The least and greatest of some values, or 0 and 0 for none. */
export function extentOf(values: Iterable<number>): {
  min: number;
  max: number;
} {
  let min = Infinity;
  let max = -Infinity;
  for (const value of values) {
    if (value < min) min = value;
    if (value > max) max = value;
  }
  return min > max ? { min: 0, max: 0 } : { min, max };
}

/**
 * The room a fitted axis leaves either side: a share of the span, or of
 * the value itself when every value is the same (1 for zero).
 */
function fitPadding(extent: { min: number; max: number }): number {
  const span = extent.max - extent.min;
  if (span > 0) return span * fittedScalePadding;
  return Math.abs(extent.max) * fittedScalePadding || 1;
}

/**
 * A fitted value axis: the values' extent padded on both sides, never
 * padded across zero (all-positive values keep a floor of 0 at most, all
 * negative a ceiling of 0), then widened to whole round steps (about
 * `chartScaleSteps` of them) that hold it.
 */
export function fittedChartScale(extent: {
  min: number;
  max: number;
}): ChartScale {
  const pad = fitPadding(extent);
  const low =
    extent.min >= 0 ? Math.max(0, extent.min - pad) : extent.min - pad;
  const high =
    extent.max <= 0 ? Math.min(0, extent.max + pad) : extent.max + pad;
  const step = niceStep(high - low, chartScaleSteps);
  const first = Math.floor(low / step + 1e-9);
  const last = Math.max(first + 1, Math.ceil(high / step - 1e-9));
  const ticks: number[] = [];
  for (let index = first; index <= last; index += 1)
    ticks.push(tidyScaleValue(index * step, step));
  return { min: ticks[0]!, max: ticks.at(-1)!, step, ticks };
}
