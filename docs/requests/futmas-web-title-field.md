# A name typed as the page's headline, on the web

Status: implemented for the react 2.19.0 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `Field variant="title"`.
Problem: The league's name is the first thing typed on its page. `Field
size="lg"` is a boxed input in `title` type.
FutMas use: F-031-S16 and S17, starting a league on the website.
Proposed behaviour:

- An eyebrow label over the value in `heading` type at weight 700, on one
  2 px rule: accent while typing, danger with an error. No box.
- With an error a second rule, in the accent, marks the focus. A disabled
  one has the fill and dashes every locked field has.
- One native `input`, which holds one line: a long name scrolls with the
  caret and ends in an ellipsis while it is not being typed in.

Failure boundary: Another child, or a prefix, suffix, size, width, `numeric`
or `changed`, throws a `TypeError`.
