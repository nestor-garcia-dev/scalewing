import {
  Button,
  FilterChips,
  Inline,
  Select,
  Stack,
  filterChipsSizes,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';
import { sampleHabitats } from '../sample-copy.js';

const habitats = [{ value: 'all', label: 'All' }, ...sampleHabitats];

const seasons = [
  { value: 'spring', label: 'Spring' },
  { value: 'autumn', label: 'Autumn' },
];

export function FilterChipsNeutralSection() {
  const [habitat, setHabitat] = useState('all');
  const [season, setSeason] = useState('spring');
  return (
    <Section
      id="filter-chips-neutral"
      purpose="selectedStyle neutral draws the chosen chip in the text colour's dark fill with the surface's words (light in the dark scheme), 4.5:1 in every palette, so a page's accent stays for its form's or sheet's action. size md holds the chips at the md control height in every density, level with an md Select or Button beside them; size sm at the sm control height, level with sm Buttons, and 44 px on a coarse pointer. Unset, chips keep their own height."
      title="FilterChips neutral and size"
      usage={`<FilterChips label="Habitat" labelVisuallyHidden options={habitats} value={habitat} onChange={setHabitat} selectedStyle="neutral" size="md" />`}
    >
      <Stack gap={4}>
        {filterChipsSizes.map((size) => (
          <Inline align="center" gap={3} key={size} wrap>
            <FilterChips
              label={`Habitat, ${size}`}
              labelVisuallyHidden
              onChange={setHabitat}
              options={habitats}
              selectedStyle="neutral"
              size={size}
              value={habitat}
            />
            {size === 'md' ? (
              <Select
                label="Season"
                labelVisuallyHidden
                onChange={setSeason}
                options={seasons}
                value={season}
              />
            ) : (
              <Button onPress={() => undefined} size="sm" variant="neutral">
                Export
              </Button>
            )}
          </Inline>
        ))}
      </Stack>
    </Section>
  );
}
