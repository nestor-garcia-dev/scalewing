'use client';

import { useCallback, useId, useRef } from 'react';

import { type WeekStart } from '../calendar-month.js';
import { cx } from '../class-names.js';
import {
  assertDateRangeInput,
  type DateRangePreset,
} from '../date-range-input.js';
import {
  resolveDateRangeButtonLabels,
  type DateRangeButtonLabels,
} from '../date-range-labels.js';
import { type DateOnlyRange } from '../date-only.js';
import {
  assertPeriodPicker,
  type PeriodPickerDisplay,
  type PeriodPickerOption,
  periodPickerShown,
  type PeriodPickerSize,
  periodPickerSizes,
  type PeriodPickerStep,
} from '../period-picker-input.js';
import { tabStop } from '../tab-stop.js';
import { useLangLocale } from './date-field/use-lang-locale.js';
import { RangeCalendar } from './date-range/RangeCalendar.js';
import { useRangePopup } from './date-range/use-range-popup.js';
import { PeriodOption } from './period-picker/PeriodOption.js';
import { PeriodStep } from './period-picker/PeriodStep.js';
import { SelectListbox } from './select/SelectListbox.js';
import { useSelectList } from './select/use-select-list.js';

export { periodPickerSizes };
export type {
  PeriodPickerDisplay,
  PeriodPickerOption,
  PeriodPickerSize,
  PeriodPickerStep,
};

/**
 * The menu's last entry, such as "Custom dates…": it opens the range
 * calendar DateRangeButton opens (a popover from `md`, a bottom sheet
 * below it), starting from `value`; Apply or a preset gives `onChange` the
 * range.
 */
export type PeriodPickerCustom = {
  label: string;
  value: DateOnlyRange;
  onChange: (range: DateOnlyRange) => void;
  presets?: readonly DateRangePreset[];
  min?: string;
  max?: string;
  maxDays?: number;
  today?: string;
  weekStartsOn?: WeekStart;
  labels?: Partial<DateRangeButtonLabels>;
};

/** The range an unused calendar holds: a picker without `custom` never opens it. */
const noCustomRange: DateOnlyRange = { start: '1970-01-01', end: '1970-01-01' };

export type PeriodPickerProps = {
  /** Names the field, such as "Period"; read before what it shows. */
  label: string;
  /** The menu's choices, in order. */
  options: readonly PeriodPickerOption[];
  /** The chosen option's value, or one no option has while `display` shows a custom range. */
  value: string;
  onChange: (value: string) => void;
  /** What the field shows while `value` is no option, such as a custom range. */
  display?: PeriodPickerDisplay;
  /** The step to the period before; none draws no step. */
  previous?: PeriodPickerStep;
  /** The step to the period after; none draws no step. */
  next?: PeriodPickerStep;
  /** The custom-range entry at the menu's end; none draws none. */
  custom?: PeriodPickerCustom;
  /** BCP 47 tag for the custom calendar; the nearest `lang`, then en-US. */
  locale?: string;
  /** The control height: `md` (default) or `sm`, 44 px on a coarse pointer. */
  size?: PeriodPickerSize;
};

/**
 * A period as one field, `‹ label · span ⌄ ›`: the field opens a menu of
 * periods (presets, months, holidays; an option may carry a marker such as
 * "Next") ending in a custom-range entry that opens the range calendar, and
 * optional steps either side move to the period before or after. A step at
 * its end stays a Tab stop. The field is a combobox named by `label` and
 * what it shows; the steps are buttons named by their labels.
 */
export function PeriodPicker({
  label,
  options,
  value,
  onChange,
  display,
  previous,
  next,
  custom,
  locale,
  size = 'md',
}: PeriodPickerProps) {
  assertPeriodPicker({ label, options, value, display, previous, next, size });
  const words = resolveDateRangeButtonLabels(custom?.labels);
  if (custom)
    assertDateRangeInput({
      label: custom.label,
      value: custom.value,
      presets: custom.presets ?? [],
      min: custom.min,
      max: custom.max,
      maxDays: custom.maxDays,
      today: custom.today,
      weekStartsOn: custom.weekStartsOn ?? 0,
    });
  const labelId = useId();
  const shownId = useId();
  const listId = useId();
  const optionIdPrefix = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  // Without a custom entry the calendar is off for good and never opens.
  const range = useRangePopup(
    custom?.value ?? noCustomRange,
    custom === undefined,
    (picked) => custom?.onChange(picked),
  );
  const resolvedLocale = useLangLocale(locale, range.buttonRef);
  const { buttonRef } = range;
  const setTrigger = useCallback(
    (node: HTMLButtonElement | null) => {
      buttonRef.current = node;
    },
    [buttonRef],
  );
  const list = useSelectList({
    action: custom ? { label: custom.label, onPress: range.toggle } : undefined,
    onChange,
    options,
    value,
  });
  const shown = periodPickerShown(options, value, display);

  return (
    <div
      className={cx('sw-period-picker', `sw-period-picker-${size}`)}
      ref={rootRef}
    >
      <span className="sw-sr-only" id={labelId}>
        {label}
      </span>
      <div className="sw-period-picker-frame" ref={frameRef}>
        {previous ? <PeriodStep direction="previous" step={previous} /> : null}
        <button
          aria-activedescendant={
            list.open ? `${optionIdPrefix}-${list.highlight}` : undefined
          }
          aria-controls={list.open ? listId : undefined}
          aria-expanded={list.open}
          aria-haspopup="listbox"
          aria-labelledby={`${labelId} ${shownId}`}
          className="sw-period-picker-trigger"
          onBlur={(event) => {
            const to = event.relatedTarget;
            if (to instanceof Node && rootRef.current?.contains(to)) return;
            list.setOpen(false);
          }}
          onClick={() => (list.open ? list.setOpen(false) : list.openList())}
          onKeyDown={list.onTriggerKeyDown}
          ref={setTrigger}
          role="combobox"
          tabIndex={tabStop}
          type="button"
        >
          <span className="sw-period-picker-shown" id={shownId}>
            <span className="sw-period-picker-label">{shown.label}</span>
            {shown.span ? (
              <>
                {' '}
                <span className="sw-period-picker-span">{shown.span}</span>
              </>
            ) : null}
          </span>
        </button>
        {next ? <PeriodStep direction="next" step={next} /> : null}
      </div>
      {list.open ? (
        <SelectListbox
          actionLabel={custom?.label}
          anchorRef={frameRef}
          highlight={list.highlight}
          id={listId}
          labelId={labelId}
          onCommit={list.commit}
          onDismiss={() => list.setOpen(false)}
          onHighlight={list.setHighlight}
          optionContent={(index) => <PeriodOption option={options[index]!} />}
          optionIdPrefix={optionIdPrefix}
          options={options}
          rootRef={rootRef}
          value={value}
        />
      ) : null}
      {custom ? (
        <RangeCalendar
          label={custom.label}
          labels={words}
          locale={resolvedLocale}
          max={custom.max}
          maxDays={custom.maxDays}
          min={custom.min}
          popup={range}
          presets={custom.presets ?? []}
          today={custom.today}
          weekStartsOn={custom.weekStartsOn ?? 0}
        />
      ) : null}
    </div>
  );
}
