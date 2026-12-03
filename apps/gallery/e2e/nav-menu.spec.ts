import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';
import { tokenColor } from './contrast.js';

test('NavMenu opens the destinations under the header, and the pages beside it scroll in their own row', async ({
  page,
}, testInfo) => {
  const forced = testInfo.project.name === 'forced-colors';
  if (forced) await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#nav-menu');
  const box = page.getByTestId('nav-menu');
  await box.scrollIntoViewIfNeeded();
  const trigger = box.getByRole('button', {
    name: 'Trails, Areas, 8 nests to check, 2 new notes',
  });
  await expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect((await trigger.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  if (!forced)
    await expect(box.locator('.sw-nav-menu-dot')).toHaveCSS(
      'border-top-color',
      await tokenColor(page, 'danger'),
    );

  // The pages: one row beside the button, the current one in view.
  const pages = box.getByRole('navigation', { name: 'Trails pages' });
  const list = pages.locator('.sw-section-nav-list');
  const tops = await pages
    .getByRole('link')
    .evaluateAll((all) =>
      all.map((link) => Math.round(link.getBoundingClientRect().top)),
    );
  expect(new Set(tops).size).toBe(1);
  const overflow = await list.evaluate(
    (node) => node.scrollWidth - node.clientWidth,
  );
  if (testInfo.project.name === 'mobile-es') {
    expect(overflow).toBeGreaterThan(0);
    await expect(list).toHaveClass(/sw-scroll-more-end/);
    await expect(list).not.toHaveCSS('mask-image', 'none');
    const seen = await list.evaluate((node) => {
      const view = node.getBoundingClientRect();
      const link = node
        .querySelector('[aria-current]')!
        .getBoundingClientRect();
      return link.left >= view.left && link.right <= view.right;
    });
    expect(seen).toBe(true);
  } else expect(overflow).toBe(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBe(0);

  // By keyboard: Enter opens, Tab reaches the first destination.
  await trigger.focus();
  await page.keyboard.press('Enter');
  await expect(trigger).toHaveAttribute('aria-expanded', 'true');
  const menu = box.getByRole('navigation', { name: 'Areas' });
  const trails = menu.getByRole('link', { name: 'Trails' });
  await page.keyboard.press('Tab');
  await expect(trails).toBeFocused();
  await expect(trails).toHaveAttribute('aria-current', 'location');
  expect((await trails.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  // Under the header, the window wide, the rest dimmed.
  const header = (await box.locator('.sw-app-header').boundingBox())!;
  const panel = (await box.locator('.sw-nav-menu-panel').boundingBox())!;
  expect(Math.abs(panel.y - (header.y + header.height))).toBeLessThanOrEqual(1);
  expect(panel.x).toBe(0);
  expect(panel.y + panel.height).toBe(page.viewportSize()!.height);
  if (forced) await expect(trails).toHaveCSS('outline-style', 'solid');
  expect(await axeViolations(page, '[data-testid="nav-menu"]')).toEqual([]);
  await page.screenshot({ path: testInfo.outputPath('nav-menu.png') });

  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);
  await expect(trigger).toBeFocused();

  // A press on the dimmed page closes it.
  await trigger.click();
  await expect(menu).toBeVisible();
  await page.mouse.click(panel.x + panel.width / 2, panel.y + panel.height - 4);
  await expect(menu).toHaveCount(0);

  // A destination moves and closes it; what waits elsewhere follows.
  await trigger.click();
  await menu.getByRole('link', { name: 'Nests 8 nests to check' }).click();
  await expect(
    box.getByRole('button', { name: 'Nests, Areas, 2 new notes' }),
  ).toBeFocused();
  await expect(page.getByText('Showing Nests, Seasons')).toBeVisible();
});
