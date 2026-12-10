import { useId, useMemo, useRef, useState, type RefObject } from 'react';

import { monthOf, sameDayIn, type WeekStart } from '../../calendar-month.js';
import { clampDateOnly, isOutsideDateRange } from '../../date-only.js';
import { type DateTimeFieldLabels } from '../../date-time-field-labels.js';
import { type DateTimeValue, formatInstant } from '../../date-time-value.js';
import { timeSlots, type TimeSlot } from '../../time-slots.js';
import { resolveWallTime, wallTimeOf } from '../../zoned-time.js';
import { Button } from '../Button.js';
import { CalendarGrid } from '../calendar/CalendarGrid.js';
import { CalendarPopover } from '../calendar/CalendarPopover.js';
import { useGridFocus } from '../calendar/use-grid-focus.js';
import { CalendarHeader } from '../date-field/CalendarHeader.js';
import { TimeList } from './TimeList.js';

export type DateTimeDialogProps = {
  anchorRef: RefObject<HTMLElement | null>;
  buttonRef: RefObject<HTMLElement | null>;
  id: string;
  labelId: string;
  labels: DateTimeFieldLabels;
  locale: string;
  timeZone: string;
  timeStep: number;
  firstTimeLabel: string | undefined;
  min?: string;
  max?: string;
  required: boolean;
  today: string;
  value: DateTimeValue;
  weekStartsOn: WeekStart;
  /** Reports a new value; the dialog stays open. */
  onChange: (value: string) => void;
  /** `true` returns focus to the calendar button. */
  onClose: (restoreFocus: boolean) => void;
};

/** The day a value is on in the zone, or '' with none. */
export function dayOfValue(value: DateTimeValue, timeZone: string): string {
  if (value.kind === 'day') return value.date;
  if (value.kind === 'instant') return wallTimeOf(value.ms, timeZone).date;
  return '';
}

/**
 * The value a chosen day gives: the same wall time on that day, the first
 * time (a day alone) when the field names one, or null while there is no
 * time to keep (the person picks one in the list next).
 */
function valueOnDay(
  value: DateTimeValue,
  day: string,
  timeZone: string,
  firstTimeLabel: string | undefined,
): string | null {
  if (value.kind === 'instant') {
    const { minutes } = wallTimeOf(value.ms, timeZone);
    return formatInstant(resolveWallTime(day, minutes, timeZone));
  }
  return firstTimeLabel ? day : null;
}

/**
 * DateTimeField's popover: the calendar (DateField's header, grid and
 * footer) beside the chosen day's times, a modal dialog on the top layer.
 * A day chosen keeps the time (or takes the first time) and moves the
 * focus to the times; a time chosen sets the value and closes it.
 */
export function DateTimeDialog({
  anchorRef,
  buttonRef,
  id,
  labelId,
  labels,
  locale,
  timeZone,
  timeStep,
  firstTimeLabel,
  min,
  max,
  required,
  today,
  value,
  weekStartsOn,
  onChange,
  onClose,
}: DateTimeDialogProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const valueDay = dayOfValue(value, timeZone);
  const [day, setDay] = useState(clampDateOnly(valueDay || today, min, max));
  const [rawFocusDate, setFocusDate] = useState(day);
  // An empty field opens on today with no day selected until one is chosen.
  const [dayChosen, setDayChosen] = useState(valueDay !== '');
  // A new value while open, typed or set outside, moves the calendar to it.
  const [shownDay, setShownDay] = useState(valueDay);
  if (valueDay !== shownDay) {
    setShownDay(valueDay);
    if (valueDay !== '') {
      setDay(valueDay);
      setFocusDate(valueDay);
    }
  }
  const focusDate = clampDateOnly(rawFocusDate, min, max);
  const month = monthOf(focusDate);
  const { requestFocus, focusHandlers } = useGridFocus(
    dialogRef,
    focusDate,
    true,
  );

  const keep = value.kind === 'instant' ? value.ms : undefined;
  const slots = useMemo(
    () =>
      timeSlots({
        date: day,
        timeZone,
        step: timeStep,
        locale,
        firstTimeLabel,
        keep,
      }),
    [day, timeZone, timeStep, locale, firstTimeLabel, keep],
  );
  const current =
    value.kind === 'instant'
      ? formatInstant(value.ms)
      : value.kind === 'day'
        ? value.date
        : '';

  function chooseDay(next: string) {
    setDay(next);
    setFocusDate(next);
    setDayChosen(true);
    // The value's own day again changes nothing (a repeated hour's second
    // time would otherwise become its first).
    const nextValue =
      next === valueDay
        ? null
        : valueOnDay(value, next, timeZone, firstTimeLabel);
    if (nextValue !== null && nextValue !== current) onChange(nextValue);
    listRef.current?.focus();
  }

  function chooseTime(slot: TimeSlot) {
    if (slot.value !== current) onChange(slot.value);
    onClose(true);
  }

  return (
    <CalendarPopover
      anchorRef={anchorRef}
      aria-labelledby={labelId}
      buttonRef={buttonRef}
      className="sw-date-time-field-calendar"
      focusHandlers={focusHandlers}
      id={id}
      onClose={onClose}
      popoverRef={dialogRef}
    >
      <div className="sw-date-time-field-day">
        <CalendarHeader
          labels={labels}
          locale={locale}
          max={max}
          min={min}
          month={month}
          onMonthChange={(next) => setFocusDate(sameDayIn(next, focusDate))}
          titleId={titleId}
          todayYear={monthOf(today).year}
        />
        <CalendarGrid
          focusDate={focusDate}
          locale={locale}
          max={max}
          min={min}
          month={month}
          onFocusDate={setFocusDate}
          onMoveFocus={(next) => {
            requestFocus();
            setFocusDate(next);
          }}
          onSelect={chooseDay}
          selected={dayChosen || valueDay !== '' ? day : ''}
          titleId={titleId}
          today={today}
          weekStartsOn={weekStartsOn}
        />
        <div className="sw-date-field-footer">
          {required ? null : (
            <Button
              disabled={current === ''}
              onPress={() => {
                onChange('');
                onClose(true);
              }}
              size="sm"
              variant="ghost"
            >
              {labels.clear}
            </Button>
          )}
          <Button
            disabled={isOutsideDateRange(today, min, max)}
            onPress={() => chooseDay(today)}
            size="sm"
            variant="ghost"
          >
            {labels.today}
          </Button>
        </div>
      </div>
      <TimeList
        listRef={listRef}
        onChoose={chooseTime}
        selected={
          slots.some((slot) => slot.value === current) ? current : undefined
        }
        slots={slots}
        title={labels.time}
      />
    </CalendarPopover>
  );
}
