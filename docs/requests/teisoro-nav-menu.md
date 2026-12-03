Scalewing request from Teisoro.

Status: released in `@scalewing/react` 2.5.0 (#372, #373), the current link kept in view through a resize in 2.5.1 (accepted 2026-12-02; Teisoro CAP-01 F-022 S01; the owner approved option B of the phone top bar board).
Renderer: react
Missing surface: `NavMenu`, a narrow header's navigation as one button; and `SectionNav` `overflow="scroll"`, a filled row on one line.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: on a phone Teisoro's areas (seven words) and an area's pages (six) wrap to four rows, 265 of 844 px. The board puts the areas behind the current area's word and the pages beside it. No surface opens links under a header: `ActionMenu` and `ContextSwitcher` hold commands and options (a link could not open in a new tab), and `SiteHeader`'s menu is a public site's own, with its bar.
Existing surface this might already be: `SectionNav appearance="segmented"` scrolls, but it is the raised track of a page's views, not an area's page buttons.

## Accepted API (2026-12-02)

- `NavMenu` (`label`, `current`, `items`, `onNavigate`): a disclosure of links. The button is `current` in title type with the shared chevron, the touch target tall; its name is "current, label" and then what waits at the other destinations (`countLabel`, or "label count"), with a dot in the strongest tone (danger, warning, accent). The panel is on the top layer (a manual popover; a fixed box without the API) from the bottom edge of the `AppHeader` it is in to the window's: the links, each the touch target tall, the current one marked, with `NavCount` at the end; the rest is the modal scrim. Escape closes it with the focus on the button; a press on the scrim or outside, focus leaving it, or a destination closes it too. A press with a modifier key stays the browser's. Blank words or bad items throw a `RangeError`.
- `SectionNav` `overflow`: `wrap` (the default, unchanged) or `scroll`, for a `filled` row only: one line that scrolls inside itself, its scrollbar hidden, the current link brought into view, an edge with more past it faded (a `mask-image`, none in forced colours).
- The modal scrim's colour and showing an element on the top layer are each defined once now (`css/scrim.ts`, `components/show-manual-popover.ts`); Dialog, CommandPalette, AppShell's drawer and the anchored popovers are unchanged.
- New classes: `sw-nav-menu*`, `sw-section-nav-scroll`. No new tokens or dependencies.

Evidence: `nav-menu.test.tsx`, `section-nav-scroll.test.tsx`; gallery "NavMenu" and `apps/gallery/e2e/nav-menu.spec.ts` on desktop-en, mobile-es and forced-colors.
