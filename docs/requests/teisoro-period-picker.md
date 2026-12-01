Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: `PeriodPicker`, a period as one field `‹ label · span ⌄ ›`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: Teisoro composes a `ButtonGroup` + `Select` + `DateRangeButton` twice (Reports' `ui/PeriodControl.tsx`, Sales' `SalesPeriodControl.tsx`): two controls set one value, with three shapes. One field with steps, a menu with spans and markers and a custom-range entry needs Select's list and DateRangeButton's calendar behind one trigger, which only Scalewing can join.
Existing surface this might already be: `Select` (no steps, no span or marker, no range); `DateRangeButton` (a range only). PeriodPicker reuses both: Select's keyboard model and list, and DateRangeButton's calendar (now `date-range/RangeCalendar.tsx`, shared).
Teisoro use: every Sales view's period, Reports' period (so there is one), and the Holidays picker (options with a Next marker).

## API (2026-12-01)

- `PeriodPicker` (`PeriodPickerProps`): `label` (names the field), `options` (`PeriodPickerOption`: `value`, `label`, `span?`, `marker?`), `value`, `onChange`, `display?` (`{ label, span? }`, what the field shows while `value` is no option), `previous?`/`next?` (`PeriodPickerStep`: `label`, `onPress`, `disabled?`), `custom?` (`PeriodPickerCustom`: `label` such as "Custom dates…", `value` range, `onChange`, and DateRangeButton's `presets`, `min`, `max`, `maxDays`, `today`, `weekStartsOn`, `labels`), `locale?`, `size?` (`md` default, `sm`; `periodPickerSizes`).
- One frame in `--sw-control-radius` (hairline, glass fill) at the md or sm control height (44 px on a coarse pointer): the previous step, the trigger (the label at weight 600, the span muted, a down chevron), the next step, divided by hairlines.
- The trigger is a combobox named by `label` and what it shows; it opens Select's list on the popover layer (arrows, Home, End, Enter, Space, Escape), an option's span and marker muted after its label; `custom` is the list's last entry and opens the range calendar (a popover from md, a bottom sheet below), focus back on the trigger when it closes.
- A step is an icon-only button named by its label; `disabled` sets `aria-disabled` (never `disabled`), so it stays a Tab stop and a press does nothing. The consumer decides what a step does.
- Fails closed (`RangeError`): a blank label, no options, blank or repeated values, blank span, marker or display words, a value that is no option without `display`, a step without a label or `onPress`, an unknown size, and DateRangeButton's own refusals for `custom`.
- Select's list gains a private `optionContent` (no public change).

Evidence: `packages/react/src/period-picker.test.tsx`, the DateRangeButton and Select suites; gallery "PeriodPicker", `apps/gallery/e2e/design-pass.spec.ts`.
