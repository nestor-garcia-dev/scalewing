import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name !== 'forced-colors') return;
  await page.emulateMedia({ forcedColors: 'active' });
});

test('PersonPicker opens on its first name, three across or one a row on a phone, and chooses', async ({
  page,
}, testInfo) => {
  await page.goto('/#person-picker');
  const card = page.getByTestId('person-picker-short');
  await card.getByRole('button', { name: 'Open the colony count' }).click();
  const list = card.getByRole('list', { name: 'Counters at the heron colony' });
  const tiles = list.getByRole('button');
  await expect(tiles).toHaveCount(5);
  await expect(tiles.first()).toBeFocused();
  // No search under 13 people.
  await expect(card.getByRole('searchbox')).toHaveCount(0);

  const boxes = await tiles.evaluateAll((nodes) =>
    nodes.map((node) => {
      const box = node.getBoundingClientRect();
      return { y: box.y, height: box.height };
    }),
  );
  for (const box of boxes) expect(box.height).toBeGreaterThanOrEqual(56);
  const firstRow = boxes.filter((box) => Math.abs(box.y - boxes[0]!.y) < 1);
  expect(firstRow).toHaveLength(testInfo.project.name === 'mobile-es' ? 1 : 3);

  await card
    .getByRole('button', { name: 'Chioma E., out on the marsh' })
    .click();
  await expect(card.getByRole('status')).toHaveText('Chosen: Chioma E.');
  // Off the tile: axe reads the resting colours, not the hover fill.
  await page.mouse.move(0, 0);
  expect(
    await axeViolations(page, '[data-testid="person-picker-short"]'),
  ).toEqual([]);
});

test('PersonPicker narrows a long list by the start of a name, scrolling four rows at a time', async ({
  page,
}, testInfo) => {
  await page.goto('/#person-picker');
  const card = page.getByTestId('person-picker-search');
  const name = 'Every counter at the marsh this season';
  const region = card.getByRole('group', { name });
  const list = region.getByRole('list', { name });
  await expect(list.getByRole('button')).toHaveCount(16);
  // The status waits, empty and taking no room, before anything is typed.
  const status = card.getByRole('status');
  await expect(status).toHaveText('');
  expect((await status.boundingBox())?.height ?? 0).toBe(0);

  // The tiles scroll inside their region, which shows four rows.
  const sizes = await region.evaluate((node) => ({
    client: node.clientHeight,
    scroll: node.scrollHeight,
  }));
  expect(sizes.scroll).toBeGreaterThan(sizes.client);
  const rowsShown = 4;
  const tileHeight = await list
    .getByRole('button')
    .first()
    .evaluate((node) => node.getBoundingClientRect().height);
  expect(sizes.client).toBeGreaterThanOrEqual(tileHeight * rowsShown);

  const find = card.getByRole('searchbox', { name: 'Find your name' });
  await find.fill('an');
  await expect(list.getByRole('button')).toHaveText(['Ana R.', 'Ángel R.']);
  await expect(find).toBeFocused();
  await find.fill('OS');
  await expect(list.getByRole('button')).toHaveText(['Óscar R.']);
  await find.fill('zz');
  await expect(card.getByRole('status')).toHaveText(
    'No counter’s name starts with that.',
  );
  await expect(card.getByRole('list')).toHaveCount(0);
  await find.fill('');
  await expect(
    card.getByRole('list', { name }).getByRole('button'),
  ).toHaveCount(16);

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(
    await axeViolations(page, '[data-testid="person-picker-search"]'),
  ).toEqual([]);
  await card.screenshot({ path: testInfo.outputPath('person-picker.png') });
});
