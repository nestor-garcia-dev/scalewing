import { cleanup, render, screen } from '@testing-library/react';
import {
  buttonVariants,
  contrastRatio,
  createTheme,
  paletteIds,
  type SemanticColorKey,
} from '@scalewing/tokens';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Button, type ButtonDisabledAppearance } from './components/Button.js';
import { Inline } from './components/Inline.js';
import {
  buttonContentGap,
  buttonDisabledAppearances,
  cssButtonClasses,
  pressedRingGap,
  pressedRingWidth,
  webButtonVariants,
} from './css/css-button.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { visuallyHiddenDeclarations } from './css/css-utilities.js';
import { ThemeProvider } from './theme/ThemeProvider.js';

describe('Button', () => {
  it('renders a native button with generated variant and md size classes', () => {
    render(
      <ThemeProvider colorScheme="light">
        <Button onPress={() => undefined}>Save</Button>
      </ThemeProvider>,
    );

    const control = screen.getByRole('button', { name: 'Save' });
    expect(control.tagName).toBe('BUTTON');
    expect(control).toHaveProperty('type', 'button');
    expect(control.className).toContain('sw-button');
    expect(control.className).toContain('sw-button-primary');
    expect(control.className).toContain('sw-button-md');
  });

  it('blocks onPress when disabled and supports submit type', () => {
    const onPress = vi.fn();

    render(
      <ThemeProvider colorScheme="light">
        <Button disabled onPress={onPress} type="submit" variant="danger">
          Publish
        </Button>
      </ThemeProvider>,
    );

    const control = screen.getByRole('button', { name: 'Publish' });
    expect(control).toHaveProperty('disabled', true);
    expect(control).toHaveProperty('type', 'submit');
    expect(control.className).toContain('sw-button-danger');
    control.click();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('passes aria-pressed through to a toggle button', () => {
    render(
      <ThemeProvider colorScheme="light">
        <Button
          aria-pressed={false}
          onPress={() => undefined}
          variant="secondary"
        >
          Forest
        </Button>
      </ThemeProvider>,
    );

    const control = screen.getByRole('button', {
      name: 'Forest',
      pressed: false,
    });
    expect(control.getAttribute('aria-pressed')).toBe('false');
    expect(control.className).toContain('sw-button-secondary');
  });
});

describe('icon-to-label gap', () => {
  afterEach(cleanup);
  const css = cssButtonClasses();
  const base = css.slice(css.indexOf('.sw-button {'));
  const rule = base.slice(0, base.indexOf('}'));

  it("sets one token gap between the button's own children", () => {
    // Teisoro (services-nsf.md, final check): every glyph sat about 2 px
    // from its label, because .sw-button had no gap.
    expect(buttonContentGap).toBe('var(--sw-space-2)');
    expect(rule).toContain('display: inline-flex;');
    expect(rule).toContain('gap: var(--sw-space-2);');
  });

  it("keeps a glyph and its label as the button's direct children", () => {
    render(
      <Button onPress={() => undefined}>
        <svg aria-hidden="true" data-testid="glyph" />
        Log sighting
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Log sighting' });
    // No wrapper: the gap applies between the glyph and the text.
    expect(button.firstElementChild).toBe(screen.getByTestId('glyph'));
    expect(button.childNodes).toHaveLength(2);
  });

  it('adds no second gap to a label already wrapped in one Inline', () => {
    render(
      <Button onPress={() => undefined}>
        <Inline as="span" gap={2}>
          <svg aria-hidden="true" />
          Log sighting
        </Inline>
      </Button>,
    );
    // One flex item: the button's gap has nothing to separate.
    expect(
      screen.getByRole('button', { name: 'Log sighting' }).childNodes,
    ).toHaveLength(1);
  });

  it('keeps a visually hidden name out of the flex flow', () => {
    // CalendarButton's name is an sr-only span beside its glyph; absolutely
    // positioned, it is no flex item, so the glyph stays centred.
    expect(visuallyHiddenDeclarations).toContain('position: absolute;');
  });
});

describe('pressed ring contrast', () => {
  // The generated ring: `0 0 0 <gap>px var(--sw-color-<gap>), 0 0 0 <ring>px
  // var(--sw-color-<ring>)`, read from the stylesheet so the test follows it.
  const rule =
    /\.sw-button\[aria-pressed='true'\] \{ box-shadow: 0 0 0 (\d+)px var\(--sw-color-(\w+)\), 0 0 0 (\d+)px var\(--sw-color-(\w+)\); \}/.exec(
      cssButtonClasses(),
    );

  it('draws the ring outside the fill, past a gap', () => {
    expect(rule).not.toBeNull();
    const [, gapWidth, , ringWidth] = rule!;
    expect(Number(gapWidth)).toBeGreaterThan(0);
    expect(Number(ringWidth)).toBeGreaterThan(Number(gapWidth));
  });

  it('keeps 3:1 against the page for every variant, palette and scheme', () => {
    const gapToken = rule![2] as SemanticColorKey;
    const ringToken = rule![4] as SemanticColorKey;
    for (const palette of paletteIds) {
      for (const colorScheme of ['light', 'dark'] as const) {
        const { colors } = createTheme({ colorScheme, palette });
        for (const variant of buttonVariants) {
          // The ring touches only the gap inside it and the page outside it,
          // never the variant's fill, so each variant sees the same pair.
          const label = `${palette} ${colorScheme} ${variant}`;
          expect(
            contrastRatio(colors[ringToken], colors[gapToken]),
            label,
          ).toBeGreaterThanOrEqual(3);
          expect(
            contrastRatio(colors[ringToken], colors.background),
            label,
          ).toBeGreaterThanOrEqual(3);
        }
      }
    }
  });
});

describe('pressed toggle in forced colors', () => {
  const css = cssButtonClasses();
  const forced = css.slice(css.indexOf('@media (forced-colors: active)'));
  const block = forced.slice(0, forced.indexOf('\n}') + 2);

  it('keeps the forced button colors, so the label is never drawn in HighlightText', () => {
    // Teisoro, 1.12.0: a Highlight fill with HighlightText erased the label
    // (Chromium paints the forced backplate behind a button's text in
    // Canvas), measured at 1.00:1 on the painted pixels.
    expect(block).not.toMatch(/background|HighlightText|[{;] color:/);
    expect(css).not.toContain('forced-color-adjust');
  });

  it('marks the pressed button with a Highlight border and the same ring as outside forced colors', () => {
    expect(block).toContain(
      ".sw-button[aria-pressed='true'] { border-color: Highlight; position: relative; }",
    );
    const ring =
      /\.sw-button\[aria-pressed='true'\]::after \{ border: (\d+)px solid Highlight; border-radius: inherit; content: ''; inset: calc\(-1px - (\d+)px\); pointer-events: none; position: absolute; \}/.exec(
        block,
      );
    expect(ring).not.toBeNull();
    // The ring's outer edge is the shadow ring's (4 px past the border box,
    // across the 1 px border), 2 px wide, so it leaves the 2 px gap and the
    // pressed focus outline's extra offset still clears it.
    expect(Number(ring![2])).toBe(pressedRingWidth);
    expect(Number(ring![1])).toBe(pressedRingWidth - pressedRingGap);
    expect(css).toContain(
      `outline-offset: calc(var(--sw-focus-ring-offset) + ${pressedRingWidth}px)`,
    );
  });
});

describe('Button neutral variant and disabledAppearance', () => {
  afterEach(() => cleanup());

  it('keeps the default classes for every existing variant', () => {
    render(
      <Button onPress={() => undefined} variant="secondary">
        Cancel
      </Button>,
    );
    expect(screen.getByRole('button', { name: 'Cancel' }).className).toBe(
      'sw-button sw-button-secondary sw-button-md',
    );
  });

  it('draws a neutral button and a neutral disabled one, still disabled', () => {
    const onPress = vi.fn();
    render(
      <>
        <Button onPress={() => undefined} variant="neutral">
          Cancel
        </Button>
        <Button disabled disabledAppearance="neutral" onPress={onPress}>
          Record the audit
        </Button>
      </>,
    );
    expect(screen.getByRole('button', { name: 'Cancel' }).className).toBe(
      'sw-button sw-button-neutral sw-button-md',
    );
    const record = screen.getByRole('button', {
      name: 'Record the audit',
    }) as HTMLButtonElement;
    expect(record.className).toBe(
      'sw-button sw-button-primary sw-button-md sw-button-disabled-neutral',
    );
    expect(record.disabled).toBe(true);
    record.click();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('fails closed on an unknown disabledAppearance', () => {
    expect(() =>
      render(
        <Button
          disabledAppearance={'grey' as ButtonDisabledAppearance}
          onPress={() => undefined}
        >
          Save
        </Button>,
      ),
    ).toThrow(RangeError);
  });

  it('generates the neutral fill and the neutral disabled look', () => {
    const css = generateStylesheet();
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-button-neutral',
        'sw-button-disabled-neutral',
      ]),
    );
    expect(css).toContain(
      '.sw-button-neutral { background: color-mix(in srgb, var(--sw-color-muted) 16%, transparent); border-color: transparent; color: var(--sw-color-text); }',
    );
    expect(css)
      .toContain(`.sw-button-disabled-neutral:is(:disabled, [aria-disabled='true']):not(.sw-button-ghost, .sw-button-outline, .sw-button-quiet) {
  background: color-mix(in srgb, var(--sw-color-muted) 16%, transparent);
  border-color: transparent;
  color: color-mix(in srgb, var(--sw-color-muted) 48%, transparent);
  opacity: 1;
}`);
    expect(webButtonVariants).toContain('neutral');
    expect(buttonDisabledAppearances).toEqual(['faded', 'neutral']);
  });
});

describe('Button aria-disabled', () => {
  afterEach(() => cleanup());

  it('stays focusable and pressable, its press the consumer decides', () => {
    const onPress = vi.fn();
    render(
      <Button
        aria-disabled="true"
        disabledAppearance="neutral"
        onPress={onPress}
      >
        Count the herd
      </Button>,
    );
    const count = screen.getByRole('button', {
      name: 'Count the herd',
    }) as HTMLButtonElement;
    expect(count.disabled).toBe(false);
    expect(count.getAttribute('aria-disabled')).toBe('true');
    count.focus();
    expect(document.activeElement).toBe(count);
    count.click();
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('looks as a disabled button, neutral or faded, and greys in forced colors', () => {
    const css = cssButtonClasses();
    expect(css).toContain(`.sw-button:disabled,
.sw-button[aria-disabled='true'] {
  cursor: not-allowed;
  opacity: var(--sw-disabled-opacity);
}`);
    expect(css).toMatch(
      /@media \(forced-colors: active\) \{\n {2}\.sw-button\[aria-disabled='true'\],\n {2}\.sw-button-disabled-neutral\[aria-disabled='true'\]:not\(\.sw-button-ghost, \.sw-button-outline, \.sw-button-quiet\) \{ border-color: GrayText; color: GrayText; \}/,
    );
  });
});
