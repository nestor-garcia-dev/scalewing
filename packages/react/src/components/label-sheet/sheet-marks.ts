import {
  labelSheetMarks,
  letterPage,
  letterTagSheet,
  shelfLabelBoxes,
} from '../../css/label-geometry.js';

/** The marks' drawing units: the CSS pixel, 96 to the inch, over the whole page. */
const unitsPerInch = 96;

const tag = shelfLabelBoxes.letter;
const left = letterTagSheet.insetInline * unitsPerInch;
const top = letterTagSheet.insetBlock * unitsPerInch;
const gridWidth = letterTagSheet.columns * tag.width * unitsPerInch;
const gridHeight = letterTagSheet.rows * tag.height * unitsPerInch;

/** The page's drawing box, for the marks' `viewBox`. */
export const pageViewBox = `0 0 ${letterPage.width * unitsPerInch} ${letterPage.height * unitsPerInch}`;

export type Line = { x1: number; y1: number; x2: number; y2: number };

/** The cut lines: every column's and row's edge, across the tag grid. */
export function cutLines(): Line[] {
  const columns = Array.from(
    { length: letterTagSheet.columns + 1 },
    (_, index) => left + index * tag.width * unitsPerInch,
  ).map((x) => ({ x1: x, y1: top, x2: x, y2: top + gridHeight }));
  const rows = Array.from(
    { length: letterTagSheet.rows + 1 },
    (_, index) => top + index * tag.height * unitsPerInch,
  ).map((y) => ({ x1: left, y1: y, x2: left + gridWidth, y2: y }));
  return [...columns, ...rows];
}

export type RulerMarks = {
  ticks: Line[];
  numbers: { x: number; y: number; text: string }[];
};

/** A length in inches in the marks' units. */
function units(value: number): number {
  return Number((value * unitsPerInch).toFixed(2));
}

/** The cut lines' dash and gap, and their stroke, in the marks' units. */
export const cutDashArray = `${units(labelSheetMarks.cutDash)} ${units(labelSheetMarks.cutGap)}`;
export const cutStroke = units(labelSheetMarks.cutStroke);
export const rulerStroke = units(labelSheetMarks.rulerStroke);

/** A tick's length by the fraction of an inch it marks: the inch, the half, the quarter, the eighth. */
function tickLength(eighth: number): number {
  const { tick } = labelSheetMarks;
  if (eighth % 8 === 0) return units(tick.inch);
  if (eighth % 4 === 0) return units(tick.half);
  if (eighth % 2 === 0) return units(tick.quarter);
  return units(tick.eighth);
}

/**
 * A ruler along the grid's top edge (`across`, over the top margin, its
 * ticks rising from the edge) or down its start edge (`down`, its ticks
 * into the first column): a tick every eighth of an inch, the inch
 * numbered (down the side, just above its tick, clear of a cut line on
 * the same inch), from the grid's corner.
 */
export function ruler(direction: 'across' | 'down'): RulerMarks {
  const inches = Math.floor(
    (direction === 'across' ? gridWidth : gridHeight) / unitsPerInch,
  );
  const ticks: Line[] = [];
  const numbers: RulerMarks['numbers'] = [];
  for (let eighth = 0; eighth <= inches * 8; eighth += 1) {
    const at = (eighth / 8) * unitsPerInch;
    const length = tickLength(eighth);
    if (direction === 'across') {
      const x = left + at;
      ticks.push({ x1: x, y1: top, x2: x, y2: top - length });
      if (eighth % 8 === 0)
        numbers.push({
          x,
          y: top - units(labelSheetMarks.numberAbove),
          text: String(eighth / 8),
        });
    } else {
      const y = top + at;
      ticks.push({ x1: left, y1: y, x2: left + length, y2: y });
      if (eighth % 8 === 0 && eighth > 0)
        numbers.push({
          x: left + units(labelSheetMarks.numberBeside),
          y: y - units(labelSheetMarks.numberLift),
          text: String(eighth / 8),
        });
    }
  }
  return { ticks, numbers };
}
