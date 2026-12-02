Scalewing request from Teisoro.

Status: accepted 2026-12-02 for `@scalewing/react` 2.4.0 (Teisoro CAP-02/F-001 S13 task 3920; the owner's review note "they look really wide compared to regular sign in cards on major websites ... fix this in Scalewing so it fixes it everywhere").
Renderer: react
Missing surface: a centred column for a short form on its own, narrower than the reading width.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Teisoro's sign-in board draws its card at 420 px, but the narrowest centred column is `sw-container-reading` (46rem, 736 px). Teisoro's web sign-in takes the middle half of a four-column `Grid` (about 720 px on a laptop); the POS back office's sign-in and the POS lane's set-up card take the whole window; the counter's and the lane's message cards do too.
Existing surface this might already be: `sw-container-reading` (46rem, an article's or an open form's column); `Field` `width` (caps one control, not the card); `Dialog` (32rem, but a dialog).
Workaround used until now: the `Grid` middle half, recorded as a D-2 size difference in Teisoro's `SignInCard`.
Teisoro use: `ui/SignInCard` (every signed-out page), the POS back office's sign-in, the lane's Set up card, and every `MessageCard`.
Options weighed: a `Card` `width` prop would add a second way to cap a column beside the `sw-container*` classes; a third sibling class keeps one pattern (the reading request said a third measure could turn the classes into one scale; three named classes are that scale, with no prop to learn).
Proposed API: a utility class `sw-container-form` and the token `--sw-form-max`; `MessageCard` sits in it by default.

## Accepted API (2026-12-02)

- `--sw-form-max: 26.25rem` (420 px).
- `sw-container-form`: `width: 100%; max-width: var(--sw-form-max); margin-inline: auto`, full width below it. As with its siblings, the width is the content box's: the card goes inside it.
- `MessageCard` renders its card inside a `sw-container-form` column, so every message card is 420 px and centred where there is room. This is the only change to an existing component.
- No new layers or dependencies.

Evidence: `css/container-width.test.ts` (both classes, their variables and the catalog); `message-card.test.tsx` (the column); gallery "Layout" (a ranger's sign-in column) and `apps/gallery/e2e/layout.spec.ts`, `message-card.spec.ts` on desktop-en, mobile-es and forced-colors (420 px and centred at 1280, full width at 390).
