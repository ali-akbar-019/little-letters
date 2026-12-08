import { useSyncExternalStore } from 'react';
import { getSettings, setSettings } from './settings';
import {
  clearSave, fromGameState, readStoredSave, serializeSave, toGameState, writeSave, type SaveFile,
} from './storage/saveService';
import type { StoryState } from './story';

export interface GameState extends StoryState {
  currentLocationId: string;
  collectedIds: string[];
  displayedIds: string[];
}

export type SaveStatus = 'none' | 'saved' | 'corrupt' | 'unavailable';
export interface SaveInfo { status: SaveStatus; updatedAt: string | null }

const initialState = (): GameState => ({ currentLocationId: 'post-office', flags: {}, letters: {}, collectedIds: [], displayedIds: [] });

const boot = readStoredSave();
let state: GameState = boot.kind === 'ok' ? toGameState(boot.save) : initialState();
let createdAt = boot.kind === 'ok' ? boot.save.createdAt : new Date().toISOString();
let info: SaveInfo = {
  status: boot.kind === 'ok' ? 'saved' : boot.kind,
  updatedAt: boot.kind === 'ok' ? boot.save.updatedAt : null,
};
if (boot.kind === 'ok') setSettings({ reducedMotion: boot.save.settings.reducedMotion });

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((cb) => cb());

function persist() {
  const save = fromGameState(state, createdAt, getSettings());
  info = writeSave(save)
    ? { status: 'saved', updatedAt: save.updatedAt }
    : { status: 'unavailable', updatedAt: info.updatedAt };
}

export const getState = () => state;
export const getSaveInfo = () => info;

export function update(fn: (s: GameState) => GameState) {
  state = fn(state);
  persist();
  notify();
}

/** Test helper and in-session reset that keeps the normal save behaviour. */
export function resetState() {
  update(() => initialState());
}

export function startNewJourney() {
  createdAt = new Date().toISOString();
  update(() => initialState());
}

/** Wipes progress and the stored save. Settings are kept. */
export function resetProgress() {
  clearSave();
  createdAt = new Date().toISOString();
  state = initialState();
  info = { status: 'none', updatedAt: null };
  notify();
}

export function importSave(save: SaveFile) {
  createdAt = save.createdAt;
  setSettings({ reducedMotion: save.settings.reducedMotion });
  update(() => toGameState(save));
}

export const exportSaveText = () => serializeSave(fromGameState(state, createdAt, getSettings()));

export function visitLocation(id: string) {
  if (state.currentLocationId !== id) update((s) => ({ ...s, currentLocationId: id }));
}

export function setFlag(flag: string, value = true) {
  if (state.flags[flag] !== value) update((s) => ({ ...s, flags: { ...s.flags, [flag]: value } }));
}

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
export const useGame = (): GameState => useSyncExternalStore(subscribe, () => state);
export const useSaveInfo = (): SaveInfo => useSyncExternalStore(subscribe, () => info);
