'use client';

import { formatBarChartValue } from '@scalewing/tokens';
import {
  forwardRef,
  type HTMLAttributes,
  useImperativeHandle,
  useRef,
} from 'react';

import { cx } from '../class-names.js';
import { type ChartDomain, chartDomains } from '../chart-scale-fit.js';
import { type ChartStrokeTone } from '../css/chart-tones.js';
import {
  assertLineChartInput,
  type LineChartMarker,
  type LineChartPeriod,
  type LineChartPoint,
  lineChartDay,
  lineChartDefaultTicks,
} from '../line-chart-input.js';
import { lineChartLayout } from '../line-chart-layout.js';
import {
  type LineChartBand,
  type LineChartComparison,
  type LineChartLevel,
} from '../line-chart-overlays.js';
import { lineChartColumns, lineChartRows } from '../line-chart-table.js';
import { type LineChartCurve, lineChartCurves } from '../line-chart-path.js';
import { ChartTable } from './chart/ChartTable.js';
import { useChartWidth } from './chart/use-chart-width.js';
import { LineChartDrawing } from './line-chart/LineChartDrawing.js';

export type {
  ChartDomain,
  LineChartBand,
  LineChartComparison,
  LineChartCurve,
  LineChartLevel,
  LineChartMarker,
  LineChartPeriod,
  LineChartPoint,
};
export { chartDomains, lineChartCurves };

export type LineChartProps = Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> & {
  /** Names the chart: the caption of the table that carries its figures. */
  label: string;
  /** Heads the table's value column; defaults to `label`. */
  valueLabel?: string;
  /** The values by date (`YYYY-MM-DD`), in date order. */
  points: readonly LineChartPoint[];
  /**
   * `linear` (the default) joins each point to the next; `step` holds a
   * value until the next date, as a balance that changes on a day does.
   */
  curve?: LineChartCurve;
  /**
   * The value axis's reach: `zero` (the default) runs through zero, so a
   * value's height is its size; `fit` runs from a little under the least
   * value (comparison and level included) to a little over the greatest, in
   * round steps, never crossing zero for values all on one side of it, so
   * a line that moves a little, such as a percent, shows its movement.
   */
  domain?: ChartDomain;
  /**
   * Fills the area between the line and zero with a tint of its tone (the
   * axis's nearer end when a fitted axis does not reach zero).
   */
  area?: boolean;
  /** The line's stroke tone (default `accent`). */
  tone?: ChartStrokeTone;
  /**
   * A second, lighter series in the line's tone to compare it with, such
   * as the same days last year placed on this year's dates. The time axis
   * spans both series' dates; the comparison has no dot or last value.
   */
  comparison?: LineChartComparison;
  /** A dashed level across the plot, such as a goal (the scale includes it). */
  level?: LineChartLevel;
  /** Spans of dates shaded behind the line, such as sales. */
  bands?: readonly LineChartBand[];
  /** Heads the table's column of band names; required with bands. */
  bandsLabel?: string;
  /**
   * Downward triangles on the line at some of its dates, with words: a
   * word or a letter ("P"), with the table's longer `description`.
   */
  markers?: readonly LineChartMarker[];
  /** Heads the table's column of marker words; required with markers. */
  markersLabel?: string;
  /** The dates labelled on the time axis; the first and last by default. */
  ticks?: readonly string[];
  /** A period to box, such as the current week. */
  highlight?: LineChartPeriod;
  /** Writes the last value beside the plot's end (default `true`). */
  endLabel?: boolean;
  /** Writes each figure in the table and the last value. */
  formatValue?: (value: number) => string;
  /** Writes the value axis; defaults to `formatValue`. */
  formatTick?: (value: number) => string;
  /** Writes a date for the time axis and the table; the date itself by default. */
  formatDate?: (date: string) => string;
};

const none: readonly never[] = [];
const sameDate = (date: string) => date;

/**
 * A value over time: a line through its points by date, straight or in
 * steps, optionally over a tinted area, with a lighter comparison series,
 * a dashed level, shaded bands, markers on chosen dates, a boxed period
 * and its last value beside its end. It fills its
 * container's width and is laid out for it, labelling fewer dates when
 * they would meet, never scrolling sideways. The drawing is hidden from
 * assistive technology; a visually hidden table named by `label` carries
 * every date, value, comparison value, level, band and marker. Pair it
 * with a `ChartLegend` (`line` in its tone, `comparison` in the same tone,
 * `level` and `band` in theirs, `marker` in each marker's, `box` in
 * `accent`), on the surface.
 * Input it cannot draw throws a `RangeError`.
 */
export const LineChart = forwardRef<HTMLDivElement, LineChartProps>(
  function LineChart(
    {
      area = false,
      bands = none,
      bandsLabel,
      className,
      comparison,
      curve = 'linear',
      domain = 'zero',
      endLabel = true,
      formatDate = sameDate,
      formatTick,
      formatValue = formatBarChartValue,
      highlight,
      label,
      level,
      markers = none,
      markersLabel,
      points,
      ticks,
      tone = 'accent',
      valueLabel,
      ...rest
    },
    ref,
  ) {
    assertLineChartInput({
      label,
      valueLabel,
      points,
      curve,
      domain,
      tone,
      markers,
      markersLabel,
      ticks,
      highlight,
      comparison,
      level,
      bands,
      bandsLabel,
    });
    const box = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => box.current!, []);
    const width = useChartWidth(box);
    const lastPoint = points.at(-1);
    const tickDates = ticks ?? lineChartDefaultTicks({ points, comparison });
    const layout = lineChartLayout({
      width,
      points: points.map((p) => ({ day: lineChartDay('x', p.x), y: p.y })),
      comparison: (comparison?.points ?? []).map((p) => ({
        day: lineChartDay('x', p.x),
        y: p.y,
      })),
      level: level ? level.value : null,
      bands: bands.map((band) => ({
        from: lineChartDay('from', band.from),
        to: lineChartDay('to', band.to),
      })),
      curve,
      domain,
      area,
      markers: markers.map((m) => ({
        day: lineChartDay('x', m.x),
        label: m.label,
      })),
      ticks: tickDates.map((date) => ({
        day: lineChartDay('tick', date),
        text: formatDate(date),
      })),
      highlight: highlight
        ? {
            from: lineChartDay('from', highlight.from),
            to: lineChartDay('to', highlight.to),
          }
        : null,
      endLabel: endLabel && lastPoint ? formatValue(lastPoint.y) : null,
      formatTick: formatTick ?? formatValue,
    });

    return (
      <div ref={box} className={cx('sw-chart', className)} {...rest}>
        <LineChartDrawing
          bandTones={bands.map((band) => band.tone ?? 'neutral')}
          layout={layout}
          levelTone={level?.tone ?? 'neutral'}
          markerTones={markers.map((m) => m.tone)}
          tone={tone}
        />
        <ChartTable
          caption={label}
          columns={lineChartColumns({
            valueLabel: valueLabel ?? label,
            comparison,
            level,
            bands,
            bandsLabel,
            markers,
            markersLabel,
          })}
          rows={lineChartRows({
            bands,
            comparison,
            formatDate,
            formatValue,
            highlight,
            level,
            markers,
            points,
          })}
        />
      </div>
    );
  },
);
