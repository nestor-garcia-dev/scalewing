import { typographyVariants } from '@scalewing/tokens';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Select } from './components/Select.js';
import { cssSelectClasses } from './css/css-select.js';

afterEach(() => cleanup());

const ponds = [
  {
    value: 'north',
    label: 'North pond',
    description: '40 nests',
    end: '0.86 /nest',
    badge: { label: 'Calmest', tone: 'success' },
  },
  { value: 'reed', label: 'Reed pond', end: '0.94 /nest' },
  {
    value: 'far',
    label: 'Far pond',
    description: '45 nests · Oct 2',
    end: '0.80 /nest',
    muted: true,
  },
  { value: 'new', label: 'New pond' },
] as const;

function open(value = 'reed', onChange = vi.fn()) {
  render(
    <Select label="Pond" onChange={onChange} options={ponds} value={value} />,
  );
  const trigger = screen.getByRole('combobox', { name: 'Pond' });
  fireEvent.click(trigger);
  return { onChange, trigger };
}

describe('Select options with details', () => {
  it('reads an option as its label, description, badge and figure', () => {
    const { onChange } = open();
    expect(
      screen
        .getAllByRole('option')
        .map((option) => option.textContent?.replace(/\s+/g, ' ').trim()),
    ).toEqual([
      'North pond 40 nests Calmest 0.86 /nest',
      'Reed pond 0.94 /nest',
      'Far pond 45 nests · Oct 2 0.80 /nest',
      'New pond',
    ]);
    const badge = screen.getByText('Calmest');
    expect(badge.className).toContain('sw-badge');
    // A muted option is still a choice.
    const far = screen.getByRole('option', { name: /Far pond/ });
    expect(far.querySelector('.sw-select-detail-muted')).not.toBeNull();
    expect(far.getAttribute('aria-disabled')).toBeNull();
    fireEvent.click(far);
    expect(onChange).toHaveBeenCalledWith('far');
  });

  it('shows the chosen figure after the label, and sizes for every one', () => {
    const { trigger } = open();
    expect(trigger.querySelector('.sw-select-value-text')?.textContent).toBe(
      'Reed pond 0.94 /nest',
    );
    expect(trigger.querySelector('.sw-select-value-label')?.textContent).toBe(
      'Reed pond',
    );
    expect(
      [...trigger.querySelectorAll('.sw-select-value-sizer')].map((sizer) => [
        sizer.getAttribute('data-label'),
        sizer.getAttribute('data-end'),
      ]),
    ).toEqual([
      ['North pond', '0.86 /nest'],
      ['Reed pond', '0.94 /nest'],
      ['Far pond', '0.80 /nest'],
      ['New pond', null],
    ]);
  });

  it('draws plain options as they were', () => {
    render(
      <Select
        label="Pond"
        onChange={vi.fn()}
        options={[{ value: 'a', label: 'Reed' }]}
        value="a"
      />,
    );
    fireEvent.click(screen.getByRole('combobox', { name: 'Pond' }));
    expect(screen.getByRole('option').innerHTML).toBe('Reed');
    expect(screen.getByRole('listbox').className).toBe('sw-select-list');
  });

  it('refuses a blank detail, and a muted option that does not say why', () => {
    for (const detail of [
      { description: ' ' },
      { end: '' },
      { badge: { label: ' ' } },
    ])
      expect(() =>
        render(
          <Select
            label="Pond"
            onChange={vi.fn()}
            options={[{ value: 'a', label: 'Reed', ...detail }]}
            value="a"
          />,
        ),
      ).toThrow(RangeError);
    expect(() =>
      render(
        <Select
          label="Pond"
          onChange={vi.fn()}
          options={[{ value: 'a', label: 'Reed', muted: true }]}
          value="a"
        />,
      ),
    ).toThrow(TypeError);
  });
});

describe('Select variant="quiet"', () => {
  it('drops the frame at rest only, and keeps an error on it', () => {
    const { container } = render(
      <Select
        label="Pond"
        onChange={vi.fn()}
        options={ponds}
        value="reed"
        variant="quiet"
      />,
    );
    expect(container.querySelector('.sw-select-quiet')).not.toBeNull();
    const css = cssSelectClasses();
    const quiet = css.indexOf(
      ".sw-select-quiet .sw-select-trigger:where(:disabled, :not(:hover, :focus-visible, [aria-expanded='true']))",
    );
    expect(quiet).toBeGreaterThan(-1);
    expect(
      css.indexOf('.sw-select-invalid .sw-select-trigger'),
    ).toBeGreaterThan(quiet);
  });

  it('refuses a variant it does not have', () => {
    expect(() =>
      render(
        <Select
          label="Pond"
          onChange={vi.fn()}
          options={ponds}
          value="reed"
          // @ts-expect-error an unknown variant
          variant="loud"
        />,
      ),
    ).toThrow(RangeError);
  });
});

describe('Select variant="quiet" words', () => {
  it('are the label type, value and sizer alike, at the md size', () => {
    const { fontSize, fontWeight, letterSpacing, lineHeight } =
      typographyVariants.label;
    const quiet = '.sw-select-quiet:not(.sw-select-xs)';
    expect(cssSelectClasses()).toContain(
      `${quiet} .sw-select-value-label,\n${quiet} .sw-select-value-sizer::before {\n  font-size: ${fontSize}px;\n  font-weight: ${fontWeight};\n  letter-spacing: ${letterSpacing}px;\n  line-height: ${lineHeight}px;\n}`,
    );
  });
});
