import type { Letter } from '../../content/letters';
import { canDeliver, canTake, type Check } from '../../lib/delivery';
import { getState, update } from '../../lib/store';

export function takeLetter(letter: Letter): Check {
  const check = canTake(letter, getState());
  if (check.ok) update((s) => ({ ...s, letters: { ...s.letters, [letter.id]: 'ready' } }));
  return check;
}

export type DeliveryResult = { ok: true; rewardId?: string } | { ok: false; reason: string };

export function deliverLetter(letter: Letter, locationId: string): DeliveryResult {
  const check = canDeliver(letter, locationId, getState());
  if (!check.ok) return check;
  update((s) => {
    const flags = { ...s.flags };
    letter.setsFlags?.forEach((f) => (flags[f] = true));
    const collectedIds =
      letter.rewardId && !s.collectedIds.includes(letter.rewardId) ? [...s.collectedIds, letter.rewardId] : s.collectedIds;
    return { ...s, flags, collectedIds, letters: { ...s.letters, [letter.id]: 'delivered' } };
  });
  return { ok: true, rewardId: letter.rewardId };
}
