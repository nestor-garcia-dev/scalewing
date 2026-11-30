Scalewing request from Teisoro.

Status: implemented on `teisoro/line-chart-comparison` (requested 2026-11-30; Teisoro CAP-01 F-020-S08, the sales dashboard's charts, board D-23).
Renderer: react
Missing surface: `LineChart` `comparison` (a lighter second series), `level` (a dashed level line), `bands` (shaded spans of dates) and a marker `description` (a lettered marker), each in the hidden table and with a `ChartLegend` swatch (`comparison`, `level`, `band`).
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the board's charts show this year against last year (lighter), a margin goal as a dashed line, sale periods shaded and price and cost changes as lettered markers ("P", "C"), each in the legend and the "as a table" equivalent. Only the chart can draw them on its own scale.
Existing surface this might already be: `LineChart` (one series, markers, one boxed period): extended here. Its `highlight` boxes a single current period with a dashed edge; bands are several shaded spans with names, so they are their own prop. Its markers already take short words, so a letter is a marker whose table words are its `description`. `ColumnChart` has a second line on its own scale, not a comparison on the same scale.
Workaround I almost used: two `LineChart`s stacked in one box, and an absolutely placed dashed rule.
Teisoro use: the Sales views' charts (sales and margin against last year with the margin goal) and the item page's 52 weeks (sale periods shaded, P and C markers), F-020 S09, S10, S14 and S24.

## API (2026-11-30)

The pieces are named by the board the product owner approved on 2026-11-30 (Teisoro F-020 D-23: "LineChart: a lighter second series and a dashed level (the goal), each in the legend and the table equivalent"; "shaded spans (sale periods) and lettered event markers (price, cost changes), each in the legend"); the props below are this repository's reading of it.

New exports: `LineChartComparison`, `LineChartLevel`, `LineChartBand`. New classes: `sw-chart-comparison`, `sw-chart-level`, `sw-chart-band`, `sw-chart-legend-comparison`, `sw-chart-legend-level`, `sw-chart-legend-band`. `chartLegendSwatches` gains `comparison`, `level` and `band`. No tokens, layers or dependencies.

```ts
type LineChartComparison = { label: string; points: readonly LineChartPoint[] };
type LineChartLevel = { value: number; label: string; tone?: ChartStrokeTone }; // neutral
type LineChartBand = {
  from: string;
  to: string;
  label: string;
  tone?: ChartStrokeTone;
}; // neutral
type LineChartMarker = {
  x: string;
  label: string;
  tone: ChartStrokeTone;
  description?: string;
};
// LineChartProps gains: comparison?, level?, bands?, bandsLabel? (required with bands)
```

- The comparison is drawn under the line in the line's tone, its stroke mixed 45 % into the surface (1.5:1 or more on the surface and 1.3:1 from its line in every stroke tone, palette and scheme, unit test), with no dot or last value. The time axis spans both series' dates (the default ticks are the first and last of them), and the line's last value sits beside the line's own end.
- The level is a 1.5 px dashed line (5 4) across the plot in its tone (muted by default); the scale takes it in.
- A band is a shade of its tone (14 % over transparency) behind the grid, half a day past each end, as the boxed period; outside the dates drawn it is not drawn.
- The hidden table: a column each for the comparison, the level (its value on every row), the bands (`bandsLabel`, the names of the bands holding the date) and the markers (a marker's `description`, else its `label`), and a row for every date either series has, plus the first date of any band drawn that holds none of them (so every band is named), in date order.
- Legend swatches read the same tone class: `comparison` the lighter stroke, `level` a dashed rule at the level's width, `band` the shade with a hairline edge.
- Forced colours: the comparison in GrayText, the level in CanvasText, a band as a dashed GrayText outline; the swatches likewise.
- Fails closed: blank words, a comparison with no points, comparison points out of date order, two on one date or not finite, a level that is not finite, a band that ends before it starts, bands without `bandsLabel`, a blank marker description or an unknown tone throws a `RangeError`.

Evidence: `packages/react/src/line-chart-overlays.test.tsx` (the table's columns and rows for both series, the drawing order, tones, default ticks over both series, the refusals, the layout spanning both series, the scale taking in the level, the band's width, the last value beside the line's end, the CSS and legend swatches, the comparison's contrast in every palette); the existing LineChart and ChartLegend suites; gallery "LineChart" (herons this October against last October, a target, spring tides and R and S events, with its legend) and `apps/gallery/e2e/line-chart.spec.ts` on desktop-en, mobile-es and forced-colors (emulated: the table, two bands, the lettered markers, the dashed level, each swatch the colour of its mark, system colours in forced colours, no sideways scroll, axe WCAG A/AA).

Not verified: Safari and Firefox; Teisoro's charts (F-020 S09 onward).
