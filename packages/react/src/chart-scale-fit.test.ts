import { describe, expect, it } from 'vitest';

import {
  chartDomains,
  extentOf,
  fittedChartScale,
  fittedScalePadding,
} from './chart-scale-fit.js';
import { lineChartLayout } from './line-chart-layout.js';

describe('a fitted value axis', () => {
  it('lists the domains, zero first', () => {
    expect(chartDomains).toEqual(['zero', 'fit']);
    expect(fittedScalePadding).toBe(0.1);
  });

  it('takes the extent of the values alone, 0 to 0 for none', () => {
    expect(extentOf([26.1, 26.5, 24])).toEqual({ min: 24, max: 26.5 });
    expect(extentOf([])).toEqual({ min: 0, max: 0 });
  });

  it('fits a percent that moves a little, in round steps that hold it padded', () => {
    const scale = fittedChartScale({ min: 24, max: 26.5 });
    expect(scale.min).toBeLessThanOrEqual(24 - 0.25);
    expect(scale.max).toBeGreaterThanOrEqual(26.5 + 0.25);
    expect(scale.min).toBeGreaterThan(20);
    expect(scale.ticks).toEqual([23, 24, 25, 26, 27]);
    expect(scale.step).toBe(1);
  });

  it('never pads values all on one side across zero', () => {
    expect(fittedChartScale({ min: 0.1, max: 10 }).min).toBe(0);
    expect(fittedChartScale({ min: -10, max: -0.1 }).max).toBe(0);
  });

  it('spans zero for values either side of it', () => {
    const scale = fittedChartScale({ min: -5, max: 5 });
    expect(scale.ticks).toContain(0);
    expect(scale.min).toBeLessThan(-5);
    expect(scale.max).toBeGreaterThan(5);
  });

  it('gives a flat line room either side, and zero a step', () => {
    const flat = fittedChartScale({ min: 26.5, max: 26.5 });
    expect(flat.min).toBeLessThan(26.5);
    expect(flat.max).toBeGreaterThan(26.5);
    const zero = fittedChartScale({ min: 0, max: 0 });
    expect(zero.min).toBe(0);
    expect(zero.max).toBeGreaterThan(0);
  });

  it('closes an area along the axis bottom when it does not reach zero', () => {
    const layout = lineChartLayout({
      width: 800,
      points: [
        { day: 1, y: 26.1 },
        { day: 2, y: 26.5 },
      ],
      curve: 'linear',
      domain: 'fit',
      area: true,
      comparison: [],
      level: 24,
      bands: [],
      markers: [],
      ticks: [],
      highlight: null,
      endLabel: null,
      formatTick: String,
    });
    expect(layout.ticks[0]!.value).toBeGreaterThan(20);
    expect(layout.area.at(-1)!.y).toBeCloseTo(layout.plot.bottom);
    // The two points stand apart by more than a pixel or two.
    expect(layout.path[0]!.y - layout.path[1]!.y).toBeGreaterThan(10);
  });
});
