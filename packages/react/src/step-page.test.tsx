import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Button } from './components/Button.js';
import { StepPage } from './components/StepPage.js';
import { cssStepPageClasses } from './css/css-step-page.js';
import { utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const progress = { step: 2, steps: 4, label: 'Page 2 of 4' };

describe('StepPage', () => {
  it('is the page: main, one h1, and progress read as words', () => {
    render(
      <StepPage progress={progress} title="Your season">
        Questions
      </StepPage>,
    );
    expect(screen.getByRole('main').textContent).toContain('Questions');
    expect(
      screen.getByRole('heading', { level: 1, name: 'Your season' }).className,
    ).toContain('sw-text-headline');
    const bar = screen.getByRole('progressbar', { name: 'Page 2 of 4' });
    expect(bar.getAttribute('aria-valuetext')).toBe('Page 2 of 4');
    expect(bar.querySelectorAll('.sw-step-page-segment')).toHaveLength(4);
    expect(bar.querySelectorAll('.sw-step-page-segment-reached')).toHaveLength(
      2,
    );
  });

  it('closes, goes back, and keeps the action before the quiet line', () => {
    const onClose = vi.fn();
    const onBack = vi.fn();
    render(
      <StepPage
        action={
          <Button onPress={() => undefined} size="lg">
            Next: your teams
          </Button>
        }
        back={{ label: 'Back', onPress: onBack }}
        close={{ label: 'Close', onPress: onClose }}
        quietAction={
          <Button onPress={() => undefined} variant="quiet">
            Add a team
          </Button>
        }
        title="Your teams"
      >
        Teams
      </StepPage>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    fireEvent.click(screen.getByRole('button', { name: 'Back' }));
    expect(onClose).toHaveBeenCalledOnce();
    expect(onBack).toHaveBeenCalledOnce();
    expect(
      screen.getAllByRole('button').map((button) => button.textContent),
    ).toEqual(['', 'Next: your teams', 'Back', 'Add a team']);
  });

  it('draws no empty rows or foot', () => {
    const { container } = render(
      <StepPage action={false} title="Welcome" titleVariant="opening">
        Hello
      </StepPage>,
    );
    expect(container.querySelector('.sw-step-page-bar')).toBeNull();
    expect(container.querySelector('.sw-step-page-foot')).toBeNull();
    expect(screen.getByRole('heading').className).toContain('sw-text-opening');
  });

  it('pins the foot only in a tall window, with room kept for focus', () => {
    const css = cssStepPageClasses();
    const pinned = css.slice(css.indexOf('@media (min-height: 30rem)'));
    expect(pinned).toContain('position: sticky;');
    expect(pinned).toContain(
      ':root:has(.sw-step-page-foot) { scroll-padding-block-end:',
    );
    expect(css.slice(0, css.indexOf('@media (min-height'))).not.toContain(
      'sticky',
    );
    for (const name of ['sw-step-page', 'sw-step-page-foot'])
      expect(utilityClassCatalog()).toContain(name);
  });

  it('refuses a blank title, a blank label and a step out of range', () => {
    expect(() => render(<StepPage title=" ">x</StepPage>)).toThrow(RangeError);
    for (const wrong of [
      { ...progress, step: 5 },
      { ...progress, step: 0 },
      { ...progress, label: ' ' },
    ])
      expect(() =>
        render(
          <StepPage progress={wrong} title="Your season">
            x
          </StepPage>,
        ),
      ).toThrow(RangeError);
  });
});
