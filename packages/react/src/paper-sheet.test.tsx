import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { LabelSheet, PaperPage, PaperSheet, ShelfLabel } from './index.js';
import { letterPaper } from './css/label-geometry.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('PaperSheet', () => {
  it('stands its pages on the sheets’ stage, each a Letter page with a head, a body and a foot', () => {
    render(
      <PaperSheet aria-label="Ringing log">
        <PaperPage
          foot="Printed by the ringing group"
          footEnd="Page 1 of 2"
          head={<h2>Ringing log</h2>}
        >
          <p>Grey heron</p>
        </PaperPage>
        <PaperPage footEnd="Page 2 of 2">
          <p>Avocet</p>
        </PaperPage>
      </PaperSheet>,
    );
    const sheet = screen.getByRole('group', { name: 'Ringing log' });
    expect(sheet.className).toBe('sw-label-sheet');
    const pages = sheet.children;
    expect(pages).toHaveLength(2);
    expect(pages[0]!.className).toBe('sw-label-sheet-page sw-paper-page');
    expect([...pages[0]!.children].map(({ className }) => className)).toEqual([
      'sw-paper-page-head',
      'sw-paper-page-body',
      'sw-paper-page-foot',
    ]);
    expect(
      [...pages[0]!.lastElementChild!.children].map(
        ({ textContent }) => textContent,
      ),
    ).toEqual(['Printed by the ringing group', 'Page 1 of 2']);
    // No head: no box; a foot's end alone keeps to the line's end.
    expect([...pages[1]!.children].map(({ className }) => className)).toEqual([
      'sw-paper-page-body',
      'sw-paper-page-foot',
    ]);
    expect(
      [...pages[1]!.lastElementChild!.children].map(
        ({ textContent }) => textContent,
      ),
    ).toEqual(['', 'Page 2 of 2']);
    // Not printed alone unless asked.
    expect(document.querySelector('.sw-label-print')).toBeNull();
  });

  it('draws no foot for a page given none', () => {
    render(
      <PaperSheet aria-label="Ringing log">
        <PaperPage>
          <p>Grey heron</p>
        </PaperPage>
      </PaperSheet>,
    );
    expect(document.querySelector('.sw-paper-page-foot')).toBeNull();
  });

  it('prints alone as a label sheet does: a copy at the end of body, gone with it', () => {
    render(
      <>
        <PaperSheet aria-label="Ringing log" printOnly>
          <PaperPage footEnd="Page 1 of 1">
            <p>Grey heron</p>
          </PaperPage>
        </PaperSheet>
        <LabelSheet aria-label="Shelf tags" printOnly>
          <ShelfLabel name="Tag" price={{ currency: '$', amount: '1.00' }} />
        </LabelSheet>
      </>,
    );
    const copies = document.querySelectorAll('body > .sw-label-print');
    expect(copies).toHaveLength(2);
    expect(copies[0]!.getAttribute('aria-hidden')).toBe('true');
    expect(copies[0]!.getAttribute('data-theme')).toBe('light');
    expect(copies[0]!.querySelector('.sw-paper-page')?.textContent).toBe(
      'Grey heronPage 1 of 1',
    );
    cleanup();
    expect(document.querySelector('.sw-label-print')).toBeNull();
  });

  it('opens fragments and leaves out a page a condition left out, as a label sheet does', () => {
    const more = false as boolean;
    render(
      <PaperSheet aria-label="Ringing log">
        <>
          <PaperPage footEnd="Page 1 of 2">
            <p>Grey heron</p>
          </PaperPage>
          <>
            <PaperPage footEnd="Page 2 of 2">
              <p>Avocet</p>
            </PaperPage>
          </>
        </>
        {more && <PaperPage>Kingfisher</PaperPage>}
        {null}
      </PaperSheet>,
    );
    expect(
      screen.getByRole('group', { name: 'Ringing log' }).children,
    ).toHaveLength(2);
  });

  it('refuses anything but pages', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <PaperSheet aria-label="Ringing log">
          <p>Grey heron</p>
        </PaperSheet>,
      ),
    ).toThrow('A PaperSheet holds PaperPage pages');
    expect(() =>
      render(<PaperSheet aria-label="Ringing log">Grey heron</PaperSheet>),
    ).toThrow(TypeError);
  });

  it('generates the page’s margin, its column and a foot at the bottom margin', () => {
    const css = generateStylesheet();
    expect(letterPaper.margin).toBe(0.5);
    expect(css).toContain(
      '.sw-label-sheet-page.sw-paper-page {\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: var(--sw-space-4);\n  padding: 0.5in;\n}',
    );
    expect(css).toContain(
      '.sw-paper-page-body {\n  flex: 1 1 auto;\n  min-height: 0;\n  overflow: hidden;\n}',
    );
    // Printed, the foot is the text colour: a muted grey is faint on paper.
    expect(css).toContain(
      '.sw-label-print .sw-paper-page-foot { color: var(--sw-color-text); }',
    );
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-paper-page',
        'sw-paper-page-head',
        'sw-paper-page-body',
        'sw-paper-page-foot',
      ]),
    );
  });
});
