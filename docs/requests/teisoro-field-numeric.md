Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass: the lane's sheets, tables and close); staged as `@scalewing/react` 2.7.0.
Renderer: react
Missing surface: `Field numeric` (a figure's input: tabular, ending at the control's end, lined up with a numeric column) and `Field size="lg"`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane's count and receive tables hold a typed quantity per row under a right-aligned header and over a total. A `Field width="sm"` there is 96 px but starts at the column's start with its value at its start, so the boxes, the header and the total end on three different lines. Text alignment and figure style of a native input are canvas chrome. The lane's pay amount is one input a step larger than a form's.
Existing surface this might already be: `Field width` (the 96 px box, kept), `TableCell numeric` (the cell's own words), `Stepper` (a whole-number count with − and +, not a typed amount).
Workaround I almost used: an inline `style` on the input.

## Accepted API (2026-12-05)

- `Field numeric` (boolean, default `false`): the input's value in tabular figures ending at the control's inline end, in an adorned frame too. It changes the drawing only (the consumer keeps `inputMode`). In a `TableCell numeric`, a field with a `width` sits at the column's end, so its edge is the line the header's words and the totals end on. Needs one native `input` child (a `TypeError` otherwise).
- `Field size="lg"` (`fieldSizes`: `xs`, `md`, `lg`): the input, or its adorned frame, is the md control plus a space-3 step (56 px, 48 px in the compact density) with its value in the `title` type; the label and messages keep their size. Needs one native `input` child and is not a search field. `Select size` keeps its two sizes.
- An unknown `size` now throws a `RangeError` (it was drawn as `md`).
- New classes: `sw-field-numeric`, `sw-field-lg`. No new tokens or dependencies.

Not built: a `DataTable` input cell (a column's `cell` already renders a `Field`), a NumberField (parsing and formatting stay the consumer's).

Evidence: `field-numeric.test.tsx`; gallery "Field: numeric and lg" and `apps/gallery/e2e/sheet-design-pass.spec.ts` (the boxes, the header and the total end within a pixel of one line; 96 px; the lg frame 56 px at 20 px type).
