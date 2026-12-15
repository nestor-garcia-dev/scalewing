Status: implemented for the react-native 1.22.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: a full-screen page of a stepped task (a "step page"):
progress at the top with a close mark, a headline, the page's questions,
and one action pinned in thumb reach.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: they can
compose the look, but every consumer would rebuild the progress
semantics, the close target, the keyboard handling, the safe areas, the
escape gesture and where the quiet choice goes at large text sizes, and
the pages of one task would drift apart.
FutMas use: F-031 "start a league" (canvas rows X and D, 2026-12-15):
full-screen pages that slide up, back by a swipe down from the top, a
small close mark at the end of the progress row, one solid action plus at
most one quiet choice. The consumer's native stack moves between pages
(`gestureDirection: 'vertical'`); the page only presents one.
Existing surface this might already be: `Progress` (a labelled count on
a pill track, not segments), `FloatingAction` (used inside the page),
the search field's clear button (its disc is now a shared private
`ClearMark`).
Workaround I almost used: a FutMas frame component with its own spacing,
which its rules forbid.
Proposed API: `StepPage` with `title`, `children`; optional
`progress { step, steps, label }` (equal 4-point segments, reached ones in
`accent`; one `progressbar` element named by `label`, no numeric value,
which VoiceOver would read as a percentage); `close { label, onPress }`
(a 44-point target drawing the `ClearMark` close disc); `back { label,
onPress }` (the escape gesture and a named accessibility action on the
title go back one page; without it escape closes); `header` (a line
between the progress row and the title); `action` and `quietAction`
(pinned in the bottom band; at an accessibility text size the quiet
choice scrolls with the body); `insets { top, bottom }` from the
consumer (Scalewing adds no safe-area dependency); `onTopBandLayout`
(the top band's height, to bound a dismiss gesture); `testID` with
`-progress`, `-close` and `-body`.

Behavior and failure boundary: the body is a `ScrollView` that does not
bounce when the page fits, keeps taps with the keyboard up and dismisses
it interactively; one `KeyboardAvoidingView` (iOS `padding`; Android
resizes its window) lifts the action. The title is a `header`, wraps,
and stops growing past 1.6× text size (a title-only choice). No
navigation, gestures or animation inside: the consumer's stack owns them.
