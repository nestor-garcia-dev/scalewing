import { describe, expect, it } from 'vitest';

import { generateStylesheet, utilityClassCatalog } from './stylesheet.js';

describe.each([
  ['sw-container-reading', '--sw-reading-max', '46rem'],
  ['sw-container-form', '--sw-form-max', '26.25rem'],
])('%s', (name, variable, width) => {
  it(`centres a column at ${width}, as sw-container does at the container width`, () => {
    const css = generateStylesheet();
    expect(css).toContain(
      `.${name} { width: 100%; max-width: var(${variable}); margin-inline: auto; }`,
    );
    expect(css).toContain(`${variable}: ${width};`);
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining(['sw-container', name]),
    );
  });
});
