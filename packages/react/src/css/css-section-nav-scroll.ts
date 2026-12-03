/** How a filled row of links meets a narrow column. */
export const sectionNavOverflows = ['wrap', 'scroll'] as const;
export type SectionNavOverflow = (typeof sectionNavOverflows)[number];

export const sectionNavScrollClass = 'sw-section-nav-scroll';

export function assertSectionNavOverflow(overflow: unknown): void {
  if (!(sectionNavOverflows as readonly unknown[]).includes(overflow))
    throw new RangeError(
      `SectionNav overflow must be one of ${sectionNavOverflows.join(', ')}`,
    );
}

const depth = 'var(--sw-space-5)';

function fade(toward: 'left' | 'right'): string {
  return `linear-gradient(to ${toward}, transparent, #000 ${depth})`;
}

/*
 * `overflow="scroll"`: a filled row's links stay on one line that scrolls
 * sideways inside itself, never the page, its scrollbar hidden. An edge
 * with more links past it (`useScrollOverflow`) fades out over a space-5
 * step; a link brought into view (the current one, or by focus) stops that
 * far from the edge, so it is never faded. The nav takes what room its row
 * leaves it. Forced colours draw no fade.
 */
export function cssSectionNavScrollClasses(): string {
  const nav = `.sw-section-nav.${sectionNavScrollClass}`;
  const list = `${nav} .sw-section-nav-list`;
  const start = `${list}.sw-scroll-more-start`;
  const end = `${list}.sw-scroll-more-end`;
  const both = `${start}.sw-scroll-more-end`;
  return `${nav} {
  max-width: 100%;
  min-width: 0;
}

${list} {
  flex-wrap: nowrap;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scroll-padding-inline: ${depth};
  scrollbar-width: none;
}

${list}::-webkit-scrollbar { display: none; }

${list} > li { flex: none; }

[data-theme] ${nav} .sw-section-nav-link { white-space: nowrap; }

${start} { mask-image: ${fade('right')}; }
${end} { mask-image: ${fade('left')}; }
${start}:dir(rtl) { mask-image: ${fade('left')}; }
${end}:dir(rtl) { mask-image: ${fade('right')}; }
${both} { mask-image: linear-gradient(to right, transparent, #000 ${depth}, #000 calc(100% - ${depth}), transparent); }

@media (forced-colors: active) {
  ${start},
  ${end},
  ${start}:dir(rtl),
  ${end}:dir(rtl),
  ${both} { mask-image: none; }
}`;
}

export function sectionNavScrollClassCatalog(): string[] {
  return [sectionNavScrollClass];
}
