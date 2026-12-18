import { expect, test, type Page } from '@playwright/test';

import { axeViolations } from './axe-scan.js';
import { paintedTextContrast } from './contrast.js';

/** Opens the frame with the lime palette, whose pale fill is the hard case. */
async function open(page: Page, query = '', theme = 'light') {
  await page.addInitScript((scheme) => {
    localStorage.setItem('scalewing-gallery-palette', 'lime');
    localStorage.setItem('scalewing-gallery-color-scheme', scheme);
  }, theme);
  await page.goto(`/?frame=step-page${query}`);
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-theme]').first()).toHaveAttribute(
    'data-theme',
    theme,
  );
}

// The project's forcedColors option alone does not reach the page's media
// query, so it is asked for here, and checked.
test.beforeEach(async ({ page }, info) => {
  const forced = info.project.name === 'forced-colors';
  if (forced) await page.emulateMedia({ forcedColors: 'active' });
  expect(
    await page.evaluate(() => matchMedia('(forced-colors: active)').matches),
  ).toBe(forced);
});

const scrolls = (page: Page) =>
  page.evaluate(
    () => document.documentElement.scrollHeight > window.innerHeight,
  );

const overflows = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

/** Grid words cut by their cell, or broken across two lines. */
const spilled = (page: Page) =>
  page.evaluate(() =>
    [
      ...document.querySelectorAll('.sw-radio-group-grid .sw-radio-group-text'),
    ].flatMap((text) => {
      const cell = text
        .closest('.sw-radio-group-option')!
        .getBoundingClientRect();
      const node = text.firstChild as globalThis.Text;
      return [...node.data.matchAll(/\S+/gu)].flatMap((word) => {
        const range = document.createRange();
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const lines = new Set(
          [...range.getClientRects()].map((rect) => Math.round(rect.top)),
        );
        const box = range.getBoundingClientRect();
        const inside =
          box.left >= cell.left &&
          box.right <= cell.right &&
          box.bottom <= cell.bottom;
        return lines.size === 1 && inside ? [] : [word[0]];
      });
    }),
  );

for (const lang of ['en', 'es'])
  test(`the first page fits a 1366 x 680 window (${lang})`, async ({
    page,
  }, info) => {
    test.skip(info.project.name !== 'desktop-en');
    await page.setViewportSize({ width: 1366, height: 680 });
    await open(page, `&density=compact&lang=${lang}`);
    expect(await spilled(page)).toEqual([]);
    await page.screenshot({ path: info.outputPath(`fit-${lang}.png`) });
    expect(await scrolls(page)).toBe(false);
  });

for (const theme of ['light', 'dark'])
  for (const query of ['', '&page=4', '&lang=es', '&page=4&lang=es'])
    test(`passes axe with whole words: ${theme} ${query || 'first'}`, async ({
      page,
    }, info) => {
      await open(page, query, theme);
      const forced = info.project.name === 'forced-colors';
      expect(
        await axeViolations(page, '.sw-step-page', { contrast: !forced }),
      ).toEqual([]);
      // axe reads authored colours there, so measure what is painted.
      if (forced) {
        const words = page.locator(
          [
            'h1',
            '.sw-radio-group-legend',
            '.sw-radio-group-text',
            '.sw-radio-group-option-description',
            '.sw-step-page-foot .sw-button',
          ].join(', '),
        );
        expect(await words.count()).toBeGreaterThan(1);
        for (const word of await words.all())
          expect(await paintedTextContrast(word)).toBeGreaterThanOrEqual(4.5);
      }
      expect(await spilled(page)).toEqual([]);
      expect(await overflows(page)).toBe(false);
      await page.screenshot({
        fullPage: true,
        path: info.outputPath(`${theme}${query.replaceAll('&', '-')}.png`),
      });
    });

test('320 px reflows with no sideways scroll', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop-en');
  await page.setViewportSize({ width: 320, height: 640 });
  for (const query of ['&lang=es', '&page=4&lang=es']) {
    await open(page, query);
    expect(await overflows(page)).toBe(false);
    expect(await spilled(page)).toEqual([]);
    await page.screenshot({
      fullPage: true,
      path: info.outputPath(`narrow${query.replaceAll('&', '-')}.png`),
    });
  }
});

test('the pinned foot never hides the focused control', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop-en');
  for (const [width, query] of [
    [390, '&page=4'],
    [320, '&page=4&lang=es'],
    [320, '&lang=es'],
  ] as const) {
    await page.setViewportSize({ width, height: 600 });
    await open(page, query);
    expect(await scrolls(page)).toBe(true);
    await page.locator('.sw-step-page-close').focus();
    for (let stop = 0; stop < 4; stop += 1) {
      await page.keyboard.press('Tab');
      const clear = await page.evaluate(() => {
        const active = document.activeElement!;
        if (active.closest('.sw-step-page-foot')) return true;
        const foot = document.querySelector('.sw-step-page-foot')!;
        return (
          active.getBoundingClientRect().bottom <=
          foot.getBoundingClientRect().top + 1
        );
      });
      expect(clear).toBe(true);
    }
  }
});

test('arrow keys move the choice, and the chosen cell stands apart', async ({
  page,
}, info) => {
  await open(page);
  const boys = page.getByRole('radio', { name: 'Boys', exact: true });
  await boys.focus();
  await page.keyboard.press('ArrowRight');
  const girls = page.getByRole('radio', { name: 'Girls', exact: true });
  await expect(girls).toBeChecked();
  const look = (name: string) =>
    page.getByRole('radio', { name, exact: true }).evaluate((input) => {
      const style = getComputedStyle(input.closest('label')!);
      return [style.backgroundColor, style.borderTopColor, style.outlineStyle];
    });
  const [chosenFill, , ring] = await look('Girls');
  const [otherFill] = await look('Boys');
  expect(chosenFill).not.toBe(otherFill);
  expect(ring).toBe('solid');
  await page.screenshot({ path: info.outputPath('chosen-focus.png') });
});

test('a short window gives the foot back to the page', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop-en');
  await page.setViewportSize({ width: 683, height: 340 });
  await open(page, '&page=4');
  expect(
    await page
      .locator('.sw-step-page-foot')
      .evaluate((foot) => getComputedStyle(foot).position),
  ).toBe('static');
});

test('reached steps, small labels and quiet words are drawn as designed', async ({
  page,
}, info) => {
  await open(page);
  const fill = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((node) => getComputedStyle(node).backgroundColor);
  expect(await fill('.sw-step-page-segment-reached')).not.toBe(
    await fill('.sw-step-page-segment:not(.sw-step-page-segment-reached)'),
  );
  const colour = (text: string) =>
    page
      .getByText(text, { exact: true })
      .first()
      .evaluate((node) => getComputedStyle(node).color);
  expect(await colour('Name')).toBe(await colour('Watchers'));

  // Back's words start where the column does; in forced colours its edge does.
  const forced = info.project.name === 'forced-colors';
  await open(page, '&page=4');
  const [start, title] = await page.evaluate((byEdge) => {
    const back = document.querySelector('.sw-step-page-back')!;
    const words = document.createRange();
    words.selectNodeContents(back);
    return [
      (byEdge ? back : words).getBoundingClientRect().left,
      document.querySelector('h1')!.getBoundingClientRect().left,
    ];
  }, forced);
  expect(Math.abs(start! - title!)).toBeLessThanOrEqual(1);
});

test('a title field shows its focus, its error and that it is locked', async ({
  page,
}) => {
  await open(page);
  const input = page.locator('.sw-field-title input');
  const look = () =>
    input.evaluate((node) => {
      const style = getComputedStyle(node);
      return [
        style.borderBottomColor,
        style.borderBottomStyle,
        style.boxShadow,
        style.outlineStyle,
      ].join('|');
    });
  const seen = [await look()];
  await input.focus();
  seen.push(await look());
  await input.evaluate((node) => {
    node.closest('.sw-field')!.classList.add('sw-field-invalid');
  });
  seen.push(await look());
  await input.blur();
  seen.push(await look());
  await input.evaluate((node) => {
    node.closest('.sw-field')!.classList.remove('sw-field-invalid');
    (node as HTMLInputElement).disabled = true;
  });
  seen.push(await look());
  // Resting, focused, focused with an error, with an error, and locked.
  expect(new Set(seen).size).toBe(5);
});

test('an error marks every cell, and right to left mirrors the close mark', async ({
  page,
}) => {
  await page.goto('/#radio-group');
  const edge = (name: string, value: string) =>
    page
      .locator('#radio-group')
      .getByRole('group', { name, exact: true })
      .getByRole('radio', { name: value, exact: true })
      .evaluate(
        (input) => getComputedStyle(input.closest('label')!).borderTopColor,
      );
  const plain = await edge('Tide to count at', 'High tide');
  for (const count of ['1', '2', '3', '4', '5'])
    expect(await edge('Hides', count)).not.toBe(plain);

  await open(page);
  const gap = () =>
    page.evaluate(() => {
      const disc = document
        .querySelector('.sw-step-page-close-disc')!
        .getBoundingClientRect();
      const row = document
        .querySelector('.sw-step-page-bar')!
        .getBoundingClientRect();
      return document.documentElement.dir === 'rtl'
        ? disc.left - row.left
        : row.right - disc.right;
    });
  expect(Math.abs(await gap())).toBeLessThanOrEqual(1);
  await page.evaluate(() => {
    document.documentElement.dir = 'rtl';
  });
  expect(Math.abs(await gap())).toBeLessThanOrEqual(1);
  // Without the progress row it still stands at the line's end.
  await page.evaluate(() => {
    document.querySelector('.sw-step-page-progress')!.remove();
  });
  expect(Math.abs(await gap())).toBeLessThanOrEqual(1);
});
