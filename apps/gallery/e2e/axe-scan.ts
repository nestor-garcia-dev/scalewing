import { createRequire } from 'node:module';

import { type Page } from '@playwright/test';

const require = createRequire(import.meta.url);

/** The part of axe-core's page API this check calls. */
type Axe = {
  run: (
    context: unknown,
    options: unknown,
  ) => Promise<{ violations: { id: string; nodes: unknown[] }[] }>;
};

/**
 * axe-core's WCAG 2 A and AA rules on the elements `selector` matches,
 * returned as the ids of the rules that fail (empty when it passes). Pass
 * `contrast: false` in forced colours only, where axe reads the authored
 * colours and not the painted ones, and measure `paintedTextContrast` there.
 */
export async function axeViolations(
  page: Page,
  selector: string,
  { contrast = true }: { contrast?: boolean } = {},
): Promise<string[]> {
  await page.addScriptTag({ path: require.resolve('axe-core') });
  return page.evaluate(
    ([include, withContrast]) =>
      (window as Window & { axe: Axe }).axe
        .run(
          { include: [[include]] },
          {
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa'] },
            rules: { 'color-contrast': { enabled: withContrast } },
          },
        )
        .then((result) => result.violations.map((violation) => violation.id)),
    [selector, contrast] as const,
  );
}
