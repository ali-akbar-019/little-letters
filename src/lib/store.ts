import { useSyncExternalStore } from 'react';
import type { StoryState } from './story';

export interface GameState extends StoryState {
  currentLocationId: string;
  collectedIds: string[];
}

// In-memory for now. Phase 5 puts this behind the versioned save service.
const initialState = (): GameState => ({ currentLocationId: 'post-office', flags: {}, letters: {}, collectedIds: [] });
let state: GameState = initialState();
const listeners = new Set<() => void>();

export const getState = () => state;

export function resetState() {
  update(() => initialState());
}

export function update(fn: (s: GameState) => GameState) {
  state = fn(state);
  listeners.forEach((cb) => cb());
}

export function visitLocation(id: string) {
  if (state.currentLocationId !== id) update((s) => ({ ...s, currentLocationId: id }));
}

export function setFlag(flag: string, value = true) {
  if (state.flags[flag] !== value) update((s) => ({ ...s, flags: { ...s.flags, [flag]: value } }));
}

export function useGame(): GameState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}
