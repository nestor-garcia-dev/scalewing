import { typographyVariants } from '@scalewing/tokens';

import { breakpointQuery } from './breakpoints.js';
import { quietFill } from './quiet-fill.js';
import { coarsePointerQuery, touchTarget } from './touch-target.js';

const label = typographyVariants.label;
const caption = typographyVariants.caption;

/* The calendar button is one square control wide, as on DateField. */
const square = 'var(--sw-control-md-min-height)';
/* Wide enough for "Wed, Sep 30, 2026 · 12:30 PM EDT" in the system sans. */
const entryWidth = '30ch';
/* Wide enough for "12:30 PM EDT" in the label type, with its padding. */
const timesWidth = '9.5rem';
/* Times shown at once below md, where the list sits under the calendar. */
const phoneRows = 4;

/* Outranks DateField's own width rule for the entry. */
const input =
  '.sw-date-time-field.sw-date-field .sw-date-field-control > .sw-date-field-input';

/*
 * DateTimeField reuses DateField's frame, entry, calendar and footer
 * (`sw-date-field-*`). Its own parts: a wider entry, for a day and a time
 * in words; and the popover laid out as the calendar beside the day's
 * times. The times take the calendar's height (`contain: size` keeps their
 * rows from growing the popover) and scroll inside it. Below md the times
 * sit under the calendar, four rows tall.
 *
 * A time is a row of the label size: the quiet fill on hover, the accent
 * fill with its ink when chosen (as a chosen day), and the focus ring
 * inside the active row while the list has keyboard focus (in the accent's
 * ink, inset, on the chosen row). 44 px tall on a coarse pointer.
 */
function layoutRules(): string {
  return `${input} {
  width: calc(${entryWidth} + var(--sw-control-md-padding-inline) + ${square});
}

.sw-date-field-calendar.sw-date-time-field-calendar {
  align-items: stretch;
  flex-direction: row;
  gap: var(--sw-space-3);
}

.sw-date-time-field-day {
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-2);
}

.sw-date-time-field-times {
  border-inline-start: 1px solid var(--sw-color-border);
  contain: size;
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-1);
  padding-inline-start: var(--sw-space-3);
  width: ${timesWidth};
}

.sw-date-time-field-times-title {
  color: var(--sw-color-muted);
  font-size: ${caption.fontSize}px;
  font-weight: 600;
  line-height: ${caption.lineHeight}px;
  padding-inline: var(--sw-space-3);
}

.sw-date-time-field-list {
  border-radius: var(--sw-radius-sm);
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 2px;
  min-height: 0;
  outline: none;
  overflow-y: auto;
  overscroll-behavior: contain;
}

@media ${breakpointQuery('below', 'md')} {
  .sw-date-field-calendar.sw-date-time-field-calendar {
    flex-direction: column;
  }

  .sw-date-time-field-times {
    border-inline-start: 0;
    border-top: 1px solid var(--sw-color-border);
    contain: none;
    padding-inline-start: 0;
    padding-top: var(--sw-space-2);
    width: auto;
  }

  .sw-date-time-field-list {
    max-height: calc(${phoneRows} * (${touchTarget} + 2px));
  }
}`;
}

function timeRules(): string {
  const time = '.sw-date-time-field-time';
  return `${time} {
  align-items: center;
  border-radius: var(--sw-radius-sm);
  box-sizing: border-box;
  cursor: pointer;
  display: flex;
  flex: none;
  font-size: ${label.fontSize}px;
  font-variant-numeric: tabular-nums;
  line-height: ${label.lineHeight}px;
  min-height: var(--sw-control-sm-min-height);
  padding-inline: var(--sw-space-3);
  white-space: nowrap;
}

@media (hover: hover) {
  ${time}:hover { background: ${quietFill}; }
}

${time}[aria-selected='true'],
${time}[aria-selected='true']:hover {
  background: var(--sw-color-accent);
  color: var(--sw-color-onAccent);
  font-weight: ${label.fontWeight};
}

.sw-date-time-field-list:focus-visible ${time}[data-active] {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}

.sw-date-time-field-list:focus-visible ${time}[aria-selected='true'][data-active] {
  outline-color: var(--sw-color-onAccent);
  outline-offset: calc(-2 * var(--sw-focus-ring-width));
}

@media ${coarsePointerQuery} {
  ${time} { min-height: ${touchTarget}; }
}

@media (forced-colors: active) {
  .sw-date-time-field-times { border-color: CanvasText; }
  ${time}[aria-selected='true'],
  ${time}[aria-selected='true']:hover {
    background: Highlight;
    color: HighlightText;
    forced-color-adjust: none;
  }
  .sw-date-time-field-list:focus-visible ${time}[data-active] {
    outline-color: CanvasText;
  }
}`;
}

export function cssDateTimeFieldClasses(): string {
  return `${layoutRules()}

${timeRules()}`;
}

export function dateTimeFieldClassCatalog(): string[] {
  return [
    'sw-date-time-field',
    'sw-date-time-field-calendar',
    'sw-date-time-field-day',
    'sw-date-time-field-times',
    'sw-date-time-field-times-title',
    'sw-date-time-field-list',
    'sw-date-time-field-time',
  ];
}
