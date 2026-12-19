# A Field's value that may be a mistake

Status: implemented for the react 2.23.0 release.

Scalewing request from Teisoro (CAP-02/F-027, task 5350).

Renderer: react
Missing surface: `Field` `warning`; a whole focus ring and a select box on the first line in a table of fields.
Problem: a case of 400 lb where the last was 40 is likely a slip, and is still taken. `invalid` says it is wrong and stops a person; `changed` says only that it moved. In the same table the ring of the last column's field is cut by the table's edge, and the box of a row that holds two sizes sits between them.
Existing surface this might already be: `descriptionTone="warning"` tones the words, not the field.
Teisoro use: Case and Cost on Receive, Billed and Cost on an invoice.

## Accepted API

- `warning?: boolean`: the edge and the tint `changed` draws, in the warning color; `Mark` in forced colors. Never `aria-invalid`. `invalid` and `error` win over it; it wins over `changed`.
- In a `Table`, a field's and a `Stepper`'s ring is drawn inside the control's edge.
- With `verticalAlign="baseline"`, a `TableSelectCell`'s box is centred on the row's first line of text.
- A `Select` with `labelVisuallyHidden` stands on that line by its value, not by its hidden label.
- The current row's tint (`DataTable currentRowKey`) covers its `rowNote`.

Failure boundary: `warning` on a `read-only` or `title` field, or on a child that is no native control, throws a `TypeError`.

Evidence: `field-warning.test.tsx`, `table-layout.test.tsx`; gallery "Quiet controls and options with figures"; `apps/gallery/e2e/quiet-controls.spec.ts`.
