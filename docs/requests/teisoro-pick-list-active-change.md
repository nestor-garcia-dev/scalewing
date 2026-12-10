Scalewing request from Teisoro.

Status: accepted 2026-12-09 (Teisoro CAP-02, the lane's Find item sheet, `apps/pos-lane/src/renderer/selling/FindSheet.tsx`); staged as `@scalewing/react` 2.9.0.
Renderer: react
Missing surface: none new. `PickList onActiveChange` reported the active row from a passive effect, so a consumer that keeps it in state (a Dialog's Add button) showed, and could pick, the row before for one commit after the rows changed.
Existing surface this might already be: `PickList` (fixed in place, its API unchanged).
Workaround I almost used: repeating PickList's first-row rule in the product to derive the row during its own render.

## Accepted change (2026-12-09)

- `onActiveChange` is called once per change and once at the start, as before, but never a commit late: a key or pointer move calls it from its own handler, so a consumer's state setter changes in the same commit as the rows (one render, no frame in between); new rows or new words, which the consumer's render starts, are derived during PickList's render and reported from a layout effect, which React runs and flushes before the browser paints and before any press or key is handled. The latest function passed is the one called; it need not be stable, and a new function no longer hears the current id again, only the next change.
- `CommandPalette`, which shares `useActiveRow`, is unchanged.

Evidence: `pick-list-active.test.tsx` (a Profiler shows the consumer's footer and the drawn row agree at every commit of a key or pointer move; a probe shows the report is made in the layout phase of the commit that draws new rows; the three tests fail on 2.8.0's effect).
