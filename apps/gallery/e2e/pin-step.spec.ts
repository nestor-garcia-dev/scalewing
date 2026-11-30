import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name !== 'forced-colors') return;
  await page.emulateMedia({ forcedColors: 'active' });
});

async function openStep(page: import('@playwright/test').Page) {
  await page.goto('/#pin-step');
  const card = page.getByTestId('pin-step');
  await card.getByRole('button', { name: 'Open the heron hide door' }).click();
  return card;
}

test('PinStep opens with the field focused, Back first and the secondary action last', async ({
  page,
}) => {
  const card = await openStep(page);
  const field = card.getByLabel('Door code for the north heron hide');
  await expect(field).toBeFocused();
  await expect(
    card.getByRole('heading', { level: 2, name: 'Enter the door code' }),
  ).toBeVisible();
  await expect(
    card.getByText('North heron hide', { exact: true }),
  ).toBeVisible();
  await expect(card.getByRole('group', { name: 'Number pad' })).toBeVisible();

  // Drawn top to bottom: Back, the name and heading, the field, the action.
  const top = async (name: string) =>
    (await card.getByRole('button', { name }).boundingBox())!.y;
  const heading = (await card.getByRole('heading').boundingBox())!.y;
  expect(await top('Back')).toBeLessThan(heading);
  expect(await top('Forgot the code?')).toBeGreaterThan(
    (await field.boundingBox())!.y,
  );
  // Idle, the busy status takes no room: the action is one gap (16 px)
  // under the field's hint.
  const hint = (await card
    .getByText("Six digits, the code on the hide's map.")
    .boundingBox())!;
  expect(
    Math.round((await top('Forgot the code?')) - (hint.y + hint.height)),
  ).toBe(16);

  await page.mouse.move(0, 0);
  expect(await axeViolations(page, '[data-testid="pin-step"]')).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
});

test('PinStep says it is checking, refuses a wrong code and puts the focus back', async ({
  page,
}, testInfo) => {
  const card = await openStep(page);
  const field = card.getByLabel('Door code for the north heron hide');
  await field.pressSequentially('123456');
  await expect(
    card.getByRole('status').filter({ hasText: 'Checking the code…' }),
  ).toBeVisible();
  await expect(field).toBeDisabled();
  await expect(
    card.getByText('That code is not right. Try again.'),
  ).toBeVisible();
  await expect(field).toBeEnabled();
  await expect(field).toBeFocused();
  await expect(card.getByText('Checking the code…')).toHaveCount(0);
  await page.mouse.move(0, 0);
  // axe reads forced colours' painted error text as its authored colour,
  // so the refused state is scanned outside forced colours (as PinField's).
  if (testInfo.project.name !== 'forced-colors')
    expect(await axeViolations(page, '[data-testid="pin-step"]')).toEqual([]);
  await card.screenshot({ path: testInfo.outputPath('pin-step.png') });

  // The pad enters the right code and the step is left.
  const pad = card.getByRole('group', { name: 'Number pad' });
  for (const digit of '246810')
    await pad.getByRole('button', { name: digit, exact: true }).click();
  await expect(card.getByText('The hide door is open.')).toBeVisible();
});

test('PinStep Back leaves the step', async ({ page }) => {
  const card = await openStep(page);
  await card.getByRole('button', { name: 'Back' }).click();
  await expect(
    card.getByRole('button', { name: 'Open the heron hide door' }),
  ).toBeVisible();
});
