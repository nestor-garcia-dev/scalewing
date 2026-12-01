---
'@scalewing/react': patch
---

Below `md` a done `Step`'s `summary` takes its own line under the title, lined up with it, and wraps there, breaking a word only when it alone is too long for the line; the title (shrinking and wrapping beside the marker, however long) and Edit keep the first line. Pass the summary as text: below `md` it is drawn under Edit, which follows it in the document. 1.77.1 wrapped it in the narrow room beside the title, where a word could break inside itself. From `md` up nothing changes. No new props, classes or dependencies. Request: `docs/requests/teisoro-steps-summary-wrap.md`.
