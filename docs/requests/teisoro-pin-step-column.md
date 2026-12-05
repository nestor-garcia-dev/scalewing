Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: `PinField`'s dots centred without the pad; `PinStep` as one column the pad's width.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: at the lane's gate (a 560 px centred column) `PinStep` filled the column while its pad centred itself at 320 px, so Back, the cashier's name and the heading hung on the column's edge, 120 px left of the keys under them. A `PinField` without the pad drew its dots at the frame's start, a short row in a wide box. Both are the components' own layout.
Existing surface this might already be: none; a consumer cannot reach the pad's width.
Workaround I almost used: a 320 px wrapper round `PinStep` in app CSS.

## Accepted API (2026-12-05)

- `PinStep` is one column the pad's width (ten space-6, 320 px; `pinPadColumnWidth`), centred in whatever holds it: Back, the eyebrow and the heading start on the pad's start edge. The default, with no prop; in a column no wider than the pad nothing changes.
- `PinField`'s dots are centred in the field's frame, with the pad or without. The default, with no prop.
- New class: `sw-pin-step`. No new tokens or dependencies.

Evidence: `pin-step-column.test.tsx`; gallery "PinField" and "PinStep", `apps/gallery/e2e/pos-design-pass-2.spec.ts` (the dots' centre on the frame's, the heading and Back on the pad's edge, the step centred in its card).
