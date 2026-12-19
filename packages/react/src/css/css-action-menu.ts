import { typographyVariants } from '@scalewing/tokens';

import { chevronStroke } from './chevron.js';
import {
  actionMenuTriggerClassCatalog,
  cssActionMenuTriggerClasses,
  cssActionMenuTriggerIconClasses,
} from './css-action-menu-trigger.js';
import { zIndex } from './stacking.js';
import { coarsePointerQuery, touchTarget } from './touch-target.js';
import { quietFill } from './quiet-fill.js';
import { popoverViewportCap } from './popover-viewport.js';

const caption = typographyVariants.caption;
const label = typographyVariants.label;

/*
 * A menu keeps its natural width as an item of a crowded flex row, as a
 * Button does (css-button-natural-width.ts): it gives up none of it
 * (`flex-shrink: 0`), so the row's other items give way first and a name
 * in a header stays on its one line. The menu and its trigger are never
 * wider than their container (`max-width: 100%`): where the trigger's
 * words are longer than the whole row, they wrap inside it, never cut.
 */
export function cssActionMenuClasses(): string {
  return `.sw-action-menu {
  display: inline-flex;
  flex-shrink: 0;
  max-width: 100%;
  position: relative;
}

.sw-action-menu-trigger {
  appearance: none;
  background: var(--sw-glass-fill);
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-radius-sm);
  color: var(--sw-color-text);
  cursor: pointer;
  font: inherit;
  max-width: 100%;
  min-height: var(--sw-control-xs-min-height);
  padding-inline: var(--sw-control-xs-padding-inline);
}

.sw-action-menu-trigger:focus-visible,
.sw-action-menu-item:focus-visible {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: var(--sw-focus-ring-offset);
}

.sw-action-menu-trigger:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.sw-action-menu-list {
  background: var(--sw-glass-fill);
  border: 1px solid var(--sw-glass-border);
  border-radius: var(--sw-radius-sm);
  box-shadow: var(--sw-elevation-sm), inset 0 1px 0 var(--sw-glass-specular);
  backdrop-filter: blur(var(--sw-glass-blur)) saturate(var(--sw-glass-saturate));
  -webkit-backdrop-filter: blur(var(--sw-glass-blur)) saturate(var(--sw-glass-saturate));
  box-sizing: border-box;
  color: var(--sw-color-text);
  /* The popover layer's inset: 0 would ignore the placed left in right-to-left. */
  inset: auto;
  margin: 0;
  max-height: var(--sw-select-max);
  /* On the top layer 100% is the viewport without a classic scrollbar. */
  max-width: ${popoverViewportCap};
  /* Never narrower than a touch target. */
  min-width: var(--sw-control-md-min-height);
  overflow: auto;
  padding: var(--sw-space-1);
  position: fixed;
  /* As wide as its longest command, until max-width wraps it. */
  width: max-content;
  ${zIndex('popup')}
}

/* Each child of the header is a line of its own: a name, then a role. */
.sw-action-menu-header {
  border-bottom: 1px solid var(--sw-color-border);
  color: var(--sw-color-muted);
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-1);
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
  margin-bottom: var(--sw-space-1);
  /* The commands' inline padding, so the header's words line up with theirs. */
  padding: var(--sw-space-1) var(--sw-control-xs-padding-inline) var(--sw-space-2);
}

/* With a header, the commands are the menu inside the popover. */
.sw-action-menu-items {
  display: block;
}

.sw-action-menu-item {
  align-items: center;
  appearance: none;
  background: transparent;
  border: 0;
  border-radius: var(--sw-radius-sm);
  color: inherit;
  cursor: pointer;
  display: flex;
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  gap: var(--sw-space-2);
  line-height: ${label.lineHeight}px;
  min-height: var(--sw-control-xs-min-height);
  /* A long command wraps inside the capped menu, a word at a time if it must. */
  overflow-wrap: anywhere;
  padding-block: var(--sw-space-1);
  padding-inline: var(--sw-control-xs-padding-inline);
  text-align: start;
  width: 100%;
}

.sw-action-menu-item:hover,
.sw-action-menu-item:focus-visible {
  background: ${quietFill};
}

.sw-action-menu-item:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

/* Red enough to read over whatever the menu's glass floats on. */
.sw-action-menu-item-danger {
  color: var(--sw-danger-on-glass);
}

.sw-action-menu-item-danger:hover,
.sw-action-menu-item-danger:focus-visible {
  color: var(--sw-danger-on-glass-active);
}

/*
 * A command's detail: its current value at the inline end in the muted
 * colour, then a chevron pointing to the inline end (mirrored right to
 * left). A long value wraps between words, never inside one (the command
 * itself may break anywhere), and the chevron stays last.
 */
.sw-action-menu-detail {
  align-items: center;
  color: var(--sw-color-muted);
  display: inline-flex;
  gap: var(--sw-space-2);
  margin-inline-start: auto;
  overflow-wrap: normal;
  padding-inline-start: var(--sw-space-3);
  text-align: end;
}

.sw-action-menu-chevron {
  ${chevronStroke}
  flex: none;
  transform: rotate(-45deg);
}

.sw-action-menu-chevron:dir(rtl) {
  transform: rotate(135deg);
}

/* A hairline that sets a command apart from the ones above. */
.sw-action-menu-separator {
  border-top: 1px solid var(--sw-color-border);
  margin-block: var(--sw-space-1);
}

@media (forced-colors: active) {
  .sw-action-menu-chevron { border-color: CanvasText; }
}

/* A coarse pointer gets the full touch target: the trigger at least square, and every command as tall. */
@media ${coarsePointerQuery} {
  .sw-action-menu-trigger {
    min-height: ${touchTarget};
    min-width: ${touchTarget};
  }

  .sw-action-menu-item {
    min-height: ${touchTarget};
  }
}

${cssActionMenuTriggerClasses()}

${cssActionMenuTriggerIconClasses()}`;
}

export function actionMenuClassCatalog(): string[] {
  return [
    'sw-action-menu',
    'sw-action-menu-trigger',
    'sw-action-menu-list',
    'sw-action-menu-header',
    'sw-action-menu-items',
    'sw-action-menu-item',
    'sw-action-menu-item-danger',
    'sw-action-menu-detail',
    'sw-action-menu-chevron',
    'sw-action-menu-separator',
    ...actionMenuTriggerClassCatalog(),
  ];
}
