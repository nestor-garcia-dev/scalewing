import { points, shelfLabelMeasures } from './label-geometry.js';
import {
  shelfLabelPart as part,
  shelfLabelSizeClass,
} from './shelf-label-classes.js';

/*
 * A sign: one item on a whole page. The flag is a banner across the top,
 * the name and its size under it, the price as large as the page allows
 * in the middle with the small lines centred under it, and the foot at
 * the page's bottom edge. The middle row is opened, so its lines and its
 * department and day are the sign's own parts, the department and day
 * last, at the bottom edge's end.
 */
export function cssShelfLabelSignRules(): string {
  const sign = `.${shelfLabelSizeClass('sign')}`;
  const space = shelfLabelMeasures.sign;
  return `${sign} {
  justify-content: flex-start;
}

${sign}${part('flagged')} {
  padding: var(--sw-shelf-label-padding);
}

${sign} ${part('flag')} {
  font-weight: 900;
  letter-spacing: 0.17em;
  line-height: var(--sw-shelf-label-flag-edge);
  position: static;
  width: auto;
}

${sign} ${part('flag-word')} {
  transform: none;
  writing-mode: horizontal-tb;
}

${sign} ${part('head')} {
  align-items: stretch;
  flex-direction: column;
  margin-block-start: ${points(space.head)};
}

${sign} ${part('name')} {
  font-weight: 800;
  letter-spacing: -0.02em;
}

${sign} :is(${part('price')}, ${part('deal')}) {
  align-self: center;
  font-weight: 900;
  margin-block-start: ${points(space.price)};
  max-width: none;
  text-align: center;
}

${sign} ${part('middle')} {
  display: contents;
}

${sign} ${part('lines')} {
  align-items: center;
  flex: none;
  margin-block-start: ${points(space.lines)};
  text-align: center;
}

${sign} ${part('foot')} {
  margin-block-start: auto;
}

${sign} ${part('meta')} {
  align-self: flex-end;
  flex: none;
  order: 1;
}`;
}
