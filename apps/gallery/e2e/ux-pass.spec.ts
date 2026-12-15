import { expect, type Page, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

async function open(page: Page, id: string) {
  const forcedColors =
    test.info().project.name === 'forced-colors' ? 'active' : 'none';
  await page.emulateMedia({ colorScheme: 'light', forcedColors });
  await page.goto(`/#${id}`);
  const section = page.locator(`#${id}`);
  await section.scrollIntoViewIfNeeded();
  return section;
}

test('a neutral Button inside a Notice keeps the page grey', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'forced-colors', 'system colours');
  const section = await open(page, 'notice');
  const inside = section
    .getByTestId('notice-neutral-warning')
    .getByRole('button', { name: 'Look again' });
  const success = section
    .getByTestId('notice-neutral-success')
    .getByRole('button', { name: 'Print the log' });
  // The grey a neutral Button draws on a card (its translucent fill over
  // the surface) and the grey each one inside a notice draws, as pixels.
  const pixels = await page.evaluate(
    ([one, two]) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const context = canvas.getContext('2d')!;
      const paint = (...fills: string[]) => {
        context.clearRect(0, 0, 1, 1);
        for (const fill of fills) {
          context.fillStyle = fill;
          context.fillRect(0, 0, 1, 1);
        }
        return [...context.getImageData(0, 0, 1, 1).data];
      };
      const probe = document.createElement('button');
      probe.className = 'sw-button sw-button-neutral sw-button-sm';
      document.querySelector('#notice')?.append(probe);
      const grey = getComputedStyle(probe).backgroundColor;
      const surface = getComputedStyle(probe)
        .getPropertyValue('--sw-color-surface')
        .trim();
      probe.remove();
      const fill = (testId: string) =>
        getComputedStyle(
          document.querySelector(`[data-testid="${testId}"] .sw-button`)!,
        ).backgroundColor;
      return {
        card: paint(surface, grey),
        warning: paint(fill(one!)),
        success: paint(fill(two!)),
      };
    },
    ['notice-neutral-warning', 'notice-neutral-success'],
  );
  // An opaque grey, not white and not the canvas left blank.
  expect(pixels.card[3]).toBe(255);
  expect(pixels.card.slice(0, 3).every((value) => value < 245)).toBe(true);
  const near = (a: number[], b: number[]) =>
    a.every((value, index) => Math.abs(value - b[index]!) <= 1);
  expect(near(pixels.warning, pixels.card), JSON.stringify(pixels)).toBe(true);
  expect(near(pixels.success, pixels.card), JSON.stringify(pixels)).toBe(true);
  await expect(inside).toBeVisible();
  await expect(success).toBeVisible();
  await section.screenshot({ path: testInfo.outputPath('notice.png') });
});

test('row actions: outline buttons, compact status pills, no pager on one page', async ({
  page,
}, testInfo) => {
  const section = await open(page, 'row-actions');
  const card = section.getByTestId('row-actions');
  const phone = testInfo.project.name === 'mobile-es';
  if (!phone) {
    const remove = card.getByRole('button', { name: 'Remove Lagoon, box 1' });
    await expect(remove).toHaveClass(/sw-button-outline/);
    // The badge under a figure is as wide as its words, not its cell.
    const pill = card.getByText('Look again');
    const cell = pill.locator('xpath=ancestor::*[self::td or self::th][1]');
    const pillBox = await pill.boundingBox();
    const cellBox = await cell.boundingBox();
    expect(pillBox && cellBox).toBeTruthy();
    expect(pillBox!.width).toBeLessThan(cellBox!.width - 20);
    const pills = await card
      .locator(':is(td, th) .sw-badge')
      .evaluateAll((nodes) =>
        nodes.map((node) => node.getBoundingClientRect().height),
      );
    expect(new Set(pills).size).toBe(1);
  }
  await expect(card.getByRole('navigation')).toHaveCount(0);
  await expect(card.getByText(/of 3/)).toHaveCount(0);
  expect(await axeViolations(page, '[data-testid="row-actions"]')).toEqual([]);
  await card.screenshot({ path: testInfo.outputPath('row-actions.png') });
});

test('a finished Steps list checks its last step', async ({
  page,
}, testInfo) => {
  const section = await open(page, 'steps-complete');
  const list = section.getByTestId('steps-complete');
  await expect(list).toHaveClass(/sw-steps-complete/);
  const marks = await list
    .locator('.sw-steps-marker')
    .evaluateAll((nodes) => nodes.map((node) => node.textContent));
  expect(marks).toEqual(['', '', '']);
  await expect(list.getByText('212 nest boxes imported')).toBeVisible();
  expect(await axeViolations(page, '[data-testid="steps-complete"]')).toEqual(
    [],
  );
  await list.screenshot({ path: testInfo.outputPath('steps-complete.png') });
});

test('a tabbed sheet keeps its top, height, tabs and footer across tabs', async ({
  page,
}, testInfo) => {
  const section = await open(page, 'dialog-tabs');
  await section.getByRole('button', { name: 'Open the nest' }).click();
  const dialog = page.getByRole('dialog', { name: 'Grey heron nest' });
  await expect(dialog).toBeVisible();
  // A bottom sheet slides up: measure it where it rests.
  const settle = () =>
    dialog.evaluate((node) =>
      Promise.all(node.getAnimations().map((each) => each.finished)),
    );
  await settle();
  const tabs = dialog.locator('.sw-dialog-tabs');
  const footer = dialog.locator('.sw-dialog-footer');
  const body = dialog.locator('.sw-dialog-body');
  const place = async () => ({
    dialog: await dialog.boundingBox(),
    tabs: await tabs.boundingBox(),
    footer: await footer.boundingBox(),
  });

  const nest = await place();
  await page.screenshot({ path: testInfo.outputPath('dialog-tabs-nest.png') });
  // The long tab scrolls in the body; the tabs and footer stay.
  const scrolls = await body.evaluate(
    (node) => node.scrollHeight > node.clientHeight,
  );
  expect(scrolls).toBe(true);
  await body.evaluate((node) => node.scrollTo(0, node.scrollHeight));
  expect((await tabs.boundingBox())!.y).toBe(nest.tabs!.y);
  expect((await footer.boundingBox())!.y).toBe(nest.footer!.y);

  await dialog.getByRole('tab', { name: 'History' }).click();
  await settle();
  const history = await place();
  await page.screenshot({
    path: testInfo.outputPath('dialog-tabs-history.png'),
  });
  expect(history.dialog).toEqual(nest.dialog);
  expect(history.tabs).toEqual(nest.tabs);
  expect(history.footer).toEqual(nest.footer);
  // The new tab opens at its top, not where the long one was left.
  await dialog.getByRole('tab', { name: 'Nest' }).click();
  expect(await body.evaluate((node) => node.scrollTop)).toBe(0);
  expect(await axeViolations(page, '[data-testid="dialog-tabs"]')).toEqual([]);
});

test('a fill-height dialog with no tabs keeps its footer on its bottom edge', async ({
  page,
}, testInfo) => {
  const section = await open(page, 'dialog-tabs');
  await section.getByRole('button', { name: 'Note a sighting' }).click();
  const dialog = page.getByRole('dialog', { name: 'Sighting noted' });
  await expect(dialog).toBeVisible();
  await dialog.evaluate((node) =>
    Promise.all(node.getAnimations().map((each) => each.finished)),
  );
  const box = (await dialog.boundingBox())!;
  const footer = (await dialog.locator('.sw-dialog-footer').boundingBox())!;
  // Its tallest height: far more than one line and a footer.
  expect(box.height).toBeGreaterThan(400);
  // The footer's bottom is the dialog's bottom (its border aside).
  expect(
    Math.abs(box.y + box.height - (footer.y + footer.height)),
  ).toBeLessThan(2);
  await page.screenshot({ path: testInfo.outputPath('dialog-fill.png') });
});

test('a Badge is never stretched by its parent, and a centring parent centres it', async ({
  page,
}) => {
  await open(page, 'row-actions');
  const sizes = await page.evaluate(() => {
    const host = document.createElement('div');
    host.innerHTML = `
      <div data-case="grid" style="display: grid; grid-template-rows: 80px; grid-template-columns: 240px">
        <span class="sw-badge sw-badge-success sw-badge-sm sw-badge-soft">Checked</span>
      </div>
      <div data-case="row" style="display: flex; align-items: stretch; height: 80px; width: 240px">
        <span class="sw-badge sw-badge-warning sw-badge-md">Waiting</span>
      </div>
      <div data-case="column" style="display: flex; flex-direction: column; width: 240px">
        <span class="sw-badge sw-badge-accent sw-badge-sm sw-badge-soft">On sale</span>
      </div>
      <div data-case="centred" style="display: flex; align-items: center; height: 80px; width: 240px">
        <span class="sw-badge sw-badge-neutral sw-badge-sm">View only</span>
      </div>`;
    document.querySelector('#row-actions')?.append(host);
    const result = Object.fromEntries(
      [...host.querySelectorAll<HTMLElement>('[data-case]')].map((parent) => {
        const badge = parent.firstElementChild!.getBoundingClientRect();
        const box = parent.getBoundingClientRect();
        return [
          parent.dataset.case,
          {
            height: badge.height,
            width: badge.width,
            top: badge.top - box.top,
            parentHeight: box.height,
            parentWidth: box.width,
          },
        ];
      }),
    );
    host.remove();
    return result;
  });
  for (const [name, size] of Object.entries(sizes)) {
    expect(size.height, name).toBeLessThan(40);
    expect(size.width, name).toBeLessThan(size.parentWidth - 100);
  }
  // Not stretched, so the grid cell and the stretching row hold it at the top.
  expect(sizes.grid!.top).toBe(0);
  expect(sizes.row!.top).toBe(0);
  // The centring row still centres it.
  const centred = sizes.centred!;
  expect(
    Math.abs(centred.top - (centred.parentHeight - centred.height) / 2),
  ).toBeLessThan(1);
});

test('a plain read-only value sits on the inputs’ text line, toned when it needs a look', async ({
  page,
}, testInfo) => {
  const forced = testInfo.project.name === 'forced-colors';
  const section = await open(page, 'field-read-only-plain');
  const card = section.getByTestId('field-read-only-plain-example');
  const eggs = card.getByRole('textbox', { name: 'Eggs laid' });
  const fledged = card.getByRole('textbox', { name: 'Fledged', exact: true });
  const goal = card.getByRole('textbox', { name: 'Goal' });
  const share = card.getByRole('textbox', { name: 'Fledged share' });
  await expect(share).toHaveAccessibleDescription('Under the 60% goal');
  await expect(share).toHaveValue('48%');
  expect(await share.getAttribute('aria-invalid')).toBeNull();
  expect(await share.getAttribute('readonly')).not.toBeNull();

  const look = (box: typeof share) =>
    box.evaluate((node) => {
      const style = getComputedStyle(node);
      const probe = document.createElement('span');
      node.parentElement!.append(probe);
      probe.style.color =
        'color-mix(in srgb, var(--sw-color-warning) 50%, var(--sw-color-text))';
      const warning = getComputedStyle(probe).color;
      probe.style.color = 'var(--sw-color-text)';
      const text = getComputedStyle(probe).color;
      probe.style.color = 'Canvas';
      const canvas = getComputedStyle(probe).color;
      probe.remove();
      const label = node.parentElement!.querySelector('label')!;
      return {
        background: style.backgroundColor,
        border: style.borderTopColor,
        borderStyle: style.borderTopStyle,
        canvas,
        color: style.color,
        labelX: label.getBoundingClientRect().x,
        // Where the value's text starts: past the border and the padding.
        contentX:
          node.getBoundingClientRect().x +
          parseFloat(style.borderLeftWidth) +
          parseFloat(style.paddingLeft),
        padding: style.paddingInlineStart,
        text,
        warning,
        weight: style.fontWeight,
      };
    });
  const filled = section.getByRole('textbox', { name: 'Chicks a nest' });
  const [plain, toned, typed, filledToned] = [
    await look(goal),
    await look(share),
    await look(fledged),
    await look(filled),
  ];
  // The value and the warning line under it are one amber.
  const lineColour = await section
    .locator('.sw-field-description-warning')
    .first()
    .evaluate((node) => getComputedStyle(node).color);
  // No fill, no inline padding: the value starts under its label.
  expect(plain.padding).toBe('0px');
  expect(plain.contentX).toBe(plain.labelX);
  expect(plain.weight).toBe('600');
  expect(typed.padding).not.toBe('0px');
  if (forced) {
    // Words carry the tone: both values in the system's text colour, the
    // edge drawn in Canvas, as unseen as the fill.
    expect(toned.color).toBe(plain.color);
    expect(plain.border).toBe(plain.canvas);
    expect(plain.borderStyle).toBe('solid');
  } else {
    expect(plain.background).toBe('rgba(0, 0, 0, 0)');
    expect(plain.border).toBe('rgba(0, 0, 0, 0)');
    expect(plain.color).toBe(plain.text);
    expect(toned.color).toBe(toned.warning);
    expect(toned.color).not.toBe(toned.text);
    expect(lineColour).toBe(toned.warning);
    // The filled, toned value keeps the subtle fill under the same ink.
    expect(filledToned.color).toBe(filledToned.warning);
    expect(filledToned.background).not.toBe('rgba(0, 0, 0, 0)');
    expect(filledToned.contentX).toBeGreaterThan(filledToned.labelX);
  }

  // The value's box is the inputs' box: one height and one top in a row.
  const [eggsBox, goalBox, shareBox] = [
    await eggs.boundingBox(),
    await goal.boundingBox(),
    await share.boundingBox(),
  ];
  expect(goalBox!.height).toBe(eggsBox!.height);
  expect(shareBox!.y).toBe(goalBox!.y);
  if (testInfo.project.name !== 'mobile-es')
    expect(goalBox!.y).toBe(eggsBox!.y);

  // At the goal the tone and its line go back to the text colour.
  await fledged.fill('15');
  await expect(share).toHaveValue('60%');
  await expect(share).toHaveAccessibleDescription('At or over the 60% goal');
  const back = await look(share);
  if (!forced) expect(back.color).toBe(back.text);
  await fledged.fill('12');

  expect(
    await axeViolations(page, '[data-testid="field-read-only-plain-example"]'),
  ).toEqual([]);
  await section.screenshot({
    path: testInfo.outputPath('field-read-only-plain.png'),
  });
});

test('A baseline DataTable keeps a row’s name, figures and typed value on one line, with or without a line under the field', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name === 'mobile-es', 'a phone lists its rows');
  const section = await open(page, 'data-table');
  const table = section.getByRole('table', { name: 'Dawn count' });
  await table.scrollIntoViewIfNeeded();
  await expect(table.getByText('Expected 2')).toBeVisible();
  // Each row: where the first line of text sits in the name, in each
  // figure and in the field (its suffix shares the typed value's line).
  const lines = await table.locator('tbody tr').evaluateAll((rows) =>
    rows.map((row) => {
      const baseline = (holder: Element) => {
        const probe = document.createElement('span');
        probe.style.cssText = 'display:inline-block;width:0;height:0';
        holder.prepend(probe);
        const bottom = probe.getBoundingClientRect().bottom;
        probe.remove();
        return bottom;
      };
      const [name, lastCount, counted, nests] = [...row.children];
      return [
        baseline(name!.querySelector('[class*="sw-text"]')!),
        baseline(lastCount!),
        baseline(counted!.querySelector('.sw-field-suffix')!),
        baseline(nests!),
      ];
    }),
  );
  expect(lines).toHaveLength(3);
  for (const row of lines)
    for (const line of row) expect(Math.abs(line - row[0]!)).toBeLessThan(1.5);
  // The header keeps its one line: baseline is the body's alone.
  const header = await table
    .getByRole('columnheader')
    .evaluateAll((cells) =>
      cells.map((cell) => getComputedStyle(cell).verticalAlign),
    );
  expect(new Set(header)).toEqual(new Set(['middle']));
  await table.screenshot({ path: testInfo.outputPath('table-baseline.png') });
});

test('A Checkbox beside a Field sits on the field’s control line, a compact one too', async ({
  page,
}, testInfo) => {
  const section = await open(page, 'checkbox');
  const row = section.getByTestId('checkbox-beside-field');
  await row.scrollIntoViewIfNeeded();
  if (testInfo.project.name === 'mobile-es') {
    // The row stacks: no field is beside the boxes, so no room is left.
    await expect(row.locator('.sw-checkbox-beside-field')).toHaveCount(0);
    return;
  }
  await expect(row.locator('.sw-checkbox-beside-field')).toHaveCount(2);
  const centre = async (locator: ReturnType<typeof row.locator>) => {
    const box = (await locator.boundingBox())!;
    return box.y + box.height / 2;
  };
  const control = await centre(row.getByLabel('Sightings to list'));
  for (const name of ['Ringed', 'Resident all year']) {
    const mark = row
      .locator('.sw-checkbox-label', { hasText: name })
      .locator('.sw-checkbox-mark');
    expect(Math.abs((await centre(mark)) - control)).toBeLessThan(1);
  }
  expect(
    await axeViolations(page, '[data-testid="checkbox-beside-field"]'),
  ).toEqual([]);
  await row.screenshot({
    path: testInfo.outputPath('checkbox-beside-field.png'),
  });
});
