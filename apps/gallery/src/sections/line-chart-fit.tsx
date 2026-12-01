import { Card, ChartLegend, LineChart, Stack, Text } from '@scalewing/react';

import { Section } from '../layout/Section.js';

/** Share of nests that fledged a chick, by week: it moves by a point or so. */
const fledgedWeeks = [
  '2026-07-06',
  '2026-07-13',
  '2026-07-20',
  '2026-07-27',
  '2026-08-03',
  '2026-08-10',
  '2026-08-17',
  '2026-08-24',
];
const fledged = [26.1, 26.4, 26.2, 26.5, 26.3, 26.8, 26.6, 26.9].map(
  (y, index) => ({ x: fledgedWeeks[index]!, y }),
);
const percent = (value: number) => `${value.toFixed(1)}%`;
const key = [
  { label: 'Fledged', swatch: 'line', tone: 'accent' },
  { label: 'Target', swatch: 'level', tone: 'neutral' },
] as const;

export function LineChartFitSection() {
  return (
    <Section
      id="line-chart-fit"
      purpose="domain fit runs the value axis from a little under the least value to a little over the greatest (the comparison and level included), in round steps, never padding across zero when every value is on one side of it, so a line that moves by a point, such as a percent, shows its movement instead of a flat stroke on an axis from zero. The area, if any, closes along the axis's nearer end. The default, domain zero, runs through zero, so a value's height is its size; keep it for amounts."
      title="LineChart fitted axis"
      usage={`<LineChart label="Nests fledged" points={fledged} domain="fit" level={{ value: 26, label: 'Target' }} />`}
    >
      <Stack gap={4}>
        {(['zero', 'fit'] as const).map((domain) => (
          <Card key={domain} padding={5}>
            <Stack gap={3}>
              <Text as="h3" variant="title">
                Nests fledged, domain {domain}
              </Text>
              <ChartLegend
                aria-label={`Nests fledged key, ${domain}`}
                items={key}
              />
              <LineChart
                domain={domain}
                formatValue={percent}
                label={`Nests fledged, domain ${domain}`}
                level={{ value: 26, label: 'Target' }}
                points={fledged}
              />
            </Stack>
          </Card>
        ))}
      </Stack>
    </Section>
  );
}
