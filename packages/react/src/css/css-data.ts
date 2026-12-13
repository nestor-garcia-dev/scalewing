import { typographyVariants } from '@scalewing/tokens';

import {
  badgeAppearanceClassCatalog,
  badgeAppearances,
  type BadgeAppearance,
  cssBadgeAppearanceClasses,
} from './css-badge-appearance.js';
import { badgeTones, type BadgeTone } from './badge-tones.js';
import { isFilledButtonVariant, webButtonVariants } from './button-variants.js';

export { badgeTones, type BadgeTone };

export const badgeSizes = ['sm', 'md'] as const;

export type BadgeSize = (typeof badgeSizes)[number];

export { badgeAppearances, type BadgeAppearance };

const caption = typographyVariants.caption;

export function badgeClassNames(
  tone: BadgeTone,
  size: BadgeSize = 'md',
  appearance: BadgeAppearance = 'outline',
): string[] {
  return [
    'sw-badge',
    `sw-badge-${tone}`,
    `sw-badge-${size}`,
    ...(appearance === 'outline' ? [] : [`sw-badge-${appearance}`]),
  ];
}

/*
 * A badge inside a filled button would otherwise draw its tone on the
 * button's fill (a warning badge on the accent is about 1.1:1), so it takes
 * the surface and sets its words in the text color, which is 4.5:1 on the
 * surface in every palette; its tone stays on its border (3:1 or more), as
 * some palettes' tones are under 4.5:1 as text on the surface. A ghost
 * or outline button has no fill.
 */
function badgeOnFilledButtonRules(): string {
  const filled = webButtonVariants
    .filter(isFilledButtonVariant)
    .map((variant) => `.sw-button-${variant}`)
    .join(', ');
  return `:is(${filled}) .sw-badge { background: var(--sw-color-surface); color: var(--sw-color-text); }`;
}

/*
 * A badge is its own size wherever it sits: one height per size (the md
 * pill the xs control height, the sm one its line and border) and as wide
 * as its words. A parent that stretches its children (a Stack's column, a
 * grid's cell, a row that stretches its items) would otherwise draw it as
 * a bar across the cell or as tall as the row. A `fit-content` size on
 * both axes is not `auto`, so no flex or grid parent stretches it (an
 * item that is not stretched sits at the start edge), while a parent that
 * centres its items still centres it; the `max-content` caps also hold a
 * badge a consumer grows (`flex: 1`, `width: 100%`) to its words.
 * WebKit ignores the caps alone in a grid row, hence the sizes.
 */
export function cssDataClasses(): string {
  return `.sw-badge {
  align-items: center;
  border: 1px solid transparent;
  border-radius: var(--sw-radius-pill);
  box-sizing: border-box;
  display: inline-flex;
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  font-weight: 600;
  letter-spacing: ${caption.letterSpacing}px;
  block-size: fit-content;
  inline-size: fit-content;
  line-height: ${caption.lineHeight}px;
  max-block-size: max-content;
  max-inline-size: max-content;
  white-space: nowrap;
}

.sw-badge-md {
  min-height: var(--sw-control-xs-min-height);
  padding-inline: var(--sw-control-xs-padding-inline);
}

.sw-badge-sm {
  padding-inline: var(--sw-space-2);
}

.sw-badge-neutral {
  background: var(--sw-glass-fill);
  border-color: var(--sw-color-border);
  color: var(--sw-color-text);
}

.sw-badge-accent {
  background: transparent;
  border-color: var(--sw-color-accent);
  color: var(--sw-color-accent);
}

.sw-badge-success {
  background: transparent;
  border-color: var(--sw-color-success);
  color: var(--sw-color-success);
}

.sw-badge-danger {
  background: transparent;
  border-color: var(--sw-color-danger);
  color: var(--sw-color-danger);
}

.sw-badge-warning {
  background: transparent;
  border-color: var(--sw-color-warning);
  color: var(--sw-color-warning);
}

${badgeOnFilledButtonRules()}

${cssBadgeAppearanceClasses()}`;
}

export function dataClassCatalog(): string[] {
  return [
    'sw-badge',
    ...badgeTones.map((tone) => `sw-badge-${tone}`),
    ...badgeSizes.map((size) => `sw-badge-${size}`),
    ...badgeAppearanceClassCatalog(),
  ];
}
