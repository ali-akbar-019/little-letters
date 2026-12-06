import { LETTERS } from '../../content/letters';
import type { StoryState } from '../../lib/story';
import { visibleLetters } from '../letters/status';

/** Elias is always known; everyone else once a letter that mentions them has reached the desk. */
export function knownVillagerIds(state: StoryState): Set<string> {
  const ids = new Set<string>(['elias']);
  visibleLetters(LETTERS, state).forEach(({ letter }) => {
    ids.add(letter.senderId);
    ids.add(letter.recipientId);
  });
  return ids;
}
