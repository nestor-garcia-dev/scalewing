Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `Table flush`; group headers; sort marks on the active column and on hover only.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a table inside a Card is inset 8 px from the card's title, so nothing in a card shares a left edge; the order sheet needs one "Week of" header over four week columns; ten quiet sort pairs on the Items header are noise. All three are Table's CSS.
Existing surface this might already be: `Table` itself; `colSpan`/`rowSpan`/`scope` already pass through `TableCell`, so only their look is added.
Teisoro use: `ReportTable` and `SettingsCard` tables in cards; the order sheet; Items.

## API (2026-12-01)

- `Table flush?: boolean` (default `false`): class `sw-table-flush`; every row's first cell loses its inline-start padding and its last its inline-end padding, after the density rules. Not with selected rows (their bar is drawn in that padding).
- Group headers: `TableCell as="th" scope="colgroup" colSpan={n}` is centred over its columns; a header with `rowSpan` in `thead` sits on the lower row's line (`vertical-align: bottom`). No new prop or class: native table semantics.
- Sort marks (default change): where a pointer can hover (`@media (hover: hover)`), a sortable column that is not sorted shows its quiet pair only while its button is hovered or focused; the pair keeps its room so nothing moves. Touch screens and forced colours keep the pair.

Evidence: `packages/react/src/table-flush-groups.test.tsx`, the existing table suites; gallery "Table flush and group headers".
