# A quiet Field, and a control at its end

Status: implemented for the react 2.21.0 release.

Scalewing request from Teisoro (CAP-02/F-027, task 5300).

Renderer: react
Missing surface: `Field` `variant="quiet"` and `trailing`.
Problem: a delivery's lines each hold a case size and a cost that are already right nearly every time. Framed, they compete with the count, the one thing to check; as text they cannot be changed in place. An invoice's cost is also typed by the case, the pound or the piece, and the unit belongs in the same frame as the figure.
Existing surface this might already be: `variant="read-only"` has the fill but refuses typing; `suffix` is text, not a control.
Teisoro use: Case and Cost on Receive, Billed and Cost on an invoice, a vendor's cases.

## Accepted API

- `variant="quiet"`: the subtle fill with a transparent edge at rest; the canvas's own control under the pointer or with focus. `error`, `invalid`, `changed` and `disabled` draw as on an outlined field. Size, type and touch target unchanged.
- `trailing?: ReactNode` on an `outlined` or `quiet` field with one native `input`: one control at the end of the frame, after the suffix. It names itself; a press on it never focuses the input; the frame's ring gives way to its own. A `Select` inside drops its frame.

The fill alone marks the box at rest, below 3:1 against a white page: accepted, since each has its label, value and unit, and the edge comes with reach, focus, any mark and forced colours.

Failure boundary: `trailing` on another variant or child throws a `TypeError`.

Evidence: `field-quiet.test.tsx`; gallery "Quiet controls and options with figures"; `apps/gallery/e2e/quiet-controls.spec.ts`.
