import { FilterChips, PeriodPicker, Toolbar } from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';
import { sampleHabitats } from '../sample-copy.js';

const habitats = [{ value: 'all', label: 'All' }, ...sampleHabitats];
const seasons = [
  { value: 'spring', label: 'Spring 2026', span: 'Mar 20–Jun 20' },
  { value: 'summer', label: 'Summer 2026', span: 'Jun 21–Sep 22' },
];

export function ToolbarSection() {
  const [habitat, setHabitat] = useState('all');
  const [season, setSeason] = useState('summer');
  return (
    <Section
      id="toolbar"
      purpose="Toolbar is one row of a page's controls above what they change: the start (the scope, such as chips) and end (such as the period) on one line, centred so controls of one height share a baseline, each wrapping on its own; below md the start and the end take a row each. It sets no heights: give every control one size (FilterChips size md beside an md PeriodPicker). It is a layout, not an ARIA toolbar."
      title="Toolbar"
      usage={`<Toolbar end={<PeriodPicker … />}>
  <FilterChips … selectedStyle="neutral" size="md" />
</Toolbar>`}
    >
      <Toolbar
        aria-label="Sighting filters"
        end={
          <PeriodPicker
            label="Season"
            onChange={setSeason}
            options={seasons}
            value={season}
          />
        }
      >
        <FilterChips
          label="Habitat"
          labelVisuallyHidden
          onChange={setHabitat}
          options={habitats}
          selectedStyle="neutral"
          size="md"
          value={habitat}
        />
      </Toolbar>
    </Section>
  );
}
