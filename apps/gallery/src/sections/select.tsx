import {
  Box,
  Button,
  Card,
  Field,
  Grid,
  Inline,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  Text,
} from '@scalewing/react';
import { useId, useState } from 'react';

import { Section } from '../layout/Section.js';
import { sampleHabitats, sampleHabitatsArabic } from '../sample-copy.js';

const surveyReasons = [
  { value: 'nest', label: 'Nest check' },
  { value: 'migration', label: 'Migration count across the wetland reserve' },
  { value: 'tagging', label: 'Tagging' },
] as const;

const sightingFilters = [
  { value: 'all', label: 'All sightings' },
  { value: 'nests', label: 'Nests' },
  {
    value: 'migration',
    label: 'Migration counts across the wetland reserve and the tidal flats',
  },
] as const;

/** One long compound word, which must wrap inside a narrow open list. */
const cellHabitats = [
  ...sampleHabitats,
  {
    value: 'wadden',
    label: 'Wattenmeernationalparkschutzgebietsvogelbestandserfassung',
  },
] as const;

export function SelectSection() {
  const [range, setRange] = useState('forest');
  const [compact, setCompact] = useState('savanna');
  const [carded, setCarded] = useState('forest');
  const [reason, setReason] = useState('nest');
  const [visit, setVisit] = useState('');
  const [visitError, setVisitError] = useState<string | undefined>();
  const [hide, setHide] = useState('');
  const [watch, setWatch] = useState('nest');
  const [plot, setPlot] = useState('savanna');
  const [shown, setShown] = useState('all');
  const [cellHabitat, setCellHabitat] = useState('forest');
  const [arabicHabitat, setArabicHabitat] = useState('forest');
  const [toolbarFilter, setToolbarFilter] = useState('all');
  const [denHabitat, setDenHabitat] = useState('forest');
  const [heronHabitat, setHeronHabitat] = useState('forest');
  const denHabitatId = useId();

  return (
    <Section
      id="select"
      purpose="Select is a labeled listbox menu painted with the canvas. Field wraps a native OS picker; that open list cannot be themed. action is a last command in the list; it does not become the value. aria-labelledby names it by words the page already draws, such as a label above a choice that is a segmented track on a wide screen, and the select then draws no label of its own, so a screen reader reads the name once. width full fills the container instead of sizing to the longest option. Its label row matches Field's, so a Select beside a text field lines up."
      title="Select"
      usage={`<Select
  label="Watch range"
  value={range}
  onChange={setRange}
  options={sampleHabitats}
  action={{ label: 'Log a visit', onPress }}
/>

<Select
  label="Visit reason"
  placeholder="Choose a reason"
  required
  error={error}
  value={reason}
  onChange={setReason}
  options={reasons}
/>

<Text as="span" id="den-habitat" variant="label">Den habitat</Text>
<Select
  aria-labelledby="den-habitat"
  value={habitat}
  onChange={setHabitat}
  options={habitats}
/>

<Select
  label="Show"
  width="full"
  value={filter}
  onChange={setFilter}
  options={filters}
/>`}
    >
      <Stack gap={3}>
        <Grid columns={2} gap={3}>
          <Select
            label="Survey plot"
            onChange={setPlot}
            options={sampleHabitats}
            required
            value={plot}
          />
          <Field label="Plot size" required suffix="ha">
            <input defaultValue="12" inputMode="decimal" name="plot-size" />
          </Field>
        </Grid>
        <Select
          label="Watch range"
          onChange={setRange}
          options={sampleHabitats}
          value={range}
        />
        <Select
          label="Survey reason"
          onChange={setReason}
          options={surveyReasons}
          value={reason}
        />
        <Select
          action={{
            label: 'Log a visit',
            onPress: () => undefined,
          }}
          label="Compact range"
          labelVisuallyHidden
          onChange={setCompact}
          options={sampleHabitats}
          size="xs"
          value={compact}
        />
        <Text color="muted" variant="caption">
          The closed trigger matches Field: its text is centred and it ends in
          the Accordion chevron. It is as wide as its longest option, so it
          keeps its width when the value changes. The open list is glass, not
          the operating system menu. action is the last option and stays a
          command.
        </Text>
        <Stack gap={1}>
          <Text as="span" id={denHabitatId} variant="label">
            Den habitat
          </Text>
          <Select
            aria-labelledby={denHabitatId}
            onChange={setDenHabitat}
            options={sampleHabitats}
            value={denHabitat}
          />
        </Stack>
        <Text color="muted" variant="caption">
          Named by the page: the words above are the page's own, and the select,
          named by them with aria-labelledby, draws no label, so they are read
          once.
        </Text>
        <Grid columns={3} columnsBelow={{ md: 1 }} gap={3}>
          <Stack gap={3}>
            <Select
              label="Show"
              onChange={setShown}
              options={sightingFilters}
              value={shown}
              width="full"
            />
            <Card padding={4}>
              <Text>Red fox · Forest · 42 sightings</Text>
            </Card>
          </Stack>
          <Select
            label="Cell habitat"
            onChange={setCellHabitat}
            options={cellHabitats}
            value={cellHabitat}
            width="full"
          />
          <Box dir="rtl" lang="ar">
            <Select
              label="الموطن"
              onChange={setArabicHabitat}
              options={sampleHabitatsArabic}
              value={arabicHabitat}
              width="full"
            />
          </Box>
        </Grid>
        <Inline gap={2}>
          <Select
            label="Sighting filter"
            labelVisuallyHidden
            onChange={setToolbarFilter}
            options={sightingFilters}
            size="xs"
            value={toolbarFilter}
            width="full"
          />
          <Button onPress={() => undefined} size="sm" variant="secondary">
            Log a new sighting
          </Button>
        </Inline>
        <Text color="muted" variant="caption">
          width full fills the column, in a Stack, a Grid cell or right to left,
          and the open list is the trigger's width. A label longer than the
          column ellipsizes and the chevron stays at the end; a long word wraps
          in the open list. On a phone each column is the full width, beside
          full-width cards. In an Inline row it takes the space the button
          leaves.
        </Text>
        <Card padding={4}>
          <Select
            label="Den range"
            onChange={setCarded}
            options={sampleHabitats}
            value={carded}
          />
        </Card>
        <Card padding={4}>
          <Field label="Den notes">
            <input name="den-notes" />
          </Field>
        </Card>
        <Text color="muted" variant="caption">
          A Select in a glass card opens over the card below it.
        </Text>
        <Card padding={4}>
          <Table aria-label="Den habitats" density="compact">
            <TableHeader>
              <TableRow>
                <TableCell as="th">Den</TableCell>
                <TableCell as="th" numeric>
                  Habitat
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Heron roost</TableCell>
                <TableCell numeric>
                  <Select
                    label="Heron roost habitat"
                    labelVisuallyHidden
                    onChange={setHeronHabitat}
                    options={sampleHabitats}
                    value={heronHabitat}
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </Card>
        <Text color="muted" variant="caption">
          In a Table's scroll box the open list is on the popover layer, beside
          its trigger, so the table never cuts it off.
        </Text>
        <Card padding={4}>
          <Stack gap={3}>
            <Select
              error={visitError}
              label="Visit reason"
              onChange={(next) => {
                setVisit(next);
                setVisitError(undefined);
              }}
              options={surveyReasons}
              placeholder="Choose a reason"
              required
              value={visit}
            />
            <Inline gap={2}>
              <Button
                onPress={() =>
                  setVisitError(
                    visit ? undefined : 'Choose a reason for the visit.',
                  )
                }
                variant="secondary"
              >
                Log visit
              </Button>
            </Inline>
          </Stack>
        </Card>
        <Text color="muted" variant="caption">
          placeholder shows, muted, until a value is chosen and is not an
          option. required marks the label as Field does; error sits under the
          control and describes it, as Field's does.
        </Text>
        <Card data-testid="select-invalid" padding={4}>
          <Stack gap={2}>
            <Inline align="end" gap={3} wrap>
              <Select
                aria-describedby="select-invalid-message"
                invalid={!hide}
                label="Hide"
                onChange={setHide}
                options={surveyReasons}
                placeholder="Choose"
                value={hide}
              />
              <Select
                label="Watch"
                onChange={setWatch}
                options={surveyReasons}
                value={watch}
              />
            </Inline>
            <Text
              color={hide ? 'muted' : 'danger'}
              id="select-invalid-message"
              role="status"
              variant="caption"
            >
              {hide ? 'Both chosen.' : 'Choose a hide for this row.'}
            </Text>
          </Stack>
        </Card>
        <Text color="muted" variant="caption">
          invalid marks the control (the danger edge and aria-invalid) with no
          message line of its own, so a row of controls keeps one height; the
          one message under the row describes it through aria-describedby.
        </Text>
      </Stack>
    </Section>
  );
}
