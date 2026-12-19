# Keyboard focus that never lands under AppShell's page bar

Status: implemented for the react 2.26.0 release.

Scalewing request from FutMas.

Renderers: react
Missing surface: none; a defect in `AppShell`'s `pageBar`.
Problem: on FutMas's Admins page a card sits beside a long table. Tabbing past
the table's last row moves focus back up to the card's Copy button, which was
drawn under the page bar (WCAG 2.4.11). The shell set a `scroll-margin` on
everything in `main`, but Chromium scrolls nothing when focus moves to a
control already in the window, bars or not.
FutMas use: F-031-S31, and any league page with a card beside a list.
Proposed behaviour: the document's scroll padding clears the bars, as it does
for `SiteHeader` and `ActionBar`. It replaces the scroll margin, and reads the
measured heights the shell now also sets on the document's root. There is none while
the bars, the sidebar, a dialog or a popover has the focus, so focusing one of
their controls never scrolls the page.
Failure boundary: without script, the bars' usual heights. In WebKit, script
that moves focus straight from a bar or a dialog to a covered control leaves it
covered; Tab doesn't.
Accessibility: WCAG 2.4.11.
