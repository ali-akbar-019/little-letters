export interface StoryArc {
  id: string;
  title: string;
  summary: string;
  letterIds: string[];
  completeFlag: string;
}

export const ARCS: StoryArc[] = [
  {
    id: 'missing-tin',
    title: 'The Missing Tin',
    summary: 'A green recipe tin has vanished from the bakery, and the trail leads somewhere nobody expected.',
    letterIds: ['l01-welcome', 'l02-the-tin', 'l03-ask-nicely', 'l04-behind-the-lid', 'l05-odiles-letter'],
    completeFlag: 'arc1-complete',
  },
  {
    id: 'winding-key',
    title: 'The Winding Key',
    summary: 'A small key from the reeds, an old footnote in the village ledger, and a pigeonhole nobody uses.',
    letterIds: ['l06-bread-and-a-hint', 'l07-reeds', 'l08-last-letter'],
    completeFlag: 'arc2-complete',
  },
];
