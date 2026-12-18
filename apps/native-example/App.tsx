import {
  Accordion,
  Button,
  Calendar,
  Card,
  DateField,
  Field,
  FloatingAction,
  Inline,
  ListGroup,
  ListRow,
  MultiSelect,
  Progress,
  SingleSelect,
  Stack,
  Stepper,
  TabBar,
  TabBarTrailing,
  SegmentedControl,
  Table,
  TableBody,
  TableCell,
  TableRow,
  Text,
  ThemeProvider,
  TimeField,
  WheelField,
  useTheme,
} from '@scalewing/react-native';
import { useState } from 'react';
import { SafeAreaView, ScrollView, View } from 'react-native';

import { ActionRowDemo } from './ActionRowDemo';
import { OpeningPageDemo } from './OpeningPageDemo';
import { StepPageDemo } from './StepPageDemo';
import { BracketDemo } from './BracketDemo';
import { ListDemo } from './ListDemo';
import { MatchCardDemo } from './MatchCardDemo';
import { SummaryCardDemo } from './SummaryCardDemo';
import { TallyDemo } from './TallyDemo';

const demoPalettes = ['indigo', 'cerulean', 'sunburst', 'lime'] as const;

function TabMark({ selected }: { selected: boolean }) {
  const theme = useTheme();

  return (
    <View
      style={{
        backgroundColor: selected ? theme.colors.accent : theme.colors.border,
        borderRadius: theme.radius.sm,
        height: theme.space[4],
        width: theme.space[4],
      }}
    />
  );
}

function TrailingMark() {
  const theme = useTheme();

  return (
    <View
      style={{
        borderColor: theme.colors.text,
        borderRadius: theme.radius.pill,
        borderWidth: 1,
        height: theme.space[3],
        width: theme.space[3],
      }}
    />
  );
}

export default function App() {
  const [scheme, setScheme] = useState<'light' | 'dark'>('light');
  const [palette, setPalette] =
    useState<(typeof demoPalettes)[number]>('indigo');
  const [tab, setTab] = useState('one');
  const [section, setSection] = useState('table');
  const [sightings, setSightings] = useState(0);
  const [searchCount, setSearchCount] = useState(0);
  const [rowPresses, setRowPresses] = useState(0);
  const [teamName, setTeamName] = useState('Harbor United');
  const [habitatNotes, setHabitatNotes] = useState('Woodland\nRiver');
  const [visitDate, setVisitDate] = useState('');
  const [feedingTime, setFeedingTime] = useState('09:30');
  const [hatchYear, setHatchYear] = useState('2024');
  const [nestEggs, setNestEggs] = useState(3);
  const [nestChicks, setNestChicks] = useState(1);
  const [habitats, setHabitats] = useState<string[]>(['river']);
  const [walkDays, setWalkDays] = useState<string[]>(['sat']);
  const [releaseDate, setReleaseDate] = useState('');
  const [enclosure, setEnclosure] = useState('paddock');
  const [tourLength, setTourLength] = useState('short');
  const [habitat, setHabitat] = useState<'oak' | 'birch'>('oak');
  const [groupOpen, setGroupOpen] = useState(true);
  const [titlePresses, setTitlePresses] = useState(0);

  return (
    <ThemeProvider colorScheme={scheme} palette={palette}>
      <SafeAreaView style={{ flex: 1 }}>
        <ScrollView style={{ flex: 1 }}>
          <Stack gap={4} padding={4} style={{ flex: 1 }}>
            <Inline justify="between" align="center">
              <Text variant="heading">Scalewing</Text>
              <Button
                onPress={() => {
                  const index = demoPalettes.indexOf(palette);
                  const next = demoPalettes[(index + 1) % demoPalettes.length];
                  if (next) {
                    setPalette(next);
                  }
                }}
                size="sm"
                variant="secondary"
              >
                {palette}
              </Button>
              <Button
                onPress={() =>
                  setScheme((current) =>
                    current === 'light' ? 'dark' : 'light',
                  )
                }
                size="sm"
                variant="secondary"
              >
                {scheme === 'light' ? 'Dark theme' : 'Light theme'}
              </Button>
            </Inline>
            <Text color="muted">
              Native uses spacing step props, not CSS class names.
            </Text>
            <Field
              hint="Shown on schedules and standings."
              label="Team name"
              onChangeText={setTeamName}
              value={teamName}
            />
            <Field
              hint="One habitat per line."
              label="Habitat notes"
              onChangeText={setHabitatNotes}
              rows={4}
              value={habitatNotes}
            />
            <DateField
              hint="Trail walks run on weekends."
              label="Visit date"
              nextMonthLabel="Next month"
              onChange={setVisitDate}
              placeholder="Choose a day"
              previousMonthLabel="Previous month"
              value={visitDate}
            />
            <TimeField
              hoursLabel="Hour"
              label="Feeding time"
              minutesLabel="Minutes"
              minuteStep={30}
              onChange={setFeedingTime}
              periodLabel="Morning or afternoon"
              placeholder="Choose a time"
              testID="feeding-time"
              value={feedingTime}
            />
            <WheelField
              hint="Wheels suit long ordered lists."
              items={['2021', '2022', '2023', '2024', '2025', '2026'].map(
                (year) => ({ id: year, label: year }),
              )}
              label="Hatch year"
              onChange={setHatchYear}
              placeholder="Choose a year"
              testID="hatch-year"
              value={hatchYear}
            />
            <Inline align="start" gap={2}>
              <View style={{ flex: 1 }}>
                <Stepper
                  decrementLabel="Fewer eggs"
                  incrementLabel="More eggs"
                  label="Eggs"
                  max={10}
                  min={0}
                  onChange={setNestEggs}
                  testID="nest-eggs"
                  value={nestEggs}
                />
              </View>
              <View style={{ flex: 1 }}>
                <Stepper
                  decrementLabel="Fewer chicks"
                  incrementLabel="More chicks"
                  label="Chicks"
                  max={nestEggs}
                  min={0}
                  onChange={setNestChicks}
                  value={Math.min(nestChicks, nestEggs)}
                />
              </View>
            </Inline>
            <ActionRowDemo />
            <StepPageDemo />
            <OpeningPageDemo />
            <ListDemo />
            <TallyDemo />
            <BracketDemo />
            <MatchCardDemo />
            <SummaryCardDemo />
            <Progress
              label="Nests checked"
              max={8}
              value={Math.min(nestEggs, 8)}
            />
            <MultiSelect
              error={
                habitats.length === 0 ? 'Pick at least one habitat.' : undefined
              }
              items={[
                { id: 'woodland', label: 'Woodland' },
                { id: 'river', label: 'River' },
                { id: 'meadow', label: 'Meadow' },
                { id: 'coast', label: 'Coast' },
              ]}
              label="Habitats"
              onChange={setHabitats}
              value={habitats}
            />
            <MultiSelect
              items={[
                { id: 'fri', label: 'Friday' },
                { id: 'sat', label: 'Saturday' },
                { id: 'sun', label: 'Sunday' },
              ]}
              label="Trail walk days"
              onChange={setWalkDays}
              value={walkDays}
              variant="list"
            />
            <Calendar
              label="Release day"
              nextMonthLabel="Next month"
              onChange={setReleaseDate}
              previousMonthLabel="Previous month"
              value={releaseDate}
            />
            <SingleSelect
              hint="One enclosure per visit."
              items={[
                { id: 'paddock', label: 'Paddock' },
                { id: 'aviary', label: 'Aviary' },
                { id: 'pond', label: 'Pond' },
                { id: 'nocturnal', label: 'Nocturnal house' },
                { id: 'reptile', label: 'Reptile house' },
              ]}
              label="Enclosure"
              onChange={setEnclosure}
              value={enclosure}
            />
            <SingleSelect
              items={[
                { id: 'short', label: 'Short tour', detail: 'One hour' },
                { id: 'full', label: 'Full tour', detail: 'The whole park' },
              ]}
              label="Tour"
              onChange={setTourLength}
              value={tourLength}
              variant="list"
            />
            <SegmentedControl
              accessibilityLabel="Sections"
              items={[
                { id: 'table', label: 'Table' },
                { id: 'fixtures', label: 'Fixtures' },
              ]}
              onChange={setSection}
              value={section}
            />
            <Text color="muted">Selected section {section}.</Text>
            <Text color="muted">Row presses {rowPresses}.</Text>
            <Accordion
              title="Woodland habitats of the northern river valley"
              subtitle="Temperate forest"
              truncateTitle
              accessibilityLabel={
                groupOpen ? 'Collapse habitats' : 'Expand habitats'
              }
              titleAccessibilityLabel="Open woodland habitats"
              onTitlePress={() => setTitlePresses((count) => count + 1)}
              open={groupOpen}
              onOpenChange={setGroupOpen}
              metadata={<Text variant="data">2</Text>}
              flush
            >
              <ListGroup variant="plain">
                <ListRow
                  title="Oak grove"
                  selected={habitat === 'oak'}
                  onPress={() => setHabitat('oak')}
                />
                <ListRow
                  title="Birch forest"
                  selected={habitat === 'birch'}
                  onPress={() => setHabitat('birch')}
                />
              </ListGroup>
            </Accordion>
            <Text color="muted">Title presses {titlePresses}.</Text>
            <Card padding={4} variant="filled">
              <Stack gap={1}>
                <Text variant="label">Feeding notes</Text>
                <Text color="muted">
                  Filled cards hold plain information that is not pressed.
                </Text>
              </Stack>
            </Card>
            <Card padding={4}>
              <Stack gap={2}>
                <Text variant="title">Sunday kickoff</Text>
                <Table density="compact">
                  <TableBody>
                    <TableRow
                      accessibilityLabel="North FC 2–1 Harbor United"
                      onPress={() => {
                        setRowPresses((count) => count + 1);
                      }}
                    >
                      <TableCell truncate>North FC</TableCell>
                      <TableCell flex={0} numeric>
                        2–1
                      </TableCell>
                      <TableCell align="end" truncate>
                        Harbor United
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </Stack>
            </Card>
            <Text color="muted">
              Selected tab {tab}. Trailing presses {searchCount}. Sightings
              logged {sightings}.
            </Text>
          </Stack>
        </ScrollView>
        <FloatingAction
          onPress={() => {
            setSightings((count) => count + 1);
          }}
          testID="log-sighting"
        >
          Log sighting
        </FloatingAction>
        <TabBar
          items={[
            {
              icon: <TabMark selected={tab === 'one'} />,
              key: 'one',
              label: 'Woodlands',
              onPress: () => {
                setTab('one');
              },
              selected: tab === 'one',
            },
            {
              icon: <TabMark selected={tab === 'two'} />,
              key: 'two',
              label: 'River habitats',
              onPress: () => {
                setTab('two');
              },
              selected: tab === 'two',
            },
            {
              icon: <TabMark selected={tab === 'three'} />,
              key: 'three',
              label: 'Conservation',
              onPress: () => {
                setTab('three');
              },
              selected: tab === 'three',
            },
            {
              badge: sightings,
              badgeAccessibilityLabel: `${sightings} logged`,
              icon: <TabMark selected={tab === 'five'} />,
              key: 'five',
              label: 'Sightings',
              onPress: () => {
                setTab('five');
              },
              selected: tab === 'five',
            },
            {
              icon: <TabMark selected={tab === 'four'} />,
              key: 'four',
              label: 'Settings',
              onPress: () => {
                setTab('four');
              },
              selected: tab === 'four',
            },
          ]}
          trailing={
            <TabBarTrailing
              accessibilityLabel="Search"
              onPress={() => {
                setSearchCount((count) => count + 1);
              }}
            >
              <TrailingMark />
            </TabBarTrailing>
          }
        />
      </SafeAreaView>
    </ThemeProvider>
  );
}
