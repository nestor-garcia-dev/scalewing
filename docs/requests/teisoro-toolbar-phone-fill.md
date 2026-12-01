Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.78.2 (PR #349; requested 2026-12-01, Teisoro CAP-01 F-020-S27 task 3780, the Holidays picker, owner decision D-27).
Renderer: react
Missing surface: below `md`, a `Toolbar`'s end controls take the row's width, and a `PeriodPicker` given that width fills it.
Why Toolbar and PeriodPicker cannot do this today: below `md` the end takes its own row but its controls keep their content width. A short period such as "Christmas Dec 25" leaves half the row empty under the chips; the approved mockups show the period as one full-width field under the chips on a phone. Teisoro may not write the media query itself.
Existing surface this might already be: `Select width="full"` (a select, not a period); none for `PeriodPicker`.
Workaround I almost used: none; Teisoro writes no CSS.
Teisoro use: every Sales view's head on a phone (the period picker, and on Holidays the holiday picker in its place).
Proposed API: no new prop. Below `md`, `.sw-toolbar-end > *` grows to share the row (`flex: 1 1 auto`). `PeriodPicker`'s frame grows to fill its root (`flex: 1 1 auto`) and its trigger puts the chevron at its end (`justify-content: space-between`); a content-width picker (from `md` up, or outside a toolbar) is unchanged.
Behavior and failure boundary: CSS only; no new props, classes or tokens.

Scalewing owns the rule, its test and gallery evidence. Teisoro owns the picker's words.
