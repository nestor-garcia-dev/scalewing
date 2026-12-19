---
'@scalewing/react': minor
---

Three things a table of fields got wrong (Teisoro CAP-02/F-027). No prop, class or token is added, removed or renamed, and no new dependency. A pressed `Button` in a `Table` draws its ring just inside its edge, so the table's edge no longer cuts it and it does not read as a focus ring. A full-width `Stepper` with a `unit` centres its count and its unit in the frame, whatever the count's length; a browser without `field-sizing` draws it as before. A quiet `Field` that is `changed` or `warning` lies on the canvas's own control fill, not on the quiet grey, where its tint read as an error's. Request: `docs/requests/teisoro-marks-in-tables.md`.
