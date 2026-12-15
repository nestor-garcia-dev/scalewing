import { expect, type Locator, type Page, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

const schemes = ['light', 'dark'] as const;

async function open(page: Page, id: string, colorScheme: 'light' | 'dark') {
  const forcedColors =
    test.info().project.name === 'forced-colors' ? 'active' : 'none';
  await page.emulateMedia({ colorScheme, forcedColors });
  await page.goto(`/#${id}`);
  const section = page.locator(`#${id}`);
  await section.scrollIntoViewIfNeeded();
  return section;
}

/** The CSS inch: a printed label's real size on screen. */
const inch = 96;

for (const colorScheme of schemes) {
  test(`DataTable selection checks rows across pages (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'data-table-selection', colorScheme);
    const box = section.getByTestId('data-table-selection');
    const all = box.getByRole('checkbox', { name: 'Check all' });
    const count = box.getByRole('status');
    await expect(count).toHaveText('2 nest boxes selected');
    await expect(all).toHaveAttribute('aria-checked', 'mixed');
    expect(
      await axeViolations(page, '[data-testid="data-table-selection"]'),
    ).toEqual([]);
    await box.screenshot({
      path: testInfo.outputPath(`data-table-selection-${colorScheme}.png`),
    });

    // Space toggles a row's box.
    const third = box.getByRole('checkbox', { name: 'Select Box 03' });
    await third.focus();
    await page.keyboard.press('Space');
    await expect(third).toBeChecked();
    await expect(count).toHaveText('3 nest boxes selected');

    // The header's box checks every row the list holds, on every page.
    await all.click();
    await expect(count).toHaveText('20 nest boxes selected');
    await expect(all).toBeChecked();
    await expect(all).not.toHaveAttribute('aria-checked', 'mixed');

    const phone = testInfo.project.name === 'mobile-es';
    if (!phone) {
      // Another page's rows are checked too, and sorting keeps them.
      await box.getByRole('button', { name: 'Next page' }).click();
      await expect(
        box.getByRole('checkbox', { name: 'Select Box 12' }),
      ).toBeChecked();
      await box.getByRole('button', { name: 'Eggs' }).click();
      await expect(box.getByRole('checkbox').nth(1)).toBeChecked();
      // A chosen row is drawn selected.
      await expect(box.locator('tbody tr').first()).toHaveClass(
        /sw-table-row-selected/,
      );
    } else {
      // A phone draws the header's box with its name, each box at a row's end.
      await expect(box.getByText('Check all')).toBeVisible();
      expect(await box.locator('table').count()).toBe(0);
    }
    await all.click();
    await expect(count).toHaveText('0 nest boxes selected');
  });

  test(`DataTable selection in a card marks a row by its box alone (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    await open(page, 'data-table-selection', colorScheme);
    const card = page.getByTestId('data-table-selection-card');
    await card.scrollIntoViewIfNeeded();
    const status = card.getByRole('status');
    await expect(status).toHaveText('1 of 4 selected');
    const phone = testInfo.project.name === 'mobile-es';
    if (!phone) {
      const first = card.getByRole('checkbox', { name: 'Select Box 03' });
      await expect(first).toBeChecked();
      // No selected bar: the flush check cell has no padding to hold it.
      await expect(card.locator('.sw-table-row-selected')).toHaveCount(0);
      // The boxes line up with the card's title.
      const title = (await card.getByRole('heading').boundingBox())!;
      const all = (await card
        .getByRole('checkbox', { name: 'Select all' })
        .boundingBox())!;
      expect(Math.abs(all.x - title.x)).toBeLessThanOrEqual(1);
      // The total row keeps its cells under the columns.
      await expect(card.locator('tfoot tr > *')).toHaveCount(4);
    }
    await card.getByRole('checkbox', { name: 'Select all' }).click();
    await expect(status).toHaveText('4 of 4 selected');
    expect(
      await axeViolations(page, '[data-testid="data-table-selection-card"]'),
    ).toEqual([]);
    await card.screenshot({
      path: testInfo.outputPath(`data-table-selection-card-${colorScheme}.png`),
    });
  });

  test(`LabelSheet in a Dialog fits its tags once the Dialog opens (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'label-sheet', colorScheme);
    await section.getByRole('button', { name: 'Preview in a dialog' }).click();
    const dialog = page.getByRole('dialog', { name: 'Print shelf tags' });
    await expect(dialog).toBeVisible();
    const box = dialog.getByRole('article').first();
    await expect(box).toHaveAccessibleName(
      'Meadow Wild Bird Seed Mix Value Pack, box',
    );
    // Mounted while the Dialog was closed, it fitted itself on opening:
    // its department and day joined, its bars whole inside the tag.
    await expect(box.locator('.sw-shelf-label-meta > span')).toHaveText([
      'Bird food · Dec 8',
    ]);
    expect(
      await box.evaluate((node) => node.scrollHeight - node.clientHeight),
    ).toBeLessThanOrEqual(0);
    const bars = (await box.locator('svg.sw-shelf-label-bars').boundingBox())!;
    const tag = (await box.boundingBox())!;
    expect(bars.width).toBeGreaterThanOrEqual(1.175 * inch);
    expect(bars.y + bars.height).toBeLessThanOrEqual(tag.y + tag.height);
    await expect(box.locator('.sw-shelf-label-digits')).toBeVisible();
    await dialog.screenshot({
      path: testInfo.outputPath(`label-sheet-dialog-${colorScheme}.png`),
    });
  });

  test(`ShelfLabel lays out tags at their real size (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'shelf-label', colorScheme);
    const box = section.getByTestId('shelf-label');
    const tags = box.getByRole('article');
    await expect(tags).toHaveCount(13);
    const seed = tags.first();
    await expect(seed).toHaveAccessibleName('Meadow Wild Bird Seed Mix');
    const seedBox = (await seed.boundingBox())!;
    expect(Math.round(seedBox.width)).toBe(2.75 * inch);
    expect(Math.round(seedBox.height)).toBe(1.25 * inch);
    const roll = tags.nth(7);
    expect(Math.round((await roll.boundingBox())!.width)).toBe(
      Math.round(2.4 * inch),
    );
    // Bars and digits under them; a case's code is digits only.
    await expect(seed.locator('.sw-shelf-label-digits')).toHaveText(
      '0 12345 67890 5',
    );
    await expect(seed.locator('svg.sw-shelf-label-bars')).toBeVisible();
    const caseTag = tags.nth(1);
    await expect(caseTag.locator('svg')).toHaveCount(0);
    await expect(caseTag.locator('.sw-shelf-label-digits')).toHaveText(
      '1 00 12345 67891 9',
    );
    // Every part keeps inside its tag.
    for (let index = 0; index < 13; index += 1) {
      const overflow = await tags
        .nth(index)
        .evaluate(
          (node) =>
            node.scrollHeight -
            node.clientHeight +
            node.scrollWidth -
            node.clientWidth,
        );
      expect(overflow, `tag ${index}`).toBeLessThanOrEqual(0);
      // Nothing is cut out of sight: the head and the middle hold their words.
      const hidden = await tags
        .nth(index)
        .locator(
          ':scope > .sw-shelf-label-head, :scope > .sw-shelf-label-middle, .sw-shelf-label-meta > span',
        )
        .evaluateAll((nodes) =>
          nodes.map(
            (node) =>
              node.scrollHeight -
              node.clientHeight +
              Math.max(0, node.scrollWidth - node.clientWidth),
          ),
        );
      for (const extra of hidden)
        expect(extra, `tag ${index} hides words`).toBeLessThanOrEqual(0);
      // Its rows never overlap: the head, the small lines, the foot.
      const rows = await tags
        .nth(index)
        .locator(':scope > :not(.sw-shelf-label-flag)')
        .evaluateAll((nodes) =>
          nodes.map((node) => {
            const box = node.getBoundingClientRect();
            return { top: box.top, bottom: box.bottom };
          }),
        );
      for (let row = 1; row < rows.length; row += 1)
        expect(
          rows[row]!.top,
          `tag ${index} row ${row}`,
        ).toBeGreaterThanOrEqual(rows[row - 1]!.bottom - 0.5);
      // The bars keep their full width, at or over GS1's 80 % (1.175 in.).
      const bars = tags.nth(index).locator('svg.sw-shelf-label-bars');
      if ((await bars.count()) > 0)
        expect((await bars.boundingBox())!.width).toBeGreaterThanOrEqual(
          1.175 * inch,
        );
    }
    expect(await axeViolations(page, '[data-testid="shelf-label"]')).toEqual(
      [],
    );
    await box.screenshot({
      path: testInfo.outputPath(`shelf-label-${colorScheme}.png`),
    });
  });

  test(`LabelSheet lays out Letter pages with cut lines and a start (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'label-sheet', colorScheme);
    const box = section.getByTestId('label-sheet');
    const sheet = box.getByRole('group', { name: 'Shelf tags' });
    const paper = sheet.locator('.sw-label-sheet-page').first();
    const pageBox = (await paper.boundingBox())!;
    expect(Math.round(pageBox.width)).toBe(8.5 * inch);
    expect(Math.round(pageBox.height)).toBe(11 * inch);
    // Start at tag 4: three hatched positions, the first tag in the fourth.
    await expect(sheet.locator('.sw-label-sheet-skip')).toHaveCount(3);
    const fourth = sheet.locator('.sw-label-sheet-cell').nth(3);
    await expect(fourth.getByRole('article')).toHaveAccessibleName(
      'Meadow Wild Bird Seed Mix',
    );
    const cell = (await fourth.boundingBox())!;
    // Within a pixel of the sheet's insets (the boxes round to the pixel).
    expect(Math.abs(cell.x - pageBox.x - 0.125 * inch)).toBeLessThanOrEqual(1);
    expect(
      Math.abs(cell.y - pageBox.y - (0.5 * inch + 1.25 * inch)),
    ).toBeLessThanOrEqual(1);
    expect(await axeViolations(page, '[data-testid="label-sheet"]')).toEqual(
      [],
    );
    // The page scrolls sideways inside its stage on a phone, never the page.
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBe(0);
    await paper.screenshot({
      path: testInfo.outputPath(`label-sheet-${colorScheme}.png`),
    });

    await box.getByRole('radio', { name: 'Signs' }).click();
    const sign = box
      .getByRole('group', { name: 'Signs' })
      .locator('.sw-label-sheet-page');
    await expect(sign).toHaveCount(1);
    // A sign has room for every field: nothing gives way.
    await expect(sign.locator('.sw-shelf-label-detail')).toHaveText('5 lb');
    await expect(sign.locator('.sw-shelf-label-lines > span')).toHaveCount(2);
    await expect(sign.locator('.sw-shelf-label-meta > span')).toHaveText([
      'Bird food · Weekly flyer Dec 10',
      'Printed Dec 9',
    ]);
    await sign.screenshot({
      path: testInfo.outputPath(`label-sign-${colorScheme}.png`),
    });
    await box.getByRole('radio', { name: 'Test sheet' }).click();
    const test = box
      .getByRole('group', { name: 'Test sheet' })
      .locator('.sw-label-sheet-page');
    await expect(test.locator('svg.sw-label-sheet-ruler text')).toHaveCount(
      9 + 10,
    );
    await test.screenshot({
      path: testInfo.outputPath(`label-test-sheet-${colorScheme}.png`),
    });
  });
}

test('ShelfLabel ends its foot --sw-shelf-label-foot-end from the paper’s edge', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-en');
  /** The room between a label's end edge and its foot's end, in px. */
  const footEnd = async (label: Locator) => {
    const tag = (await label.boundingBox())!;
    const foot = (await label
      .locator(':scope > .sw-shelf-label-foot')
      .boundingBox())!;
    return tag.x + tag.width - (foot.x + foot.width);
  };
  const section = await open(page, 'shelf-label', 'light');
  // By default a roll tag's own inline padding, 7pt.
  const roll = section
    .getByTestId('shelf-label')
    .locator('.sw-shelf-label-roll')
    .first();
  expect(await footEnd(roll)).toBeCloseTo((7 * inch) / 72, 1);
  // Set by a consumer to 0pt, the foot meets the edge.
  const reaching = section
    .getByTestId('shelf-label-foot-end')
    .locator('.sw-shelf-label-roll');
  expect(await footEnd(reaching)).toBeCloseTo(0, 1);
  await reaching.screenshot({
    path: testInfo.outputPath('shelf-label-foot-end.png'),
  });
  // A sign's default is its own padding, 48pt.
  const sheet = await open(page, 'label-sheet', 'light');
  await sheet
    .getByTestId('label-sheet')
    .getByRole('radio', { name: 'Signs' })
    .click();
  const sign = sheet.locator('.sw-shelf-label-sign').first();
  await expect(sign).toBeVisible();
  expect(await footEnd(sign)).toBeCloseTo((48 * inch) / 72, 1);
});

test('LabelSheet prints alone on Letter pages with no margin', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-en');
  await page.goto('/#label-sheet');
  const box = page.getByTestId('label-sheet');
  await expect(box.getByRole('group', { name: 'Shelf tags' })).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  // Only the print copy shows: the gallery and its sheet on screen do not.
  const copy = page.locator('body > .sw-label-print');
  await expect(copy).toBeVisible();
  await expect(page.locator('#root')).toBeHidden();
  const first = copy.locator('.sw-label-sheet-page').first();
  const firstBox = (await first.boundingBox())!;
  expect(firstBox.x).toBe(0);
  expect(firstBox.y).toBe(0);
  await expect(copy.locator('.sw-label-sheet-skip').first()).toHaveCSS(
    'background-image',
    'none',
  );
  // The printed PDF: one Letter page (8.5 × 11 in., 612 × 792 pt).
  const pdf = await page.pdf({ preferCSSPageSize: true });
  const text = pdf.toString('latin1');
  expect(text.match(/\/Type\s*\/Page[^s]/g)).toHaveLength(1);
  expect(text).toMatch(/\/MediaBox\s*\[\s*0 0 612 792\s*\]/);
  await page.screenshot({
    fullPage: true,
    path: testInfo.outputPath('label-sheet-print.png'),
  });
});

test('LabelSheet keeps its tab stop while it holds the focus', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-en');
  await page.setViewportSize({ width: 700, height: 900 });
  await page.goto('/#label-sheet');
  const sheet = page
    .getByTestId('label-sheet')
    .getByRole('group', { name: 'Shelf tags' });
  await expect(sheet).toHaveAttribute('tabindex', '0');
  await sheet.focus();
  await expect(sheet).toBeFocused();
  // Wide enough that the stage no longer scrolls: it keeps the focus.
  await page.setViewportSize({ width: 1600, height: 900 });
  await expect
    .poll(() => sheet.evaluate((node) => node.scrollWidth - node.clientWidth))
    .toBeLessThanOrEqual(0);
  await expect(sheet).toBeFocused();
  await expect(sheet).toHaveAttribute('tabindex', '0');
  // Once it lets the focus go, it is no tab stop.
  await page
    .getByTestId('label-sheet')
    .getByRole('radio', { name: 'Tags', exact: true })
    .focus();
  await expect(sheet).not.toHaveAttribute('tabindex', /.*/);
});

test('LabelSheet prints thirty tags on two Letter pages', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-en');
  await page.goto('/#label-sheet');
  const box = page.getByTestId('label-sheet');
  await box.getByRole('radio', { name: '30 tags' }).click();
  const sheet = box.getByRole('group', { name: 'Thirty shelf tags' });
  await expect(sheet.locator('.sw-label-sheet-page')).toHaveCount(2);
  await page.emulateMedia({ media: 'print' });
  const copy = page.locator('body > .sw-label-print');
  await expect(copy.locator('.sw-shelf-label')).toHaveCount(30);
  const pdf = await page.pdf({ preferCSSPageSize: true });
  const text = pdf.toString('latin1');
  expect(text.match(/\/Type\s*\/Page[^s]/g)).toHaveLength(2);
  expect(text.match(/\/MediaBox\s*\[\s*0 0 612 792\s*\]/g)).toHaveLength(2);
});

test('SectionNav segmented fullWidthBelow shares a phone’s width', async ({
  page,
}, testInfo) => {
  await page.goto('/#section-nav');
  const nav = page
    .getByTestId('section-nav-full-width')
    .getByRole('navigation', { name: 'Log views' });
  await nav.scrollIntoViewIfNeeded();
  const list = nav.locator('.sw-section-nav-list');
  const links = nav.getByRole('link');
  await expect(links).toHaveCount(3);
  const phone = testInfo.project.name === 'mobile-es';
  const navWidth = (await list.boundingBox())!.width;
  const column = (await page
    .getByTestId('section-nav-full-width')
    .boundingBox())!.width;
  if (phone) {
    expect(Math.round(navWidth)).toBe(Math.round(column));
    const widths = await links.evaluateAll((all) =>
      all.map((link) => Math.round(link.getBoundingClientRect().width)),
    );
    expect(new Set(widths).size).toBe(1);
  } else expect(navWidth).toBeLessThan(column);
  expect(
    await list.evaluate((node) => node.scrollWidth - node.clientWidth),
  ).toBe(0);
  await links.nth(1).click();
  await expect(links.nth(1)).toHaveAttribute('aria-current', 'page');
  expect(
    await axeViolations(page, '[data-testid="section-nav-full-width"]'),
  ).toEqual([]);
  await nav.screenshot({
    path: testInfo.outputPath('section-nav-full-width.png'),
  });
});

test('PaperSheet prints a document alone on Letter pages, each page’s foot at its bottom margin', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-en');
  await page.goto('/#label-sheet');
  const box = page.getByTestId('label-sheet');
  await box.getByRole('radio', { name: 'Paper' }).click();
  const sheet = box.getByRole('group', { name: 'Ringing log' });
  await expect(sheet.locator('.sw-paper-page')).toHaveCount(2);
  await page.emulateMedia({ media: 'print' });
  const copy = page.locator('body > .sw-label-print');
  await expect(copy).toBeVisible();
  await expect(page.locator('#root')).toBeHidden();
  // The screen's scroll is not the paper's.
  await page.evaluate(() => window.scrollTo(0, 0));
  const inch = 96;
  const pages = copy.locator('.sw-paper-page');
  const first = (await pages.first().boundingBox())!;
  expect([first.x, first.y, first.width, first.height]).toEqual([
    0,
    0,
    8.5 * inch,
    11 * inch,
  ]);
  // Half an inch of margin: the head starts there, the foot ends there, and
  // the foot's two parts are at the line's two ends.
  const head = (await pages
    .first()
    .locator('.sw-paper-page-head')
    .boundingBox())!;
  expect([head.x, head.y]).toEqual([0.5 * inch, 0.5 * inch]);
  const foot = (await pages
    .first()
    .locator('.sw-paper-page-foot')
    .boundingBox())!;
  expect(foot.y + foot.height).toBeCloseTo(10.5 * inch, 0);
  const number = (await pages.first().getByText('Page 1 of 2').boundingBox())!;
  expect(number.x + number.width).toBeCloseTo(8 * inch, 0);
  await expect(pages.nth(1).getByText('Page 2 of 2')).toBeVisible();
  await expect(pages.first().locator('tr')).toHaveCount(11);
  await expect(pages.nth(1).locator('tr')).toHaveCount(5);
  // Nothing of a page is cut: its table ends above its foot.
  const table = (await pages.first().locator('table').boundingBox())!;
  expect(table.y + table.height).toBeLessThanOrEqual(foot.y);
  const pdf = await page.pdf({ preferCSSPageSize: true });
  const text = pdf.toString('latin1');
  expect(text.match(/\/Type\s*\/Page[^s]/g)).toHaveLength(2);
  expect(text.match(/\/MediaBox\s*\[\s*0 0 612 792\s*\]/g)).toHaveLength(2);
  await page.screenshot({
    fullPage: true,
    path: testInfo.outputPath('paper-sheet-print.png'),
  });
});
