# A menu's dangerous command that always reads

Status: implemented for the tokens 1.15.0 and react 2.24.0 releases.

Scalewing request from FutMas.

Renderers: react
Missing surface: none; a defect in `ActionMenu`'s `destructive` command.
Problem: FutMas's account menu gained Delete account. In the dark (lime) axe
measured its red at 4.38:1 on the menu's glass over the sidebar, under WCAG
1.4.3's 4.5:1. Pointed at, it fell under 4.5:1 in every dark palette.
FutMas use: F-022-S09, the website's account menu.
Proposed behaviour: the command keeps the danger colour where it reads, and
otherwise moves toward the text colour until it does: on glass over the page, a
surface and a subtle fill, on the solid surface where transparency is reduced
(not over a picture), and with the quiet fill of a pointed-at command on
top. Derived in `@scalewing/tokens` (`dangerOnGlass`), never picked.
Failure boundary: none new.
Accessibility: 4.5:1 tested for every palette in light and dark.
