import { expect, test } from '@playwright/test';

test('Box border draws a solid or a dashed token hairline', async ({
  page,
}, testInfo) => {
  await page.goto('/#layout');
  const example = page.locator('#layout').getByTestId('layout-dashed');
  const border = (text: string) =>
    example
      .getByText(text)
      .locator('xpath=..')
      .evaluate((element) => {
        const style = getComputedStyle(element);
        return {
          color: style.borderTopColor,
          style: style.borderTopStyle,
          width: style.borderTopWidth,
        };
      });
  const solid = await border('Species · Red fox');
  const dashed = await border('Observer · write it in by hand');
  expect(solid.style).toBe('solid');
  expect(dashed.style).toBe('dashed');
  expect(dashed.width).toBe('1px');
  expect(dashed.color).toBe(solid.color);
  await example.screenshot({ path: testInfo.outputPath('box-border.png') });
});

for (const { name, testId, variable } of [
  {
    name: 'sw-container-reading',
    testId: 'layout-reading',
    variable: '--sw-reading-max',
  },
  {
    name: 'sw-container-form',
    testId: 'layout-form',
    variable: '--sw-form-max',
  },
]) {
  test(`${name} centres a column at its width and is full width below it`, async ({
    page,
  }, testInfo) => {
    await page.goto('/#layout');
    const column = page.locator('#layout').getByTestId(testId);
    const [box, parent, max] = await column.evaluate((node, widthVariable) => {
      const own = node.getBoundingClientRect();
      const around = (
        node.parentElement as HTMLElement
      ).getBoundingClientRect();
      const probe = document.createElement('div');
      probe.style.width = `var(${widthVariable})`;
      node.append(probe);
      const width = probe.getBoundingClientRect().width;
      probe.remove();
      return [
        { left: own.left, right: own.right, width: own.width },
        { left: around.left, right: around.right, width: around.width },
        width,
      ];
    }, variable);
    if (parent.width > max) {
      expect(box.width).toBeCloseTo(max, 0);
      // Centred: the same room on each side.
      expect(
        Math.abs(box.left - parent.left - (parent.right - box.right)),
      ).toBeLessThan(1);
    } else {
      expect(box.width).toBeCloseTo(parent.width, 0);
    }
    if (testInfo.project.name === 'desktop-en')
      expect(parent.width).toBeGreaterThan(max);
    if (testInfo.project.name === 'mobile-es')
      expect(parent.width).toBeLessThan(max);
    await column.screenshot({ path: testInfo.outputPath(`${name}.png`) });
  });
}
