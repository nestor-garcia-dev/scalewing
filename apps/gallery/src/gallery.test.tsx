import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from '@testing-library/react';
import { utilityClassCatalog } from '@scalewing/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { App } from './App.js';
import { catalog, catalogGroups } from './catalog.js';
import { themeStorageKey } from './theme-preference.js';
import { paletteStorageKey } from './palette-preference.js';

/** A catalog section by its id; fails the test when it is missing. */
function sectionOf(id: string): HTMLElement {
  const section = document.getElementById(id);
  if (!section) throw new Error(`No catalog section #${id}`);
  return section;
}

/** The gallery's own header, which holds the scheme and palette controls. */
function header(): HTMLElement {
  const [banner] = screen.getAllByRole('banner');
  if (!banner) throw new Error('No gallery header');
  return banner;
}

// jsdom finds a button's `labels` by walking the whole document, for each
// button: 55 of the 67 s the catalog's test took (2026-12-19). The same
// answer from the only two places a label can come from (the gallery has no
// label around more than one control). Drop this once jsdom is quick at it.
Object.defineProperty(HTMLButtonElement.prototype, 'labels', {
  configurable: true,
  get(this: HTMLButtonElement) {
    const around = this.closest('label');
    const named = this.id
      ? Array.from(document.querySelectorAll('label')).filter(
          (label) => label.htmlFor === this.id,
        )
      : [];
    // A label with a `for` labels that control only, never what it holds.
    return around && !around.htmlFor ? [...named, around] : named;
  },
});

describe('gallery', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  // Renders the whole catalog at once, which outgrew the default 5 s on CI,
  // then 20 s (about 21 s on the CI runner by 2026-10-11) and then 60 s
  // (over 60 s on the CI runner by 2026-11-29, with PersonPicker, PinStep
  // and MessageCard).
  it('renders every catalog section with landmarks and controls', () => {
    render(<App />);

    expect(screen.getAllByRole('banner').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByRole('main')).toBeTruthy();
    expect(screen.getByText('Workspace preview')).toBeTruthy();

    const navigation = screen.getByRole('navigation', { name: 'Gallery' });

    for (const group of catalogGroups) {
      expect(navigation.textContent).toContain(group.label);
    }

    for (const entry of catalog) {
      expect(navigation.querySelector(`a[href="#${entry.id}"]`)).not.toBeNull();
      // In its own section: a role query over the whole catalog, once per
      // entry, was most of this test's time.
      expect(
        within(sectionOf(entry.id)).getByRole('heading', { name: entry.label }),
      ).toBeTruthy();
    }

    expect(
      screen
        .getByRole('link', { name: 'Skip to catalog' })
        .getAttribute('href'),
    ).toBe('#gallery-main');
    expect(
      screen.getByRole('radiogroup', { name: 'Color scheme' }),
    ).toBeTruthy();
    expect(
      within(
        screen.getByRole('radiogroup', { name: 'Color scheme' }),
      ).getByRole('radio', { name: 'Light' }),
    ).toBeTruthy();
    expect(screen.getByText('Web')).toBeTruthy();
    expect(screen.getByText('React Native')).toBeTruthy();
    expect(
      screen.getAllByText(/@scalewing\/react-native/).length,
    ).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: 'Copy code' })).toHaveLength(
      catalog.length + 2,
    );

    // Labelled controls are looked for in their own section or the header:
    // jsdom walks the whole document for each labelable element's `labels`,
    // so a label query over the whole catalog costs elements × nodes.
    const fieldSection = within(sectionOf('field'));
    const habitat = fieldSection.getByLabelText('Habitat');
    expect(habitat.tagName).toBe('SELECT');
    expect(document.querySelector(`label[for="${habitat.id}"]`)).not.toBeNull();

    const disabledField = fieldSection.getByLabelText('Disabled control');
    expect(disabledField).toHaveProperty('disabled', true);

    const layoutLink = screen.getByRole('link', {
      name: 'Layout link to Button',
    });
    expect(layoutLink.tagName).toBe('A');
    expect(layoutLink.getAttribute('href')).toBe('#button');

    const enabled = screen.getByRole('button', {
      name: 'primary md enabled',
    });
    expect(enabled).toHaveProperty('disabled', false);
    expect(enabled.tagName).toBe('BUTTON');

    const disabled = screen.getByRole('button', {
      name: 'primary md disabled',
    });
    expect(disabled).toHaveProperty('disabled', true);

    const submit = screen.getByRole('button', { name: 'submit md enabled' });
    expect(submit).toHaveProperty('type', 'submit');

    const reset = screen.getByRole('button', { name: 'reset md enabled' });
    expect(reset).toHaveProperty('type', 'reset');

    const buttons = screen.getAllByRole('button');
    for (const button of buttons)
      expect(['BUTTON', 'SUMMARY']).toContain(button.tagName);
    // Every button has an accessible name, from its text, an aria-label or
    // an aria-labelledby (an icon-only button named by its tooltip).
    expect(screen.getAllByRole('button', { name: /\S/ })).toHaveLength(
      buttons.length,
    );

    for (const link of screen.getAllByRole('link')) {
      expect(link.tagName).toBe('A');
      if (
        link.closest('.sw-markdown') ||
        link.querySelector('.sw-link-external-mark')
      ) {
        // MarkdownView's sample links and external Box links leave the
        // gallery only for the reserved example.org, in a new tab without
        // an opener.
        expect(link.getAttribute('href')).toMatch(
          /^(https:\/\/example\.org\/|mailto:[^@]+@example\.org$)/,
        );
        expect(link.getAttribute('target')).toBe('_blank');
        expect(link.getAttribute('rel')).toBe('noopener noreferrer');
        continue;
      }
      expect(link.getAttribute('href')).toMatch(/^#/);
    }

    for (const control of document.querySelectorAll('input, select')) {
      const labeled =
        control.getAttribute('aria-label') !== null ||
        control.closest('label') !== null ||
        (control.id !== '' &&
          Array.from(
            document.querySelectorAll<HTMLLabelElement>('label[for]'),
          ).some((label) => label.htmlFor === control.id));
      expect(labeled).toBe(true);
    }

    const classNames = new Set(utilityClassCatalog());
    for (const name of [
      'sw-container',
      'sw-full-width',
      'sw-grow',
      'sw-wrap',
      'sw-padding-4',
      'sw-gap-3',
      'sw-badge',
      'sw-segmented',
      'sw-table',
      'sw-tabular',
      'sw-bar-chart',
      'sw-dialog',
      'sw-accordion',
      'sw-select',
      'sw-split',
      'sw-nav',
    ]) {
      expect(classNames.has(name)).toBe(true);
    }

    expect(screen.getByRole('radiogroup', { name: 'Class' })).toBeTruthy();
    expect(screen.getByRole('combobox', { name: 'Watch range' })).toBeTruthy();
    expect(screen.getByRole('table', { name: 'Example census' })).toBeTruthy();
    expect(screen.getByRole('table', { name: 'Watch list' })).toBeTruthy();
    expect(
      screen.getByRole('list', { name: 'Trait contributions' }),
    ).toBeTruthy();
    expect(document.querySelector('.sw-app-header')).not.toBeNull();
    expect(
      screen.getByRole('separator', { name: 'Resize Watch list' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('navigation', { name: 'Example workspace' }),
    ).toBeTruthy();
    expect(
      screen.getByRole('navigation', { name: 'Example habitats' }),
    ).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Palette save' })).toBeTruthy();
    expect(screen.getByRole('button', { name: 'Overlay save' })).toBeTruthy();
  }, 120_000);

  // Each of these renders the whole catalog too, so each gets the catalog
  // render's 60 s (a loaded machine took over 20 s on 2026-10-11).
  it('persists an explicit theme preference', () => {
    render(<App />);

    fireEvent.click(
      within(
        screen.getByRole('radiogroup', { name: 'Color scheme' }),
      ).getByRole('radio', { name: 'Dark' }),
    );

    expect(window.localStorage.getItem(themeStorageKey)).toBe('dark');
    expect(document.querySelector('[data-theme="dark"]')).not.toBeNull();
  }, 60_000);

  it('applies a named palette from the header control', () => {
    render(<App />);

    fireEvent.change(within(header()).getByLabelText('Palette'), {
      target: { value: 'cerulean' },
    });

    expect(window.localStorage.getItem(paletteStorageKey)).toBe('cerulean');
    expect(document.querySelector('[data-palette="cerulean"]')).not.toBeNull();
  }, 60_000);
});
