import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

test.beforeEach(async ({ page }, testInfo) => {
  if (testInfo.project.name !== 'forced-colors') return;
  await page.emulateMedia({ forcedColors: 'active' });
});

test('MessageCard as an alert: centred, read when it appears, its button focused', async ({
  page,
}, testInfo) => {
  await page.goto('/#message-card');
  const holder = page.getByTestId('message-card-alert');
  await holder.getByRole('button', { name: 'Load the heron count' }).click();
  const alert = holder.getByRole('alert');
  await expect(alert).toBeVisible();
  await expect(
    alert.getByRole('heading', { level: 2, name: 'The count could not load' }),
  ).toBeVisible();
  const action = alert.getByRole('button', { name: 'Try again' });
  await expect(action).toBeFocused();

  // Centred: the glyph, the title and the button share the card's middle.
  const card = (await alert.boundingBox())!;
  const middle = card.x + card.width / 2;
  for (const part of [
    alert.locator('svg').first(),
    alert.getByRole('heading'),
    action,
  ]) {
    const box = (await part.boundingBox())!;
    expect(Math.abs(box.x + box.width / 2 - middle)).toBeLessThanOrEqual(1);
  }
  // At the form width (420 px) and centred where there is room; the
  // holder's full width on a phone.
  const room = (await holder.boundingBox())!;
  expect(card.width).toBeCloseTo(Math.min(420, room.width), 0);
  expect(
    Math.abs(card.x - room.x - (room.x + room.width - card.x - card.width)),
  ).toBeLessThanOrEqual(1);
  // The glyph is drawn at spacing step 5.
  const glyph = (await alert.locator('svg').first().boundingBox())!;
  expect(Math.round(glyph.width)).toBe(24);
  expect((await action.boundingBox())!.height).toBeGreaterThanOrEqual(
    testInfo.project.name === 'mobile-es' ? 44 : 0,
  );

  await action.click();
  await expect(holder.getByRole('status')).toHaveText('Tried again once');
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);
  await page.mouse.move(0, 0);
  // The cards, not the section's code sample (gallery chrome).
  for (const id of ['alert', 'plain', 'page'])
    expect(
      await axeViolations(page, `[data-testid="message-card-${id}"]`),
    ).toEqual([]);
  await page
    .locator('#message-card')
    .screenshot({ path: testInfo.outputPath('message-card.png') });
});

test('MessageCard as a statement: no alert and nothing focused', async ({
  page,
}) => {
  await page.goto('/#message-card');
  const plain = page.getByTestId('message-card-plain');
  await expect(
    plain.getByRole('heading', { level: 2, name: 'No sightings yet' }),
  ).toBeVisible();
  await expect(plain.getByRole('alert')).toHaveCount(0);
  await expect(
    plain.getByRole('button', { name: 'Log a sighting' }),
  ).not.toBeFocused();
  // Two lines under the title, each its own paragraph.
  await expect(page.getByTestId('message-card-page').locator('p')).toHaveCount(
    2,
  );
});
