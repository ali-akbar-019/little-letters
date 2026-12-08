import { COLLECTIBLES } from '../../content/collectibles';
import { LETTERS } from '../../content/letters';
import { LOCATIONS, findLocation } from '../../content/locations';
import { isUnlocked } from '../story';
import type { GameState } from '../store';

export const SAVE_KEY = 'little-letters:save';
export const BACKUP_KEY = 'little-letters:save-backup';
export const MAX_SAVE_BYTES = 256 * 1024;
export const CURRENT_VERSION = 1;
export const MAX_DISPLAYED = 3;

export interface SaveSettings { reducedMotion: boolean }

export interface SaveFile {
  schemaVersion: number;
  createdAt: string;
  updatedAt: string;
  currentLocationId: string;
  deliveredLetterIds: string[];
  readyLetterIds: string[];
  storyFlags: Record<string, boolean>;
  unlockedLocationIds: string[];
  collectedItemIds: string[];
  displayedItemIds: string[];
  settings: SaveSettings;
}

const KNOWN_LETTERS = new Set(LETTERS.map((l) => l.id));
const KNOWN_ITEMS = new Set(COLLECTIBLES.map((c) => c.id));
const KNOWN_FLAGS = new Set(LETTERS.flatMap((l) => l.setsFlags ?? []));

export function fromGameState(state: GameState, createdAt: string, settings: SaveSettings, now = new Date()): SaveFile {
  const ids = (status: 'ready' | 'delivered') => LETTERS.filter((l) => state.letters[l.id] === status).map((l) => l.id);
  return {
    schemaVersion: CURRENT_VERSION,
    createdAt,
    updatedAt: now.toISOString(),
    currentLocationId: state.currentLocationId,
    deliveredLetterIds: ids('delivered'),
    readyLetterIds: ids('ready'),
    storyFlags: { ...state.flags },
    unlockedLocationIds: LOCATIONS.filter((l) => isUnlocked(l.unlock, state)).map((l) => l.id),
    collectedItemIds: [...state.collectedIds],
    displayedItemIds: [...state.displayedIds],
    settings: { reducedMotion: settings.reducedMotion },
  };
}

export function toGameState(save: SaveFile): GameState {
  const letters: GameState['letters'] = {};
  save.readyLetterIds.forEach((id) => (letters[id] = 'ready'));
  save.deliveredLetterIds.forEach((id) => (letters[id] = 'delivered')); // delivered wins over ready
  return {
    currentLocationId: save.currentLocationId,
    flags: { ...save.storyFlags },
    letters,
    collectedIds: [...save.collectedItemIds],
    displayedIds: [...save.displayedItemIds],
  };
}

export const serializeSave = (save: SaveFile) => JSON.stringify(save, null, 2);

export type ParseResult = { ok: true; save: SaveFile; dropped: number } | { ok: false; reason: string };

const fail = (reason: string): ParseResult => ({ ok: false, reason });
const INVALID = 'That file is not a valid Little Letters save. Your current progress has not been changed.';
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStrings = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === 'string');
const isDate = (v: unknown): v is string => typeof v === 'string' && !Number.isNaN(Date.parse(v));

/** Older versions step up one at a time. Empty until the schema changes. */
const MIGRATIONS: Record<number, (raw: Record<string, unknown>) => Record<string, unknown>> = {};

export function parseSave(text: string): ParseResult {
  if (text.length > MAX_SAVE_BYTES) return fail('That file is too large to be a Little Letters save.');
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    return fail(INVALID);
  }
  if (!isObj(raw)) return fail(INVALID);
  let version = raw.schemaVersion;
  if (typeof version !== 'number' || !Number.isInteger(version) || version < 1) return fail(INVALID);
  if (version > CURRENT_VERSION) return fail('This save was made by a newer version of Little Letters.');
  let data: Record<string, unknown> = raw;
  while (version < CURRENT_VERSION) {
    const step = MIGRATIONS[version];
    if (!step) return fail(INVALID);
    data = step(data);
    version += 1;
  }

  const { createdAt, updatedAt, currentLocationId, deliveredLetterIds, readyLetterIds, storyFlags, collectedItemIds, settings } = data;
  const displayedItemIds = data.displayedItemIds ?? []; // added after 0.1.0 drafts, so optional
  if (!isDate(createdAt) || !isDate(updatedAt) || typeof currentLocationId !== 'string') return fail(INVALID);
  if (!isStrings(deliveredLetterIds) || !isStrings(readyLetterIds) || !isStrings(collectedItemIds) || !isStrings(displayedItemIds)) return fail(INVALID);
  if (!isObj(storyFlags) || !Object.values(storyFlags).every((v) => typeof v === 'boolean')) return fail(INVALID);
  if (!isObj(settings) || typeof settings.reducedMotion !== 'boolean') return fail(INVALID);

  // Content can change between versions, so unknown ids are dropped rather than trusted.
  let dropped = 0;
  const keep = (ids: string[], known: Set<string>) => {
    const out = [...new Set(ids)].filter((id) => known.has(id));
    dropped += ids.length - out.length;
    return out;
  };
  const flags: Record<string, boolean> = {};
  Object.entries(storyFlags as Record<string, boolean>).forEach(([k, v]) => {
    if (KNOWN_FLAGS.has(k)) flags[k] = v;
    else dropped += 1;
  });
  const delivered = keep(deliveredLetterIds, KNOWN_LETTERS);
  const ready = keep(readyLetterIds, KNOWN_LETTERS).filter((id) => !delivered.includes(id));
  const collected = keep(collectedItemIds, KNOWN_ITEMS);
  const displayed = keep(displayedItemIds, KNOWN_ITEMS).filter((id) => collected.includes(id)).slice(0, MAX_DISPLAYED);
  return {
    ok: true,
    dropped,
    save: {
      schemaVersion: CURRENT_VERSION,
      createdAt,
      updatedAt,
      currentLocationId: findLocation(currentLocationId) ? currentLocationId : 'post-office',
      deliveredLetterIds: delivered,
      readyLetterIds: ready,
      storyFlags: flags,
      unlockedLocationIds: [],
      collectedItemIds: collected,
      displayedItemIds: displayed,
      settings: { reducedMotion: settings.reducedMotion },
    },
  };
}

export type Stored =
  | { kind: 'none' }
  | { kind: 'ok'; save: SaveFile }
  | { kind: 'corrupt' }
  | { kind: 'unavailable' };

export function readStoredSave(): Stored {
  let text: string | null;
  try {
    text = localStorage.getItem(SAVE_KEY);
  } catch {
    return { kind: 'unavailable' };
  }
  if (text === null) return { kind: 'none' };
  const parsed = parseSave(text);
  if (parsed.ok) return { kind: 'ok', save: parsed.save };
  try {
    localStorage.setItem(BACKUP_KEY, text); // never silently discard progress
  } catch {
    /* nothing more we can do */
  }
  return { kind: 'corrupt' };
}

export function writeSave(save: SaveFile): boolean {
  try {
    localStorage.setItem(SAVE_KEY, serializeSave(save));
    return true;
  } catch {
    return false;
  }
}

export function clearSave() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    /* storage unavailable */
  }
}
