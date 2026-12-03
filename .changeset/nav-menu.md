---
'@scalewing/react': minor
---

Add `NavMenu`, a narrow header's navigation as one button: the word for where the person is opens the destinations as a full-width list of links under the header, the rest of the page dimmed, with a dot when something waits at another destination (`NavMenuItem`, `NavMenuProps`). `SectionNav` takes `overflow` (`wrap`, the default, or `scroll`, for a `filled` row): the links stay on one line that scrolls inside itself, the current one in view and an edge with more links past it faded (`SectionNavOverflow`, `sectionNavOverflows`). Additive: everything without them is unchanged. Request: `docs/requests/teisoro-nav-menu.md`.
