Status: implemented for the react-native 1.22.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: the one quiet choice under a page's solid action.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: `ghost` draws
accent words, which FutMas bans because they read as a link; `secondary`
and `tertiary` are filled, a second solid button.
FutMas use: F-031 boards X1, X6 and X7 ("I play in a league", "Keep it
private for now", "Use email instead").
Existing surface this might already be: Button `ghost`.
Workaround I almost used: a Pressable with text in FutMas.
Proposed API: `Button variant="quiet"`, native only
(`ButtonVariant = SharedButtonVariant | 'quiet'`, as the web has its own
superset): no fill, no border, `text`-coloured words, the md height,
dims to 0.6 while pressed, `button` role. Button also takes `testID`.
