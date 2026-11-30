Scalewing request from Teisoro.

Status: in implementation on branch `teisoro/message-card` (requested 2026-11-29; Teisoro CAP-02 F-001-S04 task 3220, the point-of-sale lane app's pieces). Not released yet.
Renderer: react
Missing surface: `MessageCard`, a centred message on an outlined card: a muted glyph, a title, a line or two and one button, by default an alert whose button takes the focus.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Teisoro's counter composes it (`counter/CounterNotice.tsx`, six states: nobody has a PIN, the store is paused, the names could not load, a locked PIN, PIN sign-in off until a time, a computer that is no longer a counter). The point-of-sale lane is a separate product that may not import Teisoro code and has seven more such states. A copy per app would drift in its centring, its alert role and its focus.
Existing surface this might already be: `Notice` (a tinted note in the page's flow, not a centred card that stands in for the screen); `EmptyState` (a dashed panel for an empty list inside a page, with no role and no focused action; Teisoro's refusals are alerts); `Dialog role="alertdialog"` (a modal over the page, not the page itself).
Workaround I almost used: a copy of `CounterNotice`'s layout in the lane app.
Teisoro use: every state of `CounterNotice` (its copy and its state-to-glyph table stay in Teisoro), and the lane's seven states.

## Accepted API (2026-11-29)

New exports: `MessageCard`, `MessageCardProps`, `MessageCardAction`, `MessageCardActionVariant`, `MessageCardHeadingElement`, `messageCardActionVariants`, `messageCardHeadingElements`. No new classes, tokens, layers or dependencies: it composes `Card`, `Stack`, `Text`, `Box` and `Button`.

```ts
type MessageCardAction = {
  label: string;
  onPress: () => void;
  variant?: 'neutral' | 'primary'; // neutral
  icon?: ReactNode; // a glyph before the words
};
type MessageCardProps = {
  title: string;
  headingAs?: 'h1' | 'h2'; // h2
  lines?: readonly string[]; // at most two, by the docs
  icon?: ReactNode; // a Lucide glyph at size 24, stroke 1.75
  action?: MessageCardAction;
  alert?: boolean; // true
};
```

- The DOM is the counter's: a `Card` (`padding` 6, `variant="outlined"`, `role="alert"` unless `alert={false}`) holding a `Stack` (gap 3, `align="center"`) of the glyph in a muted `Text as="span"` (`aria-hidden`), the title (`Text as={headingAs} variant="heading" align="center"`), each line a muted centred `Text` (`p`), and the action in a `Box paddingTop={2}`: a `Button` of its variant, `autoFocus` while `alert`, its `icon` then its words.
- The glyph is the consumer's, sized by the consumer (ADR 0008: `size={24}` for spacing step 5, `strokeWidth={1.75}`); the card only colours it muted and hides it. The counter's `Glyph size={5}` is exactly that.
- `alert` (default true): the card is announced when it appears and its action takes the focus; `false` (the counter's "nobody has a PIN" state) has no role and focuses nothing.
- Fails closed: a blank title, line or action label, or an unknown `headingAs` or action variant, throws a `RangeError`. More than two lines is allowed but not advised.

Behaviour difference from Teisoro's `CounterNotice`: the glyph's span is `aria-hidden` too (the counter hid only the SVG). Its copy and states stay in Teisoro. As in the counter, the alert is a card mounted with its words, relying on `role="alert"` being announced on insertion, plus the focused action, which is read with its context.

Evidence: `packages/react/src/message-card.test.tsx` (the alert card's classes, role, muted hidden glyph span, centred `h2`, muted centred `p` lines, the neutral action focused in its padded box with its glyph first, the reading order; an `h1` and a primary action; `alert={false}` with no role and nothing focused; only what is given drawn; the fail-closed cases); gallery "MessageCard" and `apps/gallery/e2e/message-card.spec.ts` on desktop-en, mobile-es and forced-colors (an alert shown on demand with its button focused, glyph, title and button centred, the glyph 24 px, the button 44 px on a phone; the statement with no alert and nothing focused; two lines as two paragraphs; no sideways scroll; axe WCAG A/AA on all three cards).

Not verified: Safari and Firefox (the browser specs are Chromium); Teisoro's counter on the new component, which its own specs check when it pins the release.
