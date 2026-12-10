import { SectionNav, type SectionNavItem, Stack, Text } from '@scalewing/react';
import { useState } from 'react';

const views = ['Overview', 'Species', 'Trends', 'Habitats', 'Seasons'] as const;

/** The view an address names (`#section-nav?view=seasons`), else the first. */
function viewInAddress(): string {
  const named = new URLSearchParams(window.location.hash.split('?')[1]).get(
    'view',
  );
  return views.find((label) => label.toLowerCase() === named) ?? views[0];
}

/**
 * A page's views on the segmented track. The gallery starts on the view
 * the address names and then keeps it in state; a product's router keeps
 * it in the address (each `href`) and moves on `onNavigate`. Opened on a
 * later view on a phone, the track scrolls that view into sight.
 */
export function SegmentedViews() {
  const [view, setView] = useState<string>(viewInAddress);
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
      <SharedWidthViews />
    </Stack>
  );
}

const shortViews = ['Sightings', 'Nests', 'Ringing'] as const;

/**
 * A few views whose track fills its column on a phone (`fullWidthBelow`),
 * each view an equal share, instead of scrolling sideways.
 */
function SharedWidthViews() {
  const [view, setView] = useState<string>(shortViews[0]);
  return (
    <div data-testid="section-nav-full-width">
      <SectionNav
        appearance="segmented"
        aria-label="Log views"
        fullWidthBelow="md"
        items={shortViews.map((label) => ({
          id: label,
          label,
          href: `#section-nav?log=${label.toLowerCase()}`,
          current: label === view ? 'page' : undefined,
        }))}
        onNavigate={(item) => setView(item.id)}
      />
    </div>
  );
}
