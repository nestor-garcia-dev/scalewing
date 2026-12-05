import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { Grid, gridRails, gridRailWidths } from './components/Grid.js';
import { generateStylesheet } from './css/stylesheet.js';

afterEach(() => cleanup());

const css = generateStylesheet();

function gridClasses(element: React.ReactElement): string[] {
  const { container } = render(element);
  return (container.firstElementChild as HTMLElement).className.split(' ');
}

describe('Grid rail', () => {
  it('takes the rail class and no columns class', () => {
    const classes = gridClasses(<Grid gap={4} rail="lg" />);
    expect(classes).toContain('sw-grid-rail-lg');
    expect(classes.some((name) => name.startsWith('sw-grid-cols'))).toBe(false);
  });

  it('stacks below the breakpoint and pins a 20rem rail from it', () => {
    expect(gridRails).toEqual(['md', 'lg']);
    expect(css).toContain(
      '.sw-grid-rail-lg { grid-template-columns: minmax(0, 1fr); }\n@media (min-width: 64rem) {\n  .sw-grid-rail-lg { grid-template-columns: minmax(0, 1fr) 20rem; }\n}',
    );
    expect(css).toContain(
      '.sw-grid-rail-md { grid-template-columns: minmax(0, 1fr); }\n@media (min-width: 48rem) {\n  .sw-grid-rail-md { grid-template-columns: minmax(0, 1fr) 20rem; }\n}',
    );
  });

  it('ignores a child column span, as a fitted grid does', () => {
    expect(css).toContain(
      ':where(.sw-grid-rail-lg) > .sw-grid-span-2 { grid-column: auto; }',
    );
    expect(css).toContain(
      ':where(.sw-grid-rail-wide-lg) > .sw-grid-span-2 { grid-column: auto; }',
    );
  });

  it('splits a wide rail 3:2 from its breakpoint and stacks it below', () => {
    expect(gridRailWidths).toEqual(['fixed', 'wide']);
    expect(gridClasses(<Grid rail="lg" railWidth="wide" />)).toContain(
      'sw-grid-rail-wide-lg',
    );
    // The default is the 20rem rail's own class, as before.
    expect(gridClasses(<Grid rail="lg" railWidth="fixed" />)).toContain(
      'sw-grid-rail-lg',
    );
    for (const [rail, width] of [
      ['md', '48rem'],
      ['lg', '64rem'],
    ])
      expect(css).toContain(
        `.sw-grid-rail-wide-${rail} { grid-template-columns: minmax(0, 1fr); }\n@media (min-width: ${width}) {\n  .sw-grid-rail-wide-${rail} { grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); }\n}`,
      );
  });

  it('fails closed on a rail width without a rail or one it does not have', () => {
    expect(() => render(<Grid railWidth="wide" />)).toThrow(
      new RangeError('Grid railWidth needs rail'),
    );
    expect(() =>
      // @ts-expect-error an unknown rail width
      render(<Grid rail="lg" railWidth="half" />),
    ).toThrow(new RangeError('Unknown Grid railWidth: half'));
  });

  it('leaves columns and fit as they were', () => {
    expect(gridClasses(<Grid columns={3} />)).toContain('sw-grid-cols-3');
    expect(gridClasses(<Grid />)).toContain('sw-grid-cols-1');
    expect(gridClasses(<Grid fit="narrow" />)).toContain('sw-grid-fit-narrow');
  });

  it('fails closed on a second way to set the columns or an unknown rail', () => {
    expect(() => render(<Grid columns={2} rail="lg" />)).toThrow(RangeError);
    expect(() => render(<Grid columnsBelow={{ md: 1 }} rail="lg" />)).toThrow(
      RangeError,
    );
    expect(() => render(<Grid fit="wide" rail="md" />)).toThrow(RangeError);
    expect(() =>
      // @ts-expect-error an unknown rail
      render(<Grid rail="xl" />),
    ).toThrow(RangeError);
  });
});
