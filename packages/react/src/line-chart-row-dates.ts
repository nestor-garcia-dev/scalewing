import { type LineChartPoint } from './line-chart-input.js';
import {
  type LineChartBand,
  type LineChartComparison,
} from './line-chart-overlays.js';

export type LineChartRowDate = { date: string; index: number | null };

/**
 * The table's rows in date order: one per point of the line, then a row
 * for each comparison date the line has no point on, and one on the first
 * date of each band drawn that holds none of those dates (a sale between
 * two weekly points), so every band drawn is named; each placed by its
 * date.
 */
export function lineChartRowDates(
  points: readonly LineChartPoint[],
  comparison: LineChartComparison | undefined,
  bands: readonly LineChartBand[],
): LineChartRowDate[] {
  const rows: LineChartRowDate[] = points.map((point, index) => ({
    date: point.x,
    index,
  }));
  const dated = new Set([
    ...points.map((point) => point.x),
    ...(comparison?.points ?? []).map((point) => point.x),
  ]);
  const lineDates = new Set(points.map((point) => point.x));
  // YYYY-MM-DD dates compare in date order as text.
  const sorted = [...dated].sort();
  const first = sorted[0];
  const last = sorted.at(-1);
  const unheld = bands
    .filter(
      (band) =>
        first !== undefined &&
        last !== undefined &&
        band.to >= first &&
        band.from <= last &&
        !sorted.some((date) => date >= band.from && date <= band.to),
    )
    .map((band) => band.from);
  const extra = [
    ...new Set([
      ...(comparison?.points ?? []).map((point) => point.x),
      ...unheld,
    ]),
  ].filter((date) => !lineDates.has(date));
  // YYYY-MM-DD dates compare in date order as text; a sort is stable, so a
  // date's own points keep their order.
  return [...rows, ...extra.map((date) => ({ date, index: null }))].sort(
    (a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0),
  );
}
