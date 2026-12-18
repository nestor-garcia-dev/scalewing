import { typographyVariants } from '@scalewing/tokens';

import { choiceRingFocusRules } from './choice-row.js';

const eyebrow = typographyVariants.eyebrow;
const title = typographyVariants.title;

export const radioGroupVariants = ['rows', 'grid'] as const;
export type RadioGroupVariant = (typeof radioGroupVariants)[number];

export const radioGridColumnCounts = [2, 3, 4, 5, 6, 7] as const;
export type RadioGridColumns = (typeof radioGridColumnCounts)[number];

export function radioGridClass(columns: RadioGridColumns): string {
  return `sw-radio-group-grid-${columns}`;
}

/** A chosen cell's edge, wide enough to read as a border without colour. */
const chosenEdge = '1.5px';

/** Between a tile's two lines, as native's. */
const tileLineGap = '2px';

/** A two-line tile's least height, as native's. */
const tileMinHeight = '76px';

/*
 * The columns a grid keeps in a narrower group (its own width, not the
 * window's), so words stay whole: under 30rem, a phone's column, then
 * under 20rem, a phone at 320 px or a page zoomed to it. Five is for short
 * answers such as 1 to 5 and keeps its columns.
 */
const narrower: Record<RadioGridColumns, { phone: number; small: number }> = {
  2: { phone: 2, small: 1 },
  3: { phone: 3, small: 2 },
  4: { phone: 4, small: 3 },
  5: { phone: 5, small: 5 },
  6: { phone: 3, small: 2 },
  7: { phone: 4, small: 3 },
};

const template = (columns: number) =>
  `grid-template-columns: repeat(${columns}, minmax(0, 1fr));`;

function columnRules(width: 'phone' | 'small' | null, indent = ''): string {
  return radioGridColumnCounts
    .filter(
      (columns) =>
        !width ||
        narrower[columns][width] !==
          (width === 'small' ? narrower[columns].phone : columns),
    )
    .map(
      (columns) =>
        `${indent}.${radioGridClass(columns)} > .sw-radio-group-options { ${template(width ? narrower[columns][width] : columns)} }`,
    )
    .join('\n');
}

/*
 * A grid RadioGroup: the same native radios drawn as equal pills under an
 * eyebrow legend, for a page that asks several short questions. The chosen
 * one takes the primary action's fill with an accent edge and heavier
 * words; a pale fill (lime) alone is not a visible state on a pale page.
 * An option with a description is a two-line tile. A filled cell would
 * cover the row's focus tint, so focus is the ring. The mark is not drawn;
 * the radio itself covers its cell, so a press anywhere chooses.
 */
export function cssRadioGroupGridClasses(): string {
  const grid = '.sw-radio-group-grid';
  const cell = `${grid} .sw-radio-group-option`;
  const chosen = `${cell}:has(.sw-radio-group-input:checked)`;
  const focused = `${cell}:has(.sw-radio-group-input:focus-visible)`;
  const dense = [6, 7]
    .map((columns) => `.sw-radio-group-grid-${columns} .sw-radio-group-option`)
    .join(',\n');
  const tile = `${cell}:has(> .sw-radio-group-body)`;
  return `${grid} {
  container-type: inline-size;
  width: 100%;
}

${grid} > .sw-radio-group-legend {
  color: var(--sw-color-muted);
  font-size: ${eyebrow.fontSize}px;
  font-weight: ${eyebrow.fontWeight};
  letter-spacing: ${eyebrow.letterSpacing}px;
  line-height: ${eyebrow.lineHeight}px;
  text-transform: ${eyebrow.textTransform};
}

${grid} > .sw-radio-group-options {
  display: grid;
  gap: var(--sw-space-2);
}

${columnRules(null)}

@container (width < 30rem) {
${columnRules('phone', '  ')}
}

@container (width < 20rem) {
${columnRules('small', '  ')}
}

${cell} {
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-radius-pill);
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  min-height: var(--sw-control-md-min-height);
  min-width: 0;
  padding: var(--sw-space-1) var(--sw-space-2);
  text-align: center;
  width: 100%;
}

/* Six or seven to a row leave a short word ("Sub-12") little room. */
${dense} { padding-inline: var(--sw-space-1); }

${grid} .sw-radio-group-control {
  height: auto;
  inset: 0;
  position: absolute;
}

${grid} .sw-radio-group-mark { display: none; }

${grid} .sw-radio-group-text {
  font-weight: 600;
  overflow-wrap: break-word;
}

${tile} {
  align-items: flex-start;
  border-radius: var(--sw-radius-md);
  justify-content: flex-start;
  min-height: ${tileMinHeight};
  padding: var(--sw-space-3);
  text-align: start;
}

${grid} .sw-radio-group-body {
  flex-direction: column;
  flex-wrap: nowrap;
  padding: 0;
  row-gap: ${tileLineGap};
}

${grid} .sw-radio-group-body > .sw-radio-group-text {
  flex: none;
  font-size: ${title.fontSize}px;
  font-weight: 700;
  line-height: ${title.lineHeight}px;
}

${grid} .sw-radio-group-option-description { flex: none; margin: 0; }

${chosen} {
  background: var(--sw-color-primary);
  border-color: var(--sw-color-accent);
  box-shadow: inset 0 0 0 calc(${chosenEdge} - 1px) var(--sw-color-accent);
}

${chosen} :is(.sw-radio-group-text, .sw-radio-group-option-description) { color: var(--sw-color-onPrimary); }

${chosen} .sw-radio-group-text { font-weight: 700; }

/* A tap leaves no edge behind that could read as chosen. */
@media (hover: hover) {
  ${grid}:not([aria-invalid='true']) .sw-radio-group-option:hover:not(:has(.sw-radio-group-input:is(:checked, :disabled))) { border-color: var(--sw-color-muted); }
}

${focused}::before { display: none; }

${choiceRingFocusRules(focused)}

${grid}[aria-invalid='true'] .sw-radio-group-option { border-color: var(--sw-color-danger); }

@media (forced-colors: active) {
  ${cell} { border-color: CanvasText; }
  /* Chromium paints a Canvas backplate behind forced text, so the chosen cell is its own colours. */
  ${chosen} { background: Highlight; border-color: Highlight; forced-color-adjust: none; }
  ${chosen} :is(.sw-radio-group-text, .sw-radio-group-option-description) { color: HighlightText; }
  ${focused} { outline-color: Highlight; }
  ${grid}[aria-invalid='true'] .sw-radio-group-option { border-color: Mark; }
}`;
}

export function radioGroupGridClassCatalog(): string[] {
  return ['sw-radio-group-grid', ...radioGridColumnCounts.map(radioGridClass)];
}
