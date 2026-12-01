import { FigureStrip, Stack } from '@scalewing/react';

import { Section } from '../layout/Section.js';

const up = { direction: 'up', tone: 'success' } as const;

export function FigureStripSection() {
  return (
    <Section
      id="figure-strip"
      purpose="FigureStrip is a period's figures as one card: one to four columns divided by hairlines, each a label with its muted span, a large figure, StatTile's change line and a secondary row of aligned figures (a label, up to two figures, a change) under a hairline; every column's rows line up by subgrid, so a column without a change keeps its secondary level. One column fills the width, the figure at the start and the secondary at the end. Below md each column is a row: the label over the secondary at the start, the figure over its change at the end. footer is muted words under a hairline, such as what the figures are compared with. Each column is a group named by its label. StatTile stays for a lone figure."
      title="FigureStrip"
      usage={`<FigureStrip
  aria-label="Sightings"
  columns={[{ label: 'This week', span: 'Mon–Sat', value: '1,240', change: { value: '+5.3%', direction: 'up', tone: 'success' }, secondary: { label: 'Fledged', values: ['812', '65.5%'] } }]}
  footer="Compared with last year, same weekdays"
/>`}
    >
      <Stack gap={4}>
        <FigureStrip
          aria-label="Sightings this season"
          columns={[
            {
              label: 'Sat, Oct 10',
              value: '310',
              change: { ...up, value: '+9%', detail: '284 last year' },
              secondary: { label: 'Ringed', values: ['41', '13.2%'] },
            },
            {
              label: 'This week',
              span: 'Mon–Sat',
              value: '1,240',
              change: { ...up, value: '+5.3%', detail: '1,178 last year' },
              secondary: {
                label: 'Ringed',
                values: ['164', '13.2%'],
                change: { ...up, value: '+0.4 pts' },
              },
            },
            {
              label: 'Season to date',
              span: 'Sep 1–Oct 10',
              value: '6,815',
              change: { ...up, value: '+5.1%', detail: '6,484 last year' },
              secondary: { label: 'Not enough rings logged' },
            },
          ]}
          footer="Compared with last season, same weekdays · Ringing goal 12%"
        />
        <FigureStrip
          aria-label="Sightings in September"
          columns={[
            {
              label: 'September 2026',
              span: 'Sep 1–30',
              value: '5,120',
              change: { ...up, value: '+3.9%', detail: '4,928 last year' },
              secondary: {
                label: 'Ringed',
                values: ['676', '13.2%'],
                change: { ...up, value: '+0.2 pts' },
              },
            },
          ]}
        />
      </Stack>
    </Section>
  );
}
