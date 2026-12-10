import { useRef } from 'react';

import { cx } from '../class-names.js';
import {
  shelfLabelClass,
  shelfLabelPartClass,
  shelfLabelSizeClass,
} from '../css/css-shelf-label.js';
import { useShelfLabelSize } from './shelf-label/label-sheet-context.js';
import {
  assertShelfLabel,
  type ShelfLabelPrice,
  type ShelfLabelProps,
} from './shelf-label/shelf-label-props.js';
import { metaJoiner } from './shelf-label/shelf-label-fit.js';
import { ShelfLabelCode } from './shelf-label/ShelfLabelCode.js';
import { useLabelFit } from './shelf-label/use-label-fit.js';

export {
  shelfLabelMaxLines,
  type ShelfLabelPrice,
  type ShelfLabelProps,
  type ShelfLabelUnitPrice,
} from './shelf-label/shelf-label-props.js';
export { shelfLabelSizes, type ShelfLabelSize } from '../css/label-geometry.js';

function Price({ price }: { price: ShelfLabelPrice }) {
  return (
    <span className={shelfLabelPartClass('price')}>
      {price.currency ? (
        <span className={shelfLabelPartClass('currency')}>
          {price.currency}
        </span>
      ) : null}
      {price.amount}
      {price.per ? (
        <span className={shelfLabelPartClass('per')}>{price.per}</span>
      ) : null}
    </span>
  );
}

/**
 * One shelf label laid out from its fields, at its real size: a Letter
 * sheet's tag, a roll's tag or a sign of a whole page. The name (with a
 * box's tag over it and the item's size under it) beside the price, or a
 * deal's step in its place; up to two small lines with the department and
 * the day at their end; and a foot of the unit price's box and the
 * barcode's bars and digits (or a PLU's words). A sale's `flag` is a
 * filled edge down a tag and a banner across a sign.
 *
 * Given more than its paper holds, it gives way by whole lines in a fixed
 * order (`shelfLabelGiveWay`): the department and day first, then the
 * item's size, the box's tag and the small lines; the name keeps its lines
 * and the price and bars never give way. Every word is the consumer's,
 * formatted. It is an `article` named by its name; the bars are hidden and
 * the digits read.
 */
export function ShelfLabel(props: ShelfLabelProps) {
  const size = useShelfLabelSize(props.size);
  assertShelfLabel(props, size);
  const {
    name,
    detail,
    box,
    lines,
    flag,
    unitPrice,
    barcode,
    plu,
    department,
    date,
    price,
    deal,
  } = props;
  const label = useRef<HTMLElement>(null);
  const fit = useLabelFit(
    label,
    { detail, box, lines, department, date },
    JSON.stringify([size, props]),
  );
  const hasLines = fit.lines.length > 0;
  const hasMeta = fit.meta.length > 0;
  const meta = fit.metaJoined ? [fit.meta.join(metaJoiner)] : fit.meta;
  return (
    <article
      ref={label}
      aria-label={name}
      className={cx(
        shelfLabelClass,
        shelfLabelSizeClass(size),
        flag !== undefined && shelfLabelPartClass('flagged'),
      )}
    >
      {flag !== undefined ? (
        <span className={shelfLabelPartClass('flag')}>
          <span className={shelfLabelPartClass('flag-word')}>{flag}</span>
        </span>
      ) : null}
      <div className={shelfLabelPartClass('head')}>
        <div className={shelfLabelPartClass('title')}>
          {fit.box ? (
            <span className={shelfLabelPartClass('box')}>{box}</span>
          ) : null}
          <span className={shelfLabelPartClass('name')}>{name}</span>
          {fit.detail ? (
            <span className={shelfLabelPartClass('detail')}>{detail}</span>
          ) : null}
        </div>
        {price !== undefined ? (
          <Price price={price} />
        ) : (
          <span className={shelfLabelPartClass('deal')}>{deal}</span>
        )}
      </div>
      {hasLines || hasMeta ? (
        <div className={shelfLabelPartClass('middle')}>
          {hasLines ? (
            <div className={shelfLabelPartClass('lines')}>
              {fit.lines.map((line, index) => (
                <span key={index}>{line}</span>
              ))}
            </div>
          ) : null}
          {hasMeta ? (
            <span className={shelfLabelPartClass('meta')}>
              {meta.map((line, index) => (
                <span key={index}>{line}</span>
              ))}
            </span>
          ) : null}
        </div>
      ) : null}
      <div className={shelfLabelPartClass('foot')}>
        {unitPrice !== undefined ? (
          <span className={shelfLabelPartClass('unit')}>
            {unitPrice.value}{' '}
            <span className={shelfLabelPartClass('unit-word')}>
              {unitPrice.unit}
            </span>
          </span>
        ) : (
          <span />
        )}
        <ShelfLabelCode barcode={barcode} plu={plu} />
      </div>
    </article>
  );
}
