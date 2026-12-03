Scalewing request from Teisoro.

Status: accepted 2026-12-03 (Teisoro CAP-02 F-002, the POS selling screen, 1366 × 768, touch and keyboard); staged as `@scalewing/react` 2.6.0.
Renderer: react
Missing surface: `Button keyHint`, and `KeyCap`, the key drawn as a small cap.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: every action on the lane has a key, drawn on its button (Find item F2, Pay F12). Words in a button join its accessible name, and a Badge on the blue button or a disabled one has the wrong colours.
Existing surface this might already be: CommandPalette's private key cap, the same drawing.
Workaround I almost used: a Badge, or the key in the label's words.

## Accepted API (2026-12-03)

- `Button keyHint`: the key as printed, drawn after the words and hidden from assistive technology; it sets `aria-keyshortcuts`, which a caller's own overrides. The consumer listens for the key. Blank throws.
- `KeyCap`: the cap alone, a `kbd`. CommandPalette's key rule moved to it (`css/css-key-cap.ts`); the palette looks the same and keeps its `sw-command-palette-key` class.
- New class: `sw-key-cap`. No new tokens or dependencies.

Not built: a pressable Badge (an `xs` Button does it), `ButtonLink keyHint` (no consumer).

Evidence: `key-cap.test.tsx`; gallery "Button" and `apps/gallery/e2e/pick-list.spec.ts`.
