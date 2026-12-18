import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Button } from './components/Button.js';
import { ButtonLink } from './components/ButtonLink.js';
import { Field } from './components/Field.js';
import { isFilledButtonVariant } from './css/button-variants.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const css = generateStylesheet();

describe('Button size lg and variant quiet', () => {
  it('draws the lg control after the touch rule that would shrink it', () => {
    render(
      <>
        <Button onPress={() => undefined} size="lg">
          Next
        </Button>
        <ButtonLink href="#start" size="lg">
          Start
        </ButtonLink>
      </>,
    );
    expect(screen.getByRole('button').className).toContain('sw-button-lg');
    expect(screen.getByRole('link').className).toContain('sw-button-lg');
    expect(css.indexOf('.sw-button-lg {')).toBeGreaterThan(
      css.indexOf('.sw-button { min-height: var(--sw-control-md-min-height)'),
    );
    expect(utilityClassCatalog()).toContain('sw-button-lg');
  });

  it('is words alone: no fill, so it fades when disabled', () => {
    expect(isFilledButtonVariant('quiet')).toBe(false);
    expect(css).toContain(
      '.sw-button-quiet { background: transparent; border-color: transparent; color: var(--sw-color-text); }',
    );
  });
});

describe('Field variant title', () => {
  it('labels one input and marks an error on it', () => {
    render(
      <Field error="Enter a name" label="Name" variant="title">
        <input readOnly value="Harbor Sunday League" />
      </Field>,
    );
    const input = screen.getByRole('textbox', { name: 'Name' });
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(input.closest('.sw-field-title')).not.toBeNull();
    const label = screen.getByText('Name');
    expect(label.className).toContain('sw-text-eyebrow');
    expect(label.style.color).toBe('var(--sw-color-muted)');
  });

  it('refuses another control and the looks it has no room for', () => {
    expect(() =>
      render(
        <Field label="Name" variant="title">
          <textarea />
        </Field>,
      ),
    ).toThrow(TypeError);
    expect(() =>
      render(
        <Field label="Name" prefix="$" variant="title">
          <input />
        </Field>,
      ),
    ).toThrow(TypeError);
  });
});
