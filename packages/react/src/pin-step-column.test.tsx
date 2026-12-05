import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { PinStep } from './components/PinStep.js';
import { cssPinFieldClasses } from './css/css-pin-field.js';
import { cssPinStepClasses } from './css/css-pin-step.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

describe('PinField dots', () => {
  it('stand in the middle of the frame, with the pad or without', () => {
    const css = cssPinFieldClasses();
    expect(css).toMatch(
      /\.sw-pin-field-entry \{[^}]*display: flex;[^}]*justify-content: center;/,
    );
    // One rule centres them: the pad's own no longer repeats it.
    expect(css.split('justify-content: center;')).toHaveLength(3);
  });
});

describe('PinStep column', () => {
  it('is one column the pad’s width, centred, so Back and the heading start on the pad’s edge', () => {
    render(
      <PinStep
        back={{ label: 'Back', onPress: () => undefined }}
        eyebrow="Amara K."
        heading="Enter your hide code"
        label="Hide code"
        labelVisuallyHidden
        onChange={() => undefined}
        value=""
      />,
    );
    const step = screen
      .getByRole('button', { name: 'Back' })
      .closest('.sw-pin-step')!;
    expect(step.contains(screen.getByRole('heading'))).toBe(true);
    expect(step.querySelector('.sw-pin-field-with-pad')).not.toBeNull();
    const width = 'calc(10 * var(--sw-space-6))';
    expect(cssPinStepClasses()).toBe(
      `.sw-pin-step {\n  margin-inline: auto;\n  max-inline-size: ${width};\n  width: 100%;\n}`,
    );
    // The pad's own column is the same width.
    expect(cssPinFieldClasses()).toMatch(
      new RegExp(
        `\\.sw-pin-field-with-pad \\{[^}]*max-inline-size: ${width.replace(/[()*]/g, '\\$&')};`,
      ),
    );
    expect(generateStylesheet()).toContain(cssPinStepClasses());
    expect(utilityClassCatalog()).toContain('sw-pin-step');
  });
});
