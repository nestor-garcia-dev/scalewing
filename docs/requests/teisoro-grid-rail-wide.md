Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: `Grid railWidth="wide"`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: receiving a delivery is the order's lines beside the form that receives one. The 20rem rail is too narrow for that form, and `columns={3}` with a `columnSpan={2}` child splits 2:1 from `md`, where a third of a tablet is narrower still. The split and where it folds are the grid's.
Existing surface this might already be: `Grid rail` (the 20rem rail, kept as the default), `Split` (a drag separator the page does not want).
Workaround I almost used: a five-column grid with spans of three and two (not a column count Grid has).

## Accepted API (2026-12-05)

- `Grid railWidth` (`'fixed'` default, `'wide'`; `gridRailWidths`, `GridRailWidth`; needs `rail`): `wide` lays the main column and the rail out 3:2 (`minmax(0, 3fr) minmax(0, 2fr)`) from the rail's breakpoint and one column below it. With `rail="lg"` the two stack between 48rem and 64rem, where two fifths is too narrow for a form. A `railWidth` without `rail`, or an unknown one, throws a `RangeError`.
- New classes: `sw-grid-rail-wide-md`, `sw-grid-rail-wide-lg`. No new tokens or dependencies.

Evidence: `grid-rail.test.tsx`, `grid.test.tsx`; gallery "Grid" and `apps/gallery/e2e/pos-design-pass-2.spec.ts` (3:2 at 1280 px, one column at 900 px).
