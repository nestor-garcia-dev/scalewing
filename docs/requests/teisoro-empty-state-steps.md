Scalewing request from Teisoro.

Status: staged for `@scalewing/react` 2.1.0 (2026-12-01; Teisoro CAP-02 F-001, the POS Lanes page, under the owner's F-001 build delegation of 2026-11-29 and standing approval for Scalewing changes).
Renderer: react
Missing surface: numbered steps inside `EmptyState`, under its muted line.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Teisoro's Lanes page is empty until a register is set up, and its empty state says how in three steps (download and install Tesoro POS on the register's computer; sign in with the Tesoro email and password; choose the register if there is more than one). `EmptyState` takes one `description` string; Teisoro owns no CSS for a numbered list centred in the panel with its numbers lined up, and an `ol` passed through `actions` would be centred text with ragged numbers.
Existing surface this might already be: `EmptyState` `description` (one line); `TaskList` (a status checklist with markers and actions, not instructions); `Steps` (a form's stepper); `MarkdownView` (a whole page of Markdown).
Workaround I almost used: three sentences joined in `description`, which reads as one paragraph and loses the order.
Teisoro use: "No lanes yet." with the three set-up steps and the download action.
Proposed API: `steps?: readonly string[]` on `EmptyState`, opt-in.

## Accepted API (2026-12-01)

- `steps?: readonly string[]`: an `ol` (class `sw-empty-state-steps`) after the description and before the actions, one `li` per step in order, the consumer's words. Strings, as `title` and `description` are: product copy stays plain words, and the list owns the numbering.
- Look: the text colour in the body type the panel inherits; centred as a block (the panel's column centres it) and capped at the reading width, but `text-align: start`, so the numbers hang in the margin a spacing step 5 deep (`padding-inline-start`) in tabular figures and line up, items a step 2 apart. The hanging-list rules are shared with `MarkdownView`'s lists (`css/css-hanging-list.ts`), whose generated CSS is unchanged.
- RTL: logical properties only, so the numbers hang on the right. Forced colours: a native list, its numbers in the system text colour.
- An empty array draws no list; a blank or non-string step throws a `RangeError`, as a blank `description` does.
- No new tokens, layers or dependencies; one new class.

Evidence: `packages/react/src/empty-state.test.tsx` (the list's place, items and order; no list for none or an empty array; blank steps refused; the generated rules, the shared hanging list and the catalog); gallery "EmptyState" (a camera-trap panel with a glyph, a line and three steps); `apps/gallery/e2e/empty-state.spec.ts` on desktop-en, mobile-es and forced-colors (an `ol` with decimal numbers, centred in the panel, every item starting at the same edge, the long step wrapping at 390 px, no sideways scroll, no axe violations; right-to-left items ending at the same edge with the padding on the right).
