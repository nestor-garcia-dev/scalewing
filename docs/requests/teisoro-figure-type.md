Scalewing request from Teisoro.

Status: accepted 2026-12-03 (Teisoro CAP-02 F-002, the POS selling screen, 1366 × 768, touch and keyboard); staged as `@scalewing/tokens` 1.10.0 and `@scalewing/react` 2.6.0.
Renderer: react
Missing surface: the typography variants `figure` and `figureLg`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane's key numbers (total, price, weight, change due) are read from a step away. The largest size is `hero`, 56 px, a page's title at weight 700 without tabular figures.
Existing surface this might already be: `display` (40 px), used for the last item's price.

## Accepted API (2026-12-03)

- Tokens `typographyVariants.figure` (64/72/600, −1.9 px) and `figureLg` (128/136/600, −4 px), tabular; below `md` they step down to 40/48 and 64/72. Additive. Native reads them through `theme.typography` with no change, its `Text` included.
- `Text` draws both as a paragraph.

Evidence: `typography.test.ts`, `text-figure.test.tsx`, `css/stylesheet.test.ts`; gallery "Text".
