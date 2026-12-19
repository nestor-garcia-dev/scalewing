---
'@scalewing/react': minor
---

One default changes: a `Select` in a `Field`'s `trailing` is now at least 5.75rem wide (never more than half the field's `width`, so an `xs`, `sm` or `md` field keeps room for its figure), and the figures of a column end on one edge whatever units each row offers. `Field trailingWidth="content"` (`FieldTrailingWidth`, `fieldTrailingWidths`) gives the old width, as wide as its longest option; use it for a field with no `width` in a narrow place.

The working line of a table of controls (Teisoro CAP-02/F-027). No prop, class or token is removed or renamed, and no new dependency. In a `flush` table in a `Card` (side padding step 3 or more), a current row's tint runs 12 px past its words on both sides, its `rowNote` included, and no column moves; a `Stepper`'s buttons in it take the quiet grey, so they show on the tint. A quiet `Select`'s words are the label type at `md`, as the same name in a `Text variant="label"`. On a coarse pointer a `Stepper` with a `unit` has less padding round its count, so a two-digit half fits a narrow column. Request: `docs/requests/teisoro-table-working-line.md`.
