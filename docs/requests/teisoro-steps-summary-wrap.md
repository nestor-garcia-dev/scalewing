Scalewing request from Teisoro.

Status: shipped in `@scalewing/react` 1.77.1 (#343), for Teisoro F-020-S27 task 3765. Follow-up: on a phone the summary wrapped in the narrow room beside the title and broke inside a word ("emparejado / s"); it now takes its own line under the title (#347, `@scalewing/react` 1.78.1).
Renderer: react
Missing surface: a done `Step`'s summary that a phone shows whole.
Why Steps cannot do this today: the summary is one line cut with an ellipsis at every width. Beside a title on a 390 px screen it keeps about a quarter of the header, so Teisoro's first-time setup reads "3 de 3 em…" and "Archivo de exportación del …" on a phone, and the person cannot see what the done step holds without opening it again.
Existing surface this might already be: none; `titleDetail` is for an open step.
Workaround I almost used: shorter summaries in Teisoro; they still truncate in Spanish, and the words are the store's (a source name).
Teisoro use: Store settings › Sales › Set up Sales (`FeatureSetup`, `GuidedForm`), at 390.
Proposed API: no new prop. Below `md` the summary wraps on its own lines (`white-space: normal`, `overflow-wrap: anywhere`); from `md` up it stays the truncated line.
Behavior and failure boundary: CSS only; the header keeps its marker, title and Edit; nothing else changes.

Scalewing owns the rule, its test and gallery evidence. Teisoro owns the summary's words.
