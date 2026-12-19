import { createTheme, strongActionBorder } from '@scalewing/tokens';
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Article } from './components/Article.js';
import { Button, type ButtonVariant } from './components/Button.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const css = generateStylesheet();
const classesOf = (name: string) =>
  screen.getByRole('button', { name }).className.split(' ');

describe('Button edge', () => {
  it('is the hairline unless a button asks for a clear one', () => {
    render(
      <>
        <Button onPress={() => undefined} variant="outline">
          Count
        </Button>
        {(['secondary', 'outline'] as const).map((variant) => (
          <Button
            edge="strong"
            key={variant}
            onPress={() => undefined}
            variant={variant}
          >
            {variant}
          </Button>
        ))}
      </>,
    );
    expect(classesOf('Count')).not.toContain('sw-button-edge-strong');
    for (const name of ['secondary', 'outline'])
      expect(classesOf(name)).toContain('sw-button-edge-strong');
    expect(utilityClassCatalog()).toContain('sw-button-edge-strong');
  });

  it('is drawn after the variants, whose edge it replaces', () => {
    const rule =
      '.sw-button-edge-strong { border-color: var(--sw-button-strong-border); }';
    expect(css).toContain(rule);
    for (const variant of ['secondary', 'outline'])
      expect(css.indexOf(`.sw-button-${variant} {`)).toBeLessThan(
        css.indexOf(rule),
      );
    for (const colorScheme of ['light', 'dark'] as const)
      expect(css).toContain(
        `--sw-button-strong-border: ${strongActionBorder(createTheme({ colorScheme }))};`,
      );
  });

  it('refuses a variant with no edge, and an unknown edge', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    for (const variant of [
      'primary',
      'tertiary',
      'ghost',
      'neutral',
      'quiet',
      'warning',
      'danger',
    ] as ButtonVariant[])
      expect(() =>
        render(
          <Button edge="strong" onPress={() => undefined} variant={variant}>
            Count
          </Button>,
        ),
      ).toThrow(TypeError);
    expect(() =>
      render(
        <Button edge={'thick' as 'strong'} onPress={() => undefined}>
          Count
        </Button>,
      ),
    ).toThrow(RangeError);
  });
});

describe('Article measure', () => {
  it('keeps one width for a form, and its words’ width otherwise', () => {
    render(
      <>
        <Article title="Reading" titleAs="h2" />
        <Article measure="form" title="Form" titleAs="h2" />
      </>,
    );
    const classes = (name: string) =>
      screen.getByRole('article', { name }).className.split(' ');
    expect(classes('Reading')).not.toContain('sw-article-form');
    expect(classes('Form')).toContain('sw-article-form');
    expect(css).toContain(
      '.sw-article-form { inline-size: min(100%, 34rem); }',
    );
    expect(utilityClassCatalog()).toContain('sw-article-form');
  });

  it('refuses an unknown one', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(<Article measure={'wide' as 'form'} title="Count" />),
    ).toThrow(RangeError);
  });
});
