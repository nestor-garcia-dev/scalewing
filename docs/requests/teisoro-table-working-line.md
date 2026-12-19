# The working line of a table of controls

Status: implemented for the react 2.24.0 release.

Scalewing request from Teisoro (CAP-02/F-027, ordering pages).

Renderer: react
Missing surface: `Field` `trailingWidth`; a current row's tint past a flush table's words, with Stepper buttons that show on it; a quiet `Select` in the label type.
Problem: in a table flush with its card the current row's tint stops at its first and last words, so it looks clipped, and a Stepper's buttons have the tint's own lightness (1.00:1 in some palettes). A vendor that can be chosen reads larger than the same name in the next row, where it cannot. A cost's unit is as wide as its row's longest unit, so the figures of a column end at different places.
Existing surface this might already be: `DataTable currentRowKey`, `Select variant="quiet"` and `Field trailing`, all kept; a product cannot restyle them.
Teisoro use: New order, an order's lines, Cost on Receive and on a vendor's items.

## Accepted API

One default changes: a `Select` in a `Field`'s `trailing` is now at least 5.75rem wide. `trailingWidth="content"` gives the old width. The rest adds to what was there.

- `Field` `trailingWidth?: 'unit' | 'content'` (`FieldTrailingWidth`, `fieldTrailingWidths`). `unit`, the default, gives a trailing `Select` at least 5.75rem: room for "/unidad" and the chevron, the word at the start and the chevron at the end. `content` is the width it had before. An unknown value throws a `RangeError`.
- It is a least width and not a fixed one, so no unit is ever cut: a longer one widens its own Select, and lines up only with rows that offer it too. A short word leaves room before its chevron, which is what puts the chevrons on one line.
- It never asks for more than half the field's `width`. At `xs` (4rem) and `sm` (6rem) a 5.75rem unit would leave no room for the figure, and at `md` (8rem) about two digits, so there the Select is as wide as its longest option, or half the field when that is more (a few pixels, for "c/u" at `md`); a column lines up from `lg`. A field with no `width` in a narrow place needs `content`.
- A quiet `Select`'s words, shown and measured, are the label type at `md`. The figure after them keeps its type. An `xs` one stays in caption type.
- In a `flush` table in a `Card` whose side padding is step 3 or more, the current row and its note are tinted a step 3 (12 px) past their words on both sides. No column moves. A card with less padding, or a flush table in no card, has no room for it and is as before.
- In a current row a `Stepper`'s − and + take the quiet grey, and twice that under the pointer.
- On a coarse pointer, whose − and + are 44 px, a `Stepper` with a `unit` has a step 1 of padding round its count and not a step 2: "10.5 cases" needs 38 px in a 12rem column and had 34.

## How the tint gets there

The table's region clips at its padding box. While it holds a current row it takes 12 px of inline padding and the same negative margin, so its content box stays where it was, and the outer cells draw the tint into that padding as a shadow, which never adds to what scrolls. Pinned header and footer rows draw their glass as far, so the tint passes under them.

Known limit: with one `Card` in another, the nearer one decides whether there is room. With three or more, a narrow card anywhere inside one with room leaves the tint at the words, even when the nearest card has room: never too wide, at worst not widened.

In forced colours the fills are dropped, and the row keeps its outline at its words.

Evidence: `table-current-bleed.test.tsx`, `field-trailing-width.test.tsx`, `select-detail.test.tsx`; gallery "The working line"; `apps/gallery/e2e/table-working-line.spec.ts`.
