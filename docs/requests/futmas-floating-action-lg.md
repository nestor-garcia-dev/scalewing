Status: implemented for the react-native 1.22.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: a step page's one large action with a glyph after its
words.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: FloatingAction
is 48 points with `label` words and no glyph slot; board X2's action is
60 points, larger words and an arrow.
FutMas use: F-031 boards X2–X8 ("Next: where and when →", "Build my
league").
Existing surface this might already be: `FloatingAction`.
Proposed API: `size?: 'md' | 'lg'`: `lg` sits on `controlScale.lg`
(56 points; the board's 60 rounds to the scale) with `actionLg` words and
the band on the page margin (`space[5]`); `trailing?: ReactNode`, a
consumer glyph after the words, hidden from VoiceOver.
