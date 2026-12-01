import {
  Card,
  LevelGrid,
  type LevelGridLevel,
  type LevelGridRow,
  Stack,
  Text,
} from '@scalewing/react';

import { Section } from '../layout/Section.js';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = ['6a', '8a', '10a', '12p', '2p', '4p', '6p', '8p'];
const levels = ['Few', 'Some', 'Many', 'Most'];

/** Birds seen at the feeder by hour: busiest at dawn and dusk, at weekends. */
const counts = [
  [9, 14, 6, 3, 4, 8, 16, 7],
  [8, 13, 5, 3, 3, 7, 15, 6],
  [10, 15, 6, 4, 4, 9, 17, 8],
  [9, 14, 7, 4, 5, 9, 18, 8],
  [11, 17, 8, 5, 6, 11, 21, 10],
  [14, 22, 12, 8, 9, 15, 26, 13],
  [13, 20, 11, 7, 8, 13, 23, 11],
];

function levelOf(count: number): LevelGridLevel {
  if (count >= 18) return 3;
  if (count >= 12) return 2;
  if (count >= 7) return 1;
  return 0;
}

/** Wingbeats a minute at the feeder, a figure long enough to need a short form. */
function wingbeatRows(): LevelGridRow[] {
  return days.map((label, day) => ({
    label,
    cells: counts[day]!.map((count) => ({
      level: levelOf(count),
      value: (count * 110).toLocaleString('en-US'),
      compactValue: `${((count * 110) / 1000).toFixed(1)}K`,
    })),
  }));
}

function feederRows(withValues: boolean): LevelGridRow[] {
  return days.map((label, day) => ({
    label,
    cells: counts[day]!.map((count) => ({
      level: levelOf(count),
      ...(withValues ? { value: String(count) } : {}),
    })),
  }));
}

export function LevelGridSection() {
  return (
    <Section
      id="level-grid"
      purpose="LevelGrid is rows by columns whose cells each sit at one of four levels, such as how busy each hour of each weekday is: a captioned table whose cells are tiles in their level's fill, optionally holding a value, with a key of the four levels under it. The table is its own text equivalent: each cell reads as its value and its level's name. The levels step apart in lightness in every palette; a value sits on a small surface pill so it keeps its contrast on every level. transposeBelow md turns it on a phone, its columns becoming rows. A value stays on one line; a cell's compactValue (1.4K for 1,430) takes its place below md."
      title="LevelGrid"
      usage={`<LevelGrid
  label="Birds at the feeder by hour"
  columns={['6a', '8a', '10a']}
  rows={[
    { label: 'Mon', cells: [{ level: 1 }, { level: 2 }, { level: 0 }] },
    { label: 'Tue', cells: [{ level: 1, value: '8' }, { level: 3, value: '19' }, { level: 0, value: '3' }] },
  ]}
  levels={['Few', 'Some', 'Many', 'Most']}
  transposeBelow="md"
/>`}
    >
      <Stack gap={4}>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Birds at the feeder by hour
            </Text>
            <LevelGrid
              columns={hours}
              data-testid="level-grid-plain"
              label="Birds at the feeder by hour"
              levels={levels}
              rows={feederRows(false)}
              transposeBelow="md"
            />
          </Stack>
        </Card>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Birds at the feeder by hour, counted
            </Text>
            <LevelGrid
              columns={hours}
              data-testid="level-grid-values"
              label="Birds at the feeder by hour, counted"
              levels={levels}
              rows={feederRows(true)}
              transposeBelow="md"
            />
          </Stack>
        </Card>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Wingbeats a minute at the feeder
            </Text>
            <LevelGrid
              columns={hours}
              label="Wingbeats a minute at the feeder"
              levels={levels}
              rows={wingbeatRows()}
              transposeBelow="md"
            />
          </Stack>
        </Card>
      </Stack>
    </Section>
  );
}
