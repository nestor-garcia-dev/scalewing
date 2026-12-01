/** Whether a value is not words: not a string, or only white space. */
export function isBlankText(value: unknown): boolean {
  return typeof value !== 'string' || value.trim() === '';
}
