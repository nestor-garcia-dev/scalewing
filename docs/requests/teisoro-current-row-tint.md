Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: one tint for "the row you are on": `PickList`'s active row in it, and `DataTable currentRowKey`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane's Find item sheet (a `PickList`) drew its active row in the quiet grey while the sale's table drew its current row in the accent tint, two marks for one idea on one screen; and a `DataTable` (the back office's lists) had no way to mark the row a field under it edits, which `Table`'s own `TableRow current` has.
Existing surface this might already be: `TableRow current` (kept; `DataTable` now reaches it), `ListRow selected` (a choice with a check, not a cursor).
Workaround I almost used: app CSS on `.sw-pick-list-item[aria-selected]`; a hand-built `Table` in place of `DataTable`.

## Accepted API (2026-12-05)

- `PickList`'s active row paints the current tint (`css/current-tint.ts`), not the quiet grey; its description and end value read as text, 4.5:1 on the tint in every palette. The default, with no prop. `CommandPalette`'s rows keep the grey (`optionRowRules` takes `activeFill`). Forced colours are unchanged (`Highlight`).
- `DataTable currentRowKey` (a string, the `rowKey` of one shown row): on a wide screen that row is `TableRow current` (the tint, `aria-current`, kept in view in a bounded table). A key no row has marks none. A phone's list draws no current row (a `ListRow` has no cursor state; `selected` is a choice).
- No new classes, tokens or dependencies.

Evidence: `current-row-marks.test.tsx`; gallery "Current rows: one tint" and `apps/gallery/e2e/pos-design-pass-2.spec.ts` (the list's active row and the table's current row compute to one colour, and the row follows the list).
