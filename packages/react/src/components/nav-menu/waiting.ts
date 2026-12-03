import { type NavCountTone, navCountTones } from '../NavCount.js';
import { type NavMenuItem } from './types.js';

/** The strongest tone first: work waiting, work that needs you, news. */
const strongest: readonly NavCountTone[] = ['danger', 'warning', 'accent'];

/**
 * What waits at the destinations the person is not at: the words for each
 * ("8 tasks to do", or "Tasks 8" with no words of its own) and the
 * strongest tone among them, the dot's; no tone when nothing waits.
 */
export function waitingWords(items: readonly NavMenuItem[]): {
  words: string[];
  tone: NavCountTone | undefined;
} {
  const waiting = items.filter((item) => item.count && !item.current);
  const tones = new Set(
    waiting.map((item) => item.countTone ?? navCountTones[0]),
  );
  return {
    words: waiting.map(
      (item) => item.countLabel ?? `${item.label} ${item.count}`,
    ),
    tone: strongest.find((tone) => tones.has(tone)),
  };
}
