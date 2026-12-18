import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Badge } from './components/Badge.js';
import { Button } from './components/Button.js';
import { ButtonLink } from './components/ButtonLink.js';
import {
  isFilledButtonVariant,
  unfilledButtonVariants,
  webButtonVariants,
} from './css/button-variants.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const css = generateStylesheet();

describe('Button variant outline', () => {
  it('is a hairline pill with no fill and its words in the text colour', () => {
    const onPress = vi.fn();
    render(
      <Button
        aria-label="Remove Heron"
        onPress={onPress}
        size="sm"
        variant="outline"
      >
        Remove
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Remove Heron' });
    expect(button.className.split(' ')).toEqual(
      expect.arrayContaining([
        'sw-button',
        'sw-button-outline',
        'sw-button-sm',
      ]),
    );
    fireEvent.click(button);
    expect(onPress).toHaveBeenCalledOnce();
    expect(css).toContain(
      '.sw-button-outline { background: transparent; border-color: var(--sw-color-border); color: var(--sw-color-text); }',
    );
    expect(webButtonVariants).toContain('outline');
    expect(utilityClassCatalog()).toContain('sw-button-outline');
  });

  it('keeps its words on a link drawn as one, hover included', () => {
    render(
      <ButtonLink href="#heron" size="sm" variant="outline">
        Edit
      </ButtonLink>,
    );
    expect(screen.getByRole('link').className).toContain('sw-button-outline');
    expect(css).toContain(
      '[data-theme] a.sw-button-link.sw-button-outline,\n[data-theme] a.sw-button-link.sw-button-outline:hover { color: var(--sw-color-text); }',
    );
  });

  it('has no fill, so it fades when disabled and a badge inside keeps its colours', () => {
    expect(unfilledButtonVariants).toEqual(['ghost', 'outline', 'quiet']);
    expect(isFilledButtonVariant('outline')).toBe(false);
    expect(isFilledButtonVariant('neutral')).toBe(true);
    render(
      <Button
        disabled
        disabledAppearance="neutral"
        onPress={() => undefined}
        size="sm"
        variant="outline"
      >
        Correct <Badge size="sm">2</Badge>
      </Button>,
    );
    expect(css).toContain(
      ':not(.sw-button-ghost, .sw-button-outline, .sw-button-quiet) {\n  background: color-mix(in srgb, var(--sw-color-muted) 16%, transparent);',
    );
    const filled = /:is\(([^)]*)\) \.sw-badge \{/.exec(css)?.[1] ?? '';
    expect(filled).toContain('.sw-button-neutral');
    expect(filled).not.toContain('.sw-button-outline');
    expect(filled).not.toContain('.sw-button-ghost');
  });
});
