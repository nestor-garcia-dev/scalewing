import { buttonVariants } from '@scalewing/tokens';

import { quietFill } from './quiet-fill.js';
import { toneTintFill, toneTintInk } from './tone-tint.js';

/**
 * The web Button's variants: the shared tiers from `@scalewing/tokens`, plus
 * `neutral`, a quiet grey fill in the text color for an action beside the
 * primary that should not draw the eye (a Cancel on a sheet), and
 * `warning`, a state that needs the person and opens what settles it
 * (work waiting to be sent, say): the warning tint with its words in the
 * warning ink, a soft warning Badge's colours on a button; and `outline`,
 * a hairline pill with no fill and its words in the text colour, the same
 * in every palette, for an action inside a table row or a list row
 * (Remove, Edit) at `size="sm"`. Native has none of the three yet.
 * `quiet`, as on native, is words alone in the text colour with no fill
 * and no edge: the second choice beside a page's one solid action.
 */
export const webButtonVariants = [
  ...buttonVariants,
  'neutral',
  'warning',
  'outline',
  'quiet',
] as const;

export type WebButtonVariant = (typeof webButtonVariants)[number];

/**
 * The variants with no fill of their own: a badge inside keeps its own
 * colours, and the neutral disabled look (a grey fill) is not drawn on
 * them; they fade as any disabled control.
 */
export const unfilledButtonVariants = [
  'ghost',
  'outline',
  'quiet',
] as const satisfies readonly WebButtonVariant[];

/** Whether a variant draws a fill of its own. */
export function isFilledButtonVariant(variant: WebButtonVariant): boolean {
  return !(unfilledButtonVariants as readonly WebButtonVariant[]).includes(
    variant,
  );
}

/** The unfilled variants' classes, as a selector list (for `:not()`). */
export const unfilledButtonClasses = unfilledButtonVariants
  .map((variant) => `.sw-button-${variant}`)
  .join(', ');

/**
 * The variants that draw an edge, so `edge="strong"` can make it a clear
 * one. A secondary that a palette fills solid is clear by its fill alone.
 */
export const edgedButtonVariants = [
  'secondary',
  'outline',
] as const satisfies readonly WebButtonVariant[];

/** The class of a button whose edge stands 3:1 from what is around it. */
export const strongEdgeClass = 'sw-button-edge-strong';

/** Each variant's fill, edge and words. */
export function buttonVariantRules(): string {
  return [
    `.sw-button-primary { background: var(--sw-color-primary); border-color: transparent; color: var(--sw-color-onPrimary); }`,
    `.sw-button-secondary { background: var(--sw-color-secondary); border-color: var(--sw-button-secondary-border); color: var(--sw-color-onSecondary); }`,
    `.sw-button-tertiary { background: var(--sw-color-tertiary); border-color: transparent; color: var(--sw-color-onTertiary); }`,
    `.sw-button-ghost { background: transparent; border-color: transparent; color: var(--sw-color-accent); }`,
    `.sw-button-danger { background: var(--sw-color-danger); border-color: transparent; color: var(--sw-color-onDanger); }`,
    `.sw-button-neutral { background: ${quietFill}; border-color: transparent; color: var(--sw-color-text); }`,
    `.sw-button-warning { background: ${toneTintFill('warning')}; border-color: transparent; color: ${toneTintInk('warning')}; }`,
    `.sw-button-outline { background: transparent; border-color: var(--sw-color-border); color: var(--sw-color-text); }`,
    `.sw-button-quiet { background: transparent; border-color: transparent; color: var(--sw-color-text); }
@media (hover: hover) {
  .sw-button-quiet:hover:not(:disabled, [aria-disabled='true']) { background: ${quietFill}; }
}`,
    `.${strongEdgeClass} { border-color: var(--sw-button-strong-border); }`,
  ].join('\n');
}
