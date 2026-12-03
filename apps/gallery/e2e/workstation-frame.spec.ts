import { expect, test, type Page } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

const station = (query: string) => `/?frame=workstation${query}`;

/**
 * Where the current row stands in the list's own box, in pixels past its
 * edges (0 or less: in view).
 */
function currentOutside(page: Page): Promise<number> {
  return page.locator('.sw-table-fill').evaluate((region) => {
    const view = region.getBoundingClientRect();
    const row = region.querySelector('[aria-current]')!.getBoundingClientRect();
    return Math.max(view.top - row.top, row.bottom - view.bottom);
  });
}

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
});

test('WorkstationFrame is exactly the window, its list filling the column with any number of rows', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'mobile-es', 'a desktop window');
  await page.setViewportSize({ width: 1366, height: 768 });
  const heights: number[] = [];
  for (const rows of [1, 6, 40]) {
    await page.goto(station(`&rows=${rows}`));
    const region = page.locator('.sw-table-fill');
    await expect(region).toBeVisible();
    expect(
      await page.evaluate(() => [
        document.documentElement.scrollHeight - window.innerHeight,
        document.documentElement.scrollWidth - window.innerWidth,
      ]),
    ).toEqual([0, 0]);
    heights.push((await region.boundingBox())!.height);
    expect(await currentOutside(page)).toBeLessThanOrEqual(1);
    await page.screenshot({ path: testInfo.outputPath(`rows-${rows}.png`) });
  }
  expect(new Set(heights).size).toBe(1);

  // The side is 25rem and flush; the two feet end on one line.
  const side = (await page.locator('.sw-workstation-side').boundingBox())!;
  expect(side.width).toBe(400);
  expect(side.x + side.width).toBe(1366);
  expect(side.y + side.height).toBe(768);
  const bottom = async (name: string) => {
    const box = (await page.getByRole('button', { name }).boundingBox())!;
    return box.y + box.height;
  };
  expect(await bottom('Finish')).toBeCloseTo(await bottom('Find bird'), 0);
  expect(await axeViolations(page, '.sw-workstation')).toEqual([]);

  // The current row is tinted edge to edge (an outline in forced colours).
  const row = page.locator('[aria-current]');
  if (testInfo.project.name === 'forced-colors')
    await expect(row).toHaveCSS('outline-style', 'solid');
  else
    await expect(row.locator('td').first()).not.toHaveCSS(
      'background-color',
      'rgba(0, 0, 0, 0)',
    );

  // A press on an earlier row makes it the current one where it stands.
  await page
    .locator('.sw-table-fill')
    .evaluate((region) => (region.scrollTop = 0));
  await page.locator('tbody tr').nth(2).click();
  await expect(page.locator('tbody tr').nth(2)).toHaveAttribute(
    'aria-current',
    'true',
  );
  expect(
    await page.locator('.sw-table-fill').evaluate((region) => region.scrollTop),
  ).toBe(0);

  // A bird found and added is the new current row, brought into view.
  await page.getByRole('button', { name: 'Find bird' }).click();
  await page.keyboard.type('egr');
  await page.keyboard.press('Enter');
  await expect(page.locator('[aria-current]')).toContainText('Little egret');
  expect(await currentOutside(page)).toBeLessThanOrEqual(1);

  // The one number the screen is for.
  await page.getByRole('button', { name: 'Finish' }).click();
  const figure = page.locator('.sw-text-figureLg');
  await expect(figure).toHaveCSS('font-size', '128px');
  await expect(figure).toHaveCSS('font-variant-numeric', 'tabular-nums');
});

test('WorkstationFrame keeps hidden words inside a long side, and a tall foot within reach', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'mobile-es', 'a desktop window');
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto(station(''));
  const side = page.locator('.sw-workstation-side-body');
  await expect(side).toBeVisible();
  const columns = page.locator('.sw-workstation-columns');
  const past = () =>
    columns.evaluate((node) => [
      node.scrollHeight - node.clientHeight,
      document.documentElement.scrollHeight - window.innerHeight,
    ]);
  expect(await past()).toEqual([0, 0]);

  await side.evaluate((node) => {
    const filler = document.createElement('div');
    filler.style.cssText = 'flex: none; height: 3000px';
    const hidden = document.createElement('span');
    hidden.className = 'sw-sr-only';
    hidden.textContent = 'Last of the list';
    node.append(filler, hidden);
  });
  // A named stop once measured, with the page and the columns still.
  await expect(side).toHaveAttribute('tabindex', '0');
  await expect(side).toHaveAttribute('role', 'group');
  expect(await past()).toEqual([0, 0]);
  expect(await axeViolations(page, '.sw-workstation')).toEqual([]);

  // A foot taller than the window: the columns scroll to its end.
  await page.locator('.sw-workstation-side-foot').evaluate((node) => {
    const tall = document.createElement('div');
    tall.style.height = '900px';
    node.prepend(tall);
  });
  const finish = page.getByRole('button', { name: 'Finish' });
  await finish.scrollIntoViewIfNeeded();
  await expect(finish).toBeInViewport({ ratio: 1 });
  expect((await past())[1]).toBe(0);
});

test('WorkstationFrame stacks on a phone and in a short window, every row shown', async ({
  page,
}) => {
  for (const size of [
    { width: 390, height: 844 },
    { width: 844, height: 390 },
  ]) {
    await page.setViewportSize(size);
    await page.goto(station('&rows=12&lang=es'));
    const region = page.locator('.sw-table-fill');
    await expect(region).toBeVisible();
    expect(
      await region.evaluate((node) => node.scrollHeight - node.clientHeight),
    ).toBeLessThanOrEqual(1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBe(0);
    const main = (await page.getByRole('main').boundingBox())!;
    const side = (await page.getByRole('complementary').boundingBox())!;
    expect(side.y).toBeCloseTo(main.y + main.height, 0);
  }
});
