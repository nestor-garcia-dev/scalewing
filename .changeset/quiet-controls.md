---
'@scalewing/react': minor
---

Pages of lines that are already filled, where one figure a line is changed (Teisoro CAP-02/F-027). Additive: no prop, class or token is removed or renamed, and no new dependency. `Select` options take `description`, `end` (a figure at the end, shown after the label in the closed field), `badge` and `muted`, and `Select variant="quiet"` (`selectVariants`) draws no frame at rest. `Field variant="quiet"` is a soft fill with no edge at rest, and `Field trailing` holds one control, such as a unit's `Select`, at the end of the frame. `Stepper precision={0.5}` (`stepperPrecisions`) takes a typed half while − and + still move by `step`. A `Stepper` with a `unit` now keeps room for its count and unit, so a table gives its cell that width; before, it could shrink to nothing there (`width="full"` still shrinks with its row). Requests: `docs/requests/teisoro-select-option-figures.md`, `teisoro-field-quiet.md`, `teisoro-stepper-half.md`.
