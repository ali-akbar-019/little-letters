import { describe, expect, it } from 'vitest';
import { LETTERS } from '../src/content/letters';
import { MAX_SAVE_BYTES, fromGameState, parseSave, serializeSave, toGameState } from '../src/lib/storage/saveService';
import type { GameState } from '../src/lib/store';

const state: GameState = {
  currentLocationId: 'bakery',
  flags: { 'bookshop-open': true },
  letters: { 'l01-welcome': 'delivered', 'l02-the-tin': 'ready' },
  collectedIds: ['pressed-flower'],
  displayedIds: ['pressed-flower'],
};
const save = () => fromGameState(state, '2026-01-01T00:00:00.000Z', { reducedMotion: true }, new Date('2026-01-02T00:00:00.000Z'));
const text = (patch: Record<string, unknown> = {}) => JSON.stringify({ ...save(), ...patch });

describe('save service', () => {
  it('round-trips game state and records unlocked places', () => {
    const s = save();
    expect(s.unlockedLocationIds).toEqual(['post-office', 'bakery', 'town-square', 'bookshop']);
    const parsed = parseSave(serializeSave(s));
    expect(parsed.ok).toBe(true);
    if (parsed.ok) {
      expect(toGameState(parsed.save)).toEqual(state);
      expect(parsed.save.settings.reducedMotion).toBe(true);
      expect(parsed.dropped).toBe(0);
    }
  });
  it('rejects invalid JSON, wrong shapes and missing fields', () => {
    expect(parseSave('not json').ok).toBe(false);
    expect(parseSave('[]').ok).toBe(false);
    expect(parseSave(text({ deliveredLetterIds: 'l01' })).ok).toBe(false);
    expect(parseSave(text({ storyFlags: { x: 'yes' } })).ok).toBe(false);
    expect(parseSave(text({ settings: {} })).ok).toBe(false);
    expect(parseSave(text({ createdAt: 'yesterday-ish' })).ok).toBe(false);
  });
  it('rejects newer or invalid schema versions', () => {
    expect(parseSave(text({ schemaVersion: 99 }))).toMatchObject({ ok: false, reason: expect.stringContaining('newer') });
    expect(parseSave(text({ schemaVersion: 0 })).ok).toBe(false);
  });
  it('rejects oversized files', () => {
    expect(parseSave(' '.repeat(MAX_SAVE_BYTES + 1)).ok).toBe(false);
  });
  it('drops unknown ids, keeps valid ones, and lets delivered win over ready', () => {
    const r = parseSave(text({
      deliveredLetterIds: ['l01-welcome', 'ghost-letter'],
      readyLetterIds: ['l01-welcome', 'l02-the-tin'],
      collectedItemIds: ['marble', 'nope'],
      storyFlags: { 'bookshop-open': true, mystery: true },
      currentLocationId: 'moon-base',
    }));
    expect(r.ok).toBe(true);
    if (r.ok) {
      expect(r.dropped).toBe(3);
      expect(r.save.currentLocationId).toBe('post-office');
      expect(toGameState(r.save).letters).toEqual({ 'l01-welcome': 'delivered', 'l02-the-tin': 'ready' });
      expect(r.save.collectedItemIds).toEqual(['marble']);
    }
  });
  it('accepts older saves without a display shelf and trims an oversized one', () => {
    const old = { ...save() } as Record<string, unknown>;
    delete old.displayedItemIds;
    const r1 = parseSave(JSON.stringify(old));
    expect(r1.ok && r1.save.displayedItemIds).toEqual([]);
    const r2 = parseSave(text({ collectedItemIds: ['marble', 'pressed-flower', 'brass-key', 'sea-shell'], displayedItemIds: ['marble', 'pressed-flower', 'brass-key', 'sea-shell', 'wooden-bird'] }));
    expect(r2.ok && r2.save.displayedItemIds).toEqual(['marble', 'pressed-flower', 'brass-key']);
  });
  it('does not execute or keep imported content as code', () => {
    const r = parseSave(text({ extra: '<script>alert(1)</script>' }));
    expect(r.ok && Object.keys(r.save)).not.toContain('extra');
    expect(LETTERS.length).toBeGreaterThan(0);
  });
});
