import { SectionNav, type SectionNavItem, Stack, Text } from '@scalewing/react';
import { useState } from 'react';

const views = ['Overview', 'Species', 'Trends', 'Habitats', 'Seasons'] as const;

/**
 * A page's views on the segmented track. The gallery keeps the view in
 * state; a product's router keeps it in the address (each `href`) and
 * moves on `onNavigate`.
 */
export function SegmentedViews() {
  const [view, setView] = useState<string>(views[0]);
  const items: SectionNavItem[] = views.map((label) => ({
    id: label,
    label,
    href: `#section-nav?view=${label.toLowerCase()}`,
    current: label === view ? 'page' : undefined,
  }));
  return (
    <Stack data-testid="section-nav-segmented" gap={3}>
      <SectionNav
        appearance="segmented"
        aria-label="Survey views"
        items={items}
        onNavigate={(item) => setView(item.id)}
      />
      <Text color="muted" variant="caption">
        Showing {view}
      </Text>
    </Stack>
  );
}
