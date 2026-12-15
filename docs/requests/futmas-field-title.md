Status: implemented for the react-native 1.22.0 release.

Scalewing request from FutMas.

Renderer: react-native
Missing surface: a name typed as a page's headline.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the outlined
Field is a 44-point box in body type; a league's name on board X2 is large
type that wraps over a rule.
FutMas use: F-031 board X2, the league's name.
Existing surface this might already be: `Field` (this is a third
variant).
Workaround I almost used: a FutMas TextInput with its own font size.
Proposed API: `Field variant="title"` (a third arm of the props union,
`rows?: never`): no box, `heading` size at weight 700, a 2-point rule in
`border`, `accent` while focused, `danger` with an error, faded when
disabled; wraps (`multiline`), the return key submits
(`submitBehavior="blurAndSubmit"`), a pasted line break becomes a space;
the label is an eyebrow.

Also: every `Field` variant takes a `ref` to its native `TextInput`
(React 19's ref prop), so a page can move focus from one field to the
next on return (board X2: the name, then where).
