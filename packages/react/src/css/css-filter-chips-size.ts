import { coarsePointerQuery, touchTarget } from './touch-target.js';

/**
 * A chip's height: unset, the chips' own height (the md control's, a step
 * under it in the compact density); `md`, the md control's in every
 * density, level with a Select, a Field or an md Button beside it in one
 * toolbar; `sm`, the sm control's, level with sm Buttons, the 44 px target
 * on a coarse pointer.
 */
export const filterChipsSizes = ['sm', 'md'] as const;
export type FilterChipsSize = (typeof filterChipsSizes)[number];

export function cssFilterChipsSizeClasses(): string {
  return `.sw-filter-chips-md .sw-filter-chip-face {
  min-height: var(--sw-control-md-min-height);
}

.sw-filter-chips-sm .sw-filter-chip-face {
  min-height: var(--sw-control-sm-min-height);
  padding-block: 0;
}

/* A short label ("Fri") is as wide as a touch needs, its words centred. */
@media ${coarsePointerQuery} {
  .sw-filter-chip-face { justify-content: center; min-width: ${touchTarget}; }
  .sw-filter-chips-sm .sw-filter-chip-face { min-height: ${touchTarget}; }
}`;
}

export function filterChipsSizeClassCatalog(): string[] {
  return filterChipsSizes.map((size) => `sw-filter-chips-${size}`);
}
