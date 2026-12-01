Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `ListRow facts`, `ListGroup columns` with `ListRow cells`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: on a phone a report table becomes ListRows whose one `detail` is a run-on sentence ("200200 · Department Grocery · Supplier … · Units 13,298 · …"); the order sheet buries its week numbers in it. A row needs labelled facts in fixed columns, and number rows need a pinned header with the rows' numbers in its columns. Both are ListRow/ListGroup layout.
Existing surface this might already be: `ListRow detail` (one free line), `Table` (scrolls sideways on a phone). So ListRow and ListGroup are extended rather than a new component.
Teisoro use: `ReportTable`'s phone rows (By department, Items, Trends, Holidays, Import status) and the order sheet at 390.

## API (2026-12-01)

- `ListRow facts?: readonly ListRowFact[]` (`{ label, value, tone? }`, 1 to 3, `listRowFactLimit`): a line under the title and value across the row, three fixed columns whatever the count (the third at the end), each a muted caption label over its value in tabular numerals, `tone` one of ListRow's value tones. A pressable row is described by the line.
- `ListGroup columns?: readonly ListGroupColumn[]` (`{ label, align? }`, 2 to 8, `listColumnCounts`): a header of the labels, hidden from assistive technology, pinned to the page's top (or the group's region with `maxHeight`) on the surface, in equal columns; not with `tiles`.
- `ListRow cells?: readonly ListRowCell[]` (`{ value, tone? }`): one per column, on a line under the title, each read after its column's hidden label ("Avg 25.4"), figures at the end unless the column is `align: 'start'`.
- Fails closed (`RangeError`): facts and cells on one row, facts outside 1 to 3, blank words, an unknown tone, cells outside a ListGroup with columns or not one per column, a column count outside 2 to 8, columns with tiles.
- New classes: `sw-list-row-lined`, `sw-list-row-facts`, `sw-list-row-fact`, `sw-list-row-fact-label`, `sw-list-row-fact-value`, `sw-list-row-cells`, `sw-list-row-cell`, `sw-list-columns-head`, `sw-list-column`, `sw-list-cell-start`, `sw-list-columns-2` to `-8`.

Evidence: `packages/react/src/list-row-line.test.tsx`; gallery "ListRow facts and columns", `apps/gallery/e2e/design-pass.spec.ts`.
