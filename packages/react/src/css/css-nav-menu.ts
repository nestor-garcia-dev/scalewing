import { typographyVariants } from '@scalewing/tokens';

import { chevronStroke } from './chevron.js';
import { quietFill } from './quiet-fill.js';
import { scrimFill } from './scrim.js';
import { zIndex } from './stacking.js';
import { touchTarget } from './touch-target.js';

const title = typographyVariants.title;
const body = typographyVariants.body;

const tones = ['accent', 'warning'] as const;

/** The dot's modifier for a count that is not work waiting. */
export function navMenuNewsClass(tone: (typeof tones)[number]): string {
  return `sw-nav-menu-dot-${tone}`;
}

/*
 * A narrow header's navigation. The button is a title (where the person
 * is), the dot when something waits elsewhere and the shared chevron, the
 * touch target tall; its side padding and border sit outside the header's gutter, so
 * the word lines up with the page. The open panel is on the top layer from
 * the header's bottom edge (its `top` is set as it opens) to the window's:
 * the destinations on the surface, rounded at the bottom, each the touch
 * target tall with its count at the end and the current one on the quiet
 * fill; the rest is the scrim, a press on which closes it. The list
 * scrolls inside itself in a short window. The panel's own display wins
 * over a closed popover's, so it is only mounted while it is open. The
 * button and the rows are the touch target tall at every pointer. Forced colours draw the dot and
 * outline the current destination.
 */
export function cssNavMenuClasses(): string {
  return `.sw-nav-menu {
  flex: none;
  max-width: 100%;
}

.sw-nav-menu-trigger {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 1px solid transparent;
  border-radius: var(--sw-radius-sm);
  box-sizing: border-box;
  color: var(--sw-color-text);
  cursor: pointer;
  display: inline-flex;
  font-family: var(--sw-font-sans);
  font-size: ${title.fontSize}px;
  font-weight: ${title.fontWeight};
  gap: var(--sw-space-2);
  letter-spacing: ${title.letterSpacing}px;
  line-height: ${title.lineHeight}px;
  margin-inline-start: calc(-1 * var(--sw-space-2) - 1px);
  min-height: ${touchTarget};
  padding: 0 var(--sw-space-2);
}

.sw-nav-menu-trigger::after {
  ${chevronStroke}
  content: '';
  flex: none;
  transform: translateY(-25%) rotate(45deg);
}

.sw-nav-menu-trigger[aria-expanded='true']::after {
  transform: translateY(25%) rotate(-135deg);
}

.sw-nav-menu-trigger:focus-visible,
[data-theme] .sw-nav-menu-link:focus-visible {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}

@media (hover: hover) {
  .sw-nav-menu-trigger:hover { background: ${quietFill}; }
  [data-theme] .sw-nav-menu-link:hover { background: ${quietFill}; }
}

/* Drawn by its border, so forced colours keep it. */
.sw-nav-menu-dot {
  border: calc(var(--sw-space-2) / 2) solid var(--sw-color-danger);
  border-radius: var(--sw-radius-pill);
  box-sizing: border-box;
  flex: none;
  height: var(--sw-space-2);
  width: var(--sw-space-2);
}

${tones.map((tone) => `.sw-nav-menu-dot.${navMenuNewsClass(tone)} { border-color: var(--sw-color-${tone}); }`).join('\n')}

.sw-nav-menu-panel {
  background: transparent;
  border: 0;
  box-sizing: border-box;
  color: var(--sw-color-text);
  display: flex;
  flex-direction: column;
  height: auto;
  inset: 0;
  margin: 0;
  max-height: none;
  max-width: none;
  overflow: hidden;
  padding: 0;
  position: fixed;
  width: auto;
  ${zIndex('popup')}
}

.sw-nav-menu-scrim {
  background: ${scrimFill};
  inset: 0;
  position: absolute;
  z-index: -1;
}

.sw-nav-menu-nav {
  background: var(--sw-color-surface);
  border-radius: 0 0 var(--sw-radius-md) var(--sw-radius-md);
  flex: 0 1 auto;
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: var(--sw-space-2);
}

.sw-nav-menu-list {
  list-style: none;
  margin: 0;
  padding: 0;
}

[data-theme] .sw-nav-menu-link {
  align-items: center;
  border-radius: var(--sw-radius-sm);
  box-sizing: border-box;
  color: var(--sw-color-text);
  display: flex;
  font-family: var(--sw-font-sans);
  font-size: ${body.fontSize}px;
  gap: var(--sw-space-2);
  justify-content: space-between;
  letter-spacing: ${body.letterSpacing}px;
  line-height: ${body.lineHeight}px;
  min-height: ${touchTarget};
  padding-inline: var(--sw-space-2);
  text-decoration: none;
}

[data-theme] .sw-nav-menu-link[aria-current] {
  background: ${quietFill};
  font-weight: 600;
}

@media (forced-colors: active) {
  .sw-nav-menu-nav { border-bottom: 1px solid CanvasText; }
  .sw-nav-menu-trigger { border-color: ButtonBorder; }
  .sw-nav-menu-trigger::after,
  .sw-nav-menu-dot { border-color: CanvasText; }
  [data-theme] .sw-nav-menu-link { color: LinkText; }
  [data-theme] .sw-nav-menu-link[aria-current] { color: CanvasText; outline: 2px solid Highlight; outline-offset: -2px; }
  [data-theme] .sw-nav-menu-link[aria-current]:focus-visible { outline: 3px solid CanvasText; outline-offset: -3px; }
}`;
}

export function navMenuClassCatalog(): string[] {
  return [
    'sw-nav-menu',
    'sw-nav-menu-trigger',
    'sw-nav-menu-dot',
    ...tones.map(navMenuNewsClass),
    'sw-nav-menu-panel',
    'sw-nav-menu-scrim',
    'sw-nav-menu-nav',
    'sw-nav-menu-list',
    'sw-nav-menu-link',
  ];
}
