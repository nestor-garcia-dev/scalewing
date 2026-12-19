# A typed half in a Stepper

Status: implemented for the react 2.21.0 release.

Scalewing request from Teisoro (CAP-02/F-027, task 5300).

Renderer: react
Missing surface: `Stepper` `precision`.
Problem: a case sometimes comes half full, so a count of cases is whole except when it is 1.5. `Stepper` refuses the point, and a plain `Field` loses − and +.
Teisoro use: Cases on an order, Received, and Correct.

## Accepted API

- `precision?: 1 | 0.5` (default `1`; `stepperPrecisions`). `0.5` takes a typed half with a point or a comma, and the decimal keypad. − and + and the step keys still move by `step`; `min`, `max` and `step` stay whole.

Failure boundary: an unknown precision, or a value that is not a multiple of it, throws a `RangeError`.

Evidence: `stepper-precision.test.tsx`; gallery "Quiet controls and options with figures"; `apps/gallery/e2e/quiet-controls.spec.ts`.
