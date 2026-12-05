import { zIndex } from './stacking.js';

/*
 * PageFrame: a page that scrolls with the document, at least the window's
 * height. A bar across the top, the page (`main`), which takes the room
 * left, and a foot under it that sticks to the window's bottom edge: on a
 * short page the foot is still at the bottom of the window, and on a long
 * one it floats over the page as it scrolls by. The main and the foot
 * share the page's inline gutter, so an ActionBar in the foot ends where
 * the page's content does. The foot stands a step above the edge, clear of
 * the home indicator, as a sticky ActionBar does; an ActionBar in it is
 * already stuck with it. An empty foot takes no room.
 */
export function cssPageFrameClasses(): string {
  return `.sw-page-frame {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
}

.sw-page-frame-header,
.sw-page-frame-foot {
  flex: none;
}

.sw-page-frame-main,
.sw-page-frame-foot {
  box-sizing: border-box;
  min-width: 0;
  padding-inline: var(--sw-space-4);
}

.sw-page-frame-main {
  display: block;
  flex: 1 0 auto;
  padding-block: var(--sw-space-6);
}

.sw-page-frame-foot {
  bottom: 0;
  padding-block-end: calc(var(--sw-space-2) + env(safe-area-inset-bottom, 0px));
  position: sticky;
  ${zIndex('bottomChrome')}
}

.sw-page-frame-foot:has(> .sw-page-frame-foot-inner:empty) {
  display: none;
}`;
}

export function pageFrameClassCatalog(): string[] {
  return [
    'sw-page-frame',
    'sw-page-frame-header',
    'sw-page-frame-main',
    'sw-page-frame-foot',
    'sw-page-frame-foot-inner',
  ];
}
