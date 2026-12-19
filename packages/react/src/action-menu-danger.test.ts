import { createTheme, dangerOnGlass } from '@scalewing/tokens';
import { describe, expect, it } from 'vitest';

import { generateStylesheet } from './css/stylesheet.js';

describe('A menu’s dangerous command', () => {
  it('takes the danger colour that reads on glass, at rest and pointed at', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '.sw-action-menu-item-danger {\n  color: var(--sw-danger-on-glass);\n}',
    );
    expect(css).toContain(
      '.sw-action-menu-item-danger:hover,\n.sw-action-menu-item-danger:focus-visible {\n  color: var(--sw-danger-on-glass-active);\n}',
    );
    for (const colorScheme of ['light', 'dark'] as const)
      for (const palette of [undefined, 'lime'] as const) {
        const { active, rest } = dangerOnGlass(
          createTheme({ colorScheme, ...(palette ? { palette } : {}) }),
        );
        expect(css).toContain(
          `--sw-danger-on-glass: ${rest};\n  --sw-danger-on-glass-active: ${active};`,
        );
      }
  });
});
