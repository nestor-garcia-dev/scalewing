import {
  barcodeQuietZones,
  barcodeWidthInModules,
  barRuns,
  readShelfBarcode,
} from '../../barcode.js';
import { shelfLabelPartClass } from '../../css/css-shelf-label.js';
import { barsDrawingHeight as barsHeight } from '../../css/label-geometry.js';

/**
 * The code at the foot's middle: a UPC-A's or an EAN-13's bars, drawn
 * from its modules with its light margins (one rectangle a run of bars,
 * in the text colour), the digits under them; a case's ITF-14 as its
 * digits alone; or the consumer's words in a code's place. The bars are
 * hidden from assistive technology, which reads the digits.
 */
export function ShelfLabelCode({
  barcode,
  plu,
}: {
  barcode?: string;
  plu?: string;
}) {
  if (plu !== undefined)
    return (
      <span className={shelfLabelPartClass('code')}>
        <span className={shelfLabelPartClass('plu')}>{plu}</span>
      </span>
    );
  if (barcode === undefined) return <span />;
  const symbol = readShelfBarcode(barcode);
  const digits = (
    <span className={shelfLabelPartClass('digits')}>{symbol.text}</span>
  );
  if (symbol.kind === 'itf-14')
    return <span className={shelfLabelPartClass('code')}>{digits}</span>;
  const start = barcodeQuietZones[symbol.kind].start;
  const path = barRuns(symbol.modules)
    .map(
      (run) =>
        `M${start + run.start} 0h${run.width}v${barsHeight}h-${run.width}z`,
    )
    .join('');
  return (
    <span className={shelfLabelPartClass('code')}>
      <svg
        aria-hidden="true"
        className={shelfLabelPartClass('bars')}
        data-symbol={symbol.kind}
        focusable="false"
        preserveAspectRatio="none"
        viewBox={`0 0 ${barcodeWidthInModules} ${barsHeight}`}
      >
        <path d={path} />
      </svg>
      {digits}
    </span>
  );
}
