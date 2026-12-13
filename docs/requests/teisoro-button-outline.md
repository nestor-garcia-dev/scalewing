Scalewing request from Teisoro.

Status: accepted 2026-12-12 (Teisoro CAP-02, F-012 S09 the first wave's UX pass, task 4891, review item UX-15, owner-approved "Approve, build all"); staged as `@scalewing/react` 2.12.0.
Renderer: react
Missing surface: one small outlined button for an action inside a table row or a list row (Remove, Edit, Correct): `Button variant="outline"`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the back office draws row actions two ways today, `variant="neutral" size="sm"` (a grey fill: Remove a lane, Correct a delivery) and `variant="secondary" size="sm"` (Remove and Edit on a sale's rows). The boards draw one small outlined row button. `secondary` is outlined only where a palette's secondary fill is its surface (the default and sky), so it is not "outlined" in every palette, and on a current or chosen row its white fill covers the row's tint.
Existing surface this might already be: `Button variant="secondary"` (outlined only by palette, filled with the surface), `variant="ghost"` (no edge, accent words: reads as a link, not a row's button).
Workaround I almost used: `secondary` everywhere, or a class on a Button in the product.

## Accepted API (2026-12-12)

- `Button variant="outline"` and `ButtonLink variant="outline"` (web only, as `neutral` and `warning`; `webButtonVariants`): no fill, the border hairline (`--sw-color-border`) as its edge and its words in the text colour, the same in every palette and scheme. Every Button size, state and prop applies; a row action uses `size="sm"` and an `aria-label` that names its row ("Remove Grey heron").
- With no fill of its own it is treated as `ghost` is: `disabledAppearance="neutral"` fades it instead of drawing the grey fill, and a `Badge` inside keeps its own colours (`unfilledButtonVariants`, internal).
- New class: `sw-button-outline`. No new tokens or dependencies.

Evidence: `button-outline.test.tsx` (classes, rule, ButtonLink words with hover, the disabled and badge exclusions); `button.test.tsx`; gallery "Button" (every variant at every size) and its row-actions example.
