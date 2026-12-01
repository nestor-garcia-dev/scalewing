import { PeriodPicker, type PeriodPickerOption, Stack } from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const months: PeriodPickerOption[] = [
  { value: 'last-7', label: 'Last 7 days', span: 'Oct 7–13' },
  { value: '2026-08', label: 'August 2026', span: 'Aug 1–31' },
  { value: '2026-09', label: 'September 2026', span: 'Sep 1–30' },
  { value: '2026-10', label: 'October 2026', span: 'Oct 1–13' },
];

const migrations: PeriodPickerOption[] = [
  { value: 'swifts', label: 'Swifts arrive', span: 'May 2' },
  { value: 'cranes', label: 'Cranes leave', span: 'Oct 20', marker: 'Next' },
  { value: 'geese', label: 'Geese arrive', span: 'Nov 9' },
];

function useStepper(options: readonly PeriodPickerOption[], first: string) {
  const [value, setValue] = useState(first);
  const index = options.findIndex((option) => option.value === value);
  const at = index < 0 ? options.length - 1 : index;
  return {
    value,
    setValue,
    previous: (label: string) => ({
      label,
      disabled: at <= 0,
      onPress: () => setValue(options[at - 1]!.value),
    }),
    next: (label: string) => ({
      label,
      disabled: index < 0 || at >= options.length - 1,
      onPress: () => setValue(options[at + 1]!.value),
    }),
  };
}

export function PeriodPickerSection() {
  const month = useStepper(months, '2026-10');
  const migration = useStepper(migrations, 'cranes');
  const [range, setRange] = useState({
    start: '2026-09-14',
    end: '2026-09-20',
  });
  return (
    <Section
      id="period-picker"
      purpose="PeriodPicker is a period as one field, ‹ label · span ⌄ ›, in the field corner (--sw-control-radius): the field opens a menu of periods (presets, months, any list such as dates in a season), an option's muted span and marker (Next) after its label, ending in custom, whose entry opens DateRangeButton's range calendar (a popover from md, a bottom sheet below it). previous and next are steps either side that the consumer moves; at an end a step is aria-disabled, so it stays a Tab stop and a press does nothing. While value is no option, display says what the field shows. size md (default) or sm; 44 px on a coarse pointer."
      title="PeriodPicker"
      usage={`<PeriodPicker
  label="Period"
  options={months}
  value={value}
  onChange={setValue}
  previous={{ label: 'Previous month', onPress: back, disabled: atFirst }}
  next={{ label: 'Next month', onPress: on, disabled: atLast }}
  custom={{ label: 'Custom dates…', value: range, onChange: chooseRange }}
/>`}
    >
      <Stack gap={4}>
        <PeriodPicker
          custom={{
            label: 'Custom dates…',
            value: range,
            max: '2026-10-13',
            onChange: (next) => {
              setRange(next);
              month.setValue('custom');
            },
          }}
          display={{ label: 'Custom', span: `${range.start} to ${range.end}` }}
          label="Survey period"
          next={month.next('Next month')}
          onChange={month.setValue}
          options={months}
          previous={month.previous('Previous month')}
          value={month.value}
        />
        <PeriodPicker
          label="Migration"
          next={migration.next('Next migration')}
          onChange={migration.setValue}
          options={migrations}
          previous={migration.previous('Previous migration')}
          size="sm"
          value={migration.value}
        />
      </Stack>
    </Section>
  );
}
