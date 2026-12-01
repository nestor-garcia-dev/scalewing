import { type WeekStart } from '../../calendar-month.js';
import { breakpointQuery } from '../../css/breakpoints.js';
import {
  latestPick,
  rangeDayCount,
  sameRange,
} from '../../date-range-draft.js';
import { type DateRangePreset } from '../../date-range-input.js';
import { type DateRangeButtonLabels } from '../../date-range-labels.js';
import { formatRangeLong } from '../../date-range-words.js';
import { todayDateOnly } from '../../date-only.js';
import { useMediaQuery } from '../use-media-query.js';
import { DateRangePopover } from './DateRangePopover.js';
import { DateRangeSheet } from './DateRangeSheet.js';
import { type RangePopup } from './use-range-popup.js';

export type RangeCalendarProps = {
  popup: RangePopup;
  /** Names the popover or titles the sheet. */
  label: string;
  labels: DateRangeButtonLabels;
  locale: string;
  presets: readonly DateRangePreset[];
  min?: string;
  max?: string;
  maxDays?: number;
  today?: string;
  weekStartsOn: WeekStart;
};

/**
 * The open range calendar of a control that picks a range of days: from
 * `md` a popover beside its button with the presets and two months, below
 * it a bottom sheet with one month. Nothing while the popup is shut. Shared
 * by DateRangeButton and PeriodPicker's custom dates.
 */
export function RangeCalendar({
  popup,
  label,
  labels,
  locale,
  presets,
  min,
  max,
  maxDays,
  today,
  weekStartsOn,
}: RangeCalendarProps) {
  const wide = useMediaQuery(breakpointQuery('from', 'md'), true);
  if (!popup.shown) return null;
  const { range } = popup.draft;
  const Panel = wide ? DateRangePopover : DateRangeSheet;
  return (
    <Panel
      buttonRef={popup.buttonRef}
      count={labels.dayCount(rangeDayCount(range))}
      draft={popup.draft}
      id={popup.id}
      label={label}
      labels={labels}
      latest={latestPick(popup.draft, max, maxDays)}
      line={formatRangeLong(range, locale)}
      locale={locale}
      max={max}
      min={min}
      onApply={() => popup.apply(range)}
      onCancel={popup.cancel}
      onChoosePreset={(preset) => popup.apply(preset.range)}
      onPress={popup.press}
      presets={presets}
      pressedPresetId={
        presets.find((preset) => sameRange(preset.range, range))?.id
      }
      today={today ?? todayDateOnly()}
      weekStartsOn={weekStartsOn}
    />
  );
}
