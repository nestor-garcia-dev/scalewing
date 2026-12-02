import { expect, type Locator, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';

type Box = { y: number; height: number };

async function boxOf(locator: Locator): Promise<Box> {
  await expect(locator).toBeVisible();
  const box = await locator.boundingBox();
  if (!box) throw new Error('No bounding box');
  return box;
}

/** The header's block padding and borders, from its computed style. */
async function edgesOf(
  header: Locator,
): Promise<{ start: number; end: number }> {
  return header.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      start: parseFloat(style.paddingTop) + parseFloat(style.borderTopWidth),
      end:
        parseFloat(style.paddingBottom) + parseFloat(style.borderBottomWidth),
    };
  });
}

/** The vertical centre of the header's content box. */
async function contentCentreOf(header: Locator): Promise<number> {
  const box = await boxOf(header);
  const { start, end } = await edgesOf(header);
  return box.y + start + (box.height - start - end) / 2;
}

const centreOf = (box: Box) => box.y + box.height / 2;

test('AppHeader controlRow keeps one bar height empty, with a Badge, and with a Button', async ({
  page,
}) => {
  await page.goto('/#app-header-control-row');
  const coarse = await page.evaluate(
    () => window.matchMedia('(pointer: coarse)').matches,
  );
  const section = page.locator('#app-header-control-row');
  const bar = (state: string) =>
    section.locator(`header[data-state="${state}"]`);
  const { start, end } = await edgesOf(bar('empty'));
  const frame = start + end;

  // Each row is its Button's measured height inside the header's frame:
  // the size's height on a fine pointer, the touch target on a coarse one.
  const button = bar('button').getByRole('button', { name: 'Switch ranger' });
  const mdButton = bar('md-button').getByRole('button', {
    name: 'Log sighting',
  });
  const xsBox = await boxOf(button);
  const mdBox = await boxOf(mdButton);
  for (const state of ['empty', 'badge', 'button']) {
    expect((await boxOf(bar(state))).height).toBe(xsBox.height + frame);
  }
  for (const state of ['md-empty', 'md-button']) {
    expect((await boxOf(bar(state))).height).toBe(mdBox.height + frame);
  }
  // On a coarse pointer every size grows to the touch target (the md
  // height); on a fine one the xs row is shorter than the md row.
  if (coarse) expect(xsBox.height).toBe(mdBox.height);
  else expect(xsBox.height).toBeLessThan(mdBox.height);

  // The Badge and the Button sit on the row's centre.
  for (const [state, item] of [
    ['badge', bar('badge').getByText('On patrol')],
    ['button', bar('button').getByText('On patrol')],
    ['button', button],
    ['md-button', mdButton],
  ] as const) {
    const centre = await contentCentreOf(bar(state));
    expect(Math.abs(centreOf(await boxOf(item)) - centre)).toBeLessThanOrEqual(
      0.5,
    );
  }

  // The example's buttons are named buttons, and its bars pass axe (the
  // section's code sample, gallery chrome, scrolls sideways on a phone).
  await expect(button).toHaveAccessibleName('Switch ranger');
  await expect(mdButton).toHaveAccessibleName('Log sighting');
  expect(await axeViolations(page, '#app-header-control-row header')).toEqual(
    [],
  );
});
