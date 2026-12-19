import { typedInputs } from './css-document.js';

export const fieldQuietClass = 'sw-field-quiet';

/** A marked value is drawn on the canvas's own control: on the grey its tint reads as an error's. `:where` adds no weight. */
const unmarked = ':where(:not(.sw-field-changed, .sw-field-warning))';

/** At rest: no pointer over it, no focus in it. */
const atRest = ':where(:not(:hover, :focus-within, :disabled))';

/*
 * A quiet Field: a value already filled that a person rarely changes, many
 * to a page. At rest its control (or its adorned frame) is the subtle fill
 * with no edge; under the pointer or with focus it is the canvas's own
 * control, so it never looks locked once someone reaches for it. The rule
 * only ever matches at rest and weighs what the field's state rules weigh
 * (the long list of inputs is in `:where`), and comes before them, so an
 * invalid value keeps its edge and a disabled one its dashes; a changed or a
 * doubtful one is not quiet at all. The edge is transparent, not gone, so nothing moves, and
 * forced colours draw it as any control's.
 */
export function cssFieldQuietClasses(): string {
  return `[data-theme] .${fieldQuietClass}${unmarked} > :is(input, select, textarea):where(${typedInputs}, select)${atRest},
.${fieldQuietClass}${unmarked} .sw-field-adorned${atRest} {
  background-color: var(--sw-color-subtle);
  border-color: transparent;
}`;
}

export function fieldQuietClassCatalog(): string[] {
  return [fieldQuietClass];
}
