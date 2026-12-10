---
'@scalewing/react': minor
---

The shelf parts of Teisoro's order to shelf, all additive.

- `DataTable selection` (`DataTableSelection`): a check column on a wide screen and a box at each row's end on a phone, the header's box choosing every key the list holds across its pages; the chosen keys are the consumer's. `TableSelectCell` gains `rowSpan`.
- `ShelfLabel`: one shelf label at its real size (Letter tag, roll tag or sign), its UPC-A or EAN-13 bars drawn as SVG, giving way by whole lines when its fields are more than its paper holds. `isShelfBarcode` checks a code before drawing it.
- `LabelSheet`: Letter pages of labels (tags with cut lines and a start position, signs, or the test sheet), printed alone with `printOnly` on a named page set to Letter with no margin. Its stage is a tab stop while it scrolls sideways or holds the focus. `tagsPerSheet` is 24.
- `SectionNav fullWidthBelow`: a segmented row shares a phone's width instead of scrolling.

Behaviour change for existing consumers, with no prop: every `SectionNav` link's words now sit in a `sw-section-nav-label` span.

New classes `sw-shelf-label*`, `sw-label-sheet*`, `sw-label-print`, `sw-section-nav-full-below-md` and `sw-section-nav-label`; no new tokens and no new dependencies. The detail is in the README and the requests: `docs/requests/teisoro-data-table-selection.md`, `teisoro-shelf-label.md`, `teisoro-label-sheet.md`, `teisoro-section-nav-full-width.md`.
