import { badgeTones, type BadgeTone } from './badge-tones.js';
import { toneTintFill, toneTintInk } from './tone-tint.js';

/**
 * How a badge is drawn: `outline` (the default) is the pill with its tone on
 * its edge; `dot` is a quiet status, a small dot in the tone before words in
 * the text colour, with no edge, fill or padding, for a state beside a title
 * or in a table column; `soft` is the tone's tint with its words in the
 * tone's ink and no edge, a filled marker after a row's name.
 */
export const badgeAppearances = ['outline', 'dot', 'soft'] as const;

export type BadgeAppearance = (typeof badgeAppearances)[number];

/** The dot's colour: the tone, or the muted colour for neutral. */
function dotColor(tone: BadgeTone): string {
  return tone === 'neutral'
    ? 'var(--sw-color-muted)'
    : `var(--sw-color-${tone})`;
}

/** The soft marker's fill and words: the tone's tint and ink, a Notice's. */
function softColors(tone: BadgeTone): { fill: string; ink: string } {
  if (tone === 'neutral')
    return { fill: 'var(--sw-color-subtle)', ink: 'var(--sw-color-text)' };
  return { fill: toneTintFill(tone), ink: toneTintInk(tone) };
}

/*
 * A dot badge is words, not a pill: no edge, fill, padding or least height,
 * so it sits on a line of text or a table row without making it taller. The
 * dot is drawn with a border, which forced colours keep (in CanvasText), so
 * the state never rests on colour alone: its words say it. A soft badge
 * keeps the size's metrics and drops its edge; forced colours give it back
 * as a hairline so it still reads as a marker.
 */
export function cssBadgeAppearanceClasses(): string {
  const dots = badgeTones
    .map(
      (tone) =>
        `.sw-badge-dot.sw-badge-${tone}::before { border-color: ${dotColor(tone)}; }`,
    )
    .join('\n');
  const soft = badgeTones
    .map((tone) => {
      const { fill, ink } = softColors(tone);
      return `.sw-badge-soft.sw-badge-${tone} { background: ${fill}; border-color: transparent; color: ${ink}; }`;
    })
    .join('\n');
  return `.sw-badge.sw-badge-dot {
  background: transparent;
  border-color: transparent;
  color: var(--sw-color-text);
  gap: var(--sw-space-1);
  min-height: 0;
  padding-inline: 0;
}

.sw-badge-dot::before {
  border: calc(var(--sw-space-2) / 2) solid;
  border-radius: var(--sw-radius-pill);
  box-sizing: border-box;
  content: '';
  flex: none;
  height: var(--sw-space-2);
  width: var(--sw-space-2);
}

${dots}

${soft}

@media (forced-colors: active) {
  .sw-badge.sw-badge-dot::before { border-color: CanvasText; }
  .sw-badge.sw-badge-soft { border-color: CanvasText; }
}`;
}

export function badgeAppearanceClassCatalog(): string[] {
  return ['sw-badge-dot', 'sw-badge-soft'];
}
