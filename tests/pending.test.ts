import { describe, expect, it } from 'vitest';
import { LETTERS } from '../src/content/letters';
import { pendingAt, waitingCount } from '../src/features/letters/status';

const st = (letters: Record<string, 'ready' | 'delivered'>) => ({ flags: {}, letters });

describe('new-letter indicators', () => {
  it('points to the post office when a letter is waiting', () => {
    expect(waitingCount(LETTERS, st({}))).toBe(1);
    expect(pendingAt('post-office', LETTERS, st({}))).toBe('pickup');
    expect(pendingAt('bakery', LETTERS, st({}))).toBeNull();
  });
  it('points to the destination once the letter is in the bag', () => {
    const s = st({ 'l01-welcome': 'ready' });
    expect(pendingAt('bakery', LETTERS, s)).toBe('deliver');
    expect(pendingAt('post-office', LETTERS, s)).toBeNull();
  });
  it('is quiet when nothing is waiting, with no streak or timer involved', () => {
    expect(waitingCount(LETTERS, st(Object.fromEntries(LETTERS.map((l) => [l.id, 'delivered' as const]))))).toBe(0);
  });
});
