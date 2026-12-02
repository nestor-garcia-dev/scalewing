import { expect, type Page, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

const name = 'Species on the marsh';

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name !== 'forced-colors') return;
  await page.emulateMedia({ forcedColors: 'active' });
});

/** Every console error and page error, to check none is a ResizeObserver loop. */
function errorsOf(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

/** The region's box, its scroll, its fit height and every tile's box. */
async function measure(page: Page) {
  return page.getByRole('group', { name }).evaluate((region) => {
    const box = region.getBoundingClientRect();
    return {
      top: box.top,
      bottom: box.bottom,
      height: box.height,
      client: region.clientHeight,
      scroll: region.scrollHeight,
      fit: (region as HTMLElement).style.getPropertyValue(
        '--sw-list-fit-height',
      ),
      mask: getComputedStyle(region).maskImage,
      tiles: Array.from(region.querySelectorAll('li')).map((tile) => {
        const each = tile.getBoundingClientRect();
        return { top: each.top, bottom: each.bottom };
      }),
      pageFits:
        document.documentElement.scrollHeight <=
        document.documentElement.clientHeight,
    };
  });
}

/** Each tile wholly in the region or wholly past it: no part of a row shows. */
function noRowCut(fitted: Awaited<ReturnType<typeof measure>>) {
  for (const tile of fitted.tiles) {
    const inside =
      tile.top >= fitted.top - 1 && tile.bottom <= fitted.bottom + 1;
    const past = tile.top >= fitted.bottom - 1;
    expect(inside || past).toBe(true);
  }
}

test('PersonPicker scrollRows fit: whole rows down to the line under them, the rest scrolling under a fade', async ({
  page,
}, testInfo) => {
  const errors = errorsOf(page);
  const phone = testInfo.project.name === 'mobile-es';
  const width = phone ? 390 : 1280;
  await page.setViewportSize({ width, height: phone ? 844 : 640 });
  await page.goto('/?frame=person-picker');
  const tiles = page.getByRole('list', { name }).getByRole('button');
  await expect(tiles).toHaveCount(30);

  const fitted = await measure(page);
  // The page fits the window, the list scrolls inside it.
  expect(fitted.pageFits).toBe(true);
  expect(fitted.scroll).toBeGreaterThan(fitted.client);
  expect(fitted.fit).toMatch(/px$/);
  noRowCut(fitted);
  // The line under the tiles is in the window.
  await expect(page.getByText('Tallies close at dusk.')).toBeInViewport();
  // The tiles fade into the page at the edge with more past it; forced
  // colours draw no fade.
  const region = page.getByRole('group', { name });
  await expect(region).toHaveClass(/sw-scroll-more-bottom/);
  if (testInfo.project.name === 'forced-colors')
    expect(fitted.mask).toBe('none');
  else expect(fitted.mask).toContain('linear-gradient');
  await page.screenshot({ path: testInfo.outputPath('person-picker-fit.png') });

  // A shorter window: the region gives up whole rows, the page still fits.
  await page.setViewportSize({ width, height: phone ? 700 : 520 });
  await expect
    .poll(async () => (await measure(page)).height)
    .toBeLessThan(fitted.height - 50);
  const shorter = await measure(page);
  expect(shorter.pageFits).toBe(true);
  noRowCut(shorter);
  // A taller one gives them back.
  await page.setViewportSize({ width, height: phone ? 844 : 640 });
  await expect
    .poll(async () => Math.round((await measure(page)).height))
    .toBe(Math.round(fitted.height));

  // Scrolled to the end, the fade moves to the top.
  await region.evaluate((node) => node.scrollTo({ top: node.scrollHeight }));
  await expect(region).toHaveClass(/sw-scroll-more-top/);
  await expect(region).not.toHaveClass(/sw-scroll-more-bottom/);

  // Narrowed to species that fit, the tiles stop scrolling.
  await page.getByRole('searchbox', { name: 'Find a species' }).fill('g');
  await expect(tiles).toHaveText(['Gadwall', 'Garganey', 'Godwit', 'Grebe']);
  await expect
    .poll(async () => {
      const narrowed = await measure(page);
      return narrowed.scroll <= narrowed.client && narrowed.fit === '';
    })
    .toBe(true);
  await expect(region).not.toHaveClass(/sw-scroll-more/);

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(await axeViolations(page, 'main')).toEqual([]);
  // Measuring on every resize never loops the ResizeObserver.
  expect(errors.filter((error) => /ResizeObserver/.test(error))).toEqual([]);
});

test('PersonPicker scrollRows fit shows every tile, unbounded, when they all fit', async ({
  page,
}) => {
  const errors = errorsOf(page);
  // Five rows of three in a 1280 × 900 window, on every project.
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/?frame=person-picker&count=13');
  const tiles = page.getByRole('list', { name }).getByRole('button');
  await expect(tiles).toHaveCount(13);
  const all = await measure(page);
  expect(all.fit).toBe('');
  expect(all.tiles).toHaveLength(13);
  for (const tile of all.tiles)
    expect(tile.bottom).toBeLessThanOrEqual(all.bottom + 1);
  expect(all.pageFits).toBe(true);
  await expect(page.getByRole('group', { name })).not.toHaveClass(
    /sw-scroll-more/,
  );
  expect(errors.filter((error) => /ResizeObserver/.test(error))).toEqual([]);
});
