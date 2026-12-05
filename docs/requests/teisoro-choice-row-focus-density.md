Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass: the lane's sheets, tables and close); staged as `@scalewing/react` 2.7.0.
Renderer: react
Missing surface: `RadioGroup` and `Checkbox` keyboard focus drawn on the option's row, and `density="compact"` on both.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane's sheets (a void's reason, a tender's kind) open with the keyboard on the chosen option. The focus ring was drawn round the radio's dot, a second edge on the mark, so the focused chosen option read as a third state beside chosen and not chosen. Their rows are 44 px, which makes a five-option sheet taller than it needs on a mouse and keyboard lane. Both are private control chrome.
Existing surface this might already be: `ThemeProvider density="compact"` (every control on the page, not one list), `ListRow selected` (a list of buttons, not a form's radios).
Workaround I almost used: app CSS on `.sw-radio-group-mark`.

## Accepted API (2026-12-05)

- Keyboard focus on a `RadioGroup` option or a `Checkbox` is one 2 px accent ring round its row, the control and its words together (`:has(:focus-visible)` on the option's `label`), at the ring offset, following the row's `sm` corner radius. Nothing rings the dot or the box. A `Checkbox` with `labelVisuallyHidden` keeps the ring round its box, which is then the whole row; a `tile` Checkbox takes it round the tile. The chosen state is unchanged: the filled mark alone. This is the default for every consumer, with no prop: a ring round the mark is the defect. No layout moves (an outline takes no room).
- `RadioGroup density` and `Checkbox density` (`'comfortable'` default, `'compact'`; `choiceDensities`, `ChoiceDensity`): compact rows are 36 px (the compact scale's md height) on a fine pointer only, inside the density block's one `(pointer: fine)` query, so a touch screen keeps 44 px. A row's height is the private `--sw-choice-row-min-height`. An unknown density, and a compact tile Checkbox (a tile keeps its own height), throw a `RangeError`.
- New classes: `sw-radio-group-compact`, `sw-checkbox-compact`. No new tokens or dependencies.

Not built in 2.7.0: a tinted row for focus (the quiet fill alone is too faint a focus mark on the surface in some palettes). 2.8.0 builds it with an accent bar that carries the contrast, and drops the row ring: see `teisoro-choice-row-focus-tint.md`.

Evidence: `choice-row.test.tsx`; gallery "Choice rows: focus and density" and `apps/gallery/e2e/sheet-design-pass.spec.ts` (the ring on the row and not the mark, 36 px rows on a fine pointer and 44 px on a coarse one, forced colours).
