---
'@scalewing/react': minor
---

New `MessageCard` (with `MessageCardProps`, `MessageCardAction`, `MessageCardActionVariant`, `MessageCardHeadingElement`, `messageCardActionVariants`, `messageCardHeadingElements`): a centred message on an outlined card where a screen cannot go on or has nothing yet, an optional muted `icon` (the consumer's Lucide glyph at size 24, hidden from assistive technology), a `title` (`h2` by default, or `h1` with `headingAs`), muted `lines` (two or fewer; more is allowed but not advised) and one `action` (`{ label, onPress, variant?: 'neutral' | 'primary', icon? }`). By default (`alert`) the card is `role="alert"` and its action takes the focus; `alert={false}` is a plain statement with no role and nothing focused. Blank words or an unknown `headingAs` or variant throw a `RangeError`. No new classes, tokens or dependencies. Request: `docs/requests/teisoro-message-card.md`.
