import { darkTheme, lightTheme } from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import { cssButtonClasses } from './css-button.js';
import { cssFilterChipsClasses } from './css-filter-chips.js';
import { cssSelectClasses } from './css-select.js';
import { spacingClass } from './spacing-classes.js';
import { generateStylesheet, utilityClassCatalog } from './stylesheet.js';

describe('generated CSS', () => {
  const css = generateStylesheet();
  const catalog = utilityClassCatalog();

  it('emits the description list: shared columns, hairlines between rows, stacked below md', () => {
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-description-list',
        'sw-description-item',
        'sw-description-term',
        'sw-description-detail',
      ]),
    );
    expect(css).toContain(
      'grid-template-columns: fit-content(40%) minmax(0, 1fr);',
    );
    expect(css).toContain('grid-template-columns: subgrid;');
    expect(css).toContain(
      'margin: 0;\n  min-width: 0;\n  overflow-wrap: anywhere;\n}',
    );
    expect(css).toContain(
      '.sw-description-term,\n.sw-description-detail {\n  align-items: flex-start;\n  display: flex;\n  flex-direction: column;',
    );
    expect(css).toContain(
      '.sw-description-item + .sw-description-item {\n  border-top: 1px solid var(--sw-color-border);\n}',
    );
    expect(css).toContain(
      '@media not all and (min-width: 48rem) {\n  .sw-description-list { grid-template-columns: minmax(0, 1fr); }\n}',
    );
    expect(css).toContain(
      '.sw-description-item + .sw-description-item { border-top-color: CanvasText; }',
    );
  });

  it('emits spacing step 4 as a class, not 4px in the name', () => {
    expect(spacingClass('padding', 'top', 4)).toBe('sw-padding-top-4');
    expect(css).toContain('.sw-padding-top-4');
    expect(css).toContain('--sw-space-4: 16px');
    expect(catalog).toContain('sw-padding-top-4');
    expect(catalog).not.toContain('sw-padding-top-13px');
  });

  it('emits the denomination grid from tones and breakpoints', () => {
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-denomination-grid',
        'sw-denomination-row-danger',
        'sw-denomination-cell-zero',
        'sw-denomination-tile',
        'sw-denomination-cell-toned',
        'sw-denomination-cell-tone-warning',
      ]),
    );
    expect(css).toContain(
      '.sw-denomination-row-success { --sw-denomination-tone: var(--sw-color-success); }',
    );
    expect(css).toContain(
      '.sw-denomination-row-neutral { --sw-denomination-tone: var(--sw-color-muted); }',
    );
    // Below md the total cell is visually hidden, never display: none, so
    // a screen reader still reads it (Teisoro SDAY-6).
    expect(css).not.toContain(
      '.sw-denomination-strip .sw-denomination-total { display: none; }',
    );
    // The total's value and the column's name are hidden below md only.
    expect(css).toMatch(
      /@media not all and \(min-width: 48rem\) \{[^@]*\.sw-denomination-total-value,\n {2}\.sw-denomination-total-label \{ position: absolute; width: 1px;/,
    );
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-denomination-total-head',
        'sw-denomination-total-label',
        'sw-denomination-total-value',
      ]),
    );
  });

  it('scrolls a wide denomination strip inside its own region with pinned row labels', () => {
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-denomination-scroll',
        'sw-denomination-label-body',
      ]),
    );
    expect(css).toContain(
      '.sw-denomination-scroll {\n  overflow: auto;\n  position: relative;\n  width: 100%;\n}',
    );
    expect(css).toContain(
      '.sw-denomination-scroll:focus-visible {\n  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);',
    );
    expect(css).toMatch(
      /\.sw-denomination-strip \.sw-denomination-label,\n\.sw-denomination-strip thead \.sw-denomination-corner:first-child \{[^}]*inset-inline-start: 0;\n {2}position: sticky;/,
    );
    expect(css).toContain(
      '.sw-denomination-strip .sw-denomination-label::before {\n  background: var(--sw-denomination-tone);',
    );
    expect(css).toMatch(
      /prefers-reduced-transparency: reduce\) \{[^}]*\.sw-denomination-strip \.sw-denomination-label,\n {2}\.sw-denomination-strip thead \.sw-denomination-corner:first-child,/,
    );
  });

  it('emits the Reduce Transparency fallback after every glass rule it overrides', () => {
    const start = css.indexOf(
      '@media (prefers-reduced-transparency: reduce) {\n  .sw-card-glass,',
    );
    const end = css.indexOf('\n}\n', start);
    const selectors = css
      .slice(
        css.indexOf('{', start) + 1,
        css.indexOf('{', css.indexOf('{', start) + 1),
      )
      .split(',')
      .map((selector) => selector.trim());

    expect(start).toBeGreaterThan(0);
    expect(selectors).toContain(
      '.sw-denomination-strip .sw-denomination-label',
    );
    for (const selector of selectors) {
      expect(css.indexOf(selector)).toBeLessThan(start);
      expect(css.indexOf(selector, end)).toBe(-1);
      // Only glass surfaces fall back; a solid fill keeps its own colors.
      const rules = [...css.slice(0, start).matchAll(/([^{}]+)\{([^{}]*)\}/g)]
        .filter(([, list]) =>
          list!.split(',').some((entry) => entry.trim().endsWith(selector)),
        )
        .map(([, , body]) => body);
      expect(rules.some((body) => body!.includes('var(--sw-glass-fill)'))).toBe(
        true,
      );
    }
    expect(selectors).not.toContain('.sw-button-secondary');
  });

  it('gives the table scroll wrapper an accent focus ring', () => {
    expect(css).toContain(
      '.sw-table-wrap:focus-visible {\n  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);',
    );
  });

  it('steps the titles and the lead down below the md breakpoint from the compact tokens', () => {
    expect(css).toContain(
      '@media not all and (min-width: 48rem) {\n  .sw-text-figureLg { font-size: 64px; line-height: 72px; letter-spacing: -1.9px; }\n  .sw-text-figure { font-size: 40px; line-height: 48px; letter-spacing: -0.8px; }\n  .sw-text-hero { font-size: 36px; line-height: 40px; letter-spacing: -0.7px; }\n  .sw-text-display { font-size: 32px; line-height: 38px; letter-spacing: -0.6px; }\n  .sw-text-headline { font-size: 26px; line-height: 30px; letter-spacing: -0.4px; }\n  .sw-text-heading { font-size: 24px; line-height: 30px; letter-spacing: -0.4px; }\n  .sw-text-lead { font-size: 17px; line-height: 25px; letter-spacing: -0.2px; }\n}',
    );
  });

  it('draws the showcase sizes from the tokens', () => {
    expect(css).toContain(
      '.sw-text-figure { font-family: var(--sw-font-sans); font-size: 64px; line-height: 72px; font-weight: 600; letter-spacing: -1.9px; font-variant-numeric: tabular-nums; }',
    );
    expect(css).toContain(
      '.sw-text-hero { font-family: var(--sw-font-sans); font-size: 56px; line-height: 60px; font-weight: 700; letter-spacing: -1.7px; }',
    );
    expect(css).toContain(
      '.sw-text-headline { font-family: var(--sw-font-sans); font-size: 36px; line-height: 40px; font-weight: 700; letter-spacing: -0.7px; }',
    );
    expect(css).toContain(
      '.sw-text-lead { font-family: var(--sw-font-sans); font-size: 20px; line-height: 29px; font-weight: 400; letter-spacing: -0.3px; }',
    );
  });

  it('resets the browser margins of every Text variant at zero specificity', () => {
    expect(css).toContain(
      ':where(.sw-text-figureLg, .sw-text-figure, .sw-text-hero, .sw-text-opening, .sw-text-display, .sw-text-headline, .sw-text-heading, .sw-text-title, .sw-text-lead, .sw-text-body, .sw-text-bodySm, .sw-text-label, .sw-text-actionLg, .sw-text-eyebrow, .sw-text-caption, .sw-text-data) { margin: 0; }',
    );
    // An authored margin, such as the visually hidden utility's, still wins.
    expect(css).toContain('.sw-sr-only { position: absolute;');
  });

  it('balances the lines of the page titles, and only those, at zero specificity', () => {
    expect(css).toContain(
      ':where(.sw-text-hero, .sw-text-opening, .sw-text-display, .sw-text-headline, .sw-text-heading) { text-wrap: balance; }',
    );
    expect(css.match(/text-wrap: balance/g)).toHaveLength(1);
  });

  it('emits the text alignment utilities', () => {
    expect(catalog).toEqual(
      expect.arrayContaining(['sw-text-align-center', 'sw-text-align-end']),
    );
    expect(css).toContain('.sw-text-align-center { text-align: center; }');
  });

  it('includes the bounded layout catalog', () => {
    expect(catalog).toEqual(expect.arrayContaining(['sw-stack', 'sw-sr-only']));
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-grid',
        'sw-grid-cols-3',
        'sw-grid-cols-below-md-2',
      ]),
    );
    expect(css).toContain('.sw-grid-cols-below-md-2');
    expect(css).toContain('.sw-grid-cols-6');
    expect(catalog).toContain('sw-grid-cols-6');
    expect(catalog).not.toContain('sw-grid-cols-5');
    expect(catalog).toContain('sw-grid-span-2');
    expect(catalog).not.toContain('sw-grid-span-5');
    expect(css.indexOf('.sw-grid-span-2 {')).toBeGreaterThan(
      css.indexOf('.sw-grid-cols-below-md-6'),
    );
    expect(css).toContain('.sw-stack');
    expect(css).not.toContain('!important');
  });

  it('emits the document canvas, glass cards, and pill buttons', () => {
    expect(css).toMatch(/\[data-theme\] \[data-theme\] \{\s*min-height: 0;/);
    expect(css).toContain('--sw-glass-specular:');
    expect(css).toContain('inset 0 1px 0 var(--sw-glass-specular)');
    expect(css).toContain('.sw-card-glass');
    expect(css).toContain('backdrop-filter:');
    expect(css).toContain('border-radius: var(--sw-radius-pill)');
    expect(css).toContain('.sw-app-header');
    expect(css).toContain('.sw-nav a');
    expect(css).toContain(".sw-nav a[aria-current='page']");
    expect(css).toContain('.sw-field-xs');
    expect(css).toContain('[data-theme] select');
    expect(css).toContain('appearance: none');
    expect(css).toContain('box-sizing: content-box');
    expect(css).toContain('[data-theme] select:focus-visible');
    expect(css).toContain(
      'var(--sw-control-xs-padding-inline) + var(--sw-space-5)',
    );
    expect(css).toContain('textarea):focus-visible');
    expect(catalog).toEqual(
      expect.arrayContaining(['sw-card-glass', 'sw-card-outlined']),
    );
  });

  it('fills a filled card with the subtle colour', () => {
    expect(catalog).toContain('sw-card-filled');
    expect(css).toContain(
      '.sw-card-filled {\n  background: var(--sw-color-subtle);\n}',
    );
    expect(css).toContain('--sw-color-subtle:');
  });

  it('lifts a glass surface over the next one and the ActionBar while it holds an open popup', () => {
    const popups =
      '.sw-select-list, .sw-action-menu-list, .sw-multi-select-panel, .sw-combobox-popup, .sw-context-switcher-popup, .sw-tooltip:not([hidden]), .sw-date-field-calendar';
    expect(css).toContain(
      `.sw-card-glass:has(${popups}),\n.sw-accordion:has(${popups}) {\n  position: relative;\n  z-index: 4;\n}`,
    );
  });

  it('emits button classes from tokens, including a 44px md control', () => {
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-button',
        'sw-button-primary',
        'sw-button-md',
        'sw-button-group',
        'sw-button-group-between',
      ]),
    );
    expect(css).toContain('.sw-button-primary');
    expect(css).toContain('.sw-button-group > * { width: 100%; }');
    expect(css).toContain('--sw-control-md-min-height: 44px');
    expect(css).toContain(
      '.sw-button-md { min-height: var(--sw-control-md-min-height);',
    );
    expect(css).toContain('--sw-control-xs-min-height: 28px');
    expect(css).toContain(
      '.sw-button-xs { min-height: var(--sw-control-xs-min-height);',
    );
    expect(catalog).toContain('sw-button-xs');
  });

  it('fills the secondary and tertiary actions from their colours', () => {
    expect(catalog).toContain('sw-button-tertiary');
    expect(css).toContain(
      '.sw-button-secondary { background: var(--sw-color-secondary); border-color: var(--sw-button-secondary-border); color: var(--sw-color-onSecondary); }',
    );
    expect(css).toContain(
      '.sw-button-tertiary { background: var(--sw-color-tertiary); border-color: transparent; color: var(--sw-color-onTertiary); }',
    );
    // By default the secondary outline is the hairline.
    expect(css).toContain('--sw-button-secondary-border: #D2D2D7;');
  });

  it('emits opt-in density type, tabular numerals, and dashboard classes', () => {
    expect(css).toContain('.sw-text-data');
    expect(css).toContain('font-variant-numeric: tabular-nums');
    expect(css).toContain('.sw-tabular');
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-text-data',
        'sw-tabular',
        'sw-badge',
        'sw-badge-accent',
        'sw-badge-warning',
        'sw-badge-sm',
        'sw-segmented',
        'sw-segmented-filled',
        'sw-segmented-disabled',
        'sw-stat-tile',
        'sw-stat-tile-primary',
        'sw-stat-tile-glyph',
        'sw-stat-tile-body',
        'sw-stat-tile-label',
        'sw-stat-tile-value',
        'sw-stat-tile-caption',
        'sw-tabs',
        'sw-tab',
        'sw-tab-selected',
        'sw-tab-panel',
        'sw-table',
        'sw-table-numeric',
        'sw-table-clip',
        'sw-table-sticky',
        'sw-table-compact',
        'sw-table-row-selected',
        'sw-bar-chart',
        'sw-bar-chart-fill',
      ]),
    );
    expect(css).toContain('.sw-badge-sm');
    expect(css).toContain('.sw-table-compact');
    expect(css).toContain('.sw-table .sw-table-numeric {');
    expect(css).toContain('.sw-table .sw-table-end {');
    expect(css).toContain('.sw-bar-chart-fill');
    expect(css).toContain('width: calc(var(--sw-bar-fill, 0) * 100%)');
    expect(css).toContain('.sw-segmented-filled .sw-segmented-item-selected');
    expect(css).toContain('.sw-segmented-item:disabled');
    expect(css).toContain('.sw-dialog');
    expect(css).toContain('.sw-dialog::backdrop');
    expect(css).toContain('margin: auto');
    expect(css).toContain('--sw-dialog-max: 32rem');
    expect(css).toContain('--sw-dialog-max-lg: 56rem');
    expect(css).toContain('.sw-dialog-lg');
    expect(css).toContain('--sw-select-max: 16rem');
    expect(css).toContain('.sw-select-trigger');
    // Teisoro DRW-12: centred text, the Accordion chevron, a stable width.
    const selectCss = cssSelectClasses();
    expect(selectCss).toContain('.sw-select-trigger {\n  align-items: center;');
    expect(selectCss).toContain(
      '.sw-select-trigger::after {\n  border-bottom: 2px solid var(--sw-color-muted);',
    );
    expect(selectCss).not.toContain('linear-gradient');
    expect(selectCss).toContain(
      '.sw-select-value-sizer::before {\n  content: attr(data-label);\n}',
    );
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-select-value',
        'sw-select-value-text',
        'sw-select-value-sizer',
        'sw-select-placeholder',
        'sw-select-invalid',
      ]),
    );
    expect(selectCss).toContain(
      '.sw-select-placeholder {\n  color: var(--sw-color-muted);\n}',
    );
    expect(selectCss).toContain(
      '.sw-select-invalid .sw-select-trigger {\n  border-color: var(--sw-color-danger);\n}',
    );
    // width="full" (Teisoro F-007-S05): the field and trigger fill the
    // container, after the content rule so it wins, and the open list is the
    // trigger's width.
    expect(selectCss).toContain('.sw-select-full {\n  width: 100%;\n}');
    expect(selectCss.indexOf('.sw-select-full {')).toBeGreaterThan(
      selectCss.indexOf('.sw-select {'),
    );
    expect(selectCss).toContain(
      '.sw-select-full .sw-select-trigger {\n  width: 100%;\n}',
    );
    expect(selectCss).toContain(
      '.sw-select-full .sw-select-list {\n  width: min(var(--sw-select-trigger-width), calc(100% - var(--sw-space-2) - var(--sw-space-2)));\n}',
    );
    // In an Inline row it takes the leftover space, not the whole row.
    expect(selectCss).toContain(
      '.sw-inline > .sw-select-full {\n  flex: 1 1 0;\n  min-width: 0;\n}',
    );
    // A long word wraps instead of scrolling the list sideways.
    expect(selectCss).toContain(
      '.sw-select-full .sw-select-option {\n  overflow-wrap: anywhere;\n}',
    );
    expect(catalog).toContain('sw-select-full');
    expect(css).toContain('.sw-select-list');
    expect(catalog).toContain('sw-select');
    expect(catalog).toContain('sw-select-list');
    expect(catalog).toContain('sw-select-action');
    expect(css).toContain('.sw-select-action');
    expect(css).toContain(
      '@media (pointer: coarse) {\n  .sw-action-menu-trigger {\n    min-height: var(--sw-control-md-min-height);\n    min-width: var(--sw-control-md-min-height);\n  }\n\n  .sw-action-menu-item {\n    min-height: var(--sw-control-md-min-height);\n  }\n}',
    );
    // At equal specificity the coarse-pointer target must follow the xs sizes.
    expect(
      css.indexOf('@media (pointer: coarse) {\n  .sw-action-menu-trigger'),
    ).toBeGreaterThan(css.indexOf('.sw-action-menu-item {'));
    const menuList = css.slice(css.indexOf('.sw-action-menu-list {'));
    const menuListRule = menuList.slice(0, menuList.indexOf('}'));
    // The popover layer's inset: 0 would override the placed left in RTL.
    expect(menuListRule).toContain('inset: auto;');
    // max-content width, so the viewport cap wins and long commands wrap.
    expect(menuListRule).toContain('width: max-content;');
    expect(menuListRule).toContain(
      'max-width: calc(100% - var(--sw-space-2) - var(--sw-space-2));',
    );
    expect(menuListRule).toContain(
      'min-width: var(--sw-control-md-min-height);',
    );
    expect(menuListRule).not.toContain('min-width: max-content');
    expect(css).toContain('overflow-wrap: anywhere;');
    expect(css).toContain('.sw-action-menu-list');
    expect(css).toContain('.sw-action-menu-item-danger');
    expect(catalog).toContain('sw-action-menu-trigger');
    for (const className of [
      'sw-switch',
      'sw-switch-control',
      'sw-switch-input',
      'sw-switch-track',
      'sw-switch-thumb',
      'sw-switch-copy',
      'sw-switch-label',
      'sw-switch-description',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain('.sw-switch-input:checked + .sw-switch-track');
    for (const className of [
      'sw-checkbox',
      'sw-checkbox-label',
      'sw-checkbox-control',
      'sw-checkbox-input',
      'sw-checkbox-mark',
      'sw-checkbox-text',
      'sw-checkbox-description',
      'sw-checkbox-error',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain('.sw-checkbox-input:checked + .sw-checkbox-mark');
    for (const className of [
      'sw-radio-group',
      'sw-radio-group-legend',
      'sw-radio-group-options',
      'sw-radio-group-option',
      'sw-radio-group-control',
      'sw-radio-group-input',
      'sw-radio-group-mark',
      'sw-radio-group-text',
      'sw-radio-group-description',
      'sw-radio-group-error',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain(
      '.sw-radio-group-input:checked + .sw-radio-group-mark',
    );
    for (const className of [
      'sw-spinner',
      'sw-spinner-sm',
      'sw-spinner-md',
      'sw-spinner-lg',
      'sw-spinner-icon',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain('@keyframes sw-spinner-rotate');
    expect(css).toContain('.sw-spinner-icon { animation: none; }');
    for (const className of [
      'sw-progress',
      'sw-progress-accent',
      'sw-progress-success',
      'sw-progress-danger',
      'sw-progress-heading',
      'sw-progress-label',
      'sw-progress-count',
      'sw-progress-bar',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain('.sw-progress-bar::-webkit-progress-value');
    expect(css).toContain('.sw-progress-bar::-moz-progress-bar');
    for (const className of ['sw-tooltip-anchor', 'sw-tooltip']) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain('.sw-tooltip[hidden] { display: none; }');
    for (const className of [
      'sw-separator',
      'sw-separator-horizontal',
      'sw-separator-vertical',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain('.sw-separator { background: CanvasText; }');
    for (const className of ['sw-hide-from-md', 'sw-hide-below-md']) {
      expect(css).toContain(`.${className} { display: none; }`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain('@media (min-width: 48rem) {');
    expect(css).toContain('@media not all and (min-width: 48rem) {');
    for (const className of [
      'sw-filter-chips',
      'sw-filter-chips-legend',
      'sw-filter-chips-options',
      'sw-filter-chip',
      'sw-filter-chip-input',
      'sw-filter-chip-face',
      'sw-filter-chip-count',
      'sw-filter-chip-quiet',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    // A zero-count chip is quiet in color, never faded (Teisoro NSF-1).
    expect(css).toContain(
      '.sw-filter-chip-quiet:not(:has(.sw-filter-chip-input:checked)) .sw-filter-chip-face {\n  background: transparent;\n  color: var(--sw-color-muted);\n}',
    );
    expect(cssFilterChipsClasses()).not.toContain(
      'opacity: var(--sw-quiet-opacity)',
    );
    expect(css).toContain('flex-wrap: wrap;');
    for (const className of [
      'sw-field',
      'sw-field-required',
      'sw-field-description',
      'sw-field-error',
      'sw-field-invalid',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain(
      '[data-theme] .sw-field-invalid :is(input, select, textarea)',
    );
    // Error regions always exist as live regions; empty, they leave the
    // layout but stay in the accessibility tree (review of PR #73).
    for (const region of [
      'sw-field-error',
      'sw-checkbox-error',
      'sw-radio-group-error',
      'sw-date-field-error',
    ]) {
      expect(css).toContain(`.${region}:empty { position: absolute; }`);
    }
    expect(css).not.toContain(':has(.sw-radio-group-error)');
    expect(css).toContain(
      ".sw-radio-group[aria-invalid='true'] .sw-radio-group-mark",
    );
    expect(css).toContain(
      '.sw-checkbox-input:focus-visible + .sw-checkbox-mark',
    );
    expect(css).toContain('@media (forced-colors: active)');
    for (const className of [
      'sw-date-field',
      'sw-date-field-label',
      'sw-date-field-control',
      'sw-date-field-input',
      'sw-date-field-button',
      'sw-date-field-glyph',
      'sw-date-field-glyph-directional',
      'sw-date-field-description',
      'sw-date-field-error',
      'sw-date-field-calendar',
      'sw-date-field-header',
      'sw-date-field-jump',
      'sw-date-field-step',
      'sw-date-field-grid',
      'sw-date-field-day',
      'sw-date-field-day-outside',
      'sw-date-field-footer',
    ]) {
      expect(css).toContain(`.${className}`);
      expect(catalog).toContain(className);
    }
    expect(css).toContain(".sw-date-field-day[aria-selected='true']");
    expect(css).toContain(".sw-date-field-day[aria-current='date']");
    expect(css).toContain(".sw-date-field-day[aria-disabled='true']");
    expect(css).toMatch(
      /prefers-reduced-transparency: reduce\) \{[^}]*\.sw-date-field-calendar,/,
    );
    const calendar = css.slice(css.indexOf('.sw-date-field-calendar {'));
    // 100% of the top layer leaves out a classic scrollbar; 100vw does not.
    expect(calendar.slice(0, calendar.indexOf('}'))).toContain(
      'max-width: calc(100% - var(--sw-space-2) - var(--sw-space-2));',
    );
    expect(catalog).toContain('sw-calendar-button');
    expect(css).toContain(
      '.sw-button.sw-calendar-button {\n  flex: none;\n  padding-inline: 0;\n}',
    );
    for (const size of ['xs', 'sm', 'md'])
      expect(css).toContain(
        `.sw-button-${size}.sw-calendar-button { min-width: var(--sw-control-${size}-min-height); }`,
      );
    expect(css).toContain(
      '@media (pointer: coarse) {\n  .sw-button.sw-calendar-button {\n    min-height: var(--sw-control-md-min-height);\n    min-width: var(--sw-control-md-min-height);',
    );
    expect(css).toContain('--sw-control-md-min-height: 44px;');
    // At equal specificity the coarse-pointer target must follow the squares.
    expect(
      css.indexOf(
        '@media (pointer: coarse) {\n  .sw-button.sw-calendar-button',
      ),
    ).toBeGreaterThan(css.indexOf('.sw-button-md.sw-calendar-button'));
    // InfoTip's glyph button is the same square icon button.
    expect(catalog).toContain('sw-info-tip');
    expect(css).toContain(
      '.sw-button.sw-info-tip {\n  flex: none;\n  padding-inline: 0;\n}',
    );
    for (const size of ['xs', 'sm', 'md'])
      expect(css).toContain(
        `.sw-button-${size}.sw-info-tip { min-width: var(--sw-control-${size}-min-height); }`,
      );
    expect(css).toContain(
      '@media (pointer: coarse) {\n  .sw-button.sw-info-tip {\n    min-height: var(--sw-control-md-min-height);\n    min-width: var(--sw-control-md-min-height);',
    );
    expect(
      css.indexOf('@media (pointer: coarse) {\n  .sw-button.sw-info-tip'),
    ).toBeGreaterThan(css.indexOf('.sw-button-md.sw-info-tip'));
    expect(catalog).toContain('sw-dialog');
    expect(catalog).toContain('sw-dialog-lg');
    expect(css).toContain('.sw-accordion');
    expect(css).toContain('.sw-accordion-summary');
    expect(catalog).toContain('sw-accordion');
    expect(catalog).toContain('sw-accordion-summary');
    expect(css).toContain('.sw-split');
    expect(css).toContain('.sw-split-handle');
    expect(css).toContain('.sw-split-grip');
    // The split leaves the next column its minimum in a narrow container.
    expect(css).toMatch(
      /\.sw-split \{[^}]*max-width: calc\(100% - var\(--sw-split-min\)\);/,
    );
    expect(css).toContain('--sw-split-min: 14rem');
    expect(css).toContain('--sw-split-size: 22rem');
    expect(css).toContain('--sw-split-max: 32rem');
    expect(catalog).toContain('sw-split');
    expect(catalog).toContain('sw-split-handle');
    expect(css).toContain('.sw-toast');
    expect(css).toContain('sw-toast-float');
    expect(css).toContain('--sw-quiet-opacity:');
    expect(css).toContain('--sw-motion-default:');
    // A badge on a filled button draws on the surface in the text color,
    // its tone on its border (Teisoro NSF-1).
    expect(css).toContain(
      ':is(.sw-button-primary, .sw-button-secondary, .sw-button-tertiary, .sw-button-danger, .sw-button-neutral, .sw-button-warning) .sw-badge { background: var(--sw-color-surface); color: var(--sw-color-text); }',
    );
    expect(css).not.toContain('.sw-button .sw-badge { forced-color-adjust');
    // An unpressed toggle keeps full contrast (Teisoro NSF-1, WCAG 1.4.3);
    // the pressed one carries an accent ring outside its fill.
    expect(css).not.toContain(".sw-button[aria-pressed='false']");
    expect(css).toContain(
      ".sw-button[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--sw-color-background), 0 0 0 4px var(--sw-color-accent); }",
    );
    expect(css).toContain(
      ".sw-button[aria-pressed='true']:focus-visible { outline-offset: calc(var(--sw-focus-ring-offset) + 4px); }",
    );
    expect(css).toContain(
      ".sw-button[aria-pressed='true'] { border-color: Highlight; position: relative; }",
    );
    expect(cssButtonClasses()).not.toContain('forced-color-adjust');
    expect(catalog).toContain('sw-toast');
    expect(catalog).toContain('sw-toast-travel');
    // Teisoro DRW-14: a tone tints the border and icon.
    for (const tone of ['success', 'warning', 'danger']) {
      expect(css).toContain(
        `.sw-toast-${tone} { --sw-toast-tone: var(--sw-color-${tone}); border-color: var(--sw-toast-tone); }`,
      );
      expect(catalog).toContain(`sw-toast-${tone}`);
    }
    expect(catalog).toEqual(
      expect.arrayContaining([
        'sw-toast-row',
        'sw-toast-icon',
        'sw-toast-body',
      ]),
    );
    expect(css).toContain('--sw-motion-travel:');
    expect(css).toContain('--sw-motion-travel-easing:');
    expect(css).toContain('scale: 1.2');
  });

  it('keeps light and dark semantic color variables in parity', () => {
    for (const key of Object.keys(lightTheme.colors)) {
      expect(css).toContain(
        `--sw-color-${key}: ${lightTheme.colors[key as keyof typeof lightTheme.colors]}`,
      );
      expect(css).toContain(
        `--sw-color-${key}: ${darkTheme.colors[key as keyof typeof darkTheme.colors]}`,
      );
    }
  });
});
