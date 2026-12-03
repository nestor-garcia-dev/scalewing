import { describe, expect, it } from 'vitest';

import {
  raisedItemDeclarations,
  raisedPillDarkDeclarations,
  raisedPillDeclarations,
  raisedSelectedDeclarations,
  raisedTrackDeclarations,
} from './css/raised-track.js';
import { generateStylesheet } from './css/stylesheet.js';

/** The rule a selector opens in the stylesheet, its body up to the closing brace. */
function rule(css: string, selector: string): string {
  const opening = css.indexOf(`\n${selector} {\n`);
  expect(opening).toBeGreaterThanOrEqual(0);
  const start = opening + 1;
  return css.slice(start, css.indexOf('\n}', start));
}

describe('the raised track, defined once', () => {
  it('draws the raised SegmentedControl and SectionNav segmented from the same declarations', () => {
    const css = generateStylesheet();
    const segmented = '.sw-segmented.sw-segmented-raised';
    const nav = '.sw-section-nav.sw-section-nav-segmented';
    for (const [selector, part] of [
      [segmented, raisedTrackDeclarations()],
      [`${nav} .sw-section-nav-list`, raisedTrackDeclarations()],
      [`${segmented} .sw-segmented-item`, raisedItemDeclarations()],
      [`[data-theme] ${nav} .sw-section-nav-link`, raisedItemDeclarations()],
      [
        `${segmented} .sw-segmented-item-selected`,
        raisedSelectedDeclarations(),
      ],
      [
        `[data-theme] ${nav} .sw-section-nav-link[aria-current]`,
        raisedSelectedDeclarations(),
      ],
      [
        `${segmented} .sw-segmented-item-selected::before`,
        raisedPillDeclarations(),
      ],
      [
        `[data-theme] ${nav} .sw-section-nav-link[aria-current]::before`,
        raisedPillDeclarations(),
      ],
      [
        `[data-theme='dark'] ${segmented} .sw-segmented-item-selected::before`,
        raisedPillDarkDeclarations(),
      ],
      [
        `[data-theme='dark'] ${nav} .sw-section-nav-link[aria-current]::before`,
        raisedPillDarkDeclarations(),
      ],
    ] as const)
      expect(rule(css, selector)).toContain(part);
  });

  it('holds the track, the item, the selected item and its dark ring', () => {
    expect(raisedTrackDeclarations()).toBe(
      '  background: color-mix(in srgb, var(--sw-color-muted) 16%, transparent);\n  border: 0;\n  border-radius: calc(var(--sw-radius-sm) + 4px);\n  padding: 0 4px;',
    );
    expect(raisedItemDeclarations()).toContain(
      'min-height: calc(var(--sw-control-md-min-height) + 4px);',
    );
    expect(raisedSelectedDeclarations()).toContain('font-weight: 600;');
    const pill = raisedPillDeclarations();
    expect(pill).toContain('inset: 4px 0;');
    expect(pill).toContain(
      'box-shadow: 0 1px 2px color-mix(in srgb, var(--sw-color-text) 12%, transparent);',
    );
    expect(raisedPillDarkDeclarations()).toBe(
      '  box-shadow: inset 0 0 0 1px var(--sw-color-muted);',
    );
  });
});
