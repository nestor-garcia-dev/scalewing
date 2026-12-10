import {
  Badge,
  Box,
  Card,
  Grid,
  Inline,
  SectionNav,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Glyph } from '../glyph.js';
import { SegmentedViews } from './section-nav-segmented.js';
import { Section } from '../layout/Section.js';

const reserveSections = [
  {
    id: 'counts',
    label: 'Counts',
    note: 'Wader counts at high tide.',
    glyph: 'M3 13V9 M7 13V5 M11 13V7',
  },
  {
    id: 'rangers',
    label: 'Rangers',
    note: 'Who walks which transect.',
    glyph:
      'M8 7a2.5 2.5 0 1 0 0-5a2.5 2.5 0 0 0 0 5z M3 14c0-3 2.2-5 5-5s5 2 5 5',
  },
  {
    id: 'hides',
    label: 'Hides and boardwalks',
    note: 'Opening times of the four hides; two are shut for nesting.',
    glyph: 'M2 8l6-5 6 5 M4 7v7h8V7',
  },
] as const;

type ReserveSection = (typeof reserveSections)[number]['id'];

export function SectionNavSection() {
  const [section, setSection] = useState<ReserveSection>('counts');
  const [detail, setDetail] = useState(false);
  const items = reserveSections.map((item) => ({
    id: item.id,
    label: item.label,
    href: `#section-nav/${item.id}`,
    // A decorative glyph before the label; the label names the link.
    icon: <Glyph path={item.glyph} />,
    // Rangers has two walks to assign: a count, named in words.
    ...(item.id === 'rangers'
      ? { count: 2, countLabel: '2 walks to assign' }
      : {}),
    // Hides carries a status: a tag at the link's end, read in its name.
    ...(item.id === 'hides' ? { tag: <Badge tone="warning">Shut</Badge> } : {}),
    // A detail page inside a section keeps the section current.
    current:
      item.id === section
        ? detail
          ? ('location' as const)
          : ('page' as const)
        : false,
  }));
  const current = reserveSections.find((item) => item.id === section)!;

  return (
    <Section
      id="section-nav"
      purpose="SectionNav is the navigation between the sections of one area, such as a portal's pages: a labelled nav of links, quieter than the workspace's own navigation. The current item carries aria-current (page, or location on a page inside it) and is marked by an accent underline in a row, or, from verticalFrom up, by a bar at its start in a side list beside the content. onNavigate takes a plain press for a client router and leaves a press with a modifier key to the browser. An item's optional icon is a decorative glyph before its label. A coarse pointer gets 44 px targets. appearance filled is a quiet row of page buttons, the current one on a soft fill, for an area's sub-navigation beside its name; appearance segmented is a page's views as a segmented control (a grey track, the current view raised) that switches them by link, so the address keeps the view, on one row whose track scrolls sideways inside itself when it does not fit; an item's count is a filled pill after its label, part of the link's name; an item's tag is a short status (a Badge) after the label and any count, also part of the link's name, at the item's end in a side list (not in segmented); overflow scroll keeps a filled row on one line that scrolls inside itself; fullWidthBelow md has a segmented row fill its column on a phone, its views sharing the width, instead of scrolling. Use Tabs for panels on one page and Nav for a workspace's destinations."
      title="SectionNav"
      usage={`<SectionNav
  aria-label="Reserve office"
  verticalFrom="md"
  items={[
    { id: 'counts', label: 'Counts', href: '/office/counts', current: 'page', icon: <ChartGlyph /> },
    { id: 'rangers', label: 'Rangers', href: '/office/rangers' },
    { id: 'hides', label: 'Hides and boardwalks', href: '/office/hides', tag: <Badge tone="warning">Shut</Badge> },
  ]}
  onNavigate={(item) => navigate(item.href)}
/>

<SectionNav
  appearance="segmented"
  aria-label="Survey views"
  items={[
    { id: 'overview', label: 'Overview', href: '?view=overview', current: 'page' },
    { id: 'species', label: 'Species', href: '?view=species' },
  ]}
/>

<SectionNav appearance="segmented" aria-label="Log views" fullWidthBelow="md" items={logViews} />`}
    >
      <Stack gap={4}>
        <Grid columns={4} columnsBelow={{ md: 1 }} gap={4}>
          <SectionNav
            aria-label="Reserve office"
            items={items}
            onNavigate={(item) => {
              setSection(item.id as ReserveSection);
              setDetail(false);
            }}
            verticalFrom="md"
          />
          <Card columnSpan={3} padding={4}>
            <Stack gap={2}>
              <Text as="h3" variant="title">
                {detail ? `${current.label} · Today` : current.label}
              </Text>
              <Text>{current.note}</Text>
              <Text color="muted" variant="caption">
                <Box
                  as="a"
                  href={`#section-nav/${section}/today`}
                  onClick={(event) => {
                    event.preventDefault();
                    setDetail(true);
                  }}
                >
                  Open today&apos;s page
                </Box>{' '}
                (the section stays current).
              </Text>
            </Stack>
          </Card>
        </Grid>
        <Text variant="label">
          Filled, beside the area&apos;s name, with a count and a tag
        </Text>
        <Inline gap={4} justify="between" wrap>
          <Text as="h3" variant="title">
            Reserve
          </Text>
          <SectionNav
            appearance="filled"
            aria-label="Reserve pages"
            items={[
              {
                id: 'today',
                label: 'Today',
                href: '#section-nav',
                current: 'page',
              },
              { id: 'tasks', label: 'Tasks', href: '#section-nav', count: 3 },
              { id: 'sightings', label: 'Sightings', href: '#section-nav' },
              {
                id: 'reports',
                label: 'Reports',
                href: '#section-nav',
                tag: <Badge tone="warning">Needs setup</Badge>,
              },
            ]}
          />
        </Inline>
        <Text variant="label">
          Segmented: a page&apos;s views, keeping the address; the track scrolls
          inside itself on a phone
        </Text>
        <SegmentedViews />
        <Text variant="label">Filled as a side list from md up</Text>
        <Grid columns={4} columnsBelow={{ md: 1 }} gap={4}>
          <SectionNav
            appearance="filled"
            aria-label="Reserve archive"
            items={[
              {
                id: 'year',
                label: 'This year',
                href: '#section-nav',
                current: 'page',
              },
              { id: 'last', label: 'Last year', href: '#section-nav' },
              { id: 'older', label: 'Older', href: '#section-nav', count: 12 },
            ]}
            verticalFrom="md"
          />
        </Grid>
      </Stack>
    </Section>
  );
}
