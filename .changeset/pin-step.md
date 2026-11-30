---
'@scalewing/react': minor
---

New `PinStep` (with `PinStepProps`, `PinStepAction`, `PinStepHeadingElement`, `pinStepHeadingElements`): the step where someone enters a PIN on a shared screen. An optional ghost `back` Button at the top, an `eyebrow` (such as the person's name) over the `heading` (`h1` by default, or `h2` with `headingAs`), `PinField` with its pad and the focus (`autoFocus`, default true here), while `busy` a decorative `Spinner` and a `role="status"` line, and an optional ghost `secondaryAction` under it. Every other `PinField` prop passes through and the ref reaches the input. Blank words or an unknown `headingAs` throw a `RangeError`. No new classes, tokens or dependencies. Request: `docs/requests/teisoro-pin-step.md`.
