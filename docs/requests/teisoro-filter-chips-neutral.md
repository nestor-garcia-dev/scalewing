Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `FilterChips selectedStyle="neutral"` and `FilterChips size`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the owner's rule is "blue only in a form bar or a sheet" (D-27: chosen chips are neutral dark across the app), and the chips must stand level with the other controls in one toolbar row; both are chip styling Teisoro cannot write.
Existing surface this might already be: `selectedStyle` (`solid` accent, `subtle` accent tint). Neutral is a third value of it.
Teisoro use: every chip row (Sales' departments, Services, Reports, Tasks) through Teisoro's one chips wrapper.

## API (2026-12-01)

- `selectedStyle="neutral"`: the chosen chip's fill and edge are the text colour, its words the surface (dark in light, light in dark; 4.5:1 in every palette). Class `sw-filter-chips-selected-neutral`, held at the chosen chip's own specificity so an error edge and forced colours still win.
- `size?: 'sm' | 'md'`, unset by default (the chips' own height, unchanged). `md`: the md control height in every density (the compact density's chips are otherwise a step under its md controls). `sm`: the sm control height, 44 px on a coarse pointer. Export `filterChipsSizes`, type `FilterChipsSize`; classes `sw-filter-chips-sm`, `sw-filter-chips-md`. An unknown size throws a `RangeError`.
- Note on 36 px: the proposal's 36 px toolbar is the compact density's md control. Scalewing adds no new step; a toolbar of md controls is 44 px in the comfortable density and 36 px in the compact one, level in both.

Evidence: `packages/react/src/filter-chips-neutral-size.test.tsx`; gallery "FilterChips neutral and size".
