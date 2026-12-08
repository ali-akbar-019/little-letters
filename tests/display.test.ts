import { describe, expect, it } from 'vitest';
import { toggleDisplayed } from '../src/features/keepsakes/display';

const have = ['a', 'b', 'c', 'd'];
describe('post office shelf', () => {
  it('adds, removes and respects the limit', () => {
    expect(toggleDisplayed([], have, 'a')).toEqual({ ok: true, ids: ['a'] });
    expect(toggleDisplayed(['a'], have, 'a')).toEqual({ ok: true, ids: [] });
    expect(toggleDisplayed(['a', 'b', 'c'], have, 'd').ok).toBe(false);
    expect(toggleDisplayed(['a', 'b', 'c'], have, 'a')).toEqual({ ok: true, ids: ['b', 'c'] });
  });
  it('refuses keepsakes that have not been found', () => {
    expect(toggleDisplayed([], have, 'zzz').ok).toBe(false);
  });
});
