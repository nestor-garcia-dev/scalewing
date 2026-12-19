import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Field } from './components/Field.js';
import { generateStylesheet } from './css/stylesheet.js';

afterEach(() => cleanup());

const classOf = (name: string) =>
  screen
    .getByRole('textbox', { name })
    .closest('.sw-field')!
    .className.split(' ')
    .filter((name) => name.startsWith('sw-field'));

describe('Field warning', () => {
  it('marks a value that is still taken, and never calls it invalid', () => {
    render(
      <Field
        description="10 times the last, 40 kg"
        descriptionTone="warning"
        label="Sack"
        suffix="kg"
        variant="quiet"
        warning
      >
        <input defaultValue="400" />
      </Field>,
    );
    const input = screen.getByRole('textbox', {
      description: '10 times the last, 40 kg',
    });
    expect(input.closest('.sw-field-warning')).not.toBeNull();
    expect(input.getAttribute('aria-invalid')).not.toBe('true');
  });

  it('gives way to invalid and error, and wins over changed', () => {
    render(
      <>
        <Field invalid label="Nests" warning>
          <input />
        </Field>
        <Field error="Say how many." label="Eggs" warning>
          <input />
        </Field>
        <Field changed label="Rings" warning>
          <input />
        </Field>
      </>,
    );
    for (const name of ['Nests', 'Eggs'])
      expect(classOf(name)).toEqual(['sw-field', 'sw-field-invalid']);
    expect(classOf('Rings')).toEqual(['sw-field', 'sw-field-warning']);
  });

  it('is for a field that takes a value in a box', () => {
    for (const variant of ['read-only', 'title'] as const)
      expect(() =>
        render(
          <Field label="Nests" variant={variant} warning>
            <input readOnly={variant === 'read-only'} />
          </Field>,
        ),
      ).toThrow(TypeError);
    expect(() =>
      render(
        <Field label="Nests" warning={false}>
          <span>not a control</span>
        </Field>,
      ),
    ).toThrow(TypeError);
  });

  it('draws as a changed one does, in the warning colour, after the quiet rest', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '.sw-field-warning .sw-field-adorned {\n  border-color: var(--sw-color-warning);\n  box-shadow: inset 0 0 0 1px var(--sw-color-warning);\n}',
    );
    expect(
      css.indexOf('.sw-field-warning .sw-field-adorned {'),
    ).toBeGreaterThan(css.indexOf('.sw-field-quiet:where('));
    expect(css).toContain(
      '.sw-field-warning .sw-field-adorned { border-color: Mark;',
    );
  });

  it('keeps a focus ring inside the control in a table, whose edge would cut it', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '[data-theme] .sw-table :is(.sw-field > :is(input, select, textarea), input.sw-stepper-input):focus-visible,',
    );
    expect(css).toContain(
      '.sw-table :is(.sw-field-adorned, .sw-stepper-count):focus-within {\n  outline-offset: calc(-1 * var(--sw-focus-ring-width));\n}',
    );
  });

  it("keeps a pressed button's ring inside it in a table too", () => {
    const css = generateStylesheet();
    const ring =
      ":where(.sw-table) .sw-button[aria-pressed='true'] { box-shadow: inset 0 0 0 2px var(--sw-color-accent); }";
    expect(css).toContain(ring);
    // Of the weight of the ring it replaces, so it has to follow it.
    expect(css.indexOf(ring)).toBeGreaterThan(
      css.indexOf("\n.sw-button[aria-pressed='true'] {"),
    );
    expect(css).toContain(
      ":where(.sw-table) .sw-button[aria-pressed='true']::after { inset: -1px; }",
    );
  });
});
