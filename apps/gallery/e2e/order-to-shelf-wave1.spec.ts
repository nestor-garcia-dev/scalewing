import { expect, type Page, test } from '@playwright/test';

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

for (const colorScheme of schemes) {
  test(`DateTimeField picks a day and a time in the zone (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'date-time-field', colorScheme);
    const entry = section.getByRole('textbox', { name: 'Survey starts' });
    await expect(entry).toHaveValue('Thu, Dec 10, 2026 · 6:00 AM');
    expect(
      await axeViolations(page, '#date-time-field .sw-date-time-field'),
    ).toEqual([]);

    await section
      .getByRole('button', { name: 'Choose date and time' })
      .first()
      .click();
    const dialog = page.getByRole('dialog', { name: 'Survey starts' });
    const times = dialog.getByRole('listbox', { name: 'Time' });
    await expect(times.getByRole('option').first()).toHaveText('Reserve opens');
    const chosen = times.getByRole('option', { selected: true });
    await expect(chosen).toHaveText('6:00 AM');
    await expect(chosen).toBeInViewport();
    // The times take the calendar's height, never more.
    const dialogBox = (await dialog.boundingBox())!;
    const timesBox = (await times.boundingBox())!;
    expect(timesBox.y + timesBox.height).toBeLessThanOrEqual(
      dialogBox.y + dialogBox.height,
    );
    expect(await axeViolations(page, '.sw-date-time-field-calendar')).toEqual(
      [],
    );
    await page.screenshot({
      path: testInfo.outputPath(`date-time-field-${colorScheme}.png`),
    });

    // A day chosen keeps the time and moves the focus to the times.
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('Enter');
    await expect(times).toBeFocused();
    await expect(section.getByTestId('date-time-opens')).toHaveText(
      '2026-12-11T11:00:00Z',
    );
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(dialog).toBeHidden();
    await expect(entry).toHaveValue('Fri, Dec 11, 2026 · 6:30 AM');

    // Typed words, read on Enter.
    await entry.fill('dec 12 7pm');
    await entry.press('Enter');
    await expect(section.getByTestId('date-time-opens')).toHaveText(
      '2026-12-13T00:00:00Z',
    );
    await expect(entry).toHaveValue('Sat, Dec 12, 2026 · 7:00 PM');
  });

  test(`DateTimeField lists a repeated hour twice (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'date-time-field', colorScheme);
    await section
      .getByRole('button', { name: 'Choose date and time' })
      .nth(2)
      .click();
    const times = page
      .getByRole('dialog', { name: 'Night count' })
      .getByRole('listbox', { name: 'Time' });
    await expect(times.getByRole('option', { selected: true })).toHaveText(
      '1:30 AM EDT',
    );
    await expect(
      times.getByRole('option', { name: '1:30 AM EST' }),
    ).toBeVisible();
    await page.screenshot({
      path: testInfo.outputPath(`date-time-field-fall-back-${colorScheme}.png`),
    });
  });

  test(`FigureChange draws arrow, was and struck (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'figure-change', colorScheme);
    const table = section.getByRole('table', {
      name: 'Feed per day, kilograms',
    });
    const otter = table.getByRole('row', { name: /Otter pool/ });
    await expect(otter.locator('.sw-figure-change-arrow')).toHaveText(
      /Down from 14.40 → to 13.20/,
    );
    // One line in its cell, the new figure in green.
    const arrow = otter.locator('.sw-figure-change-arrow');
    expect((await arrow.boundingBox())!.height).toBeLessThan(30);
    const was = section.locator('.sw-figure-change-was');
    await expect(was).toHaveText(/↑ was 24.00/);
    expect(
      await axeViolations(
        page,
        '#figure-change [data-testid^="figure-change"]',
      ),
    ).toEqual([]);
    await section.screenshot({
      path: testInfo.outputPath(`figure-change-${colorScheme}.png`),
    });
  });

  test(`TableRow note and nested rows read in their row (${colorScheme})`, async ({
    page,
  }, testInfo) => {
    const section = await open(page, 'table-row-notes', colorScheme);
    const table = section.getByRole('table', { name: "Tonight's count" });
    const rows = table.getByRole('row');
    await expect(rows).toHaveCount(6);
    const fox = rows.nth(1);
    await expect(fox.locator('.sw-table-row-note')).toHaveText(
      'Pair seen · 2 more than last week',
    );
    const ring = rows.nth(2);
    await expect(ring).toHaveAttribute('aria-current', 'true');
    // The nested row's name starts further in than the row above's.
    const foxName = (await fox.getByRole('button').boundingBox())!;
    const ringName = (await ring.getByRole('button').boundingBox())!;
    expect(ringName.x - foxName.x).toBeGreaterThanOrEqual(16);
    // A press on a note picks its row.
    await rows.nth(3).locator('.sw-table-row-note').click();
    await expect(rows.nth(3)).toHaveAttribute('aria-current', 'true');
    expect(
      await axeViolations(page, '[data-testid="table-row-notes"]'),
    ).toEqual([]);
    await section.screenshot({
      path: testInfo.outputPath(`table-row-notes-${colorScheme}.png`),
    });
  });
}
