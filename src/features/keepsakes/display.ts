import { MAX_DISPLAYED } from '../../lib/storage/saveService';

export type DisplayResult = { ok: true; ids: string[] } | { ok: false; reason: string };

/** Adds or removes a keepsake on the post office shelf, up to a small maximum. */
export function toggleDisplayed(displayed: string[], collected: string[], id: string): DisplayResult {
  if (displayed.includes(id)) return { ok: true, ids: displayed.filter((d) => d !== id) };
  if (!collected.includes(id)) return { ok: false, reason: 'You have not found that keepsake yet.' };
  if (displayed.length >= MAX_DISPLAYED)
    return { ok: false, reason: `The shelf holds ${MAX_DISPLAYED} keepsakes. Take one down first.` };
  return { ok: true, ids: [...displayed, id] };
}
