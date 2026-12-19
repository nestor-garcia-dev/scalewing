import { expect, test, type Locator, type Page } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

const transparent = 'rgba(0, 0, 0, 0)';

async function open(page: Page, theme = 'light') {
  await page.addInitScript((scheme) => {
    localStorage.setItem('scalewing-gallery-color-scheme', scheme);
  }, theme);
  await page.goto('/#quiet-controls');
  const section = page.locator('#quiet-controls');
  await section.scrollIntoViewIfNeeded();
  await expect(section.getByRole('table')).toBeVisible();
  return section;
}

const edge = (control: Locator) =>
  control.evaluate((element) => getComputedStyle(element).borderTopColor);

for (const theme of ['light', 'dark'])
  test(`quiet controls read well at rest and open, ${theme}`, async ({
    page,
  }, info) => {
    const section = await open(page, theme);
    const contrast = info.project.name !== 'forced-colors';
    expect(
      await axeViolations(page, '#quiet-controls .sw-table-wrap', { contrast }),
    ).toEqual([]);
    await section.screenshot({ path: info.outputPath(`rest-${theme}.png`) });
    const supplier = section.getByRole('combobox', {
      name: 'Sunflower: supplier',
    });
    await supplier.click();
    const list = page.getByRole('listbox', {
      name: 'Sunflower: supplier',
    });
    await expect(list).toBeVisible();
    expect(
      await axeViolations(page, '#quiet-controls .sw-table-wrap', { contrast }),
    ).toEqual([]);
    await page.screenshot({ path: info.outputPath(`open-${theme}.png`) });
  });

test('a quiet control takes its frame when it is reached for, and keeps its size', async ({
  page,
}, info) => {
  test.skip(info.project.name === 'forced-colors', 'edges are always drawn');
  const section = await open(page);
  const size = section.getByRole('textbox', { name: 'Millet: sack size' });
  const frame = size.locator('..');
  const supplier = section.getByRole('combobox', { name: 'Millet: supplier' });
  expect(await edge(frame)).toBe(transparent);
  expect(await edge(supplier)).toBe(transparent);
  const { height, width } = (await frame.boundingBox())!;
  await size.focus();
  expect(await edge(frame)).not.toBe(transparent);
  expect(await frame.boundingBox()).toMatchObject({ height, width });
  await supplier.focus();
  await page.keyboard.press('ArrowDown');
  expect(await edge(supplier)).not.toBe(transparent);
  // A marked value keeps its edge at rest, framed or not.
  for (const name of ['Nest boxes in a tray', 'Nest boxes in a crate'])
    expect(
      await edge(section.getByRole('textbox', { name, exact: true })),
    ).not.toBe(transparent);
  expect(
    await edge(section.getByRole('textbox', { name: 'Crates, locked' })),
  ).not.toBe(transparent);
  const unsized = section.getByRole('textbox', {
    name: 'Niger seed: sack size',
  });
  expect(await edge(unsized.locator('..'))).not.toBe(transparent);
  // A marked one lies on the canvas's control, not on the quiet grey.
  const fill = (locator: Locator) =>
    locator
      .locator('..')
      .evaluate((element) => getComputedStyle(element).backgroundColor);
  const marked = section.getByRole('textbox', {
    name: 'Sunflower: sack size',
  });
  const resting = section.getByRole('textbox', { name: 'Millet: sack size' });
  expect(await fill(marked)).not.toBe(await fill(resting));
});

test('the figures of a list end on one line, and the words start on the column', async ({
  page,
}) => {
  const section = await open(page);
  const supplier = section.getByRole('combobox', { name: 'Millet: supplier' });
  const header = section.getByRole('columnheader', { name: 'Supplier' });
  const start = (locator: Locator) =>
    locator.evaluate((element) => {
      const range = document.createRange();
      range.selectNodeContents(element);
      return range.getBoundingClientRect().left;
    });
  expect(
    Math.abs(
      (await start(supplier.locator('.sw-select-value-text'))) -
        (await start(header)),
    ),
  ).toBeLessThanOrEqual(1);
  await supplier.click();
  const ends = await page
    .locator('.sw-select-detail-end')
    .evaluateAll((figures) =>
      figures.map((figure) => Math.round(figure.getBoundingClientRect().right)),
    );
  expect(ends).toHaveLength(3);
  expect(new Set(ends).size).toBe(1);
});

test('the unit in a cost frame has its own ring, and the frame keeps its height', async ({
  page,
}) => {
  const section = await open(page);
  const cost = section.getByRole('textbox', { name: 'Millet: cost' });
  const unit = section.getByRole('combobox', { name: 'Millet: cost unit' });
  const size = section.getByRole('textbox', { name: 'Millet: sack size' });
  const frame = cost.locator('..');
  expect((await frame.boundingBox())!.height).toBe(
    (await size.locator('..').boundingBox())!.height,
  );
  await cost.focus();
  await page.keyboard.press('Tab');
  await expect(unit).toBeFocused();
  expect(
    await frame.evaluate((element) => getComputedStyle(element).outlineStyle),
  ).toBe('none');
  expect(
    await unit.evaluate((element) => getComputedStyle(element).outlineStyle),
  ).toBe('solid');
});

test('a half is typed, and one press still moves a whole one', async ({
  page,
}) => {
  const section = await open(page);
  const sacks = section.getByRole('spinbutton', { name: 'Millet: sacks' });
  await sacks.fill('2.5');
  await section.getByRole('button', { name: 'Millet: one more' }).click();
  await expect(sacks).toHaveValue('3.5');
});

test('a count and its unit keep their room in a narrow table', async ({
  page,
}) => {
  const section = await open(page);
  const spills = await section
    .locator('.sw-stepper-count')
    .evaluateAll((frames) =>
      frames.map((frame) => frame.scrollWidth - frame.clientWidth),
    );
  expect(spills).toEqual([0, 0, 0, 0]);
  // A full-width one shrinks with its row instead, to three digits.
  expect(
    await section
      .getByRole('spinbutton', { name: 'Trays, filling its row' })
      .evaluate((input) => getComputedStyle(input).flexShrink),
  ).toBe('1');
});

test('a doubtful value is marked and still taken, and its row stands on one line', async ({
  page,
}, info) => {
  const section = await open(page);
  const doubtful = section.getByRole('textbox', {
    name: 'Sunflower: sack size',
  });
  const plain = section.getByRole('textbox', { name: 'Millet: sack size' });
  await expect(doubtful).not.toHaveAttribute('aria-invalid', 'true');
  if (info.project.name !== 'forced-colors')
    expect(await edge(doubtful.locator('..'))).not.toBe(
      await edge(plain.locator('..')),
    );
  // The words under the size make the row taller; the box stays beside it.
  const middle = async (locator: Locator) => {
    const box = (await locator.boundingBox())!;
    return box.y + box.height / 2;
  };
  for (const name of ['Millet', 'Sunflower']) {
    // The line the box stands on is never read out.
    await expect(
      section.getByRole('checkbox', { name: `${name}: came`, exact: true }),
    ).toBeVisible();
    const box = section
      .getByRole('row', { name: new RegExp(`^${name}`) })
      .locator('.sw-checkbox-mark');
    const size = section.getByRole('textbox', { name: `${name}: sack size` });
    const supplier = section.getByRole('combobox', {
      name: `${name}: supplier`,
    });
    for (const control of [box, supplier])
      expect(
        Math.abs((await middle(control)) - (await middle(size))),
      ).toBeLessThanOrEqual(2);
  }
});

test('the ring of the last column stays inside the table', async ({ page }) => {
  const section = await open(page);
  const cost = section.getByRole('textbox', { name: 'Millet: cost' });
  await cost.focus();
  expect(
    await cost
      .locator('..')
      .evaluate((frame) => parseFloat(getComputedStyle(frame).outlineOffset)),
  ).toBeLessThan(0);
});
