Scalewing request from Teisoro.

Status: accepted 2026-12-09 (Teisoro CAP-02, order to shelf, the lane's boards: `docs/design/order-to-shelf-2026-12/notes-lane.md`, "Scalewing: what is added"; F-012 to F-015's sale lines and coupons); staged as `@scalewing/react` 2.9.0.
Renderer: react
Missing surface: `TableRow` `note` and `noteTone` (one quiet line under a row's first cell), and `TableRow` `nested` (a row that belongs to the row above).
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the sale's lines need a deal and its saving (success), "Never discount", "Waiting for its item" or "Sale price ended {date}" (muted) under an item's name, and a coupon under its line. Text glued into the name reads as the name; a second row for the line (as `DataTable rowNote` draws on a wide screen) is a row F5 or a press would take for a line.
Existing surface this might already be: `DataTable rowNote` (a row of its own under the row; kept), `TableRow variant="sub"` (a batch's item under a row header, with a guide bar, and only a row header indented; kept, and `nested` is refused with it), `ListRow note`.
Workaround I almost used: a `Stack` of `Text` in the first cell with a hand-picked colour, and an app class to indent the coupon.

## Accepted API (2026-12-09)

- `TableRow note` (a ReactNode; nothing for none) and `noteTone` (`muted`, the default, `success` or `warning`; `TableRowNoteTone`, `tableRowNoteTones`): one line in the data type under the first cell's own content (the first after a `TableSelectCell`, fragments looked into), inside that cell and outside its action button, so the row stays one row and the action's name stays the row's name. A table inside that cell gets no note. A first child that draws several cells: only the first of them draws the note (it claims it during render, keyed by its `useId`), so the words reach the page once, and only the first is indented. The row always hands its first cell its parts, so a note or nesting coming or going never remounts the cells. On the current row's tint a toned note moves toward the text colour; on a pressable row's fill it reads as text; a struck row mutes it.
- `TableRow nested` (boolean): its first cell (the same cell) is indented a space-5 step in every density and in a flush table; it is chosen, pressed, made current and removed as any row. Only with `variant="default"` (a `TypeError` otherwise).
- New classes `sw-table-row-note`, `sw-table-row-note-{muted,success,warning}`, `sw-table-cell-nested`. An unknown tone throws a `RangeError`. No new tokens or dependencies. The success and muted notes keep 4.5:1 on the surface in every palette; harvest light's warning is its own palette's gap, as a Text in it.

Evidence: `table-row-note.test.tsx`; gallery "Table: row notes and nested rows" and `apps/gallery/e2e/order-to-shelf-wave1.spec.ts`.
