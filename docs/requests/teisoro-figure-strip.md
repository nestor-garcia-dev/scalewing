Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `FigureStrip`, a period's figures as one card.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: three StatTiles are three cards of uneven height; a past month leaves one tile at a third of the row; on a phone they stack to 540 px; the margin is a sentence. One card with columns of equal rows needs subgrid and a phone layout, which is Scalewing's CSS.
Existing surface this might already be: `StatTile` (one figure per card; `appearance="plain"` inside a card still has no shared rows or phone layout). StatTile stays; FigureStrip reuses its change line.
Teisoro use: Sales › Overview's tiles (D-27), the item page's header facts and period figures.

## API (2026-12-01)

- `FigureStrip` (`FigureStripProps`: a section's attributes, `columns`, `footer?`). `FigureStripColumn`: `label`, `span?` (muted after the label), `value`, `change?` (StatTile's `StatTileChange`), `secondary?` (`FigureStripSecondary`: `label`, `values?` up to two, `change?`). Exports `figureStripColumnLimit` (4), `figureStripSecondaryValueLimit` (2).
- One card (surface, hairline, large radius). From md: N equal columns divided by hairlines, each spanning four rows by subgrid (label, figure, change, secondary), so rows line up across columns; the secondary under a hairline, its label taking the free width and its figures in tabular numerals. One column (`sw-figure-strip-single`) puts the secondary at the end beside the figure. Below md: each column a row, label over secondary at the start, figure (title size) over change at the end, hairlines between. `footer`: muted caption under a hairline; left out when empty.
- Each column is a group named by its label and span. Forced colours keep every hairline.
- Fails closed (`RangeError`): 0 or more than 4 columns, a blank label or value, a blank secondary label, more than two secondary figures, a change StatTile refuses.

Evidence: `packages/react/src/figure-strip.test.tsx`; gallery "FigureStrip", `apps/gallery/e2e/design-pass.spec.ts` (equal heights and a shared secondary line from md; rows on a phone).
