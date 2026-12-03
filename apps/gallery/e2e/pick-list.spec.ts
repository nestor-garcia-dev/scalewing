import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

test('PickList picks from the field in a dialog with a footer, which keeps its height', async ({
  page,
}, testInfo) => {
  if (testInfo.project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#pick-list');
  const section = page.locator('#pick-list');
  const open = section.getByRole('button', { name: 'Find species' });
  await open.click();
  const dialog = page.getByRole('dialog', { name: 'Find species' });
  const field = dialog.getByRole('combobox', { name: 'Name' });
  await expect(field).toBeFocused();
  const options = dialog.getByRole('option');
  await expect(options.first()).toHaveAttribute('aria-selected', 'true');
  expect((await options.first().boundingBox())!.height).toBeGreaterThanOrEqual(
    44,
  );
  const height = (await dialog.boundingBox())!.height;
  expect(await axeViolations(page, 'dialog[open]')).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath('pick-list.png') });

  await page.keyboard.press('ArrowUp');
  await expect(options.last()).toHaveAttribute('aria-selected', 'true');
  await expect(options.last()).toBeInViewport({ ratio: 0.9 });
  await expect(field).toBeFocused();

  await field.fill('zzz');
  await expect(dialog.getByRole('status').first()).toHaveText(
    'No species match',
  );
  expect((await dialog.boundingBox())!.height).toBe(height);
  await expect(
    dialog.getByRole('button', { name: 'Add species' }),
  ).toBeDisabled();

  await field.fill('');
  const second = (await options
    .nth(1)
    .locator('.sw-pick-list-label')
    .textContent())!;
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(section.getByText(`Last added: ${second}`)).toBeVisible();

  // A press picks too, and Tab leaves the list for the footer.
  await open.click();
  await page.keyboard.press('Tab');
  await expect(dialog.getByRole('button', { name: 'Cancel' })).toBeFocused();
  await options.first().click();
  await expect(dialog).toBeHidden();
});

test('Button keyHint keeps the name and reads on every fill', async ({
  page,
}, testInfo) => {
  if (testInfo.project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#button');
  const group = page.getByRole('group', { name: 'Key buttons' });
  const primary = group.getByRole('button', {
    name: 'Count primary',
    exact: true,
  });
  await expect(primary).toHaveAttribute('aria-keyshortcuts', 'F2');
  await group.scrollIntoViewIfNeeded();
  expect(await axeViolations(page, '[aria-label="Key buttons"]')).toEqual([]);
  // The words and the cap sit on one line.
  const line = await primary.evaluate((button) => {
    const cap = button.querySelector('kbd')!.getBoundingClientRect();
    const box = button.getBoundingClientRect();
    return Math.abs(cap.top + cap.height / 2 - (box.top + box.height / 2));
  });
  expect(line).toBeLessThanOrEqual(1);
  await group.screenshot({ path: testInfo.outputPath('key-buttons.png') });
});
