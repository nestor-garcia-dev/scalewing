import { expect, type Locator, type Page, test } from '@playwright/test';

type Box = { left: number; right: number; top: number; bottom: number };

/** The box a focused control's ring covers: its border box grown by the outline's width and offset. */
async function ringBox(control: Locator) {
  return control.evaluate((node) => {
    const box = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    const reach =
      parseFloat(style.outlineWidth) + parseFloat(style.outlineOffset);
    return {
      focusVisible: node.matches(':focus-visible'),
      outline: style.outlineStyle,
      left: box.left - reach,
      right: box.right + reach,
      top: box.top - reach,
      bottom: box.bottom + reach,
    };
  });
}

async function expectRingInside(control: Locator, area: Box) {
  await expect(control).toBeFocused();
  const ring = await ringBox(control);
  expect(ring.focusVisible).toBe(true);
  expect(ring.outline).toBe('solid');
  expect(ring.left).toBeGreaterThanOrEqual(area.left - 0.5);
  expect(ring.right).toBeLessThanOrEqual(area.right + 0.5);
  expect(ring.top).toBeGreaterThanOrEqual(area.top - 0.5);
  expect(ring.bottom).toBeLessThanOrEqual(area.bottom + 0.5);
}

/**
 * The table fits its scroll region, its first and last sortable headers'
 * buttons sit on the region's edges (mirrored right to left), and each,
 * reached by keyboard, draws its whole focus ring inside the region.
 */
async function expectEdgesInside(page: Page, rtl: boolean) {
  const table = page.getByRole('table', { name: 'Census, sorted' });
  const region = table.locator(
    'xpath=ancestor::div[contains(@class, "sw-table-wrap")][1]',
  );
  const species = table
    .getByRole('columnheader', { name: 'Species' })
    .getByRole('button');
  const sightings = table
    .getByRole('columnheader', { name: 'Sightings' })
    .getByRole('button');

  const fit = await region.evaluate((node) => ({
    scrollWidth: node.scrollWidth,
    clientWidth: node.clientWidth,
  }));
  expect(fit.scrollWidth).toBeLessThanOrEqual(fit.clientWidth);

  const area: Box = await region.evaluate((node) => {
    const box = node.getBoundingClientRect();
    return {
      left: box.left,
      right: box.right,
      top: box.top,
      bottom: box.bottom,
    };
  });
  const first = (await species.boundingBox())!;
  const last = (await sightings.boundingBox())!;
  const firstEdge = rtl ? first.x + first.width : first.x;
  const lastEdge = rtl ? last.x : last.x + last.width;
  expect(
    Math.abs(firstEdge - (rtl ? area.right : area.left)),
  ).toBeLessThanOrEqual(1);
  expect(
    Math.abs(lastEdge - (rtl ? area.left : area.right)),
  ).toBeLessThanOrEqual(1);

  await species.focus();
  await expectRingInside(species, area);
  await page.keyboard.press('Tab');
  await expectRingInside(sightings, area);
  // Focus did not make it scroll.
  expect(await region.evaluate((node) => node.scrollLeft)).toBe(0);
}

test('A flush DataTable sortable at both edges fits its card, and its edge sort buttons ring inside it', async ({
  page,
}, testInfo) => {
  // Below md the phone list replaces the table, so mobile-es widens to
  // 800 px: it checks the table with touch and Spanish, not a phone layout.
  if (testInfo.project.name === 'mobile-es')
    await page.setViewportSize({ width: 800, height: 844 });
  await page.goto('/#data-table');
  const table = page.getByRole('table', { name: 'Census, sorted' });
  await table.scrollIntoViewIfNeeded();
  await expect(table).toHaveClass(/sw-table-flush/);

  await expectEdgesInside(page, false);
  await table.screenshot({
    path: testInfo.outputPath('data-table-flush-sort.png'),
  });

  // Right to left, the edges swap and the rings still stay inside.
  await table.evaluate((node) =>
    node.closest('.sw-table-wrap')!.parentElement!.setAttribute('dir', 'rtl'),
  );
  await expectEdgesInside(page, true);
  await table.screenshot({
    path: testInfo.outputPath('data-table-flush-sort-rtl.png'),
  });
});
