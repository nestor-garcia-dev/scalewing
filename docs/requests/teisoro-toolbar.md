Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `Toolbar`, a page's control row with a start and an end.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Sales stacks its chips, stepper and date pill in a `Stack`, each hugging the left; the design puts the scope at the start and the period at the end of one row, on one line, and a row each on a phone. `Inline` with a spacer cannot drop the end to its own row below md without a media query, which Teisoro may not write.
Existing surface this might already be: `FilterChipsRow end` (chip groups only, aligned to their bottoms, for chips); `PageHeader actions` (the title row). A layout of any controls is a new, small surface.
Teisoro use: every Sales view's head (chips at the start, the period picker at the end), Reports.

## API (2026-12-01)

- `Toolbar` (`ToolbarProps`: a div's attributes, `children` the start, `end` the end). Classes `sw-toolbar`, `sw-toolbar-start`, `sw-toolbar-end`.
- One line, centred (controls of one height share a baseline), a space-3 between start and end and a space-2 inside each, each wrapping; the end pushed to the row's end. Below md: a row each, the end at the start edge.
- It sets no control heights: every control in it takes one size (`FilterChips size`, `PeriodPicker size`, a Button's `size`). It is a layout, not an ARIA toolbar (no role, no roving keys).
- A slot that draws nothing is left out.

Evidence: `packages/react/src/toolbar.test.tsx`; gallery "Toolbar", `apps/gallery/e2e/design-pass.spec.ts` (chips and the period at one height and one centre line; a row each on a phone).
