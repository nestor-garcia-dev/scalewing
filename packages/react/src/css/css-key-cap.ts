import { typographyVariants } from '@scalewing/tokens';

const caption = typographyVariants.caption;

export const keyCapClass = 'sw-key-cap';

/*
 * A key cap: a key's name or glyph ("F2", "⌘K", "↵") in a small rounded
 * hairline box in the muted colour, caption size at weight 500 with tabular
 * figures. KeyCap draws it, and with it a Button's key hint,
 * CommandPaletteTrigger's shortcut and the palette's Enter hint. Forced
 * colours keep its edge.
 */
function capRules(): string {
  return `.${keyCapClass} {
  align-items: center;
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-radius-sm);
  box-sizing: border-box;
  color: var(--sw-color-muted);
  display: inline-flex;
  flex: none;
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
  justify-content: center;
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
  min-width: var(--sw-space-5);
  padding-inline: var(--sw-space-1);
  white-space: nowrap;
}

@media (forced-colors: active) {
  .${keyCapClass} { border-color: CanvasText; color: CanvasText; }
}`;
}

/*
 * In a Button the cap takes the button's own words' colour, so it keeps
 * their contrast on any fill (blue, red, outlined, the greyed disabled
 * one), with its edge at 60 % of it. On the quiet grey of a neutral button
 * it is a key on the surface in the muted colour instead; muted words on
 * the grey itself fall under 4.5:1.
 */
function buttonCapRules(): string {
  const cap = `.sw-button .${keyCapClass}`;
  const neutralCap = `.sw-button-neutral:not(:disabled, [aria-disabled='true']) .${keyCapClass}`;
  return `${cap} {
  border-color: color-mix(in srgb, currentColor 60%, transparent);
  color: inherit;
}

${neutralCap} {
  background: var(--sw-color-surface);
  border-color: var(--sw-color-border);
  color: var(--sw-color-muted);
}

@media (forced-colors: active) {
  ${cap},
  ${neutralCap} { border-color: ButtonText; color: ButtonText; }
  .sw-button:is(:disabled, [aria-disabled='true']) .${keyCapClass} { border-color: GrayText; color: GrayText; }
}`;
}

export function cssKeyCapClasses(): string {
  return `${capRules()}

${buttonCapRules()}`;
}

export function keyCapClassCatalog(): string[] {
  return [keyCapClass];
}
