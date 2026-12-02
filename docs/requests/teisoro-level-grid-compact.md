Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `LevelGridCell.compactValue`; values on one line.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: on a phone the busy-hours cells wrap their own figures ("$1, / 440"). The consumer writes the short form ("$1.4K"); Scalewing decides where it shows.
Existing surface this might already be: `LevelGrid` `transposeBelow`.
Teisoro use: Sales › Overview's busy hours at 390.

## API (2026-12-01)

- `LevelGridCell.compactValue?: string`: shown in the value's place below `md` (the value from `md`), one of the two `display: none` at a time so only one is read. Needs a `value`; blank or without a value throws a `RangeError`.
- `.sw-level-grid-value` is `white-space: nowrap` (default change; was `overflow-wrap: anywhere`).

Evidence: `packages/react/src/level-grid-compact.test.tsx`; gallery "LevelGrid" (the wingbeats grid).

## Phone packing (2026-12-02, `@scalewing/react` 2.1.1)

Requested by Teisoro CAP-01 F-020-S27 task 3775 (phone rows): with `compactValue` the busy-hours grid still widened a 390 px page by 18 px (seven day columns, hour row headers, a card's padding). Below `md` the grid packs closer: `border-spacing: 1px`, headers `padding: 0 1px`, tiles `padding: 1px`, the value pill `padding-inline: 2px`. From `md` up nothing changes.

Evidence: `packages/react/src/level-grid-compact.test.tsx` ("packs a phone's tiles closer"); gallery "LevelGrid" at mobile-es (no sideways scroll); Teisoro's Sales overview journey at es 390.
