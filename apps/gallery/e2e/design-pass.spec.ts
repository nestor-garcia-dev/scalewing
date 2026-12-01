import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

const pageScroll = (page: import('@playwright/test').Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);

test('FigureStrip lines its columns up, and stacks them as rows on a phone', async ({
  page,
}, testInfo) => {
  await page.goto('/#figure-strip');
  const section = page.locator('#figure-strip');
  const strip = section.getByRole('region', { name: 'Sightings this season' });
  const columns = strip.locator('.sw-figure-strip-column');
  await expect(columns).toHaveCount(3);
  const boxes = await columns.evaluateAll((nodes) =>
    nodes.map((node) => {
      const secondary = node.querySelector('.sw-figure-strip-secondary')!;
      const box = node.getBoundingClientRect();
      return {
        top: Math.round(box.top),
        height: Math.round(box.height),
        secondaryTop: Math.round(secondary.getBoundingClientRect().top),
      };
    }),
  );
  if (testInfo.project.name === 'mobile-es') {
    // Rows: each column under the one before.
    expect(boxes[1]!.top).toBeGreaterThanOrEqual(
      boxes[0]!.top + boxes[0]!.height - 1,
    );
  } else {
    // One row of equal columns whose secondary rows share a line.
    expect(new Set(boxes.map((box) => box.top)).size).toBe(1);
    expect(new Set(boxes.map((box) => box.height)).size).toBe(1);
    expect(new Set(boxes.map((box) => box.secondaryTop)).size).toBe(1);
  }
  expect(await pageScroll(page)).toBe(0);
  expect(await axeViolations(page, '#figure-strip .sw-figure-strip')).toEqual(
    [],
  );
  await strip.screenshot({ path: testInfo.outputPath('figure-strip.png') });
});

test('PeriodPicker is one field: steps stay Tab stops at an end, the menu chooses, custom opens the calendar', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name === 'forced-colors',
    'covered by the axe scan',
  );
  await page.goto('/#period-picker');
  const section = page.locator('#period-picker');
  const field = section.getByRole('combobox', { name: /^Migration/ });
  await expect(field).toHaveText('Cranes leave Oct 20');
  const next = section.getByRole('button', { name: 'Next migration' });
  await next.click();
  await expect(field).toHaveText('Geese arrive Nov 9');
  await expect(next).toHaveAttribute('aria-disabled', 'true');
  await next.focus();
  await expect(next).toBeFocused();
  await field.focus();
  await page.keyboard.press('ArrowDown');
  const list = page.getByRole('listbox', { name: 'Migration' });
  await expect(
    list.getByRole('option', { name: 'Cranes leave Oct 20 Next' }),
  ).toBeVisible();
  await page.keyboard.press('Home');
  await page.keyboard.press('Enter');
  await expect(field).toHaveText('Swifts arrive May 2');
  const survey = section.getByRole('combobox', { name: /^Survey period/ });
  await survey.click();
  await page.getByRole('option', { name: 'Custom dates…' }).click();
  await expect(
    page.getByRole('dialog', { name: 'Custom dates…' }),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(survey).toBeFocused();
  expect(await pageScroll(page)).toBe(0);
  expect(await axeViolations(page, '#period-picker .sw-period-picker')).toEqual(
    [],
  );
  await section.screenshot({ path: testInfo.outputPath('period-picker.png') });
});

test('Toolbar keeps chips and the period at one height, a row each on a phone', async ({
  page,
}, testInfo) => {
  await page.goto('/#toolbar');
  const section = page.locator('#toolbar');
  const chip = section.locator('.sw-filter-chip-face').first();
  const field = section.locator('.sw-period-picker-frame');
  const chipBox = (await chip.boundingBox())!;
  const fieldBox = (await field.boundingBox())!;
  expect(Math.round(chipBox.height)).toBe(Math.round(fieldBox.height));
  if (testInfo.project.name === 'mobile-es') {
    expect(fieldBox.y).toBeGreaterThan(chipBox.y + chipBox.height - 1);
    // The period takes the row's width under the chips.
    const barBox = (await section.locator('.sw-toolbar').boundingBox())!;
    expect(Math.round(fieldBox.x)).toBe(Math.round(barBox.x));
    expect(Math.round(fieldBox.width)).toBe(Math.round(barBox.width));
  } else
    expect(Math.round(fieldBox.y + fieldBox.height / 2)).toBe(
      Math.round(chipBox.y + chipBox.height / 2),
    );
  expect(await pageScroll(page)).toBe(0);
  expect(await axeViolations(page, '#toolbar .sw-toolbar')).toEqual([]);
});

test('ListRow facts and columns line up row to row', async ({
  page,
}, testInfo) => {
  await page.goto('/#list-row-facts');
  const section = page.locator('#list-row-facts');
  const lefts = await section
    .locator('.sw-list-row-facts')
    .evaluateAll((lines) =>
      lines.map((line) =>
        [...line.children].map((fact) =>
          Math.round(fact.getBoundingClientRect().left),
        ),
      ),
    );
  expect(lefts[0]).toEqual(lefts[1]);
  const head = await section
    .locator('.sw-list-columns-head > *')
    .evaluateAll((cells) =>
      cells.map((cell) => Math.round(cell.getBoundingClientRect().right)),
    );
  const firstRow = await section
    .locator('.sw-list-row-cells')
    .first()
    .locator('.sw-list-row-cell')
    .evaluateAll((cells) =>
      cells.map((cell) => Math.round(cell.getBoundingClientRect().right)),
    );
  expect(firstRow).toEqual(head);
  expect(await pageScroll(page)).toBe(0);
  expect(await axeViolations(page, '#list-row-facts .sw-list-group')).toEqual(
    [],
  );
  await section
    .locator('.sw-card')
    .last()
    .screenshot({ path: testInfo.outputPath('list-row-facts.png') });
});
