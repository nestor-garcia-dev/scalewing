'use client';

import { useEffect, useId, useMemo, useRef } from 'react';

import { assertWeekStart } from '../calendar-month.js';
import { dateEntryPattern } from '../date-entry.js';
import { assertDateBounds, isOutsideDateRange } from '../date-only.js';
import { parseDateTimeEntry } from '../date-time-entry.js';
import {
  resolveDateTimeFieldLabels,
  type DateTimeFieldLabels,
} from '../date-time-field-labels.js';
import { formatDateTimeText } from '../date-time-text.js';
import { assertDateTimeValue, parseDateTimeValue } from '../date-time-value.js';
import { assertTimeStep, type DateTimeFieldTimeStep } from '../time-slots.js';
import { assertTimeZone, todayIn } from '../zoned-time.js';
import { FieldErrorRegion } from './FieldErrorRegion.js';
import { assertRequiredMark, FieldLabelText } from './FieldLabelText.js';
import { TypedEntry } from './date-field/TypedEntry.js';
import { useCalendarPopup } from './date-field/use-calendar-popup.js';
import { useLangLocale } from './date-field/use-lang-locale.js';
import {
  DateTimeDialog,
  dayOfValue,
} from './date-time-field/DateTimeDialog.js';
import { type DateTimeFieldProps } from './date-time-field/date-time-field-props.js';
import { useDateTimeEntry } from './date-time-field/use-date-time-entry.js';

export type { DateTimeFieldLabels, DateTimeFieldProps, DateTimeFieldTimeStep };
export { dateTimeFieldTimeSteps } from '../time-slots.js';

/**
 * A day and a time in a time zone: DateField's calendar beside a list of
 * the chosen day's times, and typed entry ("dec 10 6am") read when the
 * person leaves the field or presses Enter. See the props for the value.
 */
export function DateTimeField({
  label,
  value,
  onChange,
  timeZone,
  firstTimeLabel,
  timeStep = 30,
  min,
  max,
  disabled = false,
  required = false,
  requiredMark = 'visible',
  description,
  error,
  placeholder,
  locale,
  weekStartsOn = 0,
  labels,
}: DateTimeFieldProps) {
  assertRequiredMark(requiredMark);
  assertTimeZone(timeZone);
  assertTimeStep(timeStep);
  assertDateBounds('', min, max);
  assertWeekStart(weekStartsOn);
  if (firstTimeLabel !== undefined && firstTimeLabel.trim() === '')
    throw new RangeError('DateTimeField firstTimeLabel must not be blank');
  const parsedValue = assertDateTimeValue(value, firstTimeLabel !== undefined);
  const words = resolveDateTimeFieldLabels(labels);

  const rootRef = useRef<HTMLDivElement>(null);
  const controlRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resolvedLocale = useLangLocale(locale, rootRef);
  const pattern = useMemo(
    () => dateEntryPattern(resolvedLocale),
    [resolvedLocale],
  );
  const today = todayIn(timeZone);
  const entry = useDateTimeEntry(
    value,
    (shown) =>
      formatDateTimeText(
        parseDateTimeValue(shown) ?? { kind: 'empty' },
        resolvedLocale,
        timeZone,
        firstTimeLabel,
      ),
    (text) =>
      parseDateTimeEntry(text, {
        locale: resolvedLocale,
        timeZone,
        pattern,
        today,
        firstTimeLabel,
        current: parsedValue,
      }),
    (next) => {
      if (!disabled) onChange(next);
    },
  );
  const enteredDay =
    entry.parsed === null
      ? null
      : dayOfValue(parseDateTimeValue(entry.parsed)!, timeZone);
  const validity =
    enteredDay === null
      ? words.invalidEntry
      : isOutsideDateRange(enteredDay, min, max)
        ? words.outOfRange
        : '';
  // Blocks form submission while the words form no allowed value.
  useEffect(() => {
    inputRef.current?.setCustomValidity(validity);
  }, [validity]);
  const { buttonRef, shown, toggle, trigger, dialog } = useCalendarPopup({
    value: '',
    disabled,
    onChange: () => {},
    today,
  });

  const inputId = useId();
  const labelId = useId();
  const descriptionId = useId();
  const entryErrorId = useId();
  const errorId = useId();
  const describedBy = [
    description ? descriptionId : null,
    entry.invalid ? entryErrorId : null,
    error ? errorId : null,
  ]
    .filter((id) => id !== null)
    .join(' ');
  const invalid =
    Boolean(error) ||
    entry.invalid ||
    isOutsideDateRange(dayOfValue(parsedValue, timeZone), min, max);

  return (
    <div className="sw-date-field sw-date-time-field" ref={rootRef}>
      <label className="sw-date-field-label" htmlFor={inputId} id={labelId}>
        <FieldLabelText
          label={label}
          required={required}
          requiredMark={requiredMark}
        />
      </label>
      <TypedEntry
        buttonRef={buttonRef}
        controlRef={controlRef}
        describedBy={describedBy || undefined}
        disabled={disabled}
        entry={entry}
        id={inputId}
        inputRef={inputRef}
        invalid={invalid}
        labelId={labelId}
        onToggle={toggle}
        placeholder={placeholder}
        required={required}
        toggleName={words.chooseDate}
        trigger={trigger}
      />
      {description ? (
        <span className="sw-date-field-description" id={descriptionId}>
          {description}
        </span>
      ) : null}
      <FieldErrorRegion
        className="sw-date-field-error"
        id={entryErrorId}
        message={entry.invalid ? words.invalidEntry : undefined}
      />
      <FieldErrorRegion
        className="sw-date-field-error"
        id={errorId}
        message={error}
      />
      {shown ? (
        <DateTimeDialog
          anchorRef={controlRef}
          buttonRef={buttonRef}
          firstTimeLabel={firstTimeLabel}
          id={dialog.id}
          labelId={labelId}
          labels={words}
          locale={resolvedLocale}
          max={max}
          min={min}
          onChange={(next) => {
            entry.reset();
            onChange(next);
          }}
          onClose={dialog.onClose}
          required={required}
          timeStep={timeStep}
          timeZone={timeZone}
          today={today}
          value={parsedValue}
          weekStartsOn={weekStartsOn}
        />
      ) : null}
    </div>
  );
}
