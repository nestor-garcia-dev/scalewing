import { cx } from '../../class-names.js';
import { type PeriodPickerStep } from '../../period-picker-input.js';
import { tabStop } from '../../tab-stop.js';

/**
 * A step to the previous or next period: an icon-only button with a
 * private chevron, named by its label. At its end it is `aria-disabled`,
 * never `disabled`, so it stays a Tab stop and focus is not dropped, and a
 * press does nothing (Pagination's rule).
 */
export function PeriodStep({
  direction,
  step,
}: {
  direction: 'previous' | 'next';
  step: PeriodPickerStep;
}) {
  const off = step.disabled === true;
  return (
    <button
      aria-disabled={off || undefined}
      aria-label={step.label}
      className={cx('sw-period-picker-step', `sw-period-picker-${direction}`)}
      onClick={() => {
        if (!off) step.onPress();
      }}
      tabIndex={tabStop}
      type="button"
    />
  );
}
