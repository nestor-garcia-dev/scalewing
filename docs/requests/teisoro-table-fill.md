Scalewing request from Teisoro.

Status: accepted 2026-12-03 (Teisoro CAP-02 F-002, the POS selling screen, 1366 × 768, touch and keyboard); staged as `@scalewing/react` 2.6.0.
Renderer: react
Missing surface: `Table maxHeight="fill"`, `TableRow current`, `TableCell labelVisuallyHidden`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the sale's lines fill the column with one line or forty, scroll inside it, and mark the line just scanned. A row count bounds a table by its rows, not its room; `selected` is a choice with a bar; a table's headings are always drawn.
Existing surface this might already be: `Table maxHeight={{ rows }}`, which this extends; `pressable` rows, which already do the press.

## Accepted API (2026-12-03)

- `Table maxHeight` takes `'fill'`: the flex column's remaining height, through a Card directly around it.
- `TableRow current`: an accent tint edge to edge, `aria-current`, kept in view in a bounded table without moving the page.
- `TableCell labelVisuallyHidden` on a header cell; an all-hidden header row takes no room.
- The scroll shift of a track's current link and of a row share one function (`scroll-into-track.ts`).
- New classes: `sw-table-fill`, `sw-table-row-current`, `sw-table-heading-hidden`. No new tokens or dependencies.

Evidence: `table-fill.test.tsx`; gallery "WorkstationFrame" and `apps/gallery/e2e/workstation-frame.spec.ts`.
