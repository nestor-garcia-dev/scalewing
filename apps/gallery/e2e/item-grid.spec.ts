import { expect, test, type Page } from '@playwright/test';

import { axeViolations } from './axe-scan.js';
import { paintedTextContrast } from './contrast.js';

const isForced = (page: Page) =>
  page.evaluate(() => matchMedia('(forced-colors: active)').matches);

// The project's forcedColors option alone does not reach the page's media
// query, so it is asked for here, and checked.
test.beforeEach(async ({ page }, info) => {
  const forced = info.project.name === 'forced-colors';
  if (forced) await page.emulateMedia({ forcedColors: 'active' });
  expect(await isForced(page)).toBe(forced);
});

async function open(page: Page, theme = 'light') {
  await page.addInitScript((scheme) => {
    localStorage.setItem('scalewing-gallery-palette', 'lime');
    localStorage.setItem('scalewing-gallery-color-scheme', scheme);
  }, theme);
  await page.goto('/#item-grid');
  const section = page.locator('#item-grid');
  await section.scrollIntoViewIfNeeded();
  await expect(
    section.getByRole('list', { name: 'Group 1 hides' }),
  ).toBeVisible();
  return section;
}

for (const theme of ['light', 'dark'])
  test(`ItemGrid reads well closed and open, ${theme}`, async ({
    page,
  }, info) => {
    const section = await open(page, theme);
    const forced = info.project.name === 'forced-colors';
    const check = async () => {
      expect(
        await axeViolations(page, '#item-grid .sw-item-grid', {
          contrast: !forced,
        }),
      ).toEqual([]);
    };
    await check();
    if (forced)
      for (const words of await section
        .locator('.sw-item-grid-cell > .sw-text-label')
        .all())
        expect(await paintedTextContrast(words)).toBeGreaterThanOrEqual(4.5);
    await section.screenshot({ path: info.outputPath(`closed-${theme}.png`) });
    await section.getByRole('button', { name: 'Reed bed, Group 1' }).click();
    await expect(page.getByRole('menu')).toBeVisible();
    await check();
    await page.screenshot({ path: info.outputPath(`open-${theme}.png`) });
  });

test('a keyboard alone edits the list and never loses its place', async ({
  page,
}) => {
  const section = await open(page);
  const cell = (name: string) =>
    section.getByRole('button', { name, exact: true });
  const run = async (name: string, command: string) => {
    await expect(cell(name)).toBeFocused();
    await page.keyboard.press('Enter');
    const item = page.getByRole('menuitem', { name: command });
    for (let step = 0; step < 3; step += 1) {
      if (await item.evaluate((node) => node === document.activeElement)) break;
      await page.keyboard.press('ArrowDown');
    }
    await expect(item).toBeFocused();
    await page.keyboard.press('Enter');
  };
  await cell('Reed bed, Group 1').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  await expect(cell('Reed bed, Group 1')).toBeFocused();
  await run('Reed bed, Group 1', 'Remove');
  // Moving a hide leaves the focus in the group it left.
  await run('Marsh, Group 1', 'Move to group 2');
  await cell('Marsh, Group 2').click();
  await expect(
    page.getByRole('menuitem', { name: 'Move to group 1' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await cell(
    'Observatorio del estuario de la Reserva Natural del Sur, Group 1',
  ).focus();
  await run(
    'Observatorio del estuario de la Reserva Natural del Sur, Group 1',
    'Remove',
  );
  await run('North blind, Group 1', 'Remove');
  await expect(
    section.getByRole('button', { name: 'Put every hide back' }),
  ).toBeFocused();
});

test('cells are even, hold their words, and stand one to a row when narrow', async ({
  page,
}, info) => {
  const section = await open(page);
  const measure = () =>
    section.getByRole('list', { name: 'Group 1 hides' }).evaluate((list) =>
      [...list.querySelectorAll('.sw-item-grid-cell')].map((cell) => {
        const box = cell.getBoundingClientRect();
        const words = cell
          .querySelector('.sw-text-label')!
          .getBoundingClientRect();
        return {
          left: Math.round(box.left),
          width: Math.round(box.width),
          height: box.height,
          holds: words.right <= box.right && words.bottom <= box.bottom,
        };
      }),
    );
  const wide = await measure();
  expect(new Set(wide.map((cell) => cell.left)).size).toBe(2);
  expect(new Set(wide.map((cell) => cell.width)).size).toBe(1);
  expect(wide.every((cell) => cell.holds && cell.height >= 44)).toBe(true);

  await section
    .locator('.sw-item-grid')
    .first()
    .evaluate((grid) => {
      (grid as HTMLElement).style.width = '280px';
    });
  const narrow = await measure();
  expect(new Set(narrow.map((cell) => cell.left)).size).toBe(1);
  expect(narrow.every((cell) => cell.holds)).toBe(true);
  await section.screenshot({ path: info.outputPath('narrow.png') });
});

test('a removal confirmed in a dialog leaves the focus in the list', async ({
  page,
}) => {
  const section = await open(page);
  const cell = (name: string) =>
    section.getByRole('button', { name, exact: true });
  const close = async (name: string, answer: string) => {
    await cell(name).focus();
    await page.keyboard.press('Enter');
    await page.getByRole('menuitem', { name: 'Close for the season' }).click();
    await page
      .getByRole('button', { name: answer, exact: true })
      .press('Enter');
    await expect(page.getByRole('dialog')).toBeHidden();
  };
  await close('Reed bed, Group 1', 'Keep it');
  await expect(cell('Reed bed, Group 1')).toBeFocused();
  await close('Reed bed, Group 1', 'Close it');
  await expect(cell('Marsh, Group 1')).toBeFocused();
  // The last of its group: the page places the focus.
  await close('Dune, Group 2', 'Close it');
  await expect(
    section.getByRole('button', { name: 'Put every hide back' }),
  ).toBeFocused();
});

test('right to left, a cell starts with its mark at the right', async ({
  page,
}) => {
  const section = await open(page);
  await page.evaluate(() => {
    document.documentElement.dir = 'rtl';
  });
  const [mark, words] = await section
    .locator('.sw-item-grid-cell')
    .first()
    .evaluate((node) =>
      ['.sw-glyph-tile', '.sw-text-label'].map(
        (part) => node.querySelector(part)!.getBoundingClientRect().left,
      ),
    );
  expect(mark!).toBeGreaterThan(words!);
});
