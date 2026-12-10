import { createContext, useContext } from 'react';

import { type ShelfLabelSize } from '../../css/label-geometry.js';

/** The size a `LabelSheet` holds its labels at: Letter tags, or signs. */
export const LabelSheetSizeContext = createContext<ShelfLabelSize | null>(null);

/**
 * A label's size: its own, else its sheet's, else a Letter tag. A label
 * whose size is not its sheet's is a `RangeError`: a sheet's grid fits
 * only its own size.
 */
export function useShelfLabelSize(own: ShelfLabelSize | undefined): unknown {
  const sheet = useContext(LabelSheetSizeContext);
  if (own !== undefined && sheet !== null && own !== sheet)
    throw new RangeError(
      `A ShelfLabel in this LabelSheet is size "${sheet}", not "${own}"`,
    );
  return own ?? sheet ?? 'letter';
}
