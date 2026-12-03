import { cleanup, render, screen } from '@testing-library/react';
import { contrastRatio } from '@scalewing/tokens';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { forEveryTheme } from './every-theme.test-support.js';
import { Button, KeyCap } from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('KeyCap', () => {
  it('is a kbd read as its words', () => {
    render(<KeyCap className="extra">F2</KeyCap>);
    const cap = screen.getByText('F2');
    expect(cap.tagName).toBe('KBD');
    expect(cap.className).toBe('sw-key-cap extra');
    expect(utilityClassCatalog()).toContain('sw-key-cap');
  });

  it('reads 4.5:1 in the muted colour on the surface in every theme', () => {
    forEveryTheme((colors, label) => {
      expect(
        contrastRatio(colors.muted, colors.surface),
        label,
      ).toBeGreaterThanOrEqual(4.5);
    });
  });
});

describe('Button keyHint', () => {
  it('draws the key after the words, keeps the name and announces the key', () => {
    render(
      <Button keyHint="F2" onPress={() => undefined}>
        Find item
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Find item' });
    expect(button.getAttribute('aria-keyshortcuts')).toBe('F2');
    const cap = button.lastElementChild!;
    expect(cap.textContent).toBe('F2');
    expect(cap.getAttribute('aria-hidden')).toBe('true');
  });

  it('takes the key as assistive technology names it when the printed word differs', () => {
    render(
      <Button
        aria-keyshortcuts="Delete"
        keyHint="Supr"
        onPress={() => undefined}
      >
        Quitar
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Quitar' });
    expect(button.getAttribute('aria-keyshortcuts')).toBe('Delete');
    expect(button.textContent).toBe('QuitarSupr');
  });

  it('adds nothing without one, and refuses a blank one', () => {
    render(<Button onPress={() => undefined}>Save</Button>);
    const button = screen.getByRole('button', { name: 'Save' });
    expect(button.hasAttribute('aria-keyshortcuts')).toBe(false);
    expect(button.innerHTML).toBe('Save');
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <Button keyHint=" " onPress={() => undefined}>
          Save
        </Button>,
      ),
    ).toThrow(new RangeError('Button keyHint is nonempty when given'));
  });

  it("takes the button's colour, a key on the surface on the quiet grey, and system colours", () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '.sw-button .sw-key-cap {\n  border-color: color-mix(in srgb, currentColor 60%, transparent);\n  color: inherit;',
    );
    expect(css).toContain(
      ".sw-button-neutral:not(:disabled, [aria-disabled='true']) .sw-key-cap {\n  background: var(--sw-color-surface);",
    );
    expect(css).toContain(
      ".sw-button:is(:disabled, [aria-disabled='true']) .sw-key-cap { border-color: GrayText; color: GrayText; }",
    );
  });
});
