import { describe, expect, it } from 'vitest';
import { LETTERS } from '../src/content/letters';
import { earnedStamps } from '../src/features/keepsakes/stamps';

const delivered = (ids: string[]) => ({ flags: {}, letters: Object.fromEntries(ids.map((id) => [id, 'delivered' as const])) });

describe('stamps', () => {
  it('starts empty and ignores letters that are only in the bag', () => {
    expect(earnedStamps({ flags: {}, letters: { 'l01-welcome': 'ready' } })).toEqual([]);
  });
  it('earns one stamp per recipient, once', () => {
    expect(earnedStamps(delivered(['l01-welcome', 'l05-odiles-letter']))).toEqual(['marisol']);
    expect(earnedStamps(delivered(['l02-the-tin']))).toEqual(['pip']);
  });
  it('earns all five by finishing the story', () => {
    expect(earnedStamps(delivered(LETTERS.map((l) => l.id)))).toEqual(['elias', 'marisol', 'wren', 'tobias', 'pip']);
  });
});
