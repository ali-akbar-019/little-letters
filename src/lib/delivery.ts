import { findLocation } from '../content/locations';
import { findVillager } from '../content/villagers';
import type { Letter } from '../content/letters';
import { isUnlocked, type StoryState } from './story';

export type Check = { ok: true } | { ok: false; reason: string };

export function canTake(letter: Letter, state: StoryState): Check {
  const status = state.letters[letter.id];
  if (status === 'delivered') return { ok: false, reason: 'This letter has already been delivered.' };
  if (status === 'ready') return { ok: false, reason: 'This letter is already in your bag.' };
  if (!isUnlocked(letter.unlock, state)) return { ok: false, reason: 'This letter is not ready to be sent yet.' };
  return { ok: true };
}

export function canDeliver(letter: Letter, locationId: string, state: StoryState): Check {
  const status = state.letters[letter.id];
  if (status === 'delivered') return { ok: false, reason: 'You have already delivered this letter.' };
  if (status !== 'ready') return { ok: false, reason: 'Pick this letter up at the post office first.' };
  if (locationId !== letter.destinationLocationId) {
    const who = findVillager(letter.recipientId)?.name ?? 'its recipient';
    const where = findLocation(letter.destinationLocationId)?.name ?? 'another part of the village';
    return { ok: false, reason: `This one is for ${who}, at the ${where}.` };
  }
  return { ok: true };
}
