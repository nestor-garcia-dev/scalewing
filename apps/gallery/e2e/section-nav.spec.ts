import { expect, test } from '@playwright/test';

import { axeViolations } from './axe-scan.js';
import { textContrast } from './contrast.js';
import { pillGeometry, pillStyle } from './raised-pill.js';

test('SectionNav marks the current section, a row on a phone and a side list from md', async ({
  page,
}, testInfo) => {
  const forced = testInfo.project.name === 'forced-colors';
  if (forced) await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#section-nav');
  const nav = page.getByRole('navigation', { name: 'Reserve office' });
  await nav.scrollIntoViewIfNeeded();
  const counts = nav.getByRole('link', { name: 'Counts' });
  const rangers = nav.getByRole('link', { name: 'Rangers' });
  await expect(counts).toHaveAttribute('aria-current', 'page');
  await expect(rangers).not.toHaveAttribute('aria-current');
  // Each link's decorative glyph sits before its label, hidden from the
  // link's name.
  const glyph = counts.locator('.sw-section-nav-icon');
  await expect(glyph).toHaveAttribute('aria-hidden', 'true');
  const glyphBox = await glyph.boundingBox();
  const labelStart = await counts.evaluate((link) => {
    const range = document.createRange();
    range.selectNodeContents(link.lastChild!);
    return range.getBoundingClientRect().left;
  });
  expect(glyphBox!.x + glyphBox!.width).toBeLessThanOrEqual(labelStart);

  // Quiet: no underline, no fill; the current one in another color.
  const look = (element: HTMLElement) => {
    const style = getComputedStyle(element);
    return {
      color: style.color,
      decoration: style.textDecorationLine,
      bottom: style.borderBottomColor,
      start: style.borderInlineStartColor,
    };
  };
  const current = await counts.evaluate(look);
  const other = await rangers.evaluate(look);
  expect(other.decoration).toBe('none');
  expect(current.color).not.toBe(other.color);

  const phone = testInfo.project.name === 'mobile-es';
  const countsBox = await counts.boundingBox();
  const rangersBox = await rangers.boundingBox();
  if (phone) {
    // A row, marked by the underline.
    expect(Math.abs(countsBox!.y - rangersBox!.y)).toBeLessThanOrEqual(1);
    expect(current.bottom).not.toBe(other.bottom);
    // The coarse pointer's 44 px target.
    expect(countsBox!.height).toBeGreaterThanOrEqual(44);
  } else {
    // A side list, marked by the bar at its start.
    expect(rangersBox!.y).toBeGreaterThan(countsBox!.y + countsBox!.height - 1);
    expect(Math.abs(countsBox!.x - rangersBox!.x)).toBeLessThanOrEqual(1);
    expect(current.start).not.toBe(other.start);
  }

  // A press moves to the section; the router gets it, the page stays.
  await rangers.click();
  await expect(rangers).toHaveAttribute('aria-current', 'page');
  await expect(counts).not.toHaveAttribute('aria-current');
  await expect(page.getByRole('heading', { name: 'Rangers' })).toBeVisible();
  // A page inside the section keeps it current, as its location.
  await page.getByRole('link', { name: "Open today's page" }).click();
  await expect(rangers).toHaveAttribute('aria-current', 'location');

  // The keyboard reaches each link with a visible ring.
  await counts.focus();
  await page.keyboard.press('Tab');
  await expect(rangers).toBeFocused();
  const ring = await rangers.evaluate(
    (element) => getComputedStyle(element).outlineStyle,
  );
  expect(ring).toBe('solid');
  await nav
    .locator('..')
    .screenshot({ path: testInfo.outputPath('section-nav.png') });
});

test('SectionNav filled marks the current page with a fill and shows a count in the name', async ({
  page,
}, testInfo) => {
  await page.goto('/#section-nav');
  if (testInfo.project.name === 'forced-colors')
    await page.emulateMedia({ forcedColors: 'active' });
  const nav = page.getByRole('navigation', { name: 'Reserve pages' });
  const today = nav.getByRole('link', { name: 'Today' });
  const tasks = nav.getByRole('link', { name: 'Tasks 3' });
  await expect(today).toHaveAttribute('aria-current', 'page');
  await expect(tasks).toBeVisible();
  const pill = tasks.locator('.sw-section-nav-count');
  await expect(pill).toHaveText('3');
  // No underline and no hairline; the sm control height.
  const list = nav.locator('.sw-section-nav-list');
  await expect(list).toHaveCSS('border-bottom-width', '0px');
  const box = (await today.boundingBox())!;
  if (testInfo.project.name !== 'mobile-es')
    expect(Math.round(box.height)).toBe(32);
  else expect(Math.round(box.height)).toBeGreaterThanOrEqual(44);
  if (testInfo.project.name === 'forced-colors') {
    // The pill keeps an edge where its fill is dropped.
    await expect(pill).toHaveCSS('border-top-width', '1px');
    const [current, other] = await Promise.all([
      today.evaluate((node) => getComputedStyle(node).borderTopColor),
      tasks.evaluate((node) => getComputedStyle(node).borderTopColor),
    ]);
    expect(current).not.toBe(other);
  } else {
    const [current, other] = await Promise.all([
      today.evaluate((node) => getComputedStyle(node).backgroundColor),
      tasks.evaluate((node) => getComputedStyle(node).backgroundColor),
    ]);
    expect(current).not.toBe(other);
    expect(other).toBe('rgba(0, 0, 0, 0)');
    // The pill is 20 high on the danger fill.
    const pillBox = (await pill.boundingBox())!;
    expect(Math.round(pillBox.height)).toBe(20);
    expect(Math.round(pillBox.width)).toBeGreaterThanOrEqual(20);
  }
  await nav.screenshot({ path: testInfo.outputPath('section-nav-filled.png') });
});

test('SectionNav filled as a side list fills the current link instead of a start bar', async ({
  page,
}, testInfo) => {
  test.skip(
    testInfo.project.name !== 'desktop-en',
    'The side list starts at md.',
  );
  await page.goto('/#section-nav');
  const nav = page.getByRole('navigation', { name: 'Reserve archive' });
  const year = nav.getByRole('link', { name: 'This year' });
  const last = nav.getByRole('link', { name: 'Last year' });
  await expect(nav.locator('.sw-section-nav-list')).toHaveCSS(
    'flex-direction',
    'column',
  );
  const [current, other] = await Promise.all(
    [year, last].map((link) =>
      link.evaluate((node) => {
        const style = getComputedStyle(node);
        return {
          start: style.borderInlineStartColor,
          width: style.borderInlineStartWidth,
          fill: style.backgroundColor,
          radius: style.borderTopLeftRadius,
          weight: style.fontWeight,
        };
      }),
    ),
  );
  // No accent start bar: the same transparent 2 px border as the others.
  expect(current!.start).toBe(other!.start);
  expect(current!.width).toBe('2px');
  expect(current!.fill).not.toBe(other!.fill);
  expect(current!.radius).toBe(other!.radius);
  expect(current!.radius).not.toBe('0px');
  expect([current!.weight, other!.weight]).toEqual(['600', '500']);
  // The underline demo's count is named in words.
  await expect(
    page.getByRole('link', { name: 'Rangers 2 walks to assign' }),
  ).toBeVisible();
});

test('SectionNav segmented switches a page’s views by link on a raised track that scrolls inside itself on a phone', async ({
  page,
}, testInfo) => {
  const forced = testInfo.project.name === 'forced-colors';
  if (forced) await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#section-nav');
  const box = page.getByTestId('section-nav-segmented');
  const nav = box.getByRole('navigation', { name: 'Survey views' });
  await nav.scrollIntoViewIfNeeded();
  const overview = nav.getByRole('link', { name: 'Overview' });
  const trends = nav.getByRole('link', { name: 'Trends' });
  await expect(overview).toHaveAttribute('aria-current', 'page');
  await expect(trends).toHaveAttribute('href', '#section-nav?view=trends');

  // Keyboard: Tab reaches a view and Enter switches to it.
  await overview.focus();
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  await expect(trends).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(trends).toHaveAttribute('aria-current', 'page');
  await expect(overview).not.toHaveAttribute('aria-current');
  await expect(box.getByText('Showing Trends')).toBeVisible();

  const list = nav.locator('.sw-section-nav-list');
  const phone = testInfo.project.name === 'mobile-es';
  const links = nav.getByRole('link');
  const tops = await links.evaluateAll((all) =>
    all.map((link) => Math.round(link.getBoundingClientRect().top)),
  );
  // One row at every width.
  expect(new Set(tops).size).toBe(1);
  const overflow = await list.evaluate(
    (node) => node.scrollWidth - node.clientWidth,
  );
  if (phone) {
    // Five views do not fit 390 px: the track scrolls, never the page.
    expect(overflow).toBeGreaterThan(0);
  } else expect(overflow).toBe(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBe(0);

  // The whole track's height is the link's target, the pill 4 px inside it.
  expect(await pillGeometry(trends)).toEqual({
    bottom: 4,
    height: 40,
    target: 48,
    top: 4,
  });

  if (forced) {
    await expect(trends).toHaveCSS('outline-style', 'solid');
    await expect(list).toHaveCSS('border-top-width', '1px');
  } else {
    // The current view is raised on the grey track.
    expect(await pillStyle(trends, 'boxShadow')).not.toBe('none');
    await overview.hover();
    expect(await pillGeometry(overview)).toMatchObject({ bottom: 4, top: 4 });
    await expect(overview).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
    const fill = (node: Element) => getComputedStyle(node).backgroundColor;
    expect(await pillStyle(trends, 'backgroundColor')).not.toBe(
      await list.evaluate(fill),
    );
    for (const scheme of ['Light', 'Dark']) {
      await page.getByRole('radio', { name: scheme, exact: true }).check();
      for (const link of [trends, overview])
        expect(await textContrast(link)).toBeGreaterThanOrEqual(4.5);
    }
    expect(await pillStyle(trends, 'boxShadow')).toMatch(/inset/);
  }
  expect(
    await axeViolations(page, '[data-testid="section-nav-segmented"]'),
  ).toEqual([]);
  await box.screenshot({
    path: testInfo.outputPath('section-nav-segmented.png'),
  });
});

test('SectionNav segmented opened on a later view shows it in the track, the page not scrolled sideways', async ({
  page,
}, testInfo) => {
  await page.goto('/#section-nav?view=seasons');
  const nav = page
    .getByTestId('section-nav-segmented')
    .getByRole('navigation', { name: 'Survey views' });
  const seasons = nav.getByRole('link', { name: 'Seasons' });
  await expect(seasons).toHaveAttribute('aria-current', 'page');
  const list = nav.locator('.sw-section-nav-list');
  // The track's content box: inside its border and inline padding.
  const track = await list.evaluate((node) => {
    const bounds = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    const start = bounds.left + node.clientLeft;
    return {
      left: start + parseFloat(style.paddingLeft),
      right: start + node.clientWidth - parseFloat(style.paddingRight),
    };
  });
  const link = await seasons.evaluate((node) =>
    node.getBoundingClientRect().toJSON(),
  );
  // Wholly inside it, whether or not the track scrolls.
  expect(link.left).toBeGreaterThanOrEqual(Math.floor(track.left));
  expect(link.right).toBeLessThanOrEqual(Math.ceil(track.right));
  if (testInfo.project.name === 'mobile-es')
    expect(await list.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBe(0);
});

test('SectionNav item tag follows the label in a row, sits at the end of a side list, and stays whole when the label wraps', async ({
  page,
}, testInfo) => {
  const forced = testInfo.project.name === 'forced-colors';
  if (forced) await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/#section-nav');
  const nav = page.getByRole('navigation', { name: 'Reserve office' });
  await nav.scrollIntoViewIfNeeded();
  // The tag is inside the link, read in its name.
  const hides = nav.getByRole('link', { name: 'Hides and boardwalks Shut' });
  const tag = hides.locator('.sw-section-nav-tag');
  await expect(tag).toHaveText('Shut');
  const parts = () =>
    hides.evaluate((link) => {
      const range = document.createRange();
      // The label's words: the link's first text node (after its glyph).
      const label = [...link.childNodes].find(
        (node) => node.nodeType === Node.TEXT_NODE,
      )!;
      range.selectNodeContents(label);
      const words = range.getBoundingClientRect();
      const box = link.getBoundingClientRect();
      const mark = link
        .querySelector('.sw-section-nav-tag')!
        .getBoundingClientRect();
      return {
        link: {
          left: box.left,
          right: box.right,
          top: box.top,
          bottom: box.bottom,
        },
        words: {
          left: words.left,
          right: words.right,
          lines: range.getClientRects().length,
        },
        tag: {
          left: mark.left,
          right: mark.right,
          top: mark.top,
          bottom: mark.bottom,
        },
        padding: parseFloat(getComputedStyle(link).paddingInlineEnd),
        border: parseFloat(getComputedStyle(link).borderInlineEndWidth),
      };
    });
  const inside = (p: Awaited<ReturnType<typeof parts>>) => {
    expect(p.tag.left).toBeGreaterThanOrEqual(p.link.left - 0.5);
    expect(p.tag.right).toBeLessThanOrEqual(p.link.right + 0.5);
    expect(p.tag.top).toBeGreaterThanOrEqual(p.link.top - 0.5);
    expect(p.tag.bottom).toBeLessThanOrEqual(p.link.bottom + 0.5);
  };

  const phone = testInfo.project.name === 'mobile-es';
  const row = await parts();
  inside(row);
  // On the label's line, after it.
  expect(row.tag.left).toBeGreaterThan(row.words.right);
  if (phone) {
    // A row: the usual small gap after the label; the 44 px target.
    expect(row.tag.left - row.words.right).toBeLessThanOrEqual(12);
    expect(row.link.bottom - row.link.top).toBeGreaterThanOrEqual(44);
  } else {
    // A side list: the tag at the link's end, the label at its start.
    expect(
      row.link.right - row.padding - row.border - row.tag.right,
    ).toBeLessThanOrEqual(1);
    expect(row.tag.left - row.words.right).toBeGreaterThan(12);

    // Right to left, the tag is at the (left) end.
    await nav.evaluate((node) => node.setAttribute('dir', 'rtl'));
    const rtl = await parts();
    inside(rtl);
    expect(rtl.tag.right).toBeLessThan(rtl.words.left);
    expect(
      rtl.tag.left - rtl.link.left - rtl.padding - rtl.border,
    ).toBeLessThanOrEqual(1);
    await nav.evaluate((node) => node.removeAttribute('dir'));

    // A narrow list: the label wraps, the tag stays whole inside the link.
    await nav.evaluate((node) => (node.style.width = '150px'));
    const narrow = await parts();
    expect(narrow.words.lines).toBeGreaterThan(1);
    inside(narrow);
    await nav.evaluate((node) => node.style.removeProperty('width'));
  }

  // The focus ring stays on the link that holds the tag.
  await hides.focus();
  await expect(hides).toHaveCSS('outline-style', 'solid');

  // Filled: the tag follows the label inside the page button.
  const filled = page.getByRole('navigation', { name: 'Reserve pages' });
  const reports = filled.getByRole('link', { name: 'Reports Needs setup' });
  await expect(reports.locator('.sw-section-nav-tag')).toBeVisible();
  if (!phone)
    expect(Math.round((await reports.boundingBox())!.height)).toBe(32);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBe(0);
  for (const name of ['Reserve office', 'Reserve pages'])
    expect(await axeViolations(page, `nav[aria-label="${name}"]`)).toEqual([]);
  await nav
    .locator('..')
    .screenshot({ path: testInfo.outputPath('section-nav-tag.png') });
});

test('SectionNav segmented in the compact density: a 40 px track with a 32 px pill', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'desktop-en');
  await page.goto('/#section-nav');
  const box = page.getByTestId('section-nav-segmented');
  await box.evaluate((node) =>
    node.closest('[data-theme]')!.setAttribute('data-density', 'compact'),
  );
  expect(
    await pillGeometry(box.getByRole('link', { name: 'Overview' })),
  ).toEqual({ bottom: 4, height: 32, target: 40, top: 4 });
});
