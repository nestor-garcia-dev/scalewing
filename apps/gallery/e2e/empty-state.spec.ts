import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

test('EmptyState is a centred dashed panel that fits a page column and a card', async ({
  page,
}, testInfo) => {
  const forced = testInfo.project.name === 'forced-colors';
  if (forced) await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#empty-state');
  const section = page.locator('#empty-state');
  const inPage = section.getByTestId('empty-state-page');
  const panel = inPage.locator('.sw-empty-state');
  await expect(panel).toHaveCSS('border-top-style', 'dashed');
  await expect(panel).toHaveCSS('text-align', 'center');

  const title = section.getByRole('heading', {
    level: 2,
    name: 'No nests counted on the north island yet',
  });
  await expect(title).toBeVisible();
  // The glyph is decorative.
  await expect(panel.locator('.sw-empty-state-icon')).toHaveAttribute(
    'aria-hidden',
    'true',
  );

  // Centred: the glyph and the title share the panel's middle.
  const box = (await panel.boundingBox())!;
  const middle = box.x + box.width / 2;
  for (const part of [panel.locator('.sw-empty-state-icon'), title]) {
    const partBox = (await part.boundingBox())!;
    expect(
      Math.abs(partBox.x + partBox.width / 2 - middle),
    ).toBeLessThanOrEqual(1);
  }
  // It fills its column.
  const column = (await inPage.boundingBox())!;
  expect(Math.round(box.width)).toBe(Math.round(column.width));

  // The actions wrap inside the panel and never widen the page.
  const buttons = panel.locator('.sw-empty-state-actions').getByRole('button');
  await expect(buttons).toHaveCount(2);
  for (const button of await buttons.all()) {
    const b = (await button.boundingBox())!;
    expect(b.x).toBeGreaterThanOrEqual(box.x);
    expect(b.x + b.width).toBeLessThanOrEqual(box.x + box.width);
    expect(b.height).toBeGreaterThanOrEqual(
      testInfo.project.name === 'mobile-es' ? 44 : 0,
    );
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  // Inside a card under its own heading: an h3, inside the card's padding.
  const inCard = section.getByTestId('empty-state-card');
  await expect(
    inCard.getByRole('heading', { level: 3, name: 'No otters seen this week' }),
  ).toBeVisible();
  const card = (await inCard.boundingBox())!;
  const cardPanel = (await inCard.locator('.sw-empty-state').boundingBox())!;
  expect(cardPanel.x + cardPanel.width).toBeLessThanOrEqual(
    card.x + card.width + 0.5,
  );

  await section.screenshot({ path: testInfo.outputPath('empty-state.png') });
});

test('EmptyState stays centred in right-to-left', async ({ page }) => {
  await page.goto('/#empty-state');
  await page.evaluate(() =>
    document.documentElement.setAttribute('dir', 'rtl'),
  );
  const panel = page.getByTestId('empty-state-page').locator('.sw-empty-state');
  const box = (await panel.boundingBox())!;
  const title = (await panel.getByRole('heading').boundingBox())!;
  expect(
    Math.abs(title.x + title.width / 2 - (box.x + box.width / 2)),
  ).toBeLessThanOrEqual(1);
});

test('EmptyState steps are a numbered list centred as a block, its numbers lined up', async ({
  page,
}, testInfo) => {
  if (testInfo.project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#empty-state');
  const demo = page.getByTestId('empty-state-steps');
  const panel = demo.locator('.sw-empty-state');
  const list = panel.getByRole('list');
  await expect(list).toHaveJSProperty('tagName', 'OL');
  await expect(list).toHaveCSS('list-style-type', 'decimal');
  await expect(list).toHaveCSS('text-align', 'start');
  const items = list.getByRole('listitem');
  await expect(items).toHaveCount(3);
  await expect(items.first()).toHaveText(/^Strap the camera/);

  // Centred as a block inside the panel's padding.
  const box = (await panel.boundingBox())!;
  const listBox = (await list.boundingBox())!;
  expect(
    Math.abs(listBox.x + listBox.width / 2 - (box.x + box.width / 2)),
  ).toBeLessThanOrEqual(1);
  expect(listBox.x).toBeGreaterThan(box.x);
  expect(listBox.x + listBox.width).toBeLessThan(box.x + box.width);

  // Read from its start edge: each item's first letter starts at the same
  // x (a Range on its first character, not the item's box, which is always
  // the list's width), so the numbers in the margin line up; the long first
  // step wraps on a phone.
  const starts = await items.evaluateAll((elements) =>
    elements.map((element) => {
      const range = document.createRange();
      range.setStart(element.firstChild!, 0);
      range.setEnd(element.firstChild!, 1);
      return range.getBoundingClientRect().left;
    }),
  );
  expect(new Set(starts.map(Math.round)).size).toBe(1);
  // Not centred text: the shorter steps would start further in.
  const listLeft = (await list.boundingBox())!.x;
  expect(Math.round(starts[0]! - listLeft)).toBe(24);
  if (testInfo.project.name === 'mobile-es') {
    const first = (await items.first().boundingBox())!;
    expect(first.height).toBeGreaterThan(30);
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(
    await axeViolations(page, '[data-testid="empty-state-steps"]'),
  ).toEqual([]);
  await demo.screenshot({
    path: testInfo.outputPath('empty-state-steps.png'),
  });
});

test('EmptyState steps start from the right in right-to-left', async ({
  page,
}) => {
  await page.goto('/#empty-state');
  await page.evaluate(() =>
    document.documentElement.setAttribute('dir', 'rtl'),
  );
  const items = page
    .getByTestId('empty-state-steps')
    .locator('.sw-empty-state-steps > li');
  // Each item's words start at the same right edge (the sample words are
  // left-to-right, so their right end, not their first letter, is where a
  // right-to-left line starts).
  const ends = await items.evaluateAll((elements) =>
    elements.map((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect().right;
    }),
  );
  expect(new Set(ends.map(Math.round)).size).toBe(1);
  const list = page
    .getByTestId('empty-state-steps')
    .locator('.sw-empty-state-steps');
  await expect(list).toHaveCSS('padding-right', '24px');
  await expect(list).toHaveCSS('padding-left', '0px');
});
