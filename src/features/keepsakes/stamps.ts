import { LETTERS } from '../../content/letters';
import { VILLAGERS } from '../../content/villagers';
import type { StoryState } from '../../lib/story';

/** One stamp per villager, earned the first time a letter is delivered to them. Derived, so it needs no extra save data. */
export function earnedStamps(state: StoryState): string[] {
  const delivered = new Set(LETTERS.filter((l) => state.letters[l.id] === 'delivered').map((l) => l.recipientId));
  return VILLAGERS.filter((v) => delivered.has(v.id)).map((v) => v.id);
}
