Scalewing request from Teisoro.

Status: accepted 2026-12-03 (Teisoro CAP-02 F-002, the POS selling screen, 1366 × 768, touch and keyboard); staged as `@scalewing/react` 2.6.0.
Renderer: react
Missing surface: `PickList`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Find item is a dialog with a field, its matches always open under it and a footer with Cancel and Add item, worked with ↑ ↓ Enter from the field. `ListGroup` rows take the focus themselves.
Existing surface this might already be: `Combobox` (a popover that closes), `CommandPalette` (its own dialog with no footer and no end value).

## Accepted API (2026-12-03)

- `PickList` (`label`, `labelVisuallyHidden`, `placeholder`, `query`, `onQueryChange`, `items`, `onPick`, `onActiveChange`, `emptyText`, `countText`, `rows`, `autoFocus`): an ARIA combobox over an always-open listbox. The first row is active; a press or Enter picks; filtering is the consumer's. The list keeps one height.
- CommandPalette's active row and its row's look are each defined once now (`use-active-row.ts`, `css/option-row.ts`), and the id part it shared with Combobox (`dom-id-part.ts`); both behave as before.
- New classes: `sw-pick-list*`. No new tokens or dependencies.

Evidence: `pick-list.test.tsx`; gallery "PickList" and `apps/gallery/e2e/pick-list.spec.ts`.
