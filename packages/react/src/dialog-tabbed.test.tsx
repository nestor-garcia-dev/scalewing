import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';

import { Button } from './components/Button.js';
import { Dialog } from './components/Dialog.js';
import { TabPanel, Tabs } from './components/Tabs.js';
import { Text } from './components/Text.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function showModal() {
    this.setAttribute('open', '');
  };
  HTMLDialogElement.prototype.close = function close() {
    this.removeAttribute('open');
    this.dispatchEvent(new Event('close'));
  };
});

afterEach(() => cleanup());

const css = generateStylesheet();

const sections = [
  { id: 'nest', label: 'Nest' },
  { id: 'counts', label: 'Counts' },
];

function TabbedSheet(extra: Partial<Parameters<typeof Dialog>[0]>) {
  const [tab, setTab] = useState('nest');
  return (
    <Dialog
      appearance="banded"
      fillHeight
      footer={<Button onPress={() => undefined}>Save</Button>}
      onClose={() => undefined}
      open
      placement="top"
      size="lg"
      tabs={
        <Tabs
          aria-label="Heron sections"
          id="heron"
          items={sections}
          onChange={setTab}
          value={tab}
        />
      }
      title="Grey heron"
      {...extra}
    >
      <TabPanel id="nest" tabsId="heron" value={tab}>
        <Text>Reed bed, north bank.</Text>
      </TabPanel>
      <TabPanel id="counts" tabsId="heron" value={tab}>
        <Text>Twelve this week.</Text>
      </TabPanel>
    </Dialog>
  );
}

describe('Dialog tabs', () => {
  it('draws the tabs under the title and the content in a body of its own, before the footer', () => {
    render(<TabbedSheet />);
    const dialog = screen.getByRole('dialog', { name: 'Grey heron' });
    expect(dialog.className).toContain('sw-dialog-tabbed');
    expect(dialog.className).toContain('sw-dialog-fill-height');
    expect(dialog.className).toContain('sw-dialog-top');
    const stack = dialog.firstElementChild as HTMLElement;
    const parts = [...stack.children].map((part) => part.className);
    expect(parts).toEqual([
      'sw-dialog-header',
      'sw-dialog-tabs',
      'sw-dialog-body',
      'sw-dialog-footer',
    ]);
    const tabs = stack.querySelector('.sw-dialog-tabs') as HTMLElement;
    expect(tabs.querySelector('[role="tablist"]')).toBeTruthy();
    const body = stack.querySelector('.sw-dialog-body') as HTMLElement;
    expect(body.textContent).toContain('Reed bed, north bank.');
  });

  it('switches what the body shows from its tabs', () => {
    render(<TabbedSheet />);
    fireEvent.click(screen.getByRole('tab', { name: 'Counts' }));
    expect(screen.getByRole('tabpanel', { name: 'Counts' }).textContent).toBe(
      'Twelve this week.',
    );
  });

  it('keeps its markup without tabs, and fills its height only when asked', () => {
    render(
      <Dialog onClose={() => undefined} open tabs={false} title="Confirm">
        <Text>Leave the hide?</Text>
      </Dialog>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Confirm' });
    expect(dialog.className).not.toContain('sw-dialog-tabbed');
    expect(dialog.className).not.toContain('sw-dialog-fill-height');
    expect(dialog.querySelector('.sw-dialog-body')).toBeNull();
    expect(dialog.querySelector('.sw-dialog-tabs')).toBeNull();
  });
});

describe('Dialog scrollKey', () => {
  it('scrolls the body back to its top when what it shows changes', () => {
    const sheet = (key: string) => (
      <Dialog
        onClose={() => undefined}
        open
        scrollKey={key}
        tabs={<span>Tabs</span>}
        title="Grey heron"
      >
        <Text>{key}</Text>
      </Dialog>
    );
    const { rerender } = render(sheet('nest'));
    const body = document.querySelector('.sw-dialog-body') as HTMLElement;
    body.scrollTop = 120;
    rerender(sheet('nest'));
    expect(body.scrollTop).toBe(120);
    rerender(sheet('counts'));
    expect(body.scrollTop).toBe(0);
  });
});

describe('Dialog tabs CSS', () => {
  it('scrolls only the body while the title, tabs and footer stay', () => {
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-dialog-tabbed',
        'sw-dialog-tabs',
        'sw-dialog-body',
        'sw-dialog-fill-height',
      ]),
    );
    expect(css).toContain(
      '.sw-dialog.sw-dialog-tabbed[open] {\n  display: flex;\n  flex-direction: column;\n  overflow: hidden;\n}',
    );
    expect(css).toContain(
      '.sw-dialog.sw-dialog-tabbed > .sw-stack {\n  flex: 1 1 auto;\n  min-height: 0;\n}',
    );
    expect(css).toContain(
      '.sw-dialog.sw-dialog-tabbed > .sw-stack > * { flex: none; }',
    );
    expect(css).toContain(
      '.sw-dialog.sw-dialog-tabbed > .sw-stack > .sw-dialog-body {\n  flex: 1 1 auto;',
    );
    // A closed dialog keeps the user agent's display: none.
    expect(css).not.toMatch(/\.sw-dialog-tabbed \{[^}]*display/);
    expect(css).not.toMatch(/\.sw-dialog-fill-height \{[^}]*display/);
  });

  it('outranks its siblings, the fill height and the side panel by selector, not by order', () => {
    const body = document.createElement('div');
    const dialog = document.createElement('dialog');
    dialog.className =
      'sw-dialog sw-dialog-tabbed sw-dialog-fill-height sw-dialog-end';
    const stack = document.createElement('div');
    stack.className = 'sw-stack';
    const part = document.createElement('div');
    part.className = 'sw-dialog-body';
    stack.append(part);
    dialog.append(stack);
    body.append(dialog);
    const specificity = (selector: string) =>
      (selector.match(/\.[\w-]+|\[[^\]]+\]/g) ?? []).length;
    // Class and attribute counts: the body's rule beats the siblings' rule,
    // and the tabbed Stack's beats the fill height's and the side panel's.
    expect(
      specificity('.sw-dialog.sw-dialog-tabbed > .sw-stack > .sw-dialog-body'),
    ).toBeGreaterThan(
      specificity('.sw-dialog.sw-dialog-tabbed > .sw-stack > *'),
    );
    expect(
      specificity('.sw-dialog.sw-dialog-tabbed > .sw-stack'),
    ).toBeGreaterThan(specificity('.sw-dialog-fill-height > .sw-stack'));
    expect(
      specificity('.sw-dialog.sw-dialog-tabbed > .sw-stack'),
    ).toBeGreaterThan(specificity('.sw-dialog-end > .sw-stack'));
    expect(
      part.matches('.sw-dialog.sw-dialog-tabbed > .sw-stack > .sw-dialog-body'),
    ).toBe(true);
  });

  it("bleeds a bottom sheet's body as far as the sheet's safe-area padding", () => {
    expect(css).toContain(
      '.sw-dialog-sheet-below-md.sw-dialog.sw-dialog-tabbed > .sw-stack > .sw-dialog-body {\n    margin-left: calc(-1 * max(var(--sw-space-5), env(safe-area-inset-left, 0px)));',
    );
  });

  it('lays a fill-height dialog out as a column, its footer on the bottom edge', () => {
    expect(css).toContain('.sw-dialog-fill-height { height: 100%; }');
    expect(css).toContain(
      '.sw-dialog-fill-height[open] {\n  display: flex;\n  flex-direction: column;\n}',
    );
    expect(css).toContain(
      '.sw-dialog-fill-height > .sw-stack { flex: 1 0 auto; }',
    );
    expect(css).toContain(
      '.sw-dialog-fill-height > .sw-stack > .sw-dialog-footer { margin-top: auto; }',
    );
  });
});
