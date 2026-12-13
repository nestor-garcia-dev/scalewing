import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Step, Steps } from './components/Steps.js';
import {
  stepShowsCheck,
  stepStatusWord,
  defaultStepsLabels,
} from './components/steps/step-status.js';
import { completeMarker } from './css/css-steps.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(cleanup);

function flow(complete: boolean) {
  return (
    <Steps complete={complete} labels={{ done: 'Listo' }}>
      <Step status="done" title="The file" />
      <Step status="done" title="Check" />
      <Step status="current" title="Imported">
        <p>212 nests imported.</p>
      </Step>
    </Steps>
  );
}

function markers(): string[] {
  return [...document.querySelectorAll('.sw-steps-marker')].map(
    (marker) => marker.textContent ?? '',
  );
}

describe('Steps complete', () => {
  it('draws the finished last step with the check, still open on its outcome', () => {
    render(flow(true));
    const list = document.querySelector('ol');
    expect(list?.className).toBe('sw-steps sw-steps-complete');
    // Every marker is a check: none shows a number.
    expect(markers()).toEqual(['', '', '']);
    expect(screen.getByText('212 nests imported.')).toBeTruthy();
    // Its status word is read after its title, as a done step's.
    const heading = screen.getByRole('heading', { name: 'Imported, Listo' });
    expect(heading.querySelector('.sw-sr-only')?.textContent).toBe(
      'Imported, Listo',
    );
  });

  it('keeps the number on a current step while the form is not finished', () => {
    render(flow(false));
    expect(document.querySelector('ol')?.className).toBe('sw-steps');
    expect(markers()).toEqual(['', '', '3']);
    expect(screen.getByRole('heading', { name: 'Imported' })).toBeTruthy();
  });

  it('checks only done steps and a finished form’s current one', () => {
    expect(stepShowsCheck('done', false)).toBe(true);
    expect(stepShowsCheck('current', false)).toBe(false);
    expect(stepShowsCheck('current', true)).toBe(true);
    expect(stepShowsCheck('error', true)).toBe(false);
    expect(stepShowsCheck('upcoming', true)).toBe(false);
    expect(stepStatusWord('current', defaultStepsLabels, false, true)).toBe(
      'Done',
    );
    expect(stepStatusWord('current', defaultStepsLabels, false)).toBeNull();
  });

  it('draws its marker as a done one, the check included, over the current fill', () => {
    const css = generateStylesheet();
    expect(utilityClassCatalog()).toContain('sw-steps-complete');
    const own =
      '.sw-steps-complete > .sw-steps-item-current > .sw-steps-header > .sw-steps-marker';
    const region =
      '.sw-steps-complete > .sw-steps-item-current > .sw-steps-region > .sw-steps-header > .sw-steps-marker';
    expect(css).toContain(
      `.sw-steps-item-done .sw-steps-marker,\n${own},\n${region} {\n  background: var(--sw-color-success);\n}`,
    );
    expect(css).toContain(
      `.sw-steps-item-done .sw-steps-marker::after,\n${own}::after,\n${region}::after {`,
    );
  });

  it('checks only its own current step, never a list nested in its body', () => {
    render(
      <Steps complete>
        <Step status="current" title="Imported">
          <Steps>
            <Step status="current" title="Inner" />
          </Steps>
        </Step>
      </Steps>,
    );
    const [outer, inner] = [
      ...document.querySelectorAll<HTMLElement>('.sw-steps-marker'),
    ];
    expect(outer!.matches(completeMarker)).toBe(true);
    expect(inner!.matches(completeMarker)).toBe(false);
    expect(inner!.textContent).toBe('1');
  });

  it('checks the current step of an open list too', () => {
    render(
      <Steps complete open>
        <Step status="current" title="Imported">
          <p>Done.</p>
        </Step>
      </Steps>,
    );
    expect(
      document
        .querySelector<HTMLElement>('.sw-steps-marker')!
        .matches(completeMarker),
    ).toBe(true);
  });
});
