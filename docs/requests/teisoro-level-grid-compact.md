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
