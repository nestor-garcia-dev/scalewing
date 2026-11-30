import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';
import { colorContrast, systemColor, textContrast } from './contrast.js';

test('LevelGrid is a table of level tiles with a key, turned on a phone, values readable on every level', async ({
  page,
}, testInfo) => {
  await page.goto('/#level-grid');
  const section = page.locator('#level-grid');
  const grid = section.getByTestId('level-grid-values');
  const phone = testInfo.project.name === 'mobile-es';
  const table = grid.getByRole('table', {
    name: 'Birds at the feeder by hour, counted',
  });
  // One table shows: the wide one, or on a phone the turned one.
  await expect(table).toHaveCount(1);
  const headers = await table
    .getByRole('columnheader')
    .evaluateAll((cells) => cells.map((cell) => cell.textContent));
  expect(headers).toEqual(
    phone
      ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
      : ['6a', '8a', '10a', '12p', '2p', '4p', '6p', '8p'],
  );
  await expect(table.getByRole('rowheader')).toHaveCount(phone ? 8 : 7);
  // A cell reads as its value and its level.
  await expect(table.getByRole('cell', { name: /^26\W+Most$/ })).toHaveCount(1);
  await expect(grid.getByRole('listitem')).toHaveText([
    'Few',
    'Some',
    'Many',
    'Most',
  ]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBe(0);
  expect(
    await axeViolations(page, '[data-testid="level-grid-values"]'),
  ).toEqual([]);
  await section.screenshot({ path: testInfo.outputPath('level-grid.png') });

  if (testInfo.project.name === 'forced-colors') {
    await page.emulateMedia({ forcedColors: 'active' });
    expect(
      await page.evaluate(() => matchMedia('(forced-colors: active)').matches),
    ).toBe(true);
    // Each level is a step of its own in the system colours.
    const cell = (level: number) =>
      grid.locator(`.sw-level-grid-cell.sw-level-grid-level-${level}`).first();
    const canvas = await systemColor(page, 'Canvas');
    await expect(cell(0)).toHaveCSS('border-top-width', '1px');
    await expect(cell(1)).toHaveCSS('border-top-width', '3px');
    await expect(cell(0)).toHaveCSS('background-color', canvas);
    await expect(cell(1)).toHaveCSS('background-color', canvas);
    await expect(cell(2)).toHaveCSS(
      'background-color',
      await systemColor(page, 'GrayText'),
    );
    await expect(cell(3)).toHaveCSS(
      'background-color',
      await systemColor(page, 'Highlight'),
    );
    await expect(grid.locator('.sw-level-grid-value').first()).toHaveCSS(
      'background-color',
      canvas,
    );
    await section.screenshot({
      path: testInfo.outputPath('level-grid-forced.png'),
    });
    return;
  }
  const fillOf = (level: number) =>
    grid
      .locator(`.sw-level-grid-cell.sw-level-grid-level-${level}`)
      .first()
      .evaluate((node) => getComputedStyle(node).backgroundColor);
  for (const scheme of ['Light', 'Dark']) {
    await page.getByRole('radio', { name: scheme, exact: true }).check();
    const fills = [
      await fillOf(0),
      await fillOf(1),
      await fillOf(2),
      await fillOf(3),
    ];
    for (let level = 1; level < 4; level += 1)
      expect(
        colorContrast(fills[level]!, fills[level - 1]!),
      ).toBeGreaterThanOrEqual(1.3);
    for (const value of ['26', '3'])
      expect(
        await textContrast(
          grid
            .locator('.sw-level-grid-value', {
              hasText: new RegExp(`^${value}$`),
            })
            .first(),
        ),
      ).toBeGreaterThanOrEqual(4.5);
  }
  await section.screenshot({
    path: testInfo.outputPath('level-grid-dark.png'),
  });
});
