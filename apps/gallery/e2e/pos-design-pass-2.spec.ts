import { expect, type Locator, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';
import { colorContrast } from './contrast.js';

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
});

const box = async (target: Locator) => (await target.boundingBox())!;

const fillOf = (target: Locator, pseudo?: string) =>
  target.evaluate(
    (node, part) => getComputedStyle(node, part).backgroundColor,
    pseudo,
  );

test('a focused choice row is the current tint with an accent bar at 3:1, clear of its legend', async ({
  page,
}, testInfo) => {
  await page.goto('/#choice-rows');
  const section = page.locator('#choice-rows');
  const group = section.getByRole('group', { name: 'Why the count stopped' });
  const first = group.getByRole('radio', { name: 'Weather closed the hide' });
  const chosen = group.getByRole('radio', { name: 'Path flooded' });
  await chosen.focus();
  await page.keyboard.press('ArrowUp');
  await expect(first).toBeFocused();
  const row = first.locator('xpath=ancestor::label[1]');
  const mark = await row.evaluate((node) => {
    const style = getComputedStyle(node, '::before');
    const surface = getComputedStyle(node.closest('.sw-card')!);
    const rowBox = node.getBoundingClientRect();
    return {
      fill: style.backgroundColor,
      bar: style.borderInlineStartColor,
      barWidth: style.borderInlineStartWidth,
      surface: surface.backgroundColor,
      // The tint reaches a step past the row's sides and no further down.
      inline: style.insetInlineStart,
      block: style.insetBlockStart,
      top: rowBox.top,
    };
  });
  expect(mark.barWidth).toBe('2px');
  expect(mark.inline).toBe('-8px');
  expect(mark.block).toBe('0px');
  // The first option's tint starts under the legend, a step clear of it.
  const legend = await box(group.locator('legend'));
  expect(mark.top - (legend.y + legend.height)).toBeGreaterThanOrEqual(8);
  if (testInfo.project.name !== 'forced-colors') {
    expect(mark.fill).not.toBe('rgba(0, 0, 0, 0)');
    // The bar is the focus mark: 3:1 against the tint beside it.
    expect(colorContrast(mark.bar, mark.fill)).toBeGreaterThanOrEqual(3);
  }
  await section.screenshot({ path: testInfo.outputPath('choice-focus.png') });
  expect(
    await axeViolations(page, '[data-testid="choice-rows-example"]'),
  ).toEqual([]);
});

test('a PickList active row and a DataTable current row are one tint, and the row follows the list', async ({
  page,
}, testInfo) => {
  await page.goto('/#current-row-marks');
  const section = page.locator('#current-row-marks');
  const field = section.getByRole('combobox', { name: 'Find a species' });
  await field.focus();
  const active = section.getByRole('option', { selected: true });
  await expect(active).toContainText('Red fox');
  await page.keyboard.press('ArrowDown');
  await expect(active).toContainText('Snow leopard');
  await section.screenshot({ path: testInfo.outputPath('current-rows.png') });
  expect(
    await axeViolations(page, '[data-testid="current-pick-list"]'),
  ).toEqual([]);
  // A phone's list draws no current row.
  if (testInfo.project.name === 'mobile-es') {
    await expect(section.locator('[aria-current]')).toHaveCount(0);
    return;
  }
  const current = section.locator('tr[aria-current="true"]');
  await expect(current).toHaveCount(1);
  await expect(current).toContainText('Snow leopard');
  if (testInfo.project.name === 'forced-colors') return;
  const tint = await fillOf(active);
  expect(tint).not.toBe('rgba(0, 0, 0, 0)');
  expect(await fillOf(current.locator('th').first())).toBe(tint);
  expect(
    await axeViolations(page, '[data-testid="current-data-table"]'),
  ).toEqual([]);
});

test('WorkstationFrame mainAlign top anchors a 560 px column at the top, level with the side’s heading', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'mobile-es', 'a desktop window');
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('/?frame=workstation-top');
  const column = await box(page.getByTestId('top-column'));
  const body = await box(page.locator('.sw-workstation-main-body'));
  expect(column.width).toBe(560);
  expect(column.x + column.width / 2).toBeCloseTo(body.x + body.width / 2, 0);
  const heading = await box(page.getByTestId('top-heading'));
  const side = await box(page.getByTestId('side-heading'));
  expect(heading.y).toBeCloseTo(side.y, 0);
  // Anchored at the top: nothing but the body's padding above it, the
  // side body's own.
  const sideBody = await box(page.locator('.sw-workstation-side-body'));
  expect(column.y - body.y).toBe(side.y - sideBody.y);
  await page.screenshot({ path: testInfo.outputPath('top.png') });
  expect(await axeViolations(page, '.sw-workstation')).toEqual([]);
});

test('PinField dots are centred without the pad, and PinStep starts on the pad’s edge', async ({
  page,
}, testInfo) => {
  await page.goto('/#pin-field');
  const typed = page.getByTestId('pin-field-typed');
  const entry = await box(typed.locator('.sw-pin-field-entry').first());
  const dots = await box(typed.locator('.sw-pin-field-dots').first());
  expect(dots.x + dots.width / 2).toBeCloseTo(entry.x + entry.width / 2, 0);

  await page.goto('/#pin-step');
  const card = page.getByTestId('pin-step');
  await card.getByRole('button', { name: 'Open the heron hide door' }).click();
  const step = await box(card.locator('.sw-pin-step'));
  const pad = await box(card.locator('.sw-pin-field-pad'));
  const cardBox = await box(card);
  const heading = await box(card.getByRole('heading'));
  const back = await box(card.getByRole('button', { name: 'Back' }));
  // Back and the heading start where the pad does.
  expect(heading.x).toBeCloseTo(pad.x, 0);
  expect(back.x).toBeCloseTo(pad.x, 0);
  // And the whole step is centred in its card.
  expect(step.x + step.width / 2).toBeCloseTo(cardBox.x + cardBox.width / 2, 0);
  if (testInfo.project.name !== 'mobile-es') {
    expect(step.width).toBe(320);
    expect(pad.x).toBeGreaterThan(cardBox.x + 100);
  }
  await card.screenshot({ path: testInfo.outputPath('pin-step.png') });
});

test('PersonPicker tileColumns 2 draws its tiles two across from md', async ({
  page,
}, testInfo) => {
  await page.goto('/#person-picker');
  const tiles = page.getByTestId('person-picker-two').getByRole('button');
  await expect(tiles).toHaveCount(4);
  const [first, second, third] = [
    await box(tiles.nth(0)),
    await box(tiles.nth(1)),
    await box(tiles.nth(2)),
  ];
  if (testInfo.project.name === 'mobile-es') {
    expect(second.y).toBeGreaterThan(first.y);
    return;
  }
  expect(second.y).toBe(first.y);
  expect(second.x).toBeGreaterThan(first.x);
  expect(third.y).toBeGreaterThan(first.y);
  expect(third.x).toBe(first.x);
});

test('a warning Button is a real button whose words keep 4.5:1 on its fill', async ({
  page,
}, testInfo) => {
  await page.goto('/#button');
  const button = page.locator('#button .sw-button-warning').first();
  await expect(button).toBeEnabled();
  expect(await button.evaluate((node) => node.tagName)).toBe('BUTTON');
  if (testInfo.project.name === 'forced-colors') return;
  const colors = await button.evaluate((node) => {
    const style = getComputedStyle(node);
    return { fill: style.backgroundColor, words: style.color };
  });
  expect(colorContrast(colors.words, colors.fill)).toBeGreaterThanOrEqual(4.5);
});

test('PageFrame keeps a short page’s actions at the window’s bottom, and a long page scrolls under them', async ({
  page,
}, testInfo) => {
  await page.goto('/?frame=page-frame');
  const bar = page.getByTestId('page-frame-bar');
  const height = page.viewportSize()!.height;
  const short = await box(bar);
  // A step above the bottom edge, with a short page above it.
  expect(short.y + short.height).toBeCloseTo(height - 8, 0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollHeight <= window.innerHeight,
    ),
  ).toBe(true);
  // The actions follow the page in the document.
  expect(
    await bar.evaluate((node) =>
      Boolean(
        document.querySelector('main')!.compareDocumentPosition(node) &
        Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ),
  ).toBe(true);
  await page.screenshot({ path: testInfo.outputPath('page-frame-short.png') });
  expect(await axeViolations(page, '.sw-page-frame')).toEqual([]);

  await page.goto('/?frame=page-frame&rows=30');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollHeight > window.innerHeight,
    ),
  ).toBe(true);
  const stuck = await box(bar);
  expect(stuck.y + stuck.height).toBeCloseTo(height - 8, 0);
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const end = await box(bar);
  expect(end.y + end.height).toBeCloseTo(height - 8, 0);
  // The last hide is clear of the bar at the page's end.
  const last = await box(page.getByLabel('Hide 30'));
  expect(last.y + last.height).toBeLessThanOrEqual(end.y);
  await page.screenshot({ path: testInfo.outputPath('page-frame-long.png') });
});

test('a wide rail is two fifths from lg and stacks between md and lg', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'mobile-es', 'a desktop window');
  await page.goto('/#grid');
  const grid = page.getByTestId('grid-rail-wide');
  const cards = grid.locator('> *');
  await grid.scrollIntoViewIfNeeded();
  const [main, rail] = [await box(cards.nth(0)), await box(cards.nth(1))];
  expect(rail.y).toBe(main.y);
  expect(main.width / rail.width).toBeCloseTo(1.5, 1);
  // Between 768 and 1024 two fifths is too narrow: one column.
  await page.setViewportSize({ width: 900, height: 900 });
  const [stackedMain, stackedRail] = [
    await box(cards.nth(0)),
    await box(cards.nth(1)),
  ];
  expect(stackedRail.y).toBeGreaterThan(stackedMain.y);
  expect(stackedRail.width).toBe(stackedMain.width);
});

test('an invalid Select is marked without a message line, as tall as the one beside it', async ({
  page,
}, testInfo) => {
  await page.goto('/#select');
  const card = page.getByTestId('select-invalid');
  const hide = card.getByRole('combobox', { name: 'Hide' });
  const watch = card.getByRole('combobox', { name: 'Watch' });
  await hide.scrollIntoViewIfNeeded();
  await expect(hide).toHaveAttribute('aria-invalid', 'true');
  await expect(hide).toHaveAccessibleDescription('Choose a hide for this row.');
  const heightOf = async (trigger: Locator) =>
    (
      await box(
        trigger.locator(
          'xpath=ancestor::*[contains(@class,"sw-select")][last()]',
        ),
      )
    ).height;
  expect(await heightOf(hide)).toBe(await heightOf(watch));
  await card.screenshot({ path: testInfo.outputPath('select-invalid.png') });
  expect(await axeViolations(page, '[data-testid="select-invalid"]')).toEqual(
    [],
  );
  if (testInfo.project.name === 'forced-colors') return;
  const edge = (trigger: Locator) =>
    trigger.evaluate((node) => getComputedStyle(node).borderTopColor);
  expect(await edge(hide)).not.toBe(await edge(watch));
});
