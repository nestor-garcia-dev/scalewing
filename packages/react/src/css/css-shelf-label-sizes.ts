import {
  inches,
  points,
  shelfLabelBoxes,
  type ShelfLabelSize,
  shelfLabelSizes,
  shelfLabelType,
} from './label-geometry.js';
import { shelfLabelSizeClass } from './shelf-label-classes.js';

/**
 * A size's box, bars and print type as the custom properties the shared
 * rules read. `--sw-shelf-label-foot-end` is the room between the foot's
 * end and the paper's edge, the label's own inline padding unless a
 * consumer sets it (to reach into the padding when the symbol's light
 * margin is already white, say), always with a length unit: a bare
 * zero makes the foot's `calc` invalid and is silently dropped. The foot
 * measures it from `--sw-shelf-label-padding-inline`, which the size
 * owns: a consumer never sets it.
 */
function sizeRule(size: ShelfLabelSize): string {
  const box = shelfLabelBoxes[size];
  const type = shelfLabelType[size];
  const { blockStart, inline, blockEnd } = type.padding;
  const declarations = [
    `width: ${inches(box.width)};`,
    `height: ${inches(box.height)};`,
    `--sw-shelf-label-padding: ${[blockStart, inline, blockEnd].map(points).join(' ')};`,
    `--sw-shelf-label-padding-inline: ${points(inline)};`,
    `--sw-shelf-label-foot-end: ${points(inline)};`,
    `--sw-shelf-label-bars-width: ${inches(box.barsWidth)};`,
    `--sw-shelf-label-bars-height: ${inches(box.barsHeight)};`,
    `--sw-shelf-label-unit-width: ${inches(box.unitWidth)};`,
    `--sw-shelf-label-name-lines: ${type.nameLines};`,
    ...(
      [
        ['name', type.name],
        ['name-line', type.nameLine],
        ['detail', type.detail],
        ['price', type.price],
        ['price-line', type.priceLine],
        ['currency', type.currency],
        ['per', type.per],
        ['deal', type.deal],
        ['deal-line', type.dealLine],
        ['line', type.line],
        ['line-height', type.lineHeight],
        ['unit-value', type.unitValue],
        ['unit-word', type.unitWord],
        ['meta', type.meta],
        ['digits', type.digits],
        ['flag', type.flag],
        ['flag-edge', type.flagEdge],
        ['box', type.box],
      ] as const
    ).map(([name, value]) => `--sw-shelf-label-${name}: ${points(value)};`),
  ];
  return `.${shelfLabelSizeClass(size)} {\n  ${declarations.join('\n  ')}\n}`;
}

/** Each size's rule: its box in inches and its print type in points. */
export function cssShelfLabelSizeRules(): string {
  return shelfLabelSizes.map(sizeRule).join('\n\n');
}
