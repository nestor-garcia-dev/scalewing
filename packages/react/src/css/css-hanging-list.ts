/*
 * A list whose markers hang a space-5 in from its start edge, its items a
 * space-2 apart: Markdown's lists and EmptyState's steps share it.
 */
export function cssHangingListRules(selector: string): string {
  return `${selector} {
  padding-inline-start: var(--sw-space-5);
}

${selector} > li + li { margin-block-start: var(--sw-space-2); }`;
}
