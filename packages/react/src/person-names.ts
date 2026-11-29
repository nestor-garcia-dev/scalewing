/**
 * A name as PersonPicker compares it: decomposed (NFD), its combining marks
 * removed, in lower case, so "Ángel" and "angel" are the same.
 */
export function comparableName(value: string): string {
  return value.normalize('NFD').replace(/\p{M}/gu, '').toLocaleLowerCase('en');
}

/**
 * The people whose name starts with what was typed, ignoring case and
 * accents and the typed words' outer spaces, in the order given. Nothing
 * typed (or only spaces) keeps everyone.
 */
export function peopleStartingWith<Person extends { name: string }>(
  people: readonly Person[],
  typed: string,
): Person[] {
  const start = comparableName(typed.trim());
  if (start.length === 0) return [...people];
  return people.filter((person) =>
    comparableName(person.name).startsWith(start),
  );
}
