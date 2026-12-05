Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: `Select invalid` (and `aria-describedby`).
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a row of an order's lines holds a `Select` beside `Field`s. `Field invalid` marks a field with no message line, so the row's one message sits under the row; `Select` could only be marked through `error`, which adds a line under it and makes its row taller than its neighbours.
Existing surface this might already be: `Field invalid` (a native control's; the same contract, now on Select), `Select error` (kept).
Workaround I almost used: `error=" "`.

## Accepted API (2026-12-05)

- `Select invalid` (boolean, default `false`): `aria-invalid` and the danger border with no message of its own. `error` implies it.
- `Select aria-describedby`: ids of the message said elsewhere, read before the control's own `error`.
- `Field` already had `invalid` (and reads its control's `aria-describedby`); `Combobox` and `MultiSelect` are not changed (not asked for).
- No new classes, tokens or dependencies.

Evidence: `select-invalid.test.tsx`; gallery "Select" and `apps/gallery/e2e/pos-design-pass-2.spec.ts` (as tall as the Select beside it, described by the row's message).
