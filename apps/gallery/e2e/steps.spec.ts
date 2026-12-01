import { expect, test } from '@playwright/test';

test('Steps opens steps in order, folds done ones and moves focus to the step that opens', async ({
  page,
}, testInfo) => {
  await page.goto('/#steps');
  if (testInfo.project.name === 'forced-colors') {
    await page.emulateMedia({ forcedColors: 'active' });
    expect(
      await page.evaluate(() => matchMedia('(forced-colors: active)').matches),
    ).toBe(true);
  }
  const survey = page.getByRole('list', { name: 'Heron survey' });
  const items = survey.getByRole('listitem');
  await expect(items.nth(0)).toHaveAttribute('aria-current', 'step');
  await expect(survey.getByRole('textbox', { name: 'Site' })).toBeVisible();

  await survey.getByRole('button', { name: 'Continue' }).click();
  const count = survey.getByRole('heading', { name: 'The count' });
  await expect(count).toBeFocused();
  await expect(items.nth(1)).toHaveAttribute('aria-current', 'step');
  // The done step folds to its summary and Edit, named by its title.
  await expect(items.nth(0)).toContainText('North marsh');
  await expect(survey.getByRole('textbox', { name: 'Site' })).toHaveCount(0);
  const edit = survey.getByRole('button', { name: 'Edit The site' });
  await expect(edit).toBeVisible();

  // The marker is the xs control height, and a line joins it to the next.
  const marker = items.nth(0).locator('.sw-steps-marker');
  expect(Math.round((await marker.boundingBox())!.height)).toBe(28);
  const line = await items
    .nth(0)
    .evaluate((item) => getComputedStyle(item, '::after').height);
  expect(parseFloat(line)).toBeGreaterThan(0);

  await edit.click();
  await expect(survey.getByRole('heading', { name: 'The site' })).toBeFocused();

  // A long summary stays on one line from md up; a phone wraps it whole.
  const statuses = page.getByRole('list', { name: 'Every status' });
  const summary = statuses.locator('.sw-steps-summary');
  const box = (await summary.boundingBox())!;
  const phone = (page.viewportSize()?.width ?? 0) < 768;
  if (phone) expect(box.height).toBeGreaterThan(30);
  else expect(box.height).toBeLessThan(30);
  // A wide screen cuts it with an ellipsis; a phone never does.
  const cut = await summary.evaluate(
    (element) => element.scrollWidth > element.clientWidth,
  );
  expect(cut).toBe(!phone);
  // On a phone it has its own line under the title, lined up with it.
  const title = (await statuses
    .getByRole('listitem')
    .first()
    .locator('.sw-steps-title')
    .boundingBox())!;
  expect(box.y >= title.y + title.height - 1).toBe(phone);
  const wordsStart = await summary.evaluate(
    (element) =>
      element.getBoundingClientRect().left +
      Number.parseFloat(getComputedStyle(element).paddingInlineStart),
  );
  expect(Math.abs(wordsStart - title.x) <= 1).toBe(phone);
  // Every title, a long one too, stays on its marker's row beside it, and a
  // done step's Edit with them.
  for (const item of await statuses.getByRole('listitem').all()) {
    const [marker, heading] = await Promise.all([
      item.locator('.sw-steps-marker').boundingBox(),
      item.locator('.sw-steps-title').boundingBox(),
    ]);
    expect(heading!.x).toBeGreaterThanOrEqual(marker!.x + marker!.width);
    expect(heading!.y).toBeLessThan(marker!.y + marker!.height);
  }
  const done = statuses.getByRole('listitem').first();
  const [doneMarker, doneEdit] = await Promise.all([
    done.locator('.sw-steps-marker').boundingBox(),
    done.getByRole('button', { name: /^Edit/ }).boundingBox(),
  ]);
  expect(doneEdit!.y).toBeLessThan(doneMarker!.y + doneMarker!.height);
  await expect(
    statuses.getByRole('heading', { level: 3, name: 'Skipped · not needed' }),
  ).toBeVisible();
  await expect(
    statuses.getByRole('heading', {
      level: 3,
      name: 'Upcoming, Not started',
      exact: true,
    }),
  ).toBeVisible();

  // Each connector starts below its marker, even under a wrapped title.
  for (const item of await page.locator('#steps .sw-steps-item').all()) {
    const gap = await item.evaluate((element) => {
      const after = getComputedStyle(element, '::after');
      if (after.content === 'none') return null;
      const marker = element.querySelector<HTMLElement>('.sw-steps-marker')!;
      const markerBottom =
        marker.getBoundingClientRect().bottom -
        element.getBoundingClientRect().top;
      return parseFloat(after.top) - markerBottom;
    });
    if (gap !== null) expect(gap).toBeGreaterThanOrEqual(3);
  }

  await page
    .locator('#steps')
    .screenshot({ path: testInfo.outputPath('steps.png') });
});
