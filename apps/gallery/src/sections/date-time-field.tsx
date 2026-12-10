import { DateTimeField, Grid, Stack, Text } from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

export function DateTimeFieldSection() {
  const [opens, setOpens] = useState('2026-12-10T11:00:00Z');
  const [closes, setCloses] = useState('2026-12-16');
  const [count, setCount] = useState('2026-11-01T05:30:00Z');

  return (
    <Section
      id="date-time-field"
      purpose="DateTimeField is a day and a time in a named IANA time zone, not the device's: DateField's calendar beside the chosen day's times, and typed words read on Enter or on leaving the field (“dec 10 6am”, “10 dic 18:00”, “12/10 6:30 pm”). firstTimeLabel names a first time above the rest, such as when a reserve opens or closes: choosing it, or typing a day with no time, gives the day alone (YYYY-MM-DD), and you decide what time that is. Every other value is an instant in UTC. The list follows the zone's clock on the day chosen: a time the clocks skip is not listed, a time they repeat is listed twice with the zone's name (the third field is on Nov 1 2026 in New York). A day chosen keeps the time and moves the focus to the times; a time chosen closes the popover."
      title="DateTimeField"
      usage={`<DateTimeField
  label="Survey starts"
  timeZone="America/New_York"
  firstTimeLabel="Reserve opens"
  value={starts}
  onChange={setStarts}
/>`}
    >
      <Grid columns={2} columnsBelow={{ md: 1 }} gap={4}>
        <Stack gap={2}>
          <DateTimeField
            firstTimeLabel="Reserve opens"
            label="Survey starts"
            onChange={setOpens}
            timeZone="America/New_York"
            value={opens}
          />
          <Text color="muted" data-testid="date-time-opens" variant="caption">
            {opens || 'No value'}
          </Text>
        </Stack>
        <Stack gap={2}>
          <DateTimeField
            description="A day alone runs until the reserve closes."
            firstTimeLabel="Reserve closes"
            label="Survey ends"
            onChange={setCloses}
            timeZone="America/New_York"
            value={closes}
          />
          <Text color="muted" data-testid="date-time-closes" variant="caption">
            {closes || 'No value'}
          </Text>
        </Stack>
        <Stack gap={2}>
          <DateTimeField
            label="Night count"
            onChange={setCount}
            placeholder="Nov 1 1:30am"
            required
            timeStep={15}
            timeZone="America/New_York"
            value={count}
          />
          <Text color="muted" data-testid="date-time-count" variant="caption">
            {count || 'No value'}
          </Text>
        </Stack>
      </Grid>
    </Section>
  );
}
