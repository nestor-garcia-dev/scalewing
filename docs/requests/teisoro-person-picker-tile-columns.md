Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: `PersonPicker tileColumns`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a store has two to five cashiers. Three across, four names are a row of three and an orphan; two across they are a block. `PersonPicker` fixed its `ListGroup` at three.
Existing surface this might already be: `ListGroup variant="tiles" tileColumns` (the picker's own list; using it directly loses the search, the focus and the names' matching).
Workaround I almost used: a hand-built `ListGroup` of tiles.

## Accepted API (2026-12-05)

- `PersonPicker tileColumns` (`ListGroupTileColumns`: 2, 3 or 4; default 3): the tiles' columns from `md`, one a row below it, with the search or without. An unknown count throws a `RangeError`.
- No new classes, tokens or dependencies.

Evidence: `person-picker.test.tsx`; gallery "PersonPicker" and `apps/gallery/e2e/pos-design-pass-2.spec.ts` (two across from md, one a row on a phone).
