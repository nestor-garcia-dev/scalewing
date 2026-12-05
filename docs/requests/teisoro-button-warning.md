Scalewing request from Teisoro.

Status: accepted 2026-12-05 (Teisoro CAP-02, the POS design pass, second round: task 4328, the lane's and the back office's screens); staged as `@scalewing/react` 2.8.0.
Renderer: react
Missing surface: a status that is pressed: `Button variant="warning"`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the lane's header says "3 sales waiting to send" as a warning `Badge`, and a press on it must open the list. `Badge` is not a press control (root `AGENTS.md`), and no `Button` variant says "needs you": `danger` is a destructive action, `neutral` says nothing.
Existing surface this might already be: `Badge` (kept non-interactive: a second press control would repeat Button's focus ring, disabled states, sizes, `keyHint` and touch target), a `Badge` inside a `neutral` Button (draws the badge on the surface in the text colour, by design).
Workaround I almost used: `Box as="button"` round a `Badge`.

## Accepted API (2026-12-05)

- Decision: a Button variant, not a pressable Badge. One press API; Badge stays a statement.
- `Button variant="warning"` and `ButtonLink variant="warning"` (web only, as `neutral`; `webButtonVariants`): the warning tint (10 % of the warning colour in the surface) with its words in the warning ink (`css/tone-tint.ts`), a soft warning Badge's and a warning Notice's colours, 4.5:1 in every palette and scheme. Every Button size, state and prop applies. The words say the state; the colour is not the only cue.
- New class: `sw-button-warning`. No new tokens or dependencies.

Evidence: `button-warning.test.tsx`; gallery "Button" (every variant at every size) and `apps/gallery/e2e/pos-design-pass-2.spec.ts`.
