Scalewing request from Teisoro.

Status: accepted 2026-12-09 (Teisoro CAP-02, order to shelf, F-016's Letter sheets of shelf tags, F-012's sale signs and the device's first-print test sheet: `docs/design/order-to-shelf-2026-12/notes-bo.md`, "New Scalewing components" and calls 8 and 10, and the boards `BoLabelsLetter`, `BoSaleSign`, `BoPrintLabels`); staged for the next `@scalewing/react` minor.
Renderer: react
Missing surface: `LabelSheet`, labels laid out on Letter pages and printed alone.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a Letter sheet of card stock is a fixed grid in inches with cut lines; it must print on a page set to Letter with no margin (`@page { size: Letter; margin: 0 }`) so that at Actual size the tags meet the cuts, without changing how the rest of the product prints, and without the page or a dialog around it.
Existing surface this might already be: none (`Grid` is a screen layout; `DocumentViewer` reads a PDF).
Workaround I almost used: a print stylesheet in the product with a global `@page` rule and a hand-made grid.

## Accepted API (2026-12-09)

- `LabelSheet` (`LabelSheetProps`, an accessible name, a `group`): `layout` (`tags`, the default, pages of 3 × 8 Letter tags with dotted cut lines; `signs`, a sign a page; `test`, one page of the cut lines and two inch rulers; `labelSheetLayouts`, `LabelSheetLayout`), `start` (1 to 24, tags only: the positions before it hatched on screen, a dashed outline in forced colours, blank on paper), `children` (`ShelfLabel`s, fragments opened, which take the sheet's size; another size is a `RangeError`; `tagsPerSheet`, 24), `note` (the test sheet's bottom margin) and `printOnly`.
- `printOnly`: a copy at the end of `body` (`sw-label-print`), laid out unseen on screen (a 1 px clipped, hidden box, so its labels measure themselves) and hidden from assistive technology, in the light theme; while it is mounted printing prints only those pages, the rest of `body` (a Dialog included) left off, each on the named page `sw-label-sheet` (`@page sw-label-sheet { size: letter; margin: 0 }`). The document's own `@page` is never set. The consumer calls `window.print()`. Every sheet mounted with `printOnly` prints, in mount order. A label printed alone takes the light theme's ink and paper.
- On screen the pages are real size on a stage that scrolls sideways, a tab stop with the focus ring only while it does or while it holds the focus. Classes `sw-label-sheet`, `sw-label-print`, `sw-label-sheet-{page,grid,cell,skip,sign-page,cuts,ruler,note}`. No new tokens or dependencies.

Evidence: `label-sheet.test.tsx`; gallery "LabelSheet" and `apps/gallery/e2e/order-to-shelf-wave2.spec.ts`, which prints the gallery to a PDF (one page for six tags and two for thirty, a 612 × 792 pt MediaBox, the first page at the page's corner, the gallery left off). Still to prove on the owner's printers and an iPad (Teisoro's call 8).
