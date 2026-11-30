import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  StatTile,
  statTileChangeDirections,
  statTileChangeTones,
} from './components/StatTile.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function tile(name: string) {
  const section = screen.getByText(name).closest('section');
  if (!section) throw new Error(`no tile ${name}`);
  return section;
}

describe('StatTile change', () => {
  it('draws the arrow, the signed words in their tone and the muted detail on a line under the value', () => {
    render(
      <StatTile
        change={{
          detail: 'vs 1,140 last spring',
          direction: 'up',
          tone: 'success',
          value: '+12.6%',
        }}
        label="Sightings this week"
        value="1,284"
      />,
    );
    const section = tile('Sightings this week');
    expect(section.className).toBe('sw-stat-tile sw-stat-tile-stacked');
    const line = section.querySelector('.sw-stat-tile-change');
    expect(line?.previousElementSibling?.textContent).toBe('1,284');
    const words = screen.getByText('+12.6%');
    expect(words.className).toContain('sw-stat-tile-change-value');
    expect(words.style.color).toBe('var(--sw-color-success)');
    const arrow = words.querySelector('.sw-stat-tile-arrow');
    expect(arrow?.getAttribute('aria-hidden')).toBe('true');
    expect(arrow?.className).toBe('sw-stat-tile-arrow sw-stat-tile-arrow-up');
    const detail = screen.getByText('vs 1,140 last spring');
    expect(detail.className).toContain('sw-stat-tile-change-detail');
    expect(detail.style.color).toBe('var(--sw-color-muted)');
    // The tile reads as its words: the arrow adds none.
    expect(section.textContent).toBe(
      'Sightings this week1,284+12.6%vs 1,140 last spring',
    );
  });

  it('is the text colour with no arrow by default, and muted words for nothing to compare', () => {
    render(
      <>
        <StatTile change={{ value: '−3' }} label="Range" value="41" />
        <StatTile
          change={{ tone: 'muted', value: 'No earlier count' }}
          label="Nests"
          value="12"
        />
        <StatTile
          change={{ direction: 'flat', value: '0%' }}
          label="Dens"
          value="9"
        />
      </>,
    );
    expect(screen.getByText('−3').style.color).toBe('var(--sw-color-text)');
    expect(tile('Range').querySelector('.sw-stat-tile-arrow')).toBeNull();
    expect(screen.getByText('No earlier count').style.color).toBe(
      'var(--sw-color-muted)',
    );
    expect(tile('Dens').querySelector('.sw-stat-tile-arrow-flat')).not.toBe(
      null,
    );
    expect(statTileChangeDirections).toEqual(['up', 'down', 'flat']);
    expect(statTileChangeTones).toEqual([
      'default',
      'muted',
      'success',
      'danger',
      'warning',
    ]);
  });

  it('draws a primary tile’s change in the accent’s ink', () => {
    render(
      <StatTile
        change={{
          detail: 'vs last year',
          direction: 'down',
          tone: 'danger',
          value: '−4%',
        }}
        emphasis="primary"
        label="Total"
        value="9"
      />,
    );
    expect(screen.getByText('−4%').style.color).toBe(
      'var(--sw-color-onAccent)',
    );
    expect(screen.getByText('vs last year').style.color).toBe(
      'var(--sw-color-onAccent)',
    );
  });

  it('puts a second figure under a hairline, after the caption, with its own label, change and caption', () => {
    render(
      <StatTile
        caption="Mon to Sun"
        label="Week"
        secondary={{
          caption: 'Counted by 3 rangers',
          change: { direction: 'down', tone: 'danger', value: '−0.6 pts' },
          label: 'Share of adults',
          value: '33.0%',
        }}
        value="1,284"
      />,
    );
    const section = tile('Week');
    const secondary = section.querySelector('.sw-stat-tile-secondary');
    expect(secondary?.previousElementSibling?.textContent).toBe('Mon to Sun');
    expect(secondary?.textContent).toBe(
      'Share of adults33.0%−0.6 ptsCounted by 3 rangers',
    );
    expect(
      secondary?.querySelector('.sw-stat-tile-secondary-value')?.textContent,
    ).toBe('33.0%');
    expect(secondary?.querySelector('.sw-stat-tile-arrow-down')).not.toBeNull();
  });

  it('turns compact below md on request, and only there', () => {
    render(
      <>
        <StatTile compactBelow="md" label="Day" value="1" />
        <StatTile label="Month" value="2" />
      </>,
    );
    expect(tile('Day').className).toBe(
      'sw-stat-tile sw-stat-tile-compact-below-md',
    );
    expect(generateStylesheet()).toContain(
      '.sw-stat-tile-stacked { align-items: flex-start; }\n.sw-stat-tile-stacked .sw-stat-tile-body { flex: 1 1 auto; }',
    );
    expect(tile('Month').className).toBe('sw-stat-tile');
    const css = generateStylesheet();
    expect(css).toContain(
      '@media not all and (min-width: 48rem) {\n  .sw-stat-tile-compact-below-md:not(.sw-stat-tile-plain) { padding: var(--sw-space-3); }\n  .sw-stat-tile-compact-below-md .sw-stat-tile-value {\n    font-size: 20px;',
    );
    expect(css).toContain(
      '.sw-stat-tile-compact-below-md :is(.sw-stat-tile-caption, .sw-stat-tile-change-detail) { display: none; }',
    );
    expect(css).toContain(
      '.sw-stat-tile-arrow-up { clip-path: polygon(50% 0, 100% 100%, 0 100%); }',
    );
    for (const name of [
      'sw-stat-tile-change',
      'sw-stat-tile-arrow-down',
      'sw-stat-tile-secondary',
      'sw-stat-tile-compact-below-md',
    ])
      expect(utilityClassCatalog()).toContain(name);
  });

  it('refuses a change or a second figure with no words, an unknown direction, tone or breakpoint', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(<StatTile change={{ value: ' ' }} label="A" value="1" />),
    ).toThrow('StatTile change value must not be empty');
    expect(() =>
      render(
        <StatTile
          change={{ direction: 'left' as never, value: '+1' }}
          label="A"
          value="1"
        />,
      ),
    ).toThrow(
      'StatTile change direction must be one of up, down, flat; received left',
    );
    expect(() =>
      render(
        <StatTile
          change={{ tone: 'accent' as never, value: '+1' }}
          label="A"
          value="1"
        />,
      ),
    ).toThrow(
      'StatTile change tone must be one of default, muted, success, danger, warning; received accent',
    );
    expect(() =>
      render(<StatTile label="A" secondary={{ value: '' }} value="1" />),
    ).toThrow('StatTile secondary value must not be empty');
    expect(() =>
      render(
        <StatTile
          label="A"
          secondary={{ change: { value: null }, value: '2' }}
          value="1"
        />,
      ),
    ).toThrow('StatTile secondary change value must not be empty');
    expect(() =>
      render(<StatTile compactBelow={'lg' as never} label="A" value="1" />),
    ).toThrow('StatTile compactBelow must be md; received lg');
  });

  it('leaves out blank detail, label and caption, and draws warning in its colour', () => {
    render(
      <StatTile
        change={{ detail: ' ', tone: 'warning', value: '−1.4 pts' }}
        label="Nests"
        secondary={{ caption: '', value: 'Adults 61%' }}
        value="12"
      />,
    );
    const section = tile('Nests');
    expect(section.querySelector('.sw-stat-tile-change-detail')).toBeNull();
    expect(section.querySelector('.sw-stat-tile-secondary-label')).toBeNull();
    expect(
      section.querySelector('.sw-stat-tile-secondary .sw-stat-tile-caption'),
    ).toBeNull();
    expect(section.querySelector('.sw-stat-tile-secondary')?.textContent).toBe(
      'Adults 61%',
    );
    expect(screen.getByText('−1.4 pts').style.color).toBe(
      'var(--sw-color-warning)',
    );
  });
});
