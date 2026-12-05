Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass: the lane's sheets, tables and close); staged as `@scalewing/react` 2.7.0.
Renderer: react
Missing surface: `TaskList equalRows`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane's close is five steps in order (a report, the terminal, the cash count, the drop, a report). `TaskList` is that list, plain and outside a card, but only the next step has a button, so its row is taller than the others and the list's rhythm changes as the close moves on. `Steps` is a form's stepper whose items are cards.
Existing surface this might already be: `TaskList` (kept: statuses, `numbered`, the action), `Steps` (cards that open), `ListGroup size="lg"` (rows of buttons, no status).
Workaround I almost used: an invisible button in every row.

## Accepted API (2026-12-05)

- `TaskList equalRows` (boolean, default `false`): every row's content box is at least the md control height, the height a row with an md `Button` has, so rows with and without an action are equal; a row whose words wrap further still grows.
- New class: `sw-task-list-equal-rows`. No new tokens or dependencies.

Evidence: `task-list-equal-rows.test.tsx`; gallery "TaskList" (the last list) and `apps/gallery/e2e/sheet-design-pass.spec.ts` (four rows within a pixel, before and after the action moves).
