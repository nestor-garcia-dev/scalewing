---
'@scalewing/react': patch
---

2.0.0's flush rule kept figures on one line, which widened tables; figures wrap as before 2.0.0. `Table flush` no longer sets `white-space: nowrap` on `numeric` cells and headers (a `min` figure column keeps its one line, as in 1.79.0), so a figure cell holding a field and its message, or a two-word figure header, fits its card again. A sortable header's button at a flush table's first or last cell now keeps inside the cell on the flush side (it reached a step into the cell's padding for its focus ring, which a flush edge has not, and widened the table by that step); its focus ring there is drawn inside the button, so the ring stays inside the table. A `min` text column still wraps in a flush table.

Request: `docs/requests/teisoro-data-table.md`.
