---
'@scalewing/react': patch
---

`MarkdownView`'s parser, `markdown-it`, moves from 14.3.2 to 14.3.3, its maintenance release for two denial-of-service advisories: quadratic time on a long multi-line link reference definition (GHSA-gfr2-rv44-r23c) and on unclosed inline HTML (GHSA-vfgh-jcmw-g37q). No API changes. By CommonMark's own limit, a reference label over 999 characters is now text, and so is an HTML comment, declaration or CDATA after an unclosed one in its paragraph (escaped, never HTML).
