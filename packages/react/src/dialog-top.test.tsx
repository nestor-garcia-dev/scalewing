import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';

import { Button } from './components/Button.js';
import { Dialog } from './components/Dialog.js';
import { Text } from './components/Text.js';
import { cssDialogTopClasses } from './css/css-dialog-top.js';
import { cssWorkstationFrameClasses } from './css/css-workstation-frame.js';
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

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const css = generateStylesheet();

function sheet(extra: Partial<Parameters<typeof Dialog>[0]> = {}) {
  return (
    <Dialog
      footer={
        <>
          <Button onPress={() => undefined} variant="secondary">
            Cancel
          </Button>
          <Button onPress={() => undefined}>Record</Button>
        </>
      }
      onClose={() => undefined}
      open
      title="Record a count"
      {...extra}
    >
      <Text>Count the herons.</Text>
    </Dialog>
  );
}

describe('Dialog placement top', () => {
  it('adds the top class beside the size and the sheet, and only for top', () => {
    render(
      <>
        {sheet({ placement: 'top', sheetBelow: 'md', size: 'lg' })}
        {sheet({ title: 'Confirm' })}
      </>,
    );
    expect(
      screen.getByRole('dialog', { name: 'Record a count' }).className,
    ).toContain(
      'sw-dialog sw-dialog-lg sw-dialog-sheet-below-md sw-dialog-top',
    );
    expect(
      screen.getByRole('dialog', { name: 'Confirm' }).className,
    ).not.toContain('sw-dialog-top');
    expect(utilityClassCatalog()).toContain('sw-dialog-top');
  });

  it('anchors a fixed step under the top edge at one width, from md up only', () => {
    const top = cssDialogTopClasses();
    expect(
      top.startsWith('@media (min-width: 48rem) {\n  .sw-dialog-top {'),
    ).toBe(true);
    expect(top).toContain('margin-block: var(--sw-space-8) auto;');
    expect(top).toContain(
      'max-height: min(100vh - var(--sw-space-8) - var(--sw-space-5), 100dvh - var(--sw-space-8) - var(--sw-space-5));',
    );
    expect(top).toContain(
      '.sw-dialog-top.sw-dialog-lg { --sw-dialog-top-max: var(--sw-dialog-max-lg); }',
    );
    expect(top).toContain(
      '.sw-dialog-top.sw-dialog-xl { --sw-dialog-top-max: var(--sw-dialog-max-xl); }',
    );
    // No rule outside the breakpoint: below it the dialog is centred or a sheet.
    expect(top.trimEnd().endsWith('}\n}')).toBe(true);
    // After the size rules, whose width cap it replaces at equal specificity.
    expect(css.indexOf('.sw-dialog-top {')).toBeGreaterThan(
      css.indexOf('.sw-dialog-xl {'),
    );
  });

  it('steps past a workstation side column, and past nothing without one', () => {
    const top = cssDialogTopClasses();
    expect(top).toContain(
      'inset-inline-end: var(--sw-workstation-side-inset, 0px);',
    );
    expect(top).toContain(
      'max-width: min(var(--sw-dialog-top-max), calc(100vw - var(--sw-workstation-side-inset, 0px) - var(--sw-space-8)));',
    );
    // The document states the side's width only while a frame has one and is two columns.
    const frame = cssWorkstationFrameClasses();
    const whole = frame.slice(frame.indexOf('@media screen and'));
    expect(whole).toContain(
      ':root:has(.sw-workstation-side) {\n    --sw-workstation-side-inset: min(25rem, 44vw);\n  }',
    );
    expect(frame.split('--sw-workstation-side-inset')).toHaveLength(2);
    expect(frame).toContain('width: min(25rem, 44%);');
  });

  it('fails closed on an unknown placement', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() => render(sheet({ placement: 'bottom' as never }))).toThrow(
      new RangeError('Unknown Dialog placement: bottom'),
    );
  });
});

describe('Dialog footerStart', () => {
  it('puts one more action first in the footer, before the figure and the actions', () => {
    render(
      sheet({
        footerStart: (
          <Button onPress={() => undefined} variant="ghost">
            Skip
          </Button>
        ),
        status: 'Two tries left',
        summary: { label: 'Counted', value: '9' },
      }),
    );
    const footer = document.querySelector('.sw-dialog-footer')!;
    const [start, status, actions] = [...footer.children];
    expect(start?.className).toBe('sw-dialog-footer-start');
    expect(start?.textContent).toBe('Skip');
    expect(status?.getAttribute('role')).toBe('status');
    expect(status?.textContent).toBe('Counted 9Two tries left');
    expect(actions?.className).toBe('sw-dialog-footer-actions');
    // Read and tabbed in the order drawn.
    expect(
      [...footer.querySelectorAll('button')].map(
        (button) => button.textContent,
      ),
    ).toEqual(['Skip', 'Cancel', 'Record']);
  });

  it('makes a footer on its own, and nothing when empty', () => {
    render(
      <>
        {sheet({
          footer: undefined,
          footerStart: <Button onPress={() => undefined}>Skip</Button>,
        })}
        {sheet({ footer: undefined, footerStart: false, title: 'Bare' })}
      </>,
    );
    const first = screen.getByRole('dialog', { name: 'Record a count' });
    expect(first.querySelector('.sw-dialog-footer-start')).not.toBeNull();
    expect(first.querySelector('.sw-dialog-footer-actions')).toBeNull();
    expect(
      screen
        .getByRole('dialog', { name: 'Bare' })
        .querySelector('.sw-dialog-footer'),
    ).toBeNull();
  });

  it('stands every part of the footer on one baseline', () => {
    expect(css).toContain('.sw-dialog-footer {\n  align-items: baseline;');
    expect(css).toContain(
      '.sw-dialog-footer-start {\n  display: flex;\n  flex: 0 1 auto;\n  flex-wrap: wrap;\n  gap: var(--sw-space-2);\n}',
    );
    expect(css).toContain(
      '.sw-dialog-footer-status {\n  align-items: baseline;',
    );
    expect(utilityClassCatalog()).toContain('sw-dialog-footer-start');
  });
});
