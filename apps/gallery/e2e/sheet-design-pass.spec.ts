import { expect, type Locator, type Page, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
});

/** The inline-end edge of an element's own words, in CSS pixels. */
function wordsEnd(cell: Locator): Promise<number> {
  return cell.evaluate((node) => {
    const range = document.createRange();
    range.selectNodeContents(node);
    return range.getBoundingClientRect().right;
  });
}

const outlineOf = (target: Locator) =>
  target.evaluate((node) => {
    const style = getComputedStyle(node);
    return `${style.outlineStyle} ${style.outlineWidth}`;
  });

const coarsePointer = (page: Page) =>
  page.evaluate(() => matchMedia('(pointer: coarse)').matches);

/** A focused choice row's mark: its `::before`'s fill and start bar. */
const focusMarkOf = (row: Locator) =>
  row.evaluate((node) => {
    const mark = getComputedStyle(node, '::before');
    return {
      content: mark.content,
      fill: mark.backgroundColor,
      bar: `${mark.borderInlineStartStyle} ${mark.borderInlineStartWidth}`,
    };
  });

test('keyboard focus tints a choice row with a start bar, rings nothing, and compact rows are 36 px on a fine pointer', async ({
  page,
}, testInfo) => {
  await page.goto('/#choice-rows');
  const section = page.locator('#choice-rows');
  const compact = section.getByRole('group', { name: 'Why the tally stopped' });
  const chosen = compact.getByRole('radio', { name: 'Path flooded' });
  await expect(chosen).toBeChecked();
  // Focus arrives by the keyboard, on the chosen option.
  await section
    .getByRole('group', { name: 'Why the count stopped' })
    .getByRole('radio', { name: 'Path flooded' })
    .focus();
  await page.keyboard.press('Tab');
  await expect(chosen).toBeFocused();
  const row = chosen.locator('xpath=ancestor::label[1]');
  expect(await outlineOf(row)).toMatch(/^none/);
  expect(await outlineOf(row.locator('.sw-radio-group-mark'))).toMatch(/^none/);
  expect((await focusMarkOf(row)).bar).toBe('solid 2px');
  // A row without the focus draws no mark at all.
  expect((await focusMarkOf(compact.locator('label').first())).content).toBe(
    'none',
  );
  await section.screenshot({ path: testInfo.outputPath('choice-rows.png') });

  // The same for a checkbox: the row, not the box.
  await page.keyboard.press('Tab');
  const ringed = section.getByRole('checkbox', { name: 'Ringed' });
  await expect(ringed).toBeFocused();
  const boxRow = ringed.locator('xpath=ancestor::label[1]');
  expect(await outlineOf(boxRow)).toMatch(/^none/);
  expect(await outlineOf(boxRow.locator('.sw-checkbox-mark'))).toMatch(/^none/);
  expect((await focusMarkOf(boxRow)).bar).toBe('solid 2px');

  const height = async (target: Locator) =>
    (await target.boundingBox())!.height;
  const compactHeight = (await coarsePointer(page)) ? 44 : 36;
  expect(await height(row)).toBe(compactHeight);
  expect(await height(boxRow)).toBe(compactHeight);
  // A comfortable row is the md control height (taller where its words wrap).
  expect(
    await height(
      section
        .getByRole('group', { name: 'Why the count stopped' })
        .locator('label')
        .first(),
    ),
  ).toBeGreaterThanOrEqual(44);
  expect(
    await axeViolations(page, '[data-testid="choice-rows-example"]'),
  ).toEqual([]);
});

test('a numeric field ends on the line its column header and total end on', async ({
  page,
}, testInfo) => {
  await page.goto('/#field-numeric');
  const section = page.locator('#field-numeric');
  const table = section.getByRole('table', { name: 'Count by hide' });
  const header = await wordsEnd(
    table.getByRole('columnheader', { name: 'Counted' }),
  );
  const total = await wordsEnd(table.locator('tfoot td').last());
  expect(total).toBeCloseTo(header, 0);
  for (const input of await table.getByRole('textbox').all()) {
    const box = (await input.boundingBox())!;
    expect(box.x + box.width).toBeCloseTo(header, 0);
    expect(box.width).toBe(96);
    await expect(input).toHaveCSS('text-align', 'end');
    await expect(input).toHaveCSS('font-variant-numeric', 'tabular-nums');
  }
  // The lg field: a step taller, its value in title type, still a figure.
  const weight = section.getByRole('textbox', { name: 'Weight g' });
  await expect(weight).toHaveCSS('font-size', '20px');
  await expect(weight).toHaveCSS('text-align', 'end');
  const frame = weight.locator('xpath=..');
  expect((await frame.boundingBox())!.height).toBe(56);
  await section.screenshot({ path: testInfo.outputPath('field-numeric.png') });
  expect(
    await axeViolations(page, '[data-testid="field-numeric-example"]'),
  ).toEqual([]);
});

test('a top dialog keeps its title where it is as a status line arrives, its extra action first', async ({
  page,
}, testInfo) => {
  await page.goto('/#dialog-top');
  await page
    .locator('#dialog-top')
    .getByRole('button', { name: 'Stop the count' })
    .click();
  const dialog = page.getByRole('dialog', { name: 'Stop the count' });
  await expect(dialog).toBeVisible();
  const phone = testInfo.project.name === 'mobile-es';
  const title = dialog.getByRole('heading', { name: 'Stop the count' });
  const before = (await dialog.boundingBox())!;
  const titleBefore = (await title.boundingBox())!.y;
  if (phone) {
    // Below md it is the bottom sheet it was asked to be.
    expect(before.y + before.height).toBe(page.viewportSize()!.height);
  } else {
    expect(before.y).toBe(48);
    expect(before.width).toBe(512);
  }
  await expect(dialog.locator('.sw-dialog-footer button').first()).toHaveText(
    'Skip the reason',
  );

  const record = dialog.getByRole('button', { name: 'Record' });
  await record.click();
  await record.click();
  await expect(dialog.getByRole('status')).toHaveText(
    'Too many tries. Ask the warden.',
  );
  if (!phone) {
    expect((await dialog.boundingBox())!.y).toBe(48);
    expect((await title.boundingBox())!.y).toBe(titleBefore);
  }
  await page.screenshot({ path: testInfo.outputPath('dialog-top.png') });
  expect(await axeViolations(page, 'dialog[open]')).toEqual([]);
});

test('a top dialog sits over a workstation main column, the side in view', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'mobile-es', 'a desktop window');
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/?frame=workstation&rows=6');
  await page.getByRole('button', { name: 'Find bird' }).click();
  const dialog = (await page.getByRole('dialog').boundingBox())!;
  const main = (await page.getByRole('main').boundingBox())!;
  expect(dialog.y).toBe(48);
  expect(dialog.x + dialog.width / 2).toBeCloseTo(main.x + main.width / 2, 0);
  expect(dialog.x + dialog.width).toBeLessThanOrEqual(main.x + main.width);
  await page.screenshot({ path: testInfo.outputPath('dialog-over-main.png') });

  // A narrower window: the dialog gives way to the side, never over it.
  await page.setViewportSize({ width: 820, height: 1180 });
  const narrow = (await page.getByRole('dialog').boundingBox())!;
  const narrowMain = (await page.getByRole('main').boundingBox())!;
  expect(narrow.x + narrow.width).toBeLessThanOrEqual(
    narrowMain.x + narrowMain.width,
  );
  expect(narrow.x).toBeGreaterThanOrEqual(0);
});

test('a centred main is a gate at 35rem, centred on both axes, scrolling from its top when short', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'mobile-es', 'a desktop window');
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/?frame=workstation-gate');
  const gate = page.getByTestId('gate');
  const body = page.locator('.sw-workstation-main-body');
  const [gateBox, bodyBox] = [
    (await gate.boundingBox())!,
    (await body.boundingBox())!,
  ];
  expect(gateBox.width).toBe(560);
  expect(gateBox.x + gateBox.width / 2).toBeCloseTo(
    bodyBox.x + bodyBox.width / 2,
    0,
  );
  expect(gateBox.y + gateBox.height / 2).toBeCloseTo(
    bodyBox.y + bodyBox.height / 2,
    0,
  );
  await page.screenshot({ path: testInfo.outputPath('gate.png') });
  expect(await axeViolations(page, '.sw-workstation')).toEqual([]);

  // Too short for it: the gate starts at the body's top and scrolls.
  await page.setViewportSize({ width: 1366, height: 480 });
  await body.evaluate((node) => node.scrollTo(0, 0));
  const short = (await gate.boundingBox())!;
  const shortBody = (await body.boundingBox())!;
  expect(short.y).toBeGreaterThanOrEqual(shortBody.y);
  await expect(
    page.getByRole('heading', { name: 'What are you counting?' }),
  ).toBeInViewport();
});

test('TaskList equalRows gives a step with an action and a step without one the same height', async ({
  page,
}, testInfo) => {
  await page.goto('/#task-list');
  const list = page
    .getByTestId('task-list-equal-rows')
    .getByRole('list', { name: 'Close the hide' });
  await list.scrollIntoViewIfNeeded();
  const heights = await list
    .getByRole('listitem')
    .evaluateAll((rows) =>
      rows.map((row) => row.getBoundingClientRect().height),
    );
  expect(heights).toHaveLength(4);
  expect(Math.max(...heights) - Math.min(...heights)).toBeLessThanOrEqual(1);
  await list.screenshot({ path: testInfo.outputPath('equal-rows.png') });
  await list.getByRole('button', { name: 'Start' }).click();
  const after = await list
    .getByRole('listitem')
    .evaluateAll((rows) =>
      rows.map((row) => row.getBoundingClientRect().height),
    );
  expect(after).toEqual(heights);
});
