# A web page of a stepped task

Status: implemented for the react 2.19.0 release.

Scalewing request from FutMas.

Renderer: react
Missing surface: `StepPage`, the twin of native's.
Problem: F-031 rebuilt "start a league" on the phone as full pages with one
column, a progress row and one large action. The admin website must match
it. `PageFrame` has no progress, close mark, title or column, and its foot
is a bar of its own.
FutMas use: F-031-S16 and S17, starting a league on the website.
Proposed behaviour:

- `title` (the `h1`), `titleVariant`, `progress { step, steps, label }`,
  `close`, `back`, `header`, `action`, `quietAction`, as on native. It is
  the page's `main`.
- `back` is drawn as a quiet button at the start of the line under the
  action: a phone swipes, a mouse cannot. The page's own quiet choice
  stands at that line's end, so the two are never an equal pair.
- The document scrolls. On a phone the foot rests at the window's bottom;
  from `md` it follows the questions. It sticks only while the page is
  longer than the window, is opaque behind its words, and the document
  keeps a focused control clear of it. Under 30rem of height it is not
  pinned (a page zoomed to 200 %).
- Progress is a `progressbar` whose value text is the consumer's label, so
  no percentage is read.

Failure boundary: A blank title or label, a step outside `1..steps` or an
unknown `titleVariant` throws a `RangeError`.
