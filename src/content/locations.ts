import type { Condition } from '../lib/story';

export interface Location {
  id: string;
  name: string;
  description: string;
  backgroundSrc: string;
  backgroundAlt: string;
  /** Position of the map hotspot, as % of the village map image. */
  hotspot: { x: number; y: number };
  villagerIds: string[];
  unlock: Condition;
  lockedHint: string;
  primaryAction?: { to: string; label: string };
}

export const LOCATIONS: Location[] = [
  {
    id: 'post-office',
    name: 'Post Office',
    description:
      'A sorting desk, a brass bell and a wall of pigeonholes. Every letter in the village starts and ends here.',
    backgroundSrc: 'backgrounds/post-office-interior.webp',
    backgroundAlt: 'Inside the post office: a wooden counter, pigeonhole shelves and a writing desk by a sunny window',
    hotspot: { x: 52, y: 53 },
    villagerIds: [],
    unlock: { kind: 'always' },
    lockedHint: '',
    primaryAction: { to: '/post-office', label: 'Open the letter desk' },
  },
  {
    id: 'bakery',
    name: 'Bakery',
    description: 'Warm bread, flour on every surface and a striped awning that catches the morning sun.',
    backgroundSrc: 'backgrounds/bakery-exterior.webp',
    backgroundAlt: 'The bakery front with a striped awning, flower boxes and a chalkboard-free window full of loaves',
    hotspot: { x: 16, y: 41 },
    villagerIds: ['marisol'],
    unlock: { kind: 'always' },
    lockedHint: '',
  },
  {
    id: 'town-square',
    name: 'Town Square',
    description:
      'A fountain, a few benches and flower beds that someone clearly loves. Most of the village passes through sooner or later.',
    backgroundSrc: 'backgrounds/town-square.webp',
    backgroundAlt: 'The town square with a stone fountain, benches and flower beds',
    hotspot: { x: 67, y: 64 },
    villagerIds: ['pip'],
    unlock: { kind: 'always' },
    lockedHint: '',
  },
  {
    id: 'bookshop',
    name: 'Bookshop',
    description: 'Blue shutters, crooked shelves and a reading chair that is never empty for long.',
    backgroundSrc: 'backgrounds/bookshop-interior.webp',
    backgroundAlt: 'The bookshop interior with tall crowded shelves and a reading chair',
    hotspot: { x: 31, y: 31 },
    villagerIds: ['wren'],
    unlock: { kind: 'flag', flag: 'bookshop-open' },
    lockedHint: 'Deliver your first letters and the shopkeeper will unlock the door.',
  },
  {
    id: 'riverside',
    name: 'Riverside',
    description: 'A quiet footbridge over a slow stream, with the inn on the far bank.',
    backgroundSrc: 'backgrounds/riverside.webp',
    backgroundAlt: 'A footbridge over a gentle stream with reeds and the inn beyond',
    hotspot: { x: 76, y: 34 },
    villagerIds: ['tobias', 'elias'],
    unlock: { kind: 'flag', flag: 'riverside-open' },
    lockedHint: 'Follow the bookshop story and someone will show you the path down to the water.',
  },
];

export const findLocation = (id: string | undefined) => LOCATIONS.find((l) => l.id === id);
