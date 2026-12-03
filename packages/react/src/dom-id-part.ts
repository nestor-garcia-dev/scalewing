const encoder = new TextEncoder();

/** A value as hex, so any value makes a unique, valid part of a DOM id. */
export function domIdPart(value: string): string {
  return Array.from(encoder.encode(value), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
}
