# Marks in a table of fields

Status: implemented for the react 2.27.0 release.

Scalewing request from Teisoro (CAP-02/F-027, the invoice and receiving pages), from its second independent UX check.

Renderer: react
Missing surface: none; three looks of what exists.
Problem: a pressed `Button` at the end of a table's row has its ring cut by the table's edge, and reads as focused. A full-width `Stepper` with a `unit` keeps a five-digit input, so "3 cases" sits against its frame's end, 4 px from it under a finger. A quiet `Field warning` lays its tint over the quiet grey, which reads pink, close to an error.
Existing surface this might already be: `Button aria-pressed`, `Stepper unit fullWidth` and `Field variant="quiet" warning`, all kept.

## Accepted behaviour

- In a `Table`, a pressed `Button`'s ring is 2 px just inside its edge. A `ButtonGroup`'s own pressed look is unchanged.
- A full-width `Stepper` with a `unit` gives its input the width of what it holds (`field-sizing: content`), so the pair is centred. Where the browser has no `field-sizing`, it is drawn as before.
- A quiet `Field` with `changed` or `warning` takes the canvas's control fill under its tint. Its edge and tint are as they were.

Evidence: `field-warning.test.tsx`, `field-quiet.test.tsx`, `stepper-unit.test.tsx`; gallery `quiet-controls.spec.ts`, `stepper-unit.spec.ts`.
