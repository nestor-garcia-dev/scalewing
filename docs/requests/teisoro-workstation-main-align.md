Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass: the lane's sheets, tables and close); staged as `@scalewing/react` 2.7.0.
Renderer: react
Missing surface: `WorkstationFrame mainAlign="center"`, a gate.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: before a sale the lane asks one thing on the whole screen (who is at the lane, a PIN, a closed day). The main column's one child fills the column, so a centred `Stack` centres its content across 1366 px with the tiles spread edge to edge; a bounded, doubly centred block needs a max width, which is not a token, and safe centring in a column that scrolls.
Existing surface this might already be: `sw-container-form` (420 px, a card's width), `MessageCard` (one message and a button), `PersonPicker` and `PinStep` (the gate's contents, kept).
Workaround I almost used: a `Grid` with empty columns either side.

## Accepted API (2026-12-05)

- `WorkstationFrame mainAlign` (`'fill'` default, `'center'`; `workstationMainAligns`, `WorkstationMainAlign`): with `center` each child of the main body is at most 35rem (560 px) wide, centred across the column, and the content is centred down it by auto margins, so content taller than the body starts at its top and scrolls. The consumer composes the gate (a title, one hint line, the tiles, a control under them) from a centred `Stack`. An unknown value throws a `RangeError`.
- New class: `sw-workstation-main-center`. No new tokens or dependencies.

Evidence: `workstation-frame.test.tsx`; gallery "WorkstationFrame" (the last frame, `?frame=workstation-gate`) and `apps/gallery/e2e/sheet-design-pass.spec.ts` (560 px, centred on both axes, its title in view in a 480 px window).
