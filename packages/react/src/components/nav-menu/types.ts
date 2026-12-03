import { type NavCountTone } from '../NavCount.js';
import { type NavItemCurrent } from '../nav-items.js';

export type NavMenuItem = {
  id: string;
  label: string;
  href: string;
  /** Where the person is: `page`, `location` (or `true`) when inside it. */
  current?: NavItemCurrent;
  /** How many things wait there: the NavCount pill at the row's end. */
  count?: number;
  /** What the count means ("8 tasks to do"), read in place of the number. */
  countLabel?: string;
  /** The pill's colour: `danger` (the default), `accent` or `warning`. */
  countTone?: NavCountTone;
};
