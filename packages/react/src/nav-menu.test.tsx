import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { NavMenu, type NavMenuItem, type NavMenuProps } from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

const areas: NavMenuItem[] = [
  { id: 'trails', label: 'Trails', href: '/trails', current: 'page' },
  {
    id: 'nests',
    label: 'Nests',
    href: '/nests',
    count: 8,
    countLabel: '8 nests to check',
  },
  { id: 'guides', label: 'Guides', href: '/guides' },
];

function renderMenu(props: Partial<NavMenuProps> = {}) {
  const onNavigate = vi.fn();
  render(
    <>
      <NavMenu
        current="Trails"
        items={areas}
        label="Areas"
        onNavigate={onNavigate}
        {...props}
      />
      <button type="button">Elsewhere</button>
    </>,
  );
  return {
    onNavigate,
    trigger: screen.getByRole('button', { name: /^Trails/ }),
  };
}

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('NavMenu', () => {
  it('names where the person is and what waits elsewhere, closed', () => {
    const { trigger } = renderMenu();
    expect(trigger.getAttribute('aria-label')).toBe(
      'Trails, Areas, 8 nests to check',
    );
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    expect(trigger.hasAttribute('aria-controls')).toBe(false);
    expect(trigger.querySelector('.sw-nav-menu-dot')?.className).toBe(
      'sw-nav-menu-dot',
    );
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  it('opens the destinations as links, the current one marked', () => {
    const { trigger } = renderMenu();
    fireEvent.click(trigger);
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const nav = screen.getByRole('navigation', { name: 'Areas' });
    expect(nav.parentElement?.id).toBe(trigger.getAttribute('aria-controls'));
    expect(
      screen.getByRole('link', { name: 'Trails' }).getAttribute('aria-current'),
    ).toBe('page');
    expect(
      screen
        .getByRole('link', { name: 'Nests 8 nests to check' })
        .getAttribute('href'),
    ).toBe('/nests');
    fireEvent.click(trigger);
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  it('shows no dot when nothing waits, or only where the person is', () => {
    const { trigger } = renderMenu({
      items: [
        { ...areas[0]!, count: 3 },
        areas[2]!,
        { ...areas[1]!, count: 0 },
      ],
    });
    expect(trigger.getAttribute('aria-label')).toBe('Trails, Areas');
    expect(trigger.querySelector('.sw-nav-menu-dot')).toBeNull();
  });

  it('takes the strongest tone, and a count with no words says its name', () => {
    const news: NavMenuItem = {
      ...areas[2]!,
      count: 2,
      countTone: 'accent',
    };
    const { trigger } = renderMenu({ items: [areas[0]!, news] });
    expect(trigger.getAttribute('aria-label')).toBe('Trails, Areas, Guides 2');
    expect(trigger.querySelector('.sw-nav-menu-dot-accent')).not.toBeNull();
    cleanup();
    const both = renderMenu({ items: [...areas.slice(0, 2), news] });
    expect(both.trigger.querySelector('.sw-nav-menu-dot-accent')).toBeNull();
  });

  it('moves on a plain press with the focus back on the button, and leaves a modified press to the browser', () => {
    const { onNavigate, trigger } = renderMenu();
    fireEvent.click(trigger);
    const guides = screen.getByRole('link', { name: 'Guides' });
    expect(fireEvent.click(guides, { metaKey: true })).toBe(true);
    expect(onNavigate).not.toHaveBeenCalled();
    expect(fireEvent.click(guides)).toBe(false);
    expect(onNavigate).toHaveBeenCalledWith(areas[2]);
    expect(screen.queryByRole('navigation')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('lets the links navigate without onNavigate', () => {
    const { trigger } = renderMenu({ onNavigate: undefined });
    fireEvent.click(trigger);
    expect(fireEvent.click(screen.getByRole('link', { name: 'Guides' }))).toBe(
      true,
    );
    expect(screen.queryByRole('navigation')).toBeNull();
  });

  it('closes on Escape, the dimmed page, a press outside and focus leaving', () => {
    const { trigger } = renderMenu();
    const open = () => fireEvent.click(trigger);
    const closed = () => expect(screen.queryByRole('navigation')).toBeNull();

    open();
    screen.getByRole('link', { name: 'Guides' }).focus();
    fireEvent.keyDown(screen.getByRole('link', { name: 'Guides' }), {
      key: 'ArrowDown',
    });
    expect(screen.queryByRole('navigation')).not.toBeNull();
    fireEvent.keyDown(screen.getByRole('link', { name: 'Guides' }), {
      key: 'Escape',
    });
    closed();
    expect(document.activeElement).toBe(trigger);
    // Closed, Escape is the page's.
    expect(fireEvent.keyDown(trigger, { key: 'Escape' })).toBe(true);

    // Escape also closes it when nothing in it has the focus.
    open();
    fireEvent.keyDown(document.body, { key: 'Escape' });
    closed();

    open();
    fireEvent.click(document.querySelector('.sw-nav-menu-scrim')!);
    closed();

    open();
    fireEvent.pointerDown(screen.getByRole('link', { name: 'Guides' }));
    expect(screen.queryByRole('navigation')).not.toBeNull();
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Elsewhere' }));
    closed();

    open();
    screen.getByRole('link', { name: 'Guides' }).focus();
    // Focus to nothing (another window) keeps it open.
    fireEvent.blur(screen.getByRole('link', { name: 'Guides' }));
    expect(screen.queryByRole('navigation')).not.toBeNull();
    fireEvent.focusOut(screen.getByRole('link', { name: 'Guides' }), {
      relatedTarget: screen.getByRole('button', { name: 'Elsewhere' }),
    });
    closed();
  });

  it('renders closed on the server', () => {
    expect(
      renderToString(<NavMenu current="Trails" items={areas} label="Areas" />),
    ).toContain('aria-expanded="false"');
  });

  it('refuses a blank label or current, and bad items', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => renderMenu({ label: ' ' })).toThrow('nonempty label');
    expect(() => renderMenu({ current: '' })).toThrow('nonempty label');
    expect(() => renderMenu({ items: [areas[0]!, areas[0]!] })).toThrow(
      'NavMenu items need unique ids',
    );
  });
});

describe('NavMenu on the top layer', () => {
  const shown = new Set<Element>();
  beforeEach(() => {
    shown.clear();
    Object.assign(HTMLElement.prototype, {
      showPopover(this: HTMLElement) {
        shown.add(this);
      },
      hidePopover(this: HTMLElement) {
        shown.delete(this);
      },
    });
    const matches = HTMLElement.prototype.matches;
    vi.spyOn(HTMLElement.prototype, 'matches').mockImplementation(function (
      this: HTMLElement,
      selector: string,
    ) {
      return selector === ':popover-open'
        ? shown.has(this)
        : matches.call(this, selector);
    });
  });
  afterEach(() => {
    Reflect.deleteProperty(HTMLElement.prototype, 'showPopover');
    Reflect.deleteProperty(HTMLElement.prototype, 'hidePopover');
  });

  it('shows the panel from the header’s bottom edge, follows it, and hides it', () => {
    let bottom = 105;
    render(
      <header className="sw-app-header">
        <NavMenu current="Trails" items={areas} label="Areas" />
      </header>,
    );
    vi.spyOn(
      document.querySelector('.sw-app-header')!,
      'getBoundingClientRect',
    ).mockImplementation(() => ({ bottom }) as DOMRect);
    fireEvent.click(screen.getByRole('button'));
    const panel = document.querySelector<HTMLElement>('.sw-nav-menu-panel')!;
    expect(panel.getAttribute('popover')).toBe('manual');
    expect(shown.has(panel)).toBe(true);
    expect(panel.style.top).toBe('105px');
    bottom = -20;
    fireEvent.scroll(window);
    expect(panel.style.top).toBe('0px');
    fireEvent.click(screen.getByRole('button'));
    expect(shown.has(panel)).toBe(false);
  });
});

describe('NavMenu styles', () => {
  it('generates the trigger, the dot, the panel and its forced colours', () => {
    const css = generateStylesheet();
    for (const name of [
      'sw-nav-menu',
      'sw-nav-menu-trigger',
      'sw-nav-menu-dot',
      'sw-nav-menu-dot-accent',
      'sw-nav-menu-dot-warning',
      'sw-nav-menu-panel',
      'sw-nav-menu-scrim',
      'sw-nav-menu-link',
    ])
      expect(utilityClassCatalog()).toContain(name);
    expect(css).toContain(
      '.sw-nav-menu-dot.sw-nav-menu-dot-accent { border-color: var(--sw-color-accent); }',
    );
    // The word lines up with the page: padding and border outside the gutter.
    expect(css).toContain(
      'margin-inline-start: calc(-1 * var(--sw-space-2) - 1px);',
    );
    expect(css).toContain(
      '.sw-nav-menu-scrim {\n  background: color-mix(in srgb, var(--sw-color-text) 28%, transparent);',
    );
  });
});
