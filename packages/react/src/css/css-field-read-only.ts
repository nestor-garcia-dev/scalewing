import { typographyVariants } from '@scalewing/tokens';

import { warningInk } from './warning-ink.js';

/**
 * The colours a read-only Field's value can take: the text colour (default)
 * and `warning`, for a figure that needs a look but is not wrong.
 */
export const fieldValueTones = ['text', 'warning'] as const;
export type FieldValueTone = (typeof fieldValueTones)[number];

/*
 * Each tone's ink, one rule a tone: `warning` is the warning ink a warning
 * description takes too (`warning-ink.ts`); `text` is the read-only rule's
 * own colour, so it adds no rule.
 */
const fieldValueInks: Record<FieldValueTone, string | undefined> = {
  text: undefined,
  warning: warningInk,
};

export const fieldPlainClass = 'sw-field-plain';

/** The class a toned value adds; the default `text` adds none. */
export function fieldValueToneClass(tone: FieldValueTone): string | undefined {
  return tone === 'text' ? undefined : `sw-field-value-${tone}`;
}

/*
 * A plain read-only value: no fill and no edge, and no inline padding or
 * inline border, so the value starts exactly under its label, and sits on
 * the text line of the inputs beside it (the control keeps its height and
 * its transparent block hairlines).
 * It takes the label's weight, so it reads as the figure under its name.
 * The selector takes every input and textarea the read-only check accepts,
 * and `:read-only` (always true here) lifts it over a size's padding rule.
 * Forced colours draw the edge in Canvas, so it stays as unseen as it is in
 * a palette.
 */
function plainRules(): string {
  const plain = `[data-theme] .sw-field-read-only.${fieldPlainClass} > :is(input, textarea):read-only`;
  return `${plain} {
  background-color: transparent;
  border-color: transparent;
  border-inline-width: 0;
  font-weight: ${typographyVariants.label.fontWeight};
  padding-inline: 0;
}

@media (forced-colors: active) {
  ${plain} {
    border-color: Canvas;
    border-style: solid;
  }
}`;
}

/*
 * A toned value's ink (`fieldValueInks`), naming the read-only class to
 * outrank its text colour. Forced colours draw it as text, so the field's
 * description says why (Field requires one).
 */
function toneRules(): string {
  return fieldValueTones
    .flatMap((tone) => {
      const ink = fieldValueInks[tone];
      const toneClass = fieldValueToneClass(tone);
      if (!ink || !toneClass) return [];
      return [
        `[data-theme] .sw-field-read-only.${toneClass} > :is(input, textarea) {
  color: ${ink};
}`,
      ];
    })
    .join('\n\n');
}

/*
 * A read-only Field: a value shown, not typed. The control keeps its size
 * and padding but drops the edge for the subtle fill, in the text colour
 * with a plain cursor, so it reads apart from an editable field (an edge
 * on the glass fill) and a disabled one (a dashed edge). Focus keeps the
 * canvas ring. Forced colours drop the fill, so the edge stays, dotted, in
 * CanvasText. `plain` and a value tone are below.
 */
export function cssFieldReadOnlyClasses(): string {
  return `[data-theme] .sw-field-read-only > :is(input, textarea) {
  background-color: var(--sw-color-subtle);
  border-color: transparent;
  color: var(--sw-color-text);
  cursor: default;
}

@media (forced-colors: active) {
  [data-theme] .sw-field-read-only > :is(input, textarea) {
    border-color: CanvasText;
    border-style: dotted;
  }
}

${plainRules()}

${toneRules()}`;
}

export function fieldReadOnlyClassCatalog(): string[] {
  return [
    'sw-field-read-only',
    fieldPlainClass,
    ...fieldValueTones.flatMap((tone) => fieldValueToneClass(tone) ?? []),
  ];
}
