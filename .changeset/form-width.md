---
'@scalewing/react': minor
---

Add the form width: the `--sw-form-max` token (26.25rem, 420 px) and the `sw-container-form` utility class, a centred column for a short form on its own such as a sign-in card, full width below it. `MessageCard` now sits in that column, so a message card is 420 px wide and centred where there is room. Its root element is now that column's `div`, with the card inside it: CSS that targeted the card as the root needs the extra level.
