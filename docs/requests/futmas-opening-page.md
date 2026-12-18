# An app's opening page

Status: implemented for the tokens 1.13.0, react 2.18.0 and react-native
1.26.0 releases.

Scalewing request from FutMas.

Renderer: tokens and react-native (react emits the new text class)
Missing surface: a title larger than a step page's on the page that opens an
app, and a team's round mark outside a match card, summary card or item grid.
Problem: board X1 (owner-approved 2026-12-15) opens FutMas with one short
headline at 46 points, weight 800, over a filled card with two example
games, each team behind a small toned mark. `headline` is 36 and reads as
one more step; `hero` is 56 and breaks every word onto its own line at 390
points. `CrestMark` was private.
FutMas use: F-031-S10 (first launch).
Proposed behaviour:

- Typography `opening`: 46/50, weight 800, letter spacing -0.9. One size:
  it is already a phone's size, so it has no compact step.
- `StepPage` `titleVariant`: `headline` (default) or `opening`. The title
  stays a header with the same text size cap.
- `CrestMark` is exported as it is: decorative, hidden from assistive
  technology, its letters fixed inside the circle.

Failure boundary: none added; omitted, both change nothing.
Tests: the variant's values and its place between `display` and `hero`; the
title's size by default and as `opening`; the web's `h1`, its margin reset,
balanced lines and display face, as the other titles have.
