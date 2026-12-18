import { typographyVariants } from '@scalewing/tokens';

import {
  disabledControlForcedColors,
  disabledControlSurface,
  typedInputs,
} from './css-document.js';

const heading = typographyVariants.heading;

export const fieldTitleClass = 'sw-field-title';

/** The title field's rule: heavy enough to read as the field's edge. */
const ruleWidth = '2px';

/*
 * A name typed as a page's headline, as native's: no box, the words in
 * `heading` type at weight 700 over one rule, under an eyebrow label. The
 * rule turns accent while typing and danger with an error, so the ring
 * every boxed control draws is not needed. With an error the rule stays
 * danger and a second one under it, in the accent, marks the focus, so the
 * two never look the same. A disabled one takes the fill and dashes every
 * locked control has. Forced colours draw the focus in Highlight and an
 * error in Mark, with a Highlight ring when it has both. An input holds one line: a name longer than the field scrolls
 * with the caret, and ends in "…" while it is not being typed in.
 */
export function cssFieldTitleClasses(): string {
  const input = `[data-theme] .${fieldTitleClass} > :is(${typedInputs})`;
  const invalid = `[data-theme] .${fieldTitleClass}.sw-field-invalid > :is(${typedInputs})`;
  return `${input} {
  background: transparent;
  border: 0;
  border-block-end: ${ruleWidth} solid var(--sw-color-border);
  border-radius: 0;
  font-size: ${heading.fontSize}px;
  font-weight: 700;
  letter-spacing: ${heading.letterSpacing}px;
  line-height: ${heading.lineHeight}px;
  min-height: var(--sw-control-md-min-height);
  padding: 0 0 var(--sw-space-1);
  text-overflow: ellipsis;
  width: 100%;
}

${input}:focus-visible {
  border-color: var(--sw-color-accent);
  outline: none;
}

${invalid} { border-color: var(--sw-color-danger); }

${invalid}:focus-visible { box-shadow: 0 ${ruleWidth} 0 var(--sw-color-accent); }

${input}:disabled {
  ${disabledControlSurface}
}

@media (forced-colors: active) {
  ${invalid} { border-color: Mark; }
  ${input}:focus-visible { border-color: Highlight; }
  /* Shadows are dropped here: the error keeps its rule and the focus is a ring. */
  ${invalid}:focus-visible {
    border-color: Mark;
    outline: var(--sw-focus-ring-width) solid Highlight;
  }
  ${input}:disabled {
    ${disabledControlForcedColors}
  }
}`;
}

export function fieldTitleClassCatalog(): string[] {
  return [fieldTitleClass];
}
