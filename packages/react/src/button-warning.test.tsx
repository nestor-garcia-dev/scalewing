import { contrastRatio } from '@scalewing/tokens';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Button } from './components/Button.js';
import { ButtonLink } from './components/ButtonLink.js';
import { webButtonVariants } from './css/css-button.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { toneInkTextShare, toneTintShare } from './css/tone-tint.js';
import { forEveryTheme, tintOver } from './every-theme.test-support.js';

afterEach(() => cleanup());

const css = generateStylesheet();
const fill =
  'color-mix(in srgb, var(--sw-color-warning) 10%, var(--sw-color-surface))';
const ink =
  'color-mix(in srgb, var(--sw-color-warning) 70%, var(--sw-color-text))';

describe('Button variant warning', () => {
  it('is a button on the warning tint with its words in the warning ink', () => {
    const onPress = vi.fn();
    render(
      <Button onPress={onPress} size="sm" variant="warning">
        3 counts waiting
      </Button>,
    );
    const button = screen.getByRole('button', { name: '3 counts waiting' });
    expect(button.className.split(' ')).toEqual(
      expect.arrayContaining([
        'sw-button',
        'sw-button-warning',
        'sw-button-sm',
      ]),
    );
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledOnce();
    expect(css).toContain(
      `.sw-button-warning { background: ${fill}; border-color: transparent; color: ${ink}; }`,
    );
    expect(webButtonVariants).toContain('warning');
    expect(utilityClassCatalog()).toContain('sw-button-warning');
  });

  it('keeps its words on a link drawn as one, hover included', () => {
    render(
      <ButtonLink href="#waiting" variant="warning">
        3 counts waiting
      </ButtonLink>,
    );
    expect(screen.getByRole('link').className).toContain('sw-button-warning');
    expect(css).toContain(
      `[data-theme] a.sw-button-link.sw-button-warning,\n[data-theme] a.sw-button-link.sw-button-warning:hover { color: ${ink}; }`,
    );
  });

  it('keeps its words at 4.5:1 on its fill in every theme', () => {
    forEveryTheme((colors, label) => {
      const tint = tintOver(colors.warning, toneTintShare, colors.surface);
      const words = tintOver(colors.warning, 1 - toneInkTextShare, colors.text);
      expect(contrastRatio(words, tint), label).toBeGreaterThanOrEqual(4.5);
    });
  });
});
