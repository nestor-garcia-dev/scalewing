import { type PeriodPickerOption } from '../../period-picker-input.js';

/** A menu entry's words: the label, its muted span, then its marker. */
export function PeriodOption({ option }: { option: PeriodPickerOption }) {
  return (
    <span className="sw-period-picker-option">
      <span>{option.label}</span>
      {option.span ? (
        <>
          {' '}
          <span className="sw-period-picker-span">{option.span}</span>
        </>
      ) : null}
      {option.marker ? (
        <>
          {' '}
          <span className="sw-period-picker-marker">{option.marker}</span>
        </>
      ) : null}
    </span>
  );
}
