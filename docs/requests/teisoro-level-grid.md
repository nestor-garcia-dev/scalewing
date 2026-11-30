Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.74.0 (PR #331; requested 2026-11-30; Teisoro CAP-01 F-020-S08, the sales dashboard's busy hours, board D-23).
Renderer: react
Missing surface: `LevelGrid`, rows by columns whose cells are each at one of four levels, with a key and optional values, a text equivalent, turned on a phone.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the board's busy hours are weekdays by hours, each cell one of four levels (with the amount in it on request) and a key under it. Teisoro would have to invent the level fills (hex or mixes in JSX), the cell tiles and a phone layout.
Existing surface this might already be: `Table` (rows and cells, but no level tiles or key); `ScheduleGrid` (a grid of rows by columns for moving items between cells, a `role="grid"` with a roving focus: an editor, not a read-only picture); `ColumnChart` and `DataBar` (magnitudes, not levels); `ChartLegend` (reused here for the key's classes).
Workaround I almost used: a Teisoro table with inline background colours per level.
Teisoro use: Store total's busy hours, weekdays by hours (F-020 S10), the amounts optional.

## API (2026-11-30)

The piece is named by the board the product owner approved on 2026-11-30 (Teisoro F-020 D-23: "LevelGrid: rows by columns of four levels with a key and optional values; turns on a phone"); the props below are this repository's reading of it.

New exports: `LevelGrid`, `LevelGridProps`, `LevelGridRow`, `LevelGridCell`, `LevelGridLevel`, `levelGridLevels`. New classes: `sw-level-grid`, `sw-level-grid-table`, `sw-level-grid-cell`, `sw-level-grid-value`, `sw-level-grid-level-0` to `-3`. No tokens, layers or dependencies.

```ts
type LevelGridCell = { level: 0 | 1 | 2 | 3; value?: string };
type LevelGridRow = { label: string; cells: readonly LevelGridCell[] };
type LevelGridProps = {
  label: string; // the table's caption (visually hidden)
  columns: readonly string[];
  rows: readonly LevelGridRow[];
  levels: readonly string[]; // four names, lowest first: the key and each cell's hidden name
  transposeBelow?: 'md';
};
```

- A real table: a header per column and per row (muted, caption type), each cell a rounded tile in its level's fill. A cell's level name is a `sw-sr-only` span after its value, so it reads "14, Busy" (or "Busy"): the table is the text equivalent. The corner cell is an empty `td`, as in the charts' hidden tables.
- Fills: the accent moved 35 % toward the text colour (a strong accent, far from the surface in every palette, even a pale one), mixed into the surface at 10, 30, 60 and 100 %. Each level steps at least 1.3:1 from the one before, the lowest 1.1:1 from the surface (plus a hairline edge) and the highest 3:1, in every palette and scheme (unit test). No one ink keeps 4.5:1 on all four fills across palettes, so a value sits on a small pill of the surface in the text colour.
- Trade-off, accepted with the board: for a sighted reader a cell without a value is told by its fill's lightness and the key (neighbouring levels 1.3:1 apart, not the 3:1 of WCAG 1.4.11's non-text contrast; four steps between the surface and the text colour cannot all be 3:1 apart). Hue never carries it alone, assistive technology reads the level's name, forced colours draw distinct system-colour steps, and `value` puts the figure in the cell.
- The key is a list using ChartLegend's classes, each `bar` swatch reading the level's `--sw-chart-fill`.
- `transposeBelow="md"` renders the grid twice, the second turned (columns become rows), each hidden on its side of `md` with `sw-hide-*`, so only one is in the accessibility tree.
- Forced colours: the levels are an outline, a thick outline, GrayText and Highlight; values on Canvas.
- Fails closed: empty words, not four level names, a row without a cell per column, a level outside 0 to 3, a blank value, or an unknown `transposeBelow` throws a `RangeError`.

Evidence: `packages/react/src/level-grid.test.tsx` (the captioned table's headers and each cell's words, the key in order with hidden swatches, the turned table and its hide classes, one table without `transposeBelow`, the fail-closed cases, the level fills in the stylesheet, the steps in every palette and scheme); gallery "LevelGrid" (feeder visits by weekday and hour, plain and with counts) and `apps/gallery/e2e/level-grid.spec.ts` on desktop-en, mobile-es and forced-colors (one table shown, wide or turned, a cell's name, the key, no sideways scroll, axe WCAG A/AA, the fills stepping apart and values at 4.5:1 in light and dark, and under emulated forced colours each level's outline or system fill and the values on Canvas); the unit test also holds the forced-colours rules.

Not verified: Safari and Firefox; Teisoro's busy hours (F-020 S10).
