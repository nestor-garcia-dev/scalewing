Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `LineChart domain="fit"`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a margin line between 26.1 % and 26.5 % on a 0–30 % axis draws the line, last year and the goal as three flat strokes; the axis is LineChart's.
Existing surface this might already be: none; ColumnChart keeps zero, as bars must.
Teisoro use: Sales › Trends' margin chart and the Overview chart's Margin % view.

## API (2026-12-01)

- `domain?: 'zero' | 'fit'`, default `zero` (unchanged). Exports `chartDomains`, type `ChartDomain`.
- `fit`: the extent of the points, the comparison and the level, padded by 10 % of its span (10 % of the value for a flat line, 1 for zero) on each side, never across zero when the values are all on one side, then widened to round steps (about four). The area closes along the axis's nearer end when the axis does not reach zero. An unknown domain throws a `RangeError`.

Evidence: `packages/react/src/chart-scale-fit.test.ts`; gallery "LineChart fitted axis".
