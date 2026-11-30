import { type ChartTableRow } from './chart-table-rows.js';
import {
  type LineChartMarker,
  type LineChartPeriod,
  type LineChartPoint,
} from './line-chart-input.js';
import {
  type LineChartBand,
  type LineChartComparison,
  type LineChartLevel,
} from './line-chart-overlays.js';
import { closingIndexes } from './line-chart-points.js';
import { lineChartRowDates } from './line-chart-row-dates.js';

export type LineChartTableInput = {
  points: readonly LineChartPoint[];
  markers: readonly LineChartMarker[];
  highlight: LineChartPeriod | undefined;
  comparison?: LineChartComparison;
  level?: LineChartLevel;
  bands?: readonly LineChartBand[];
  formatDate: (date: string) => string;
  formatValue: (value: number) => string;
};

/**
 * The hidden table's columns after the dates: the value, then the
 * comparison, the level, the bands and the markers, each only when the
 * chart draws it.
 */
export function lineChartColumns({
  bands,
  bandsLabel,
  comparison,
  level,
  markers,
  markersLabel,
  valueLabel,
}: {
  valueLabel: string;
  comparison?: LineChartComparison;
  level?: LineChartLevel;
  bands: readonly LineChartBand[];
  bandsLabel?: string;
  markers: readonly LineChartMarker[];
  markersLabel?: string;
}): string[] {
  return [
    valueLabel,
    ...(comparison ? [comparison.label] : []),
    ...(level ? [level.label] : []),
    ...(bands.length > 0 && bandsLabel !== undefined ? [bandsLabel] : []),
    ...(markers.length > 0 && markersLabel !== undefined ? [markersLabel] : []),
  ];
}

/**
 * A line chart's hidden table rows: one per date (one per point where a
 * date has several), headed by the date in the consumer's words, holding
 * the line's value, the comparison's value that date, the level, the
 * names of the bands that hold the date and the words of its markers
 * (their `description` where given). A date's comparison value, bands and
 * markers sit in its closing row only; the rows inside the boxed period
 * are current.
 */
export function lineChartRows({
  bands = [],
  comparison,
  formatDate,
  formatValue,
  highlight,
  level,
  markers,
  points,
}: LineChartTableInput): ChartTableRow[] {
  const closing = closingIndexes(points.map((point) => point.x));
  const comparisonValues = new Map(
    (comparison?.points ?? []).map((point) => [point.x, point.y]),
  );
  return lineChartRowDates(points, comparison, bands).map(({ date, index }) => {
    const closes = index === null || closing.get(date) === index;
    const cells = [index === null ? '' : formatValue(points[index]!.y)];
    if (comparison) {
      const value = comparisonValues.get(date);
      cells.push(closes && value !== undefined ? formatValue(value) : '');
    }
    if (level) cells.push(formatValue(level.value));
    if (bands.length > 0)
      cells.push(
        closes
          ? bands
              .filter((band) => date >= band.from && date <= band.to)
              .map((band) => band.label)
              .join(', ')
          : '',
      );
    if (markers.length > 0)
      cells.push(
        closes
          ? markers
              .filter((marker) => marker.x === date)
              .map((marker) => marker.description ?? marker.label)
              .join(', ')
          : '',
      );
    return {
      key: `${date}-${index ?? 'extra'}`,
      header: formatDate(date),
      cells,
      current:
        highlight !== undefined &&
        date >= highlight.from &&
        date <= highlight.to,
    };
  });
}
