Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: `WorkstationFrame mainAlign="top"`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: taking a payment is a step worked beside the side column (the sale and its total). `mainAlign="center"` centres it down the column, so its heading floats at a height that depends on the step's length and never lines up with the side's heading; `fill` spreads it across 900 px. A bounded column needs the gate's width, which is not a token.
Existing surface this might already be: `mainAlign="center"` (the gate, kept), `sw-container-form` (420 px, a card's width).
Workaround I almost used: a centred `Stack` with a spacer under it.

## Accepted API (2026-12-05)

- `WorkstationFrame mainAlign` gains `'top'` (`workstationMainAligns` is now `['fill', 'center', 'top']`): each child of the main body at most 35rem (560 px) wide and centred across the column, as the gate, anchored at the body's top. The body's top padding is the side body's (spacing step 5), so the column's first line is level with the side's first line.
- New class: `sw-workstation-main-top`. No new tokens or dependencies.

Evidence: `workstation-frame.test.tsx`; gallery "WorkstationFrame" (the last frame, `?frame=workstation-top`) and `apps/gallery/e2e/pos-design-pass-2.spec.ts` (560 px, centred across, its heading on the side heading's line).
