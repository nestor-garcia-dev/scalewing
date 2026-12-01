---
'@scalewing/react': patch
---

Below `md` a `Toolbar`'s end controls share the end's row (`.sw-toolbar-end > * { flex: 1 1 auto; }`), so a phone shows the period across the screen under the chips; and a `PeriodPicker` given more width than its words need fills it, its frame growing (`flex: 1 1 auto`) and its field putting the chevron at its end (`justify-content: space-between`). A content-width picker, from `md` up or outside a toolbar, is unchanged. No new props, classes, tokens or dependencies. Request: `docs/requests/teisoro-toolbar-phone-fill.md`.
