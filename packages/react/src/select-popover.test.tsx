import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Select, type SelectWidth } from './components/Select.js';
import { generateStylesheet } from './css/stylesheet.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

const originalShowPopover = HTMLElement.prototype.showPopover;
const originalHidePopover = HTMLElement.prototype.hidePopover;
const originalMatches = HTMLElement.prototype.matches;
const originalRect = HTMLElement.prototype.getBoundingClientRect;
const offsetWidth = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'offsetWidth',
);
const offsetHeight = Object.getOwnPropertyDescriptor(
  HTMLElement.prototype,
  'offsetHeight',
);

afterEach(() => {
  cleanup();
  HTMLElement.prototype.showPopover = originalShowPopover;
  HTMLElement.prototype.hidePopover = originalHidePopover;
  HTMLElement.prototype.matches = originalMatches;
  HTMLElement.prototype.getBoundingClientRect = originalRect;
  if (offsetWidth)
    Object.defineProperty(HTMLElement.prototype, 'offsetWidth', offsetWidth);
  if (offsetHeight)
    Object.defineProperty(HTMLElement.prototype, 'offsetHeight', offsetHeight);
  Reflect.deleteProperty(document.documentElement, 'clientWidth');
  Reflect.deleteProperty(document.documentElement, 'clientHeight');
});

const habitats = [
  { value: 'forest', label: 'Forest' },
  { value: 'savanna', label: 'Savanna' },
  { value: 'ocean', label: 'Ocean' },
] as const;

/** The popover API as a browser has it, which jsdom lacks. */
function stubPopoverApi() {
  HTMLElement.prototype.showPopover = function showPopover() {
    this.setAttribute('data-popover-open', '');
  };
  HTMLElement.prototype.hidePopover = function hidePopover() {
    this.removeAttribute('data-popover-open');
  };
  HTMLElement.prototype.matches = function matches(selector: string) {
    if (selector === ':popover-open')
      return this.hasAttribute('data-popover-open');
    return originalMatches.call(this, selector);
  };
}

/**
 * A 390 x 844 phone with the trigger at the end of a table row: the
 * trigger's box, and the list's and trigger's sizes.
 */
function stubPhoneLayout() {
  Object.defineProperty(document.documentElement, 'clientWidth', {
    configurable: true,
    get: () => 390,
  });
  Object.defineProperty(document.documentElement, 'clientHeight', {
    configurable: true,
    get: () => 844,
  });
  HTMLElement.prototype.getBoundingClientRect = function rect() {
    return this.classList.contains('sw-select-trigger')
      ? DOMRect.fromRect({ x: 250, y: 400, width: 124, height: 44 })
      : originalRect.call(this);
  };
  const size = (element: HTMLElement, list: number, trigger: number) =>
    element.getAttribute('role') === 'listbox'
      ? list
      : element.classList.contains('sw-select-trigger')
        ? trigger
        : 0;
  Object.defineProperty(HTMLElement.prototype, 'offsetWidth', {
    configurable: true,
    get(this: HTMLElement) {
      return size(this, 180, 124);
    },
  });
  Object.defineProperty(HTMLElement.prototype, 'offsetHeight', {
    configurable: true,
    get(this: HTMLElement) {
      return size(this, 120, 44);
    },
  });
}

function renderSelect(width: SelectWidth = 'content', onChange = vi.fn()) {
  render(
    <ThemeProvider colorScheme="light">
      <p>Outside</p>
      <Select
        label="Watch range"
        onChange={onChange}
        options={habitats}
        value="forest"
        width={width}
      />
    </ThemeProvider>,
  );
  return screen.getByRole('combobox', { name: 'Watch range' });
}

describe('Select on the popover layer', () => {
  it('opens its list on the top layer and closes it with the list', () => {
    stubPopoverApi();
    const trigger = renderSelect();
    fireEvent.click(trigger);
    // jsdom's own :popover-open does not see the stub, so it reads as hidden.
    const list = screen.getByRole('listbox', { hidden: true });
    expect(list.getAttribute('popover')).toBe('manual');
    expect(list.hasAttribute('data-popover-open')).toBe(true);
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(list.hasAttribute('data-popover-open')).toBe(false);
    expect(screen.queryByRole('listbox', { hidden: true })).toBeNull();
  });

  it('opens below the trigger, lined up with its end where the start would run past the viewport', () => {
    stubPhoneLayout();
    fireEvent.click(renderSelect());
    const list = screen.getByRole('listbox');
    // 374 - 180: the start (250) would run 180 px past 382 (390 - 8).
    expect(list.style.left).toBe('194px');
    // 400 + 44 + 4 (space-1).
    expect(list.style.top).toBe('448px');
    // At least as wide as its trigger.
    expect(list.style.getPropertyValue('--sw-select-trigger-width')).toBe(
      '124px',
    );
  });

  it('closes on a press outside the Select, and not on its trigger or list', () => {
    const onChange = vi.fn();
    const trigger = renderSelect('content', onChange);
    fireEvent.click(trigger);
    fireEvent.pointerDown(trigger);
    fireEvent.pointerDown(screen.getByRole('option', { name: 'Ocean' }));
    expect(screen.getByRole('listbox')).toBeTruthy();
    fireEvent.pointerDown(screen.getByText('Outside'));
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it('sizes the fixed list from the trigger, never past the viewport', () => {
    const css = generateStylesheet();
    const cap = 'calc(100% - var(--sw-space-2) - var(--sw-space-2))';
    const list = css.slice(css.indexOf('.sw-select-list {'));
    const rule = list.slice(0, list.indexOf('}'));
    expect(rule).toContain('position: fixed;');
    expect(rule).toContain('inset: auto;');
    expect(rule).toContain('margin: 0;');
    expect(rule).toContain('text-align: start;');
    expect(rule).toContain(
      `min-width: min(var(--sw-select-trigger-width, 0px), ${cap});`,
    );
    expect(rule).toContain(
      `max-width: min(max(var(--sw-dialog-max), var(--sw-select-trigger-width, 0px)), ${cap});`,
    );
    expect(rule).toContain(`max-height: min(var(--sw-select-max), ${cap});`);
    expect(css).toContain(
      `.sw-select-full .sw-select-list {\n  width: min(var(--sw-select-trigger-width), ${cap});\n}`,
    );
  });
});
