Scalewing request from Teisoro.

Status: accepted 2026-12-09 (Teisoro CAP-02, order to shelf, the back office's Price changes, Items' Print shelf tags for any set, and receiving's Check all: `docs/design/order-to-shelf-2026-12/notes-bo.md`, "New Scalewing components", and the boards `BoPriceChanges`, `BoItemsBar`, `BoReceive`); staged for the next `@scalewing/react` minor.
Renderer: react
Missing surface: `DataTable` `selection`, row selection built into `DataTable`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a list chooses rows, then acts on them in a form bar. Each page would hand-build its own check column on `Table` and lose `DataTable`'s phone list, paging and sorting, and the header's box must choose every row the list holds, across pages a page at a time cannot see.
Existing surface this might already be: `TableSelectCell` and `Checkbox` (`labelVisuallyHidden`, `indeterminate`), reused here; `ListRow selected` (one choice in place, not several).
Workaround I almost used: a first column whose `cell` draws a `Checkbox`, and a header cell with "Select all" wired by hand on every page.

## Accepted API (2026-12-09)

- `DataTable selection` (`DataTableSelection`): `selected` (a `ReadonlySet` of `rowKey`s, the consumer's), `onSelectedChange(next)` (the next set after a press, so the consumer has the count for its form bar), `rowLabel(row)` (each box's name, not drawn), `allLabel` (the header's box's name, the consumer's: "Select all", "Check all"), and `keys` (every key the list holds; a table of every row takes its rows' keys, a paged table needs it, by its type and a `RangeError`).
- Wide: a check column before the first (`TableSelectCell`, which gains `rowSpan` so the header's box spans both header rows under group headers), a chosen row drawn `TableRow selected` (in a flush table by its box alone, as the flush check cell has no padding for the bar), an empty cell in the total row and the note row one cell wider. Phone: each row's box is its `action` (a `listRow` `action` with it is a `RangeError`) and the header's box, its name drawn, sits over the list.
- The header's box is chosen when every key is and mixed (`aria-checked="mixed"`) when only some are; a press chooses all from none or mixed and none from all, keeping chosen keys outside the list. Every box is a native checkbox and its own tab stop, so Space toggles it; a press on it is never the row's `onOpen`. Works with sorting, paging, `onOpen`, `rowNote`, `currentRowKey` and a total. No new classes, tokens or dependencies.

Evidence: `data-table-selection.test.tsx`; gallery "DataTable selection" and `apps/gallery/e2e/order-to-shelf-wave2.spec.ts`.
