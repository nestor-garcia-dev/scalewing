import {
  AppHeader,
  Box,
  Inline,
  NavMenu,
  type NavMenuItem,
  SectionNav,
  type SectionNavItem,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const areas = ['Trails', 'Nests', 'Herds', 'Guides', 'Field notes'] as const;
const pages = [
  'Overview',
  'Sightings',
  'Seasons',
  'Night surveys',
  'Corrections',
] as const;

/**
 * A phone header's two parts: the areas behind the word for where the
 * person is, and the area's pages beside it on one row that scrolls.
 */
export function NavMenuSection() {
  const [area, setArea] = useState<string>('Trails');
  const [page, setPage] = useState<string>('Seasons');
  const areaItems: NavMenuItem[] = areas.map((label) => ({
    id: label,
    label,
    href: `#nav-menu?area=${encodeURIComponent(label)}`,
    current: label === area ? 'location' : undefined,
    ...(label === 'Nests' ? { count: 8, countLabel: '8 nests to check' } : {}),
    ...(label === 'Field notes'
      ? { count: 2, countLabel: '2 new notes', countTone: 'accent' as const }
      : {}),
  }));
  const pageItems: SectionNavItem[] = pages.map((label) => ({
    id: label,
    label,
    href: `#nav-menu?page=${encodeURIComponent(label)}`,
    current: label === page ? 'page' : undefined,
  }));
  return (
    <Section
      usage={`<NavMenu current="Trails" items={areas} label="Areas" onNavigate={go} />
<SectionNav appearance="filled" aria-label="Trails pages" items={pages} overflow="scroll" />`}
      purpose="A narrow header's navigation: the word for where the person is opens the destinations under the header, and the pages beside it stay on one row that scrolls."
      id="nav-menu"
      title="NavMenu"
    >
      <Stack gap={3}>
        <Box data-testid="nav-menu">
          <AppHeader appearance="bar" padding={2} sticky={false}>
            <Inline gap={2} justify="between">
              <NavMenu
                current={area}
                items={areaItems}
                label="Areas"
                onNavigate={(item) => setArea(item.id)}
              />
              <SectionNav
                appearance="filled"
                aria-label={`${area} pages`}
                items={pageItems}
                onNavigate={(item) => setPage(item.id)}
                overflow="scroll"
              />
            </Inline>
          </AppHeader>
        </Box>
        <Text color="muted" variant="caption">
          Showing {area}, {page}
        </Text>
      </Stack>
    </Section>
  );
}
