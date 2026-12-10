import { type WeekStart } from '../../calendar-month.js';
import { type DateTimeFieldLabels } from '../../date-time-field-labels.js';
import { type DateTimeFieldTimeStep } from '../../time-slots.js';
import { type RequiredMark } from '../FieldLabelText.js';

export type DateTimeFieldProps = {
  label: string;
  /**
   * '' for none; an instant, `2026-12-10T11:00:00Z` (any ISO 8601 instant
   * with its offset); or, only with `firstTimeLabel`, a day alone
   * `YYYY-MM-DD`, which stands for that first time on that day.
   */
  value: string;
  /** Receives '', a day alone, or an instant in UTC to the second (`…Z`). */
  onChange: (value: string) => void;
  /**
   * The IANA time zone the day and the times are read in, such as
   * `America/New_York` (a store's, not the device's). Today is that
   * zone's; an unknown zone throws a `RangeError`.
   */
  timeZone: string;
  /**
   * The words of a first time above every other on the list, such as
   * "Store opens" for a start or "Store closes" for an end. Choosing it,
   * or typing a day with no time, gives the day alone: the consumer
   * decides what time that is.
   */
  firstTimeLabel?: string;
  /** Minutes between the listed times: 5, 10, 15, 20, 30 (the default) or 60. */
  timeStep?: DateTimeFieldTimeStep;
  /** The first and last days (`YYYY-MM-DD`) that may be chosen, in the zone. */
  min?: string;
  max?: string;
  disabled?: boolean;
  required?: boolean;
  /** As on DateField: `hidden` leaves out the label's " *". */
  requiredMark?: RequiredMark;
  description?: string;
  error?: string;
  /** What the empty field shows, such as "Dec 10 6am". */
  placeholder?: string;
  /**
   * BCP 47 tag for month, weekday and time words and the typed date order.
   * Defaults to the nearest `lang` attribute, then en-US.
   */
  locale?: string;
  /** First column of the calendar: 0 Sunday (default) or 1 Monday. */
  weekStartsOn?: WeekStart;
  /** The control's own words; English by default. */
  labels?: Partial<DateTimeFieldLabels>;
};
