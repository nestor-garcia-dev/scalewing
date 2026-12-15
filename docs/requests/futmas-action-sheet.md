Status: implemented for the react-native 1.23.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: an action sheet on Android. React Native's Android alert
shows at most three buttons, and Android has no action sheet of its own,
so a list of choices with Cancel (Move to Division 2…5, Rename, Remove)
cannot be shown.
FutMas use: F-031-S07's team choices, and FutMas's shared `chooseAction`,
which today loses choices past three on Android.
Existing surface this might already be: iOS's `ActionSheetIOS` (iOS keeps
it); no Scalewing component lists choices in a modal.
Proposed API: `ActionSheet` with `visible`, `title`, optional `message`,
`options` (`label`, optional `destructive`), `cancelLabel`,
`onSelect(index)`, `onCancel`, optional `topInset`, `bottomInset` and
`testID` (rows `<testID>-<index>`, `-cancel`, `-scrim`, `-choices`).
Behavior and failure boundary: a transparent `Modal`, so it draws over
modal routes and sheets; the page behind dims with the web scrim (text at
28%) in light and with black at 48% in dark, where near-white text would
lighten it; the choices sit in one panel over a separate Cancel panel, and
when they outgrow the window (an accessibility text size) they scroll
under the title while Cancel and a band of page below the status bar stay;
Back and a
tap on the dimmed page cancel; the panels are `accessibilityViewIsModal`
and the title is a header; it slides up, and only fades under Reduce
Motion (Android's Remove animations). The consumer closes it after a
choice.
