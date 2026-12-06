import { beforeEach, describe, expect, it } from 'vitest';
import { COLLECTIBLES } from '../src/content/collectibles';
import { LETTERS, findLetter } from '../src/content/letters';
import { LOCATIONS } from '../src/content/locations';
import { ARCS } from '../src/content/stories';
import { validateContent } from '../src/content/validate';
import { VILLAGERS } from '../src/content/villagers';
import { deliverLetter, takeLetter } from '../src/features/letters/actions';
import { pickDialogue } from '../src/features/dialogue/engine';
import { visibleLetters } from '../src/features/letters/status';
import { canDeliver, canTake } from '../src/lib/delivery';
import { getState, resetState } from '../src/lib/store';
import { isUnlocked } from '../src/lib/story';

const L1 = findLetter('l01-welcome')!;
const L2 = findLetter('l02-the-tin')!;
beforeEach(() => resetState());

describe('unlock conditions', () => {
  it('evaluates always, flag and delivered', () => {
    const s = { flags: { x: true }, letters: { a: 'delivered' as const, b: 'ready' as const } };
    expect(isUnlocked({ kind: 'always' }, s)).toBe(true);
    expect(isUnlocked({ kind: 'flag', flag: 'x' }, s)).toBe(true);
    expect(isUnlocked({ kind: 'flag', flag: 'y' }, s)).toBe(false);
    expect(isUnlocked({ kind: 'delivered', letterId: 'a' }, s)).toBe(true);
    expect(isUnlocked({ kind: 'delivered', letterId: 'b' }, s)).toBe(false);
  });
});

describe('letter delivery', () => {
  it('only offers letters whose conditions are met', () => {
    expect(visibleLetters(LETTERS, getState()).map((i) => i.letter.id)).toEqual(['l01-welcome']);
    expect(canTake(L2, getState()).ok).toBe(false);
  });
  it('rejects delivery before pickup and at the wrong place, keeping the letter', () => {
    expect(canDeliver(L1, 'bakery', getState()).ok).toBe(false);
    takeLetter(L1);
    const wrong = deliverLetter(L1, 'town-square');
    expect(wrong.ok).toBe(false);
    expect(getState().letters[L1.id]).toBe('ready');
  });
  it('delivers once, rewards a keepsake and blocks a repeat', () => {
    takeLetter(L1);
    const result = deliverLetter(L1, 'bakery');
    expect(result).toEqual({ ok: true, rewardId: 'pressed-flower' });
    expect(getState().collectedIds).toEqual(['pressed-flower']);
    expect(deliverLetter(L1, 'bakery').ok).toBe(false);
    expect(getState().collectedIds).toHaveLength(1);
  });
});

describe('dialogue', () => {
  it('changes after deliveries', () => {
    expect(pickDialogue('marisol', getState()).branchId).toBe('start');
    takeLetter(L1);
    deliverLetter(L1, 'bakery');
    expect(pickDialogue('marisol', getState()).branchId).toBe('tin-hunt');
  });
  it('falls back to a neutral greeting for unknown villagers', () => {
    const d = pickDialogue('nobody', getState());
    expect(d.fallback).toBe(true);
    expect(d.lines).toHaveLength(1);
  });
});

describe('content', () => {
  it('has no broken references', () => {
    expect(validateContent()).toEqual([]);
  });
  it('meets the content minimums', () => {
    expect(VILLAGERS.length).toBeGreaterThanOrEqual(5);
    expect(LETTERS.length).toBeGreaterThanOrEqual(8);
    expect(ARCS.length).toBeGreaterThanOrEqual(2);
    expect(LOCATIONS.length).toBeGreaterThanOrEqual(5);
  });
  it('can be played to the end in a deterministic order', () => {
    const order: string[] = [];
    for (let guard = 0; guard < 50; guard++) {
      const next = visibleLetters(LETTERS, getState()).find((i) => i.status === 'waiting');
      if (!next) break;
      expect(takeLetter(next.letter).ok).toBe(true);
      expect(deliverLetter(next.letter, next.letter.destinationLocationId).ok).toBe(true);
      order.push(next.letter.id);
    }
    expect(order).toEqual(LETTERS.map((l) => l.id));
    const s = getState();
    expect(LOCATIONS.every((l) => isUnlocked(l.unlock, s))).toBe(true);
    expect(s.collectedIds.sort()).toEqual(COLLECTIBLES.map((c) => c.id).sort());
    expect(ARCS.every((a) => s.flags[a.completeFlag])).toBe(true);
  });
});
