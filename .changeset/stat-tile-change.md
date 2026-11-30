---
'@scalewing/react': minor
---

`StatTile` gains `change` (how the value moved, on a line under it: the consumer's signed words, an optional `direction` arrow `up`, `down` or `flat`, a `tone` of `default`, `muted`, `success`, `danger` or `warning`, and muted `detail`; never colour alone), `secondary` (a second figure under a hairline with its own `label`, `change` and `caption`) and `compactBelow="md"` (below `md` a tighter tile, the value at the title size, the caption and each change's detail left out). A tile with a change or a second figure aligns to its top. New exports `StatTileChange`, `StatTileChangeDirection`, `StatTileChangeTone`, `StatTileSecondary`, `statTileChangeDirections`, `statTileChangeTones`. Blank words or an unknown direction, tone or breakpoint throw a `RangeError`. No new tokens or dependencies. Request: `docs/requests/teisoro-stat-tile-change.md`.
