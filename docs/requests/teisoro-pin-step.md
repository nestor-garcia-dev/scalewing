Scalewing request from Teisoro.

Status: in implementation on branch `teisoro/pin-step` (requested 2026-11-29; Teisoro CAP-02 F-001-S04 task 3220, the point-of-sale lane app's pieces). Not released yet.
Renderer: react
Missing surface: `PinStep`, the step where someone enters a PIN on a shared screen, around `PinField`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Teisoro's counter composes the step inline (`counter/CounterSignIn.tsx`, the `pad` view: a ghost Back, the person's name over an `h1`, `PinField` with `pad` and the focus, a spinner and a status line while the code is checked, a ghost "Forgot your PIN?"). The point-of-sale lane is a separate product that may not import Teisoro code and needs the same step (without the forgot action). A second hand-made copy would drift in order, focus and spacing; the step is generic.
Existing surface this might already be: `PinField` (the field and pad only, with no heading, back, busy line or secondary action); `Steps` (a form's steps, not a single full-screen step).
Workaround I almost used: a copy of the composition in the lane app.
Teisoro use: the counter's enter-PIN step (Teisoro swaps its inline composition for it) and the lane's sign-in.

## Accepted API (2026-11-29)

New exports: `PinStep`, `PinStepProps`, `PinStepAction`, `PinStepHeadingElement`, `pinStepHeadingElements`. No new classes, tokens, layers or dependencies: it composes `Stack`, `Inline`, `Button`, `Text`, `PinField` and `Spinner`.

```ts
type PinStepAction = { label: string; onPress: () => void };
type PinStepProps = Omit<PinFieldProps, 'pad'> & {
  heading: string;
  headingAs?: 'h1' | 'h2'; // h1
  eyebrow?: string; // the person's name, label text over the heading
  back?: PinStepAction; // a ghost button at the top
  busy?: string; // a decorative Spinner and a role="status" line
  secondaryAction?: PinStepAction; // a ghost button under the field
};
const PinStep: ForwardRefExoticComponent<
  PinStepProps & RefAttributes<HTMLInputElement>
>;
```

- The DOM is the counter's but for the busy line: a `Stack` gap 4 of an `Inline` holding the ghost `back` Button, a `Stack` gap 1 of the eyebrow (`Text variant="label"`, a `span`) over the heading (`Text as={headingAs} variant="heading"`), a `Box` holding the `PinField` (`pad`, `autoFocus` by default) and under it the busy line, and an `Inline` holding the ghost `secondaryAction` Button. The busy line is an `Inline` (`align="center"`, gap 2) of a decorative `Spinner` (only while `busy`) and a polite `LiveRegion` that is always mounted, empty and taking no room while idle, its `paddingTop` 4 (the step's gap) only while busy. The counter mounted a `Text role="status"` with its words, which screen readers can miss (Bar Raiser review); the words, the order and the spacing are the same.
- Every other `PinField` prop passes through (`label`, `labelVisuallyHidden`, `value`, `onChange`, `onComplete`, `length`, `disabled`, `description`, `error`, `labels`, `id`, `aria-describedby`); the ref reaches the input, so the consumer puts the focus back after a refusal. `autoFocus` defaults to true here (PinField's own default is false). `busy` does not disable the field: pass `disabled` with it.
- Fails closed: a blank heading, eyebrow, busy line or action label, or an unknown `headingAs`, throws a `RangeError`.

Behaviour difference from Teisoro's inline step: the busy status is an always-mounted `LiveRegion` (a `p` holding the words in a keyed `span`) under the field inside one `Box` with it, rather than a `p` mounted with its words; the forgot action is the optional `secondaryAction` and Back is optional.

Evidence: `packages/react/src/pin-step.test.tsx` (order and classes: Back first, the label eyebrow right before the `h1`, gap 4 and gap 1; the pad drawn and the input focused; ghost Back and secondary action calling back; parts left out; entries passed through and completed once with the mask in the input; the busy status mounted empty before the words, the decorative spinner before it while busy, the field disabled, the words and spinner gone after; the error replacing the hint; the ref reaching the input and `autoFocus={false}`; the fail-closed cases); gallery "PinStep" and `apps/gallery/e2e/pin-step.spec.ts` on desktop-en, mobile-es and forced-colors (the field focused on open with Back above the heading and the action below the field; a code checked with the status and the field disabled, refused with the error and the focus put back through the ref, then the right code entered on the pad; idle, the secondary action one 16 px gap under the hint (the empty status takes no room); axe on the open and refused states; Back leaving; axe WCAG A/AA; no sideways scroll).

Not verified: Safari and Firefox (the browser specs are Chromium); Teisoro's counter on the new component, which its own specs check when it pins the release.
