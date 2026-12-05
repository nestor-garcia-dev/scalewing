Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: `RadioGroup` and `Checkbox` keyboard focus as a tinted row, not a ring; room between a drawn `RadioGroup` legend and its first option. Replaces the ring of `teisoro-choice-row-focus-density.md` (2.7.0), whose "Not built: a tinted row" this answers.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: a reason sheet opens with the keyboard on its chosen option, and 2.7.0's ring round that row reads as a blue box drawn on the sheet every time one opens (the owner: "the blue selection looks off"). An independent design review asked for the chosen state as the dot only, keyboard focus as a tinted row behind control and label (the tint of the selected Find item row), a ring only on fields and buttons. The focus mark is private control chrome.
Existing surface this might already be: `TableRow current` and a `PickList`'s active row (the tint, kept as the one token); `ListRow selected` (a list of buttons, not a form's radios).
Workaround I almost used: app CSS on `.sw-radio-group-option:has(:focus-visible)`.

## Accepted API (2026-12-05)

- Keyboard focus on a `RadioGroup` option or a `Checkbox` row is the current tint (`css/current-tint.ts`: 8 % of the accent in the surface, the fill of `TableRow current`) behind the control and its words, with a bar in the accent, the focus ring's width (2 px), down the row's start edge. No outline. Both are one `::before` behind the row's content, a spacing step past the row's sides, so nothing moves. The default for every consumer, with no prop.
- Why the bar: the tint alone is not a focus mark. Against the surface it is 1.24:1 at most across the 18 palettes in light and dark (1.08:1 at least), and WCAG 1.4.11 asks 3:1 of a focus indicator; the radio's own mark does not change on focus, so nothing else carries it. The accent bar is 4.24:1 or more against the surface, 4.51:1 or more against the page background and 3.76:1 or more against the tint, in every palette and scheme (harvest dark is the least against the surface and the tint, cornflower light against the page). Options weighed: the tint alone (fails 1.4.11); the tint with the mark's edge in the accent (a second state on the mark, the defect 2.7.0 removed); the tint with a start bar (passes, and is the quietest that does). WCAG 2.4.7 (focus visible, AA) is met; 2.4.13 (focus appearance, AAA), which asks a perimeter's area, is not claimed, as for no other mark here but the ring.
- Muted words inside a focused row (a `RadioGroup` option's description) read as the text colour while the tint shows: muted on the tint is under 4.5:1 in six palette and scheme pairs (4.00:1 in harvest dark), the text colour never. A `Checkbox`'s description is a line under its row, outside the tint, and keeps the muted colour on the surface.
- Forced colours drop fills, so the bar (a border) is the mark there, in `Highlight`.
- A tile `Checkbox` and a `labelVisuallyHidden` one (a box with no row) keep the ring: bordered boxes take the ring a field and a button take.
- A drawn `RadioGroup` legend has a spacing step (8 px) under it (a fieldset's gap does not reach its legend, so the first option's row, and now its tint, touched it). Every RadioGroup with a drawn legend is 8 px taller; `legendVisuallyHidden` adds nothing.
- No new classes, tokens or dependencies.

Evidence: `choice-row.test.tsx` (the rule, the shared tint, the bar's contrast in every theme); gallery "Choice rows: focus and density", `apps/gallery/e2e/pos-design-pass-2.spec.ts` and `sheet-design-pass.spec.ts` (no outline on the row or the mark, a 2 px bar, the tint 8 px past the row, the legend clear of it, forced colours).
