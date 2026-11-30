---
'@scalewing/react': minor
---

`SectionNav` items gain `tag`: a short status after the label (and after the count pill), such as a warning `Badge`, inside the link so it is read in the link's name ("Sales Needs setup"), as `ListRow`'s `tag`. In a row it follows the label after the link's gap; in a side list (`verticalFrom`) it sits at the link's end, the label keeping its start. It never shrinks or wraps, so a long label wraps beside it. New class: `sw-section-nav-tag`. With `appearance="segmented"` it throws a `RangeError`. No new tokens or dependencies. Request: `docs/requests/teisoro-section-nav-tag.md`.
