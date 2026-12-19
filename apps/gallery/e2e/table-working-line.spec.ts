import { expect, test, type Locator, type Page } from '@playwright/test';

import { axeViolations } from './axe-scan.js';
import { colorContrast, tokenColor } from './contrast.js';

const currentRow = 'tr[aria-current="true"]';

async function open(page: Page, theme = 'light') {
  if (test.info().project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
  await page.addInitScript((scheme) => {
    localStorage.setItem('scalewing-gallery-color-scheme', scheme);
  }, theme);
  await page.goto('/#working-line');
  const section = page.locator('#working-line');
  await section.scrollIntoViewIfNeeded();
  const card = section.getByTestId('working-line-card');
  await expect(card).toBeVisible();
  return card;
}

/** A phone's DataTable is a list, so its wide table is tested from a tablet up. */
function wideOnly(name: string) {
  test.skip(name === 'mobile-es', 'a phone draws the list');
}

/** Every cell's and every word's inline edges, and the page's own overflow. */
function places(section: Locator) {
  return section.evaluate((node) => ({
    cells: [...node.querySelectorAll('th, td')].map((cell) => {
      const { left, right } = cell.getBoundingClientRect();
      return [left, right];
    }),
    spill:
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  }));
}

const tintOff = (section: Locator) =>
  section
    .locator(currentRow)
    .evaluate((row) => row.classList.remove('sw-table-row-current'));

for (const dir of ['ltr', 'rtl'])
  test(`the tint runs past the words and moves no column, ${dir}`, async ({
    page,
  }, info) => {
    wideOnly(info.project.name);
    const section = await open(page);
    await section.evaluate((node, value) => {
      node.setAttribute('dir', value);
    }, dir);
    for (const width of [1280, 1024, 820]) {
      await page.setViewportSize({ width, height: 900 });
      const region = section.getByRole('group', { name: 'Seed order' });
      const marked = await region.evaluate((box) => {
        const card = box.closest('.sw-card')!.getBoundingClientRect();
        const edge = box.getBoundingClientRect();
        const style = getComputedStyle(box);
        return {
          inside: edge.left >= card.left && edge.right <= card.right,
          bleed: [style.paddingLeft, style.paddingRight],
          scrolls: box.scrollWidth - box.clientWidth,
        };
      });
      expect(marked.inside).toBe(true);
      expect(marked.bleed).toEqual(['12px', '12px']);
      const before = await places(section);
      expect(before.spill).toBe(0);
      const other = section.getByRole('row', { name: /^Millet/ });
      await tintOff(section);
      const after = await places(section);
      const plain = await region.evaluate((box) => ({
        pad: getComputedStyle(box).paddingLeft,
        scrolls: box.scrollWidth - box.clientWidth,
      }));
      expect(plain.pad).toBe('0px');
      expect(after).toEqual(before);
      // The region scrolls sideways only as far as it would without the row.
      expect(marked.scrolls > 0).toBe(plain.scrolls > 0);
      expect(
        await other
          .locator('th')
          .evaluate((cell) => getComputedStyle(cell).boxShadow),
      ).toBe('none');
      await section
        .getByRole('row', { name: /^Sunflower/ })
        .evaluate((row) => row.classList.add('sw-table-row-current'));
    }
  });

for (const theme of ['light', 'dark'])
  test(`a Table’s current row runs past its words at every width, a phone’s too, ${theme}`, async ({
    page,
  }, info) => {
    await open(page, theme);
    const card = page.getByTestId('sacks-left-card');
    const region = card.getByRole('group', { name: 'Sacks left' });
    for (const width of [info.project.use.viewport!.width, 320]) {
      await page.setViewportSize({ width, height: 844 });
      const before = await places(card);
      // At 320 px other gallery sections run past the window; this card never
      // does, and the tint adds nothing (the places without it are the same).
      const box = (await card.boundingBox())!;
      expect(box.x + box.width).toBeLessThanOrEqual(width);
      expect(
        await region.evaluate((box) => {
          const outer = box.closest('.sw-card')!.getBoundingClientRect();
          const own = box.getBoundingClientRect();
          return {
            start: Math.round(own.left - outer.left),
            end: Math.round(outer.right - own.right),
          };
        }),
      ).toEqual({ start: 5, end: 5 });
      await card.screenshot({
        path: info.outputPath(`table-${theme}-${width}.png`),
      });
      await tintOff(card);
      expect(await places(card)).toEqual(before);
      await card
        .getByRole('row', { name: /^Sunflower/ })
        .evaluate((row) => row.classList.add('sw-table-row-current'));
    }
  });

test('the tint is painted at both sides of the row and its note', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop-en', 'fills are dropped elsewhere');
  const section = await open(page);
  const row = section.locator(currentRow);
  const note = section.locator('.sw-table-note');
  const region = section.getByRole('group', { name: 'Seed order' });
  const edge = (await region.boundingBox())!;
  for (const one of [row, note]) {
    const box = (await one.boundingBox())!;
    // In the cell's padding, under its words and over its hairline.
    const y = box.y + box.height - 4;
    const colors = await pixels(page, [
      [edge.x + 4, y],
      [box.x + 1, y],
      [edge.x + edge.width - 4, y],
    ]);
    expect(new Set(colors).size, colors.join(' ')).toBe(1);
    const [outside] = await pixels(page, [[edge.x - 2, y]]);
    expect(outside).not.toBe(colors[0]);
  }
});

for (const dir of ['ltr', 'rtl'])
  test(`a scrolled table’s pinned header covers the tint and keeps its column rules, ${dir}`, async ({
    page,
  }, info) => {
    test.skip(
      info.project.name !== 'desktop-en',
      'fills are dropped elsewhere',
    );
    const section = await open(page);
    const region = section.getByRole('group', { name: 'Seed order' });
    // Short enough to scroll the current row's middle under the header.
    await region.evaluate(
      (box, { row, value }) => {
        box.setAttribute('dir', value);
        box.querySelector('table')!.classList.add('sw-table-column-rules');
        box.style.maxHeight = '150px';
        const top = box.getBoundingClientRect().top;
        const at = box.querySelector(row)!.getBoundingClientRect();
        box.scrollTop = at.top - top + at.height / 4;
      },
      { row: currentRow, value: dir },
    );
    await expect(region).toHaveClass(/sw-scroll-more-top/);
    const edge = (await region.boundingBox())!;
    const header = (await region.locator('thead').boundingBox())!;
    const under = (await section.locator(currentRow).boundingBox())!;
    expect(under.y).toBeLessThan(header.y + 4);
    expect(under.y + under.height).toBeGreaterThan(header.y + header.height);
    const y = header.y + 4;
    const last = (await region.locator('thead th').last().boundingBox())!;
    const inner = last.x + last.width / 2;
    const rule = dir === 'ltr' ? last.x : last.x + last.width - 1;
    const [start, cell, end, ...aroundRule] = await pixels(page, [
      [edge.x + 4, y],
      [inner, y],
      [edge.x + edge.width - 4, y],
      [rule - 1, y],
      [rule, y],
      [rule + 1, y],
    ]);
    expect([start, end]).toEqual([cell, cell]);
    // The last column's rule is still drawn at its start, in the border's
    // whole colour, as one line.
    const border = (await tokenColor(page, 'border')).match(/\d+/g)!.join();
    expect(
      aroundRule.filter((color) => color === `${border},255`),
      aroundRule.join(' '),
    ).toHaveLength(1);
    // Focused, the ring is drawn once, at the region's own edge. The Tab makes
    // it a keyboard's focus, and may scroll the page.
    await page.keyboard.press('Tab');
    await region.focus();
    await expect(region).toHaveCSS('outline-style', 'solid');
    const box = (await region.boundingBox())!;
    const right = box.x + box.width;
    const head = (await region.locator('thead').boundingBox())!;
    const middle = head.y + head.height / 2;
    const painted = await pixels(page, [
      [box.x + 1, middle],
      [right - 2, middle],
      [inner, head.y + 1],
      [box.x + 6, head.y + 1],
      [right - 6, head.y + 1],
      [box.x + 6, middle],
      [right - 6, middle],
    ]);
    const ring = painted[0]!;
    expect(ring).not.toBe(cell);
    expect(painted).toEqual([ring, ring, ring, ring, ring, cell, cell]);
    await section.screenshot({
      path: info.outputPath(`scrolled-focused-${dir}.png`),
    });
  });

test('the nearer of two cards decides whether the tint has room', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'desktop-en', 'one layout is enough');
  await open(page);
  const card = page.getByTestId('sacks-left-card');
  // From the outermost card in: each padding is one more card in the last.
  const drawn = (paddings: number[]) =>
    card.evaluate((outer, steps) => {
      const region = outer.querySelector('.sw-table-wrap')!;
      const cell = region.querySelector('[aria-current] > :first-child')!;
      outer.replaceChildren();
      outer.className = `sw-card sw-padding-${steps[0]}`;
      let inner = outer;
      for (const step of steps.slice(1)) {
        const next = document.createElement('div');
        next.className = `sw-card sw-padding-${step}`;
        inner.append(next);
        inner = next;
      }
      inner.append(region);
      return [
        getComputedStyle(region).paddingLeft,
        getComputedStyle(cell).boxShadow !== 'none',
      ];
    }, paddings);
  expect(await drawn([4])).toEqual(['12px', true]);
  expect(await drawn([2])).toEqual(['0px', false]);
  expect(await drawn([4, 0])).toEqual(['0px', false]);
  expect(await drawn([0, 4])).toEqual(['12px', true]);
  // The known limit: a narrow card between two with room.
  expect(await drawn([4, 0, 4])).toEqual(['0px', false]);
});

test('a two-digit half and its unit fit a 12rem column under a finger', async ({
  page,
}, info) => {
  test.skip(info.project.name !== 'mobile-es', 'the project with touch');
  await open(page);
  expect(
    await page.evaluate(() => matchMedia('(pointer: coarse)').matches),
  ).toBe(true);
  const card = page.getByTestId('sacks-left-card');
  const count = card.getByRole('spinbutton', {
    name: 'Sunflower: sacks to use',
  });
  await expect(count).toHaveValue('10.5');
  // The window in which the table's columns take their own widths exactly.
  await page.setViewportSize({ width: 376, height: 844 });
  const track = card.locator('.sw-stepper-track').nth(1);
  expect((await track.boundingBox())!.width).toBe(192);
  // The figure's own width in the input's type, and the room it has.
  const spare = () =>
    count.evaluate((input: HTMLInputElement) => {
      const style = getComputedStyle(input);
      const probe = document.createElement('span');
      probe.textContent = input.value;
      for (const name of [
        'font-family',
        'font-size',
        'font-weight',
        'font-variant-numeric',
        'letter-spacing',
      ])
        probe.style.setProperty(name, style.getPropertyValue(name));
      probe.style.position = 'absolute';
      document.body.append(probe);
      const needs = probe.getBoundingClientRect().width;
      probe.remove();
      return Math.round(input.getBoundingClientRect().width - needs);
    });
  expect(await spare()).toBeGreaterThanOrEqual(0);
  // With the fine pointer's padding it would be cut, so this proves the rule.
  await page.addStyleTag({
    content: '.sw-stepper-count { padding-inline: 8px !important; }',
  });
  expect(await spare()).toBeLessThan(0);
});

test('a narrow field keeps its figure’s room beside a unit', async ({
  page,
}, info) => {
  wideOnly(info.project.name);
  const section = await open(page);
  const field = section.locator('.sw-field').first();
  const unit = field.locator('.sw-select-trigger');
  const widths: Record<string, number[]> = {};
  for (const width of ['xs', 'sm', 'md', 'lg'])
    widths[width] = await field.evaluate((node, size) => {
      node.className = node.className.replace(
        /sw-field-width-\w+/,
        `sw-field-width-${size}`,
      );
      const trailing = node.querySelector('.sw-field-trailing')!;
      const trigger = trailing.querySelector('.sw-select-trigger')!;
      const wide = () => trigger.getBoundingClientRect().width;
      const unitWide = wide();
      trailing.classList.add('sw-field-trailing-content');
      const content = wide();
      trailing.classList.remove('sw-field-trailing-content');
      return [unitWide, content];
    }, width);
  for (const width of ['xs', 'sm', 'md'])
    expect(widths[width]![0], width).toBe(widths[width]![1]);
  expect((await unit.boundingBox())!.width).toBe(92);
  expect(widths.lg![1]).toBeLessThan(92);
});

/** The page's painted colors at viewport points. */
async function pixels(page: Page, points: [number, number][]) {
  const shot = (await page.screenshot()).toString('base64');
  return page.evaluate(
    async ([png, at]) => {
      const image = new Image();
      image.src = `data:image/png;base64,${png}`;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.width;
      canvas.height = image.height;
      const draw = canvas.getContext('2d')!;
      draw.drawImage(image, 0, 0);
      return at.map(([x, y]) =>
        draw.getImageData(Math.round(x), Math.round(y), 1, 1).data.join(),
      );
    },
    [shot, points] as const,
  );
}

test('a name in a quiet Select and the same name as a label are one type', async ({
  page,
}, info) => {
  wideOnly(info.project.name);
  const section = await open(page);
  const type = (locator: Locator, pseudo?: string) =>
    locator.evaluate((element, part) => {
      const { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight } =
        getComputedStyle(element, part);
      return { fontFamily, fontSize, fontWeight, letterSpacing, lineHeight };
    }, pseudo);
  const trigger = section.getByRole('combobox', { name: 'Sunflower: mill' });
  const label = section
    .getByRole('row', { name: /^Millet/ })
    .getByText('Marsh Mills');
  const value = trigger.locator('.sw-select-value-label');
  expect(await type(value)).toEqual(await type(label));
  expect(
    await type(trigger.locator('.sw-select-value-sizer').first(), '::before'),
  ).toEqual(await type(label));
  // To the same width, and the trigger keeps the control's height.
  const width = async (locator: Locator) =>
    (await locator.boundingBox())!.width;
  expect(
    Math.abs((await width(value)) - (await width(label))),
  ).toBeLessThanOrEqual(0.5);
  expect((await trigger.boundingBox())!.height).toBe(44);
});

test('the costs end on one edge whatever units a line offers, and no unit is cut', async ({
  page,
}, info) => {
  wideOnly(info.project.name);
  const section = await open(page);
  const ends = await section
    .locator('.sw-field-adorned > input')
    .evaluateAll((inputs) =>
      inputs.map((input) => input.getBoundingClientRect().right),
    );
  expect(ends).toHaveLength(4);
  expect(new Set(ends).size, ends.join(' ')).toBe(1);
  const cut = await section
    .locator('.sw-field-trailing .sw-select-value > *')
    .evaluateAll(
      (words) =>
        words.filter((word) => word.scrollWidth > word.clientWidth).length,
    );
  expect(cut).toBe(0);
});

for (const theme of ['light', 'dark'])
  test(`the buttons of the working line stand out on its tint, ${theme}`, async ({
    page,
  }, info) => {
    const section = await open(page, theme);
    const contrast = info.project.name !== 'forced-colors';
    expect(
      await axeViolations(page, '[data-testid="working-line-card"]', {
        contrast,
      }),
    ).toEqual([]);
    await section.screenshot({ path: info.outputPath(`${theme}.png`) });
    if (info.project.name !== 'desktop-en') return;
    const button = section.getByRole('button', {
      name: 'Sunflower: one less to order',
    });
    const box = (await button.boundingBox())!;
    const points: [number, number][] = [
      [box.x + box.width / 2, box.y + 8],
      [box.x - 6, box.y + 8],
    ];
    await page.mouse.move(0, 0);
    const rgb = (color: string) => `rgb(${color})`;
    const [fill, tint] = await pixels(page, points);
    expect(colorContrast(rgb(fill!), rgb(tint!))).toBeGreaterThan(1.15);
    await button.hover();
    await section.screenshot({ path: info.outputPath(`${theme}-hover.png`) });
    const [hovered] = await pixels(page, points);
    expect(colorContrast(rgb(hovered!), rgb(fill!))).toBeGreaterThan(1.1);
  });
