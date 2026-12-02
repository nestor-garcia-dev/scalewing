---
'@scalewing/react': minor
---

AppHeader `controlRow` (`xs`, `sm` or `md`; `AppHeaderControlRow`, `appHeaderControlRows`): opt-in, the header holds one row of controls of that size at one steady height. Its content box, inside its padding (`box-sizing: content-box` on the class, so a page-wide border-box does not change it), is at least that control height on a fine pointer (the Button size's control variable, so the compact density steps it too) and the 44 px touch target on a coarse pointer, its content centred on the block axis, so a bar is the same height empty, with a Badge, and with a Button. Put the gutter on the header's padding, not on a Box inside it. Generated classes `sw-app-header-row` and `sw-app-header-row-<size>`; the flex frame has zero specificity, so a Box `hideBelow`/`hideFrom` still hides the header. An unknown value throws a `RangeError`. Additive: an AppHeader without it is unchanged.
