import { selectChevronLayers, typedInputs } from './css-document.js';

/**
 * How much of its mark's colour a changed or a doubtful control's fill takes:
 * the share of the accent, or of the warning colour, layered over the control's own background (the glass fill, or the subtle
 * fill of a disabled control). The value keeps 4.5:1 or more on it in every
 * palette and scheme (`field-changed.test.tsx`).
 */
export const changedTintStrength = 0.12;

const tint = (color: string) => {
  const layer = `color-mix(in srgb, ${color} ${changedTintStrength * 100}%, transparent)`;
  return `linear-gradient(${layer}, ${layer})`;
};

/**
 * The tint as one background image, so it lies over the control's background
 * color instead of replacing it.
 */
export const changedTintLayer = tint('var(--sw-color-accent)');

/*
 * A marked value: the mark's border, a hairline thicker through an inset
 * shadow so nothing moves, and its tint over the fill, on the control
 * or on an adorned frame (whose input is transparent and draws no border, so
 * the tint shows once). Focus draws a ring and never tints, so a mark and
 * "where I am" read apart. While a placeholder shows there is no value to
 * mark and the fill stays plain, so the muted placeholder keeps its contrast;
 * on the tint, an adorned frame's prefix and suffix take the text color. The
 * tint is for the text controls and select (not a range, color or file
 * input). A select lists its chevron above the tint, placed for its size by
 * `--sw-select-chevron-inset`. Forced colors drop the tint and the shadow
 * and keep the border, in a system color of the mark's own.
 */
function fieldMarkRules(mark: string, color: string, forced: string): string {
  const field = `.sw-field-${mark}`;
  /** An adorned frame that holds a value (no placeholder showing). */
  const tintedFrame = `${field} .sw-field-adorned:not(:has(> input:placeholder-shown))`;
  const layer = tint(color);
  return `[data-theme] ${field} > :is(input, select, textarea),
${field} .sw-field-adorned {
  border-color: ${color};
  box-shadow: inset 0 0 0 1px ${color};
}

[data-theme] ${field} > :is(${typedInputs}):not(:placeholder-shown),
${tintedFrame} {
  background-image: ${layer};
}

[data-theme] ${field} > select {
  background-image:
    ${selectChevronLayers.image},
    ${layer};
  background-position:
    ${selectChevronLayers.position},
    0 0;
  background-size: ${selectChevronLayers.size},
    100% 100%;
}

${tintedFrame} > :is(.sw-field-prefix, .sw-field-suffix) {
  color: var(--sw-color-text);
}

@media (forced-colors: active) {
  [data-theme] ${field} > :is(input, select, textarea),
  ${field} .sw-field-adorned { border-color: ${forced}; box-shadow: inset 0 0 0 1px ${forced}; }
  [data-theme] ${field} > :is(${typedInputs}):not(:placeholder-shown),
  ${tintedFrame} { background-image: none; }
  [data-theme] ${field} > select { background-image: ${selectChevronLayers.image}; }
}`;
}

/** A changed value is marked in the accent, and one to look at again in the warning colour. */
export function cssFieldChangedClasses(): string {
  return `${fieldMarkRules('changed', 'var(--sw-color-accent)', 'Highlight')}

${fieldMarkRules('warning', 'var(--sw-color-warning)', 'Mark')}`;
}
