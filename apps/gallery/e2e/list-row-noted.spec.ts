import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name !== 'forced-colors') return;
  await page.emulateMedia({ forcedColors: 'active' });
});

test('A noted ListRow keeps its tag and action on the top line, the note under it in the row text', async ({
  page,
}, testInfo) => {
  await page.goto('/#list-group');
  const traps = page.getByRole('list', { name: 'Camera traps' });
  const items = traps.getByRole('listitem');
  await expect(items).toHaveCount(3);

  // A plain list in a card: no hairline above its first row, one between rows.
  await expect(items.first()).toHaveCSS('border-top-width', '0px');
  await expect(items.nth(1)).toHaveCSS('border-top-width', '1px');

  for (const index of [1, 2]) {
    const item = items.nth(index);
    const row = item.locator('.sw-list-row');
    const title = (await row.locator('.sw-list-row-title').boundingBox())!;
    const detail = (await row.locator('.sw-list-row-detail').boundingBox())!;
    const tag = (await row.locator('.sw-list-row-tag').boundingBox())!;
    const note = (await row.locator('.sw-list-row-note').boundingBox())!;
    const action = (await item
      .getByRole('button', { name: /^Remove Trap/ })
      .boundingBox())!;

    // The tag is beside the title, on the top line (title and detail).
    expect(tag.x).toBeGreaterThan(title.x);
    expect(tag.y).toBeGreaterThanOrEqual(title.y - 1);
    expect(tag.y + tag.height).toBeLessThanOrEqual(
      detail.y + detail.height + 1,
    );
    // The action sits on the top line too, above the note: centred where an
    // unlined row's would be (a title and one detail line), so exactly on
    // the top line's middle while the detail keeps to one line.
    const actionMiddle = action.y + action.height / 2;
    expect(actionMiddle).toBeGreaterThan(title.y);
    expect(actionMiddle).toBeLessThan(detail.y + detail.height);
    expect(action.y + action.height).toBeLessThanOrEqual(note.y + 1);
    if (detail.height < 20)
      expect(
        Math.abs(actionMiddle - (title.y + detail.y + detail.height) / 2),
      ).toBeLessThanOrEqual(2);
    // The note runs under the top line, across the row.
    expect(note.y).toBeGreaterThanOrEqual(detail.y + detail.height);
  }

  // The note is in the row's text, never larger than the title; a muted
  // Text in it keeps its colour and takes the note's size.
  const titleSize = await items
    .nth(1)
    .locator('.sw-list-row-title')
    .evaluate((node) => parseFloat(getComputedStyle(node).fontSize));
  const noteStyle = (index: number, selector: string) =>
    items
      .nth(index)
      .locator(selector)
      .evaluate((node) => {
        const style = getComputedStyle(node);
        return {
          size: parseFloat(style.fontSize),
          weight: style.fontWeight,
          color: style.color,
        };
      });
  const plain = await noteStyle(1, '.sw-list-row-note');
  const quiet = await noteStyle(2, '.sw-list-row-note .sw-text-body');
  expect(plain.size).toBe(15);
  expect(plain.size).toBeLessThanOrEqual(titleSize);
  expect(plain.weight).toBe('400');
  expect(quiet.size).toBe(15);
  if (testInfo.project.name !== 'forced-colors')
    expect(quiet.color).not.toBe(plain.color);

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  expect(
    await axeViolations(page, '[aria-labelledby="list-group-traps"]'),
  ).toEqual([]);
  await traps
    .locator('xpath=ancestor::*[contains(@class, "sw-card")][1]')
    .screenshot({ path: testInfo.outputPath('list-row-noted.png') });
});

test('DataTable inCard on a phone: plain rows with no hairline above the first', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile-es', 'Phone rows only');
  await page.goto('/#data-table');
  const list = page
    .locator('#data-table .sw-list-group-plain')
    .first()
    .locator(':scope > .sw-list, :scope > .sw-list-group-scroll > .sw-list')
    .first();
  const items = list.locator(':scope > .sw-list-item');
  await expect(items.nth(1)).toBeVisible();
  await expect(items.first()).toHaveCSS('border-top-width', '0px');
  await expect(items.nth(1)).toHaveCSS('border-top-width', '1px');
});
