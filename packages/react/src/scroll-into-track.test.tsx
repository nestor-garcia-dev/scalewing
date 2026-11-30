import { cleanup, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { SectionNav, type SectionNavItem } from './index.js';
import { inlineShiftIntoView } from './scroll-into-track.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('inlineShiftIntoView', () => {
  const view = { left: 100, right: 300 };
  it('leaves an item that is in view', () => {
    expect(inlineShiftIntoView({ left: 100, right: 300 }, view)).toBe(0);
    expect(inlineShiftIntoView({ left: 150, right: 200 }, view)).toBe(0);
  });
  it('brings in the nearer edge of an item past either end', () => {
    expect(inlineShiftIntoView({ left: 320, right: 380 }, view)).toBe(80);
    expect(inlineShiftIntoView({ left: 40, right: 90 }, view)).toBe(-60);
    expect(inlineShiftIntoView({ left: 280, right: 330 }, view)).toBe(30);
  });
  it('brings in the start of an item wider than the view', () => {
    expect(inlineShiftIntoView({ left: 250, right: 550 }, view)).toBe(150);
    expect(inlineShiftIntoView({ left: 50, right: 400 }, view)).toBe(-50);
  });
});

const views: SectionNavItem[] = [
  'Overview',
  'Species',
  'Habitats',
  'Trends',
].map((label, index) => ({
  id: label.toLowerCase(),
  label,
  href: `?view=${label.toLowerCase()}`,
  current: index === 3 ? 'page' : undefined,
}));

/** The views with the one at `at` current. */
function currentAt(at: number): SectionNavItem[] {
  return views.map((view, index) => ({
    ...view,
    current: index === at ? 'page' : undefined,
  }));
}

/** Lays the links out 100 px wide, side by side, in a track 150 px wide. */
function narrowTrack() {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      const list = this.closest('.sw-section-nav-list') as HTMLElement | null;
      const scrolled = list?.scrollLeft ?? 0;
      if (this.classList.contains('sw-section-nav-list'))
        return DOMRect.fromRect({ x: 0, y: 0, width: 150, height: 40 });
      const link = this.closest('li');
      const index = link ? [...link.parentElement!.children].indexOf(link) : 0;
      return DOMRect.fromRect({
        x: index * 100 - scrolled,
        y: 0,
        width: 100,
        height: 40,
      });
    },
  );
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(150);
}

describe('SectionNav segmented on a narrow track', () => {
  it('scrolls the current view into the track, and only the track', () => {
    narrowTrack();
    const scrolled = vi.spyOn(window, 'scrollTo');
    render(
      <SectionNav appearance="segmented" aria-label="Views" items={views} />,
    );
    const list = screen.getByRole('list');
    // Trends spans 300 to 400: the track scrolls 250 to end on it.
    expect(list.scrollLeft).toBe(250);
    expect(scrolled).not.toHaveBeenCalled();
    expect(document.documentElement.scrollTop).toBe(0);
  });

  it('keeps the current view inside the track’s padding', () => {
    narrowTrack();
    vi.spyOn(window, 'getComputedStyle').mockReturnValue({
      paddingLeft: '10px',
      paddingRight: '10px',
    } as CSSStyleDeclaration);
    render(
      <SectionNav appearance="segmented" aria-label="Views" items={views} />,
    );
    // The content box ends at 140: Trends' end is brought to it.
    expect(screen.getByRole('list').scrollLeft).toBe(260);
  });

  it('leaves an underline row alone', () => {
    narrowTrack();
    render(<SectionNav aria-label="Views" items={views} />);
    expect(screen.getByRole('list').scrollLeft).toBe(0);
  });

  it('follows a new current view', () => {
    narrowTrack();
    const { rerender } = render(
      <SectionNav appearance="segmented" aria-label="Views" items={views} />,
    );
    const list = screen.getByRole('list');
    expect(list.scrollLeft).toBe(250);
    rerender(
      <SectionNav
        appearance="segmented"
        aria-label="Views"
        items={currentAt(1)}
      />,
    );
    // Species spans 100 to 200: its start is brought in.
    expect(list.scrollLeft).toBe(100);
  });

  it('scrolls a track mounted with nothing to measure when the view changes', () => {
    const { rerender } = render(
      <SectionNav appearance="segmented" aria-label="Views" items={views} />,
    );
    const list = screen.getByRole('list');
    expect(list.scrollLeft).toBe(0);
    narrowTrack();
    rerender(
      <SectionNav
        appearance="segmented"
        aria-label="Views"
        items={currentAt(2)}
      />,
    );
    // Habitats spans 200 to 300: its end is brought to 150.
    expect(list.scrollLeft).toBe(150);
  });
});

describe('SectionNav segmented on the server', () => {
  it('renders the track and the hidden marker', () => {
    const html = renderToString(
      <SectionNav appearance="segmented" aria-label="Views" items={views} />,
    );
    expect(html).toContain('sw-section-nav-list');
    expect(html).toContain('<span hidden=""></span>');
  });
});
