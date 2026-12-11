import { monospaceFamilies } from './css-font-mono.js';
import { cssShelfLabelMediaRules } from './css-shelf-label-media.js';
import { cssShelfLabelSignRules } from './css-shelf-label-sign.js';
import { cssShelfLabelSizeRules } from './css-shelf-label-sizes.js';
import {
  points,
  shelfLabelMeasures as m,
  shelfLabelSizes,
} from './label-geometry.js';
import {
  shelfLabelClass,
  shelfLabelPart as part,
  shelfLabelPartClass,
  shelfLabelParts,
  shelfLabelSizeClass,
} from './shelf-label-classes.js';

export {
  shelfLabelClass,
  shelfLabelPartClass,
  shelfLabelSizeClass,
  type ShelfLabelPart,
} from './shelf-label-classes.js';

/*
 * One tag: the paper (the surface, its words in the text colour) at its
 * real size, its parts in a column from the top edge to the bottom: the
 * name block with the price (or a deal's step) at its end, up to two
 * small lines with the department and the day at their end, and the foot
 * of the unit price's box and the code (the bars at their full width, so
 * the words beside them never squeeze them), its end
 * `--sw-shelf-label-foot-end` from the paper's edge. The small lines come first:
 * the department and the day take the room they leave, a line each.
 *
 * No part shrinks: a tag given more than it holds overflows, and
 * `ShelfLabel` measures that and gives way by whole lines, so no line is
 * ever cut. A flag (a sale's word) is a filled edge down the start, its
 * word turned to read upward (the word turns, not the edge, so the edge
 * keeps the page's writing mode and its logical insets), and it keeps its
 * fill in print. On screen a lone tag shows its edge as a hairline; a
 * sheet draws its cut lines instead. Every print measure is
 * `label-geometry.ts`'s.
 */
function tagRules(): string {
  const label = `.${shelfLabelClass}`;
  return `${label} {
  background: var(--sw-color-surface);
  box-shadow: 0 0 0 1px var(--sw-color-border);
  box-sizing: border-box;
  color: var(--sw-color-text);
  display: flex;
  flex-direction: column;
  font-family: var(--sw-font-sans);
  font-variant-numeric: tabular-nums;
  gap: ${points(m.rowGap)};
  justify-content: space-between;
  letter-spacing: 0;
  overflow: hidden;
  padding: var(--sw-shelf-label-padding);
  position: relative;
}

${label}${part('flagged')} {
  padding-inline-start: calc(var(--sw-shelf-label-flag-edge) + ${points(m.flagGap)});
}

${part('flag')} {
  -webkit-print-color-adjust: exact;
  align-items: center;
  background: var(--sw-color-text);
  color: var(--sw-color-surface);
  display: flex;
  font-size: var(--sw-shelf-label-flag);
  font-weight: 800;
  inset-block: 0;
  inset-inline-start: 0;
  justify-content: center;
  letter-spacing: 0.15em;
  position: absolute;
  print-color-adjust: exact;
  width: var(--sw-shelf-label-flag-edge);
}

${part('flag-word')} {
  transform: rotate(180deg);
  writing-mode: vertical-rl;
}

${part('head')} {
  align-items: flex-start;
  display: flex;
  flex: none;
  gap: ${points(m.partGap)};
  justify-content: space-between;
}

${part('title')} {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
}

${part('box')} {
  align-self: flex-start;
  border: ${points(m.boxRule)} solid currentColor;
  border-radius: ${points(m.boxCorner)};
  font-size: var(--sw-shelf-label-box);
  font-weight: 800;
  line-height: 1.3;
  margin-block-end: ${points(m.boxBelow)};
  padding: 0 ${points(m.boxPaddingInline)};
}

${part('name')} {
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--sw-shelf-label-name-lines);
  display: -webkit-box;
  font-size: var(--sw-shelf-label-name);
  font-weight: 700;
  line-height: var(--sw-shelf-label-name-line);
  overflow: hidden;
  overflow-wrap: anywhere;
}

${part('detail')} {
  font-size: var(--sw-shelf-label-detail);
  font-weight: 500;
  line-height: 1.2;
}

${part('price')} {
  flex: none;
  font-size: var(--sw-shelf-label-price);
  font-weight: 800;
  letter-spacing: -0.04em;
  line-height: var(--sw-shelf-label-price-line);
  white-space: nowrap;
}

${part('currency')} {
  font-size: var(--sw-shelf-label-currency);
  letter-spacing: 0;
  margin-inline-end: ${points(m.priceMark)};
  vertical-align: top;
}

${part('per')} {
  font-size: var(--sw-shelf-label-per);
  font-weight: 700;
  letter-spacing: 0;
  margin-inline-start: ${points(m.priceMark)};
}

${part('deal')} {
  flex: 0 1 auto;
  font-size: var(--sw-shelf-label-deal);
  font-weight: 800;
  letter-spacing: -0.02em;
  line-height: var(--sw-shelf-label-deal-line);
  max-width: 60%;
  text-align: end;
}

${part('middle')} {
  align-items: flex-end;
  display: flex;
  flex: none;
  gap: ${points(m.partGap)};
  justify-content: space-between;
}

${part('lines')} {
  display: flex;
  flex: 0 1 auto;
  flex-direction: column;
  min-width: 0;
  font-size: var(--sw-shelf-label-line);
  font-weight: 600;
  line-height: var(--sw-shelf-label-line-height);
}

${part('foot')} {
  align-items: flex-end;
  display: flex;
  flex: none;
  gap: ${points(m.partGap)};
  justify-content: space-between;
  margin-inline-end: calc(var(--sw-shelf-label-foot-end) - var(--sw-shelf-label-padding-inline));
}

${part('unit')} {
  border: ${points(m.unitRule)} solid currentColor;
  display: flex;
  flex-direction: column;
  font-size: var(--sw-shelf-label-unit-value);
  font-weight: 700;
  line-height: 1.15;
  min-width: var(--sw-shelf-label-unit-width);
  padding: ${points(m.unitPaddingBlock)} ${points(m.unitPaddingInline)};
  text-align: center;
}

${part('unit-word')} {
  font-size: var(--sw-shelf-label-unit-word);
  font-weight: 500;
}

${part('code')} {
  align-items: center;
  display: flex;
  flex: none;
  flex-direction: column;
}

${part('bars')} {
  display: block;
  fill: currentColor;
  height: var(--sw-shelf-label-bars-height);
  shape-rendering: crispEdges;
  width: var(--sw-shelf-label-bars-width);
}

${part('digits')} {
  font-family: ${monospaceFamilies};
  font-size: var(--sw-shelf-label-digits);
  letter-spacing: 0.08em;
  line-height: 1.2;
  white-space: nowrap;
}

${part('plu')} {
  font-size: var(--sw-shelf-label-unit-value);
  font-weight: 700;
  white-space: nowrap;
}

${part('meta')} {
  display: flex;
  flex: 1 1 0;
  flex-direction: column;
  font-size: var(--sw-shelf-label-meta);
  line-height: 1.25;
  min-width: 0;
  text-align: end;
}

${part('meta')} > span {
  overflow: hidden;
  white-space: nowrap;
}`;
}

export function cssShelfLabelClasses(): string {
  return [
    cssShelfLabelSizeRules(),
    tagRules(),
    cssShelfLabelSignRules(),
    cssShelfLabelMediaRules(),
  ].join('\n\n');
}

export function shelfLabelClassCatalog(): string[] {
  return [
    shelfLabelClass,
    ...shelfLabelSizes.map(shelfLabelSizeClass),
    ...shelfLabelParts.map(shelfLabelPartClass),
  ];
}
