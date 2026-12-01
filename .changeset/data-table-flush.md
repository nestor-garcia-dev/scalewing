---
'@scalewing/react': minor
---

`DataTable` gains `flush?: boolean`: when given, it decides the wide table's flush (`Table flush`) on its own, over `inCard`; left out, `inCard` decides as before. So `inCard` with `flush={false}` draws a phone's rows plain (`ListGroup plain`) on a wide table that is not flush. `inCard` is unchanged. The wide table also no longer hands the row props it does not use to its table element. Request: `docs/requests/teisoro-data-table.md`.
