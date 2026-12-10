import { labelSheetPartClass } from '../../css/css-label-sheet.js';
import {
  cutDashArray,
  cutLines,
  cutStroke,
  type Line,
  pageViewBox,
  ruler,
  rulerStroke,
} from './sheet-marks.js';

function Lines({ lines }: { lines: readonly Line[] }) {
  return lines.map((line) => (
    <line
      key={`${line.x1} ${line.y1} ${line.x2} ${line.y2}`}
      x1={line.x1}
      x2={line.x2}
      y1={line.y1}
      y2={line.y2}
    />
  ));
}

/** The dotted cut lines over a Letter sheet's tag grid, in the muted colour. */
export function CutLines() {
  return (
    <svg
      aria-hidden="true"
      className={labelSheetPartClass('cuts')}
      focusable="false"
      viewBox={pageViewBox}
    >
      <g
        stroke="currentColor"
        strokeDasharray={cutDashArray}
        strokeWidth={cutStroke}
      >
        <Lines lines={cutLines()} />
      </g>
    </svg>
  );
}

/**
 * The test sheet's rulers: inches along the grid's top edge and down its
 * start edge. The numbers' size is the generated CSS's, in points.
 */
export function Rulers() {
  const marks = [ruler('across'), ruler('down')];
  return (
    <svg
      aria-hidden="true"
      className={labelSheetPartClass('ruler')}
      focusable="false"
      viewBox={pageViewBox}
    >
      <g stroke="currentColor" strokeWidth={rulerStroke}>
        {marks.map((mark, index) => (
          <Lines key={index} lines={mark.ticks} />
        ))}
      </g>
      <g dominantBaseline="middle" fill="currentColor" textAnchor="middle">
        {marks.flatMap((mark) =>
          mark.numbers.map((number) => (
            <text key={`${number.x} ${number.y}`} x={number.x} y={number.y}>
              {number.text}
            </text>
          )),
        )}
      </g>
    </svg>
  );
}
