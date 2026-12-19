---
'@scalewing/react': minor
---

A list of things to open, the web twin of native's (FutMas F-031 S15). Additive: no prop, class or token is removed or renamed, and no new dependency. `ItemGrid` (`label`, `items`, `actions`, `onAction`, `onEmptied`) draws cells two to a row, one in a narrow grid, each a button with a round mark and a name that opens the menu of what can be done with it; a command that takes the focused cell away moves the focus to its neighbour. `GlyphTile shape="round"` (default `square`; `glyphTileShapes`) draws the mark as a circle. `ActionMenu` shares its behaviour with the grid through a private part and draws and behaves as before. Requests: `docs/requests/futmas-web-item-grid.md`, `futmas-web-glyph-tile-round.md`.
