---
'@scalewing/react': minor
---

New `LevelGrid` (with `LevelGridProps`, `LevelGridRow`, `LevelGridCell`, `LevelGridLevel`, `levelGridLevels`): rows by columns whose cells are each at one of four levels, such as how busy each hour of each weekday is. A captioned table whose cells are tiles in their level's fill (the accent moved toward the text colour, mixed into the surface at four shares that step apart in lightness in every palette), an optional `value` on a surface pill, each cell's level name read after it, and a key of the four `levels` under it in ChartLegend's swatches. `transposeBelow="md"` turns it on a phone. A `RangeError` is thrown for blank words, a `levels` list that is not four names, a row without a cell per column, a level outside 0 to 3, or a `transposeBelow` other than `md`. No new tokens or dependencies. Request: `docs/requests/teisoro-level-grid.md`.
