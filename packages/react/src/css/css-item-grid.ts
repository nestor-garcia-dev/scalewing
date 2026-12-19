import { quietFill } from './quiet-fill.js';

/** A menu's wrapper and trigger as one cell of an ItemGrid. */
export const itemGridMenuClass = 'sw-item-grid-menu';
export const itemGridCellClass = 'sw-item-grid-cell';

/** The narrowest cell that still shares its row: a mark and a short name. */
const columnMinimum = '9.5rem';

/*
 * ItemGrid: things to open, two to a row and one where the grid itself is
 * under about 20rem wide: a column is half the grid but never under 9.5rem.
 * (No container query, whose containment would hold the menu inside the
 * grid in a browser without popovers.) A cell is an ActionMenu's button
 * across its column on the subtle fill, so it reads as a thing to open and
 * never as an answer, which a grid RadioGroup outlines. Two classes, so it
 * outranks the framed trigger's rules; the touch target's height is the
 * cell's at every pointer. The quiet fill lies over the cell's own while
 * its menu is open, and under a hovering pointer.
 */
export function cssItemGridClasses(): string {
  const cell = `.sw-action-menu-trigger.${itemGridCellClass}`;
  const lifted = `background: linear-gradient(${quietFill}, ${quietFill}), var(--sw-color-subtle);`;
  return `.sw-item-grid {
  width: 100%;
}

.sw-item-grid-list {
  display: grid;
  gap: var(--sw-space-2);
  grid-template-columns: repeat(auto-fill, minmax(min(100%, max(50% - var(--sw-space-2), ${columnMinimum})), 1fr));
  list-style: none;
  margin: 0;
  padding: 0;
}

.sw-item-grid-item {
  display: flex;
  min-width: 0;
}

.sw-action-menu.${itemGridMenuClass} {
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
}

${cell} {
  align-items: center;
  background: var(--sw-color-subtle);
  border-color: transparent;
  border-radius: var(--sw-radius-md);
  display: flex;
  flex: 1 1 auto;
  gap: var(--sw-space-2);
  min-height: var(--sw-control-md-min-height);
  min-width: 0;
  overflow-wrap: anywhere;
  padding: var(--sw-space-2) var(--sw-space-3);
  text-align: start;
}

${cell}[aria-expanded='true'] { ${lifted} }

@media (hover: hover) {
  ${cell}:hover { ${lifted} }
}

@media (forced-colors: active) {
  ${cell} { border-color: ButtonText; }
  ${cell}[aria-expanded='true'] { border-color: Highlight; }
}`;
}

export function itemGridClassCatalog(): string[] {
  return [
    'sw-item-grid',
    'sw-item-grid-list',
    'sw-item-grid-item',
    itemGridMenuClass,
    itemGridCellClass,
  ];
}
