Status: implemented for the tokens 1.12.0, react 2.16.0 and react-native
1.22.0 releases.

Scalewing request from FutMas.

Renderer: tokens, with both renderers drawing the new values
Missing surface: the type and control size of a full-screen step page:
the small capital labels over each group of answers, and a large primary
action in thumb reach.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: no typography
variant is a short spaced capital label (`caption` is regular weight in
sentence case; the web's Hero and Article draw an eyebrow by hand in their
own CSS), no variant sets an action's words larger than `label`, and the
largest control is `md` (44 pt), smaller than the action a one-question
page leads with.
FutMas use: F-031 rebuilds "start a league" as full-screen pages (canvas
rows X and D, owner-approved 2026-12-15). Each group of pills sits under
a label such as "PLAYERS" or "AGE", and each page ends in one large lime
action ("Next: where and when →").
Existing surface this might already be: `caption`, `label`, `Text` with a
consumer style (which Scalewing's rules forbid), and `controlScale.md`.
Workaround I almost used: uppercasing the words in FutMas and setting a
weight and letter spacing in JSX, which its rules forbid.
Proposed API:

- Typography `eyebrow`: 13/18, weight 700, letter spacing 1, and
  `textTransform: 'uppercase'`, a new optional key of a variant. The web
  generator writes `text-transform`, native `Text` sets `textTransform`,
  so a screen reader still reads the words as written. Navigation group
  labels keep sentence case; an eyebrow is a word or two over a group or
  a title.
- Typography `actionLg`: 18/24, weight 700, letter spacing −0.3, between
  `label` and `title`.
- `controlScale.lg`: 56 pt, padding 24 (compact density 48 and 20), for
  one large action. Buttons keep `xs`–`md` (`buttonSizes` is unchanged);
  the web gets `--sw-control-lg-*` variables and no button class yet.

Behavior and failure boundary: additive; no existing variant or size
moves. A consumer that lists every typography variant or control size by
hand sees the new keys.
