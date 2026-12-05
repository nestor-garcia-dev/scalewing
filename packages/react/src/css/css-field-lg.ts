import { typographyVariants } from '@scalewing/tokens';

import { typedInputs } from './css-document.js';

const title = typographyVariants.title;

export const fieldLgClass = 'sw-field-lg';

/** An lg field's height: the md control and a space-3 step, 56 px (48 px compact). */
const lgMinHeight = 'calc(var(--sw-control-md-min-height) + var(--sw-space-3))';

function titleType(indent: string): string {
  return [
    `font-size: ${title.fontSize}px;`,
    `font-weight: ${title.fontWeight};`,
    `letter-spacing: ${title.letterSpacing}px;`,
    `line-height: ${title.lineHeight}px;`,
  ]
    .map((line) => `${indent}${line}`)
    .join('\n');
}

/*
 * An lg field is the one value a screen is entered for, such as an amount
 * tendered: its input (or its adorned frame, whose prefix and suffix follow)
 * a step taller than md with the value in title type. The label and the
 * messages keep their size. The document canvas sizes every typed input
 * under [data-theme], so the field's own input matches it there; an adorned
 * input inherits its frame's size and states only its weight.
 */
export function cssFieldLgClasses(): string {
  return `[data-theme] .${fieldLgClass} > :is(${typedInputs}),
.${fieldLgClass} .sw-field-adorned {
${titleType('  ')}
  min-height: ${lgMinHeight};
}

[data-theme] .${fieldLgClass} .sw-field-adorned > input {
  font-weight: ${title.fontWeight};
}

.${fieldLgClass} :is(.sw-field-prefix, .sw-field-suffix) {
  font-weight: ${typographyVariants.body.fontWeight};
}`;
}

export function fieldLgClassCatalog(): string[] {
  return [fieldLgClass];
}
