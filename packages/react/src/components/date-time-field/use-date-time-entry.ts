import { useState } from 'react';

/** Text the person typed, tied to the value it was typed against. */
type Draft = {
  text: string;
  value: string;
  /** Set once the person leaves the text or presses Enter. */
  checked: boolean;
};

export type DateTimeEntry = {
  text: string;
  /** The value the text forms: '' when blank, null when it forms none. */
  parsed: string | null;
  /** Typed text that forms no value, after the person left the field. */
  invalid: boolean;
  change: (text: string) => void;
  /** Reads the text on blur or Enter and reports the value it forms. */
  check: () => void;
  /** Drops the typed text, as when the list of times sets the value. */
  reset: () => void;
};

/**
 * Free typed entry over a controlled DateTimeField value. Typing changes
 * nothing until the person leaves the field or presses Enter (`check`).
 * Text equal to the value's own words is the value, unread:
 * then words that form a value report it, once, and show it in the
 * field's own words; words that form none stay, marked invalid. A new
 * value from outside replaces the text.
 */
export function useDateTimeEntry(
  value: string,
  format: (value: string) => string,
  parse: (text: string) => string | null,
  onCommit: (value: string) => void,
): DateTimeEntry {
  const [draft, setDraft] = useState<Draft | null>(null);
  const shown = format(value);
  // Text that still reads as the value's own words is the value, so the
  // field's words never fail to read back.
  const current =
    draft !== null && draft.value === value && draft.text !== shown
      ? draft
      : null;
  const text = draft !== null && draft.value === value ? draft.text : shown;
  const parsed = current ? parse(current.text) : value;

  return {
    text,
    parsed,
    invalid: current !== null && current.checked && parsed === null,
    change: (next) => setDraft({ text: next, value, checked: false }),
    check() {
      if (current === null) {
        setDraft(null);
        return;
      }
      if (parsed === null) {
        setDraft({ ...current, checked: true });
        return;
      }
      setDraft(null);
      if (parsed !== value) onCommit(parsed);
    },
    reset: () => setDraft(null),
  };
}
