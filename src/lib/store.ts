import { useSyncExternalStore } from 'react';
import type { Flags } from './story';

export interface GameState {
  currentLocationId: string;
  flags: Flags;
}

// In-memory for now. Phase 5 puts this behind the versioned save service.
let state: GameState = { currentLocationId: 'post-office', flags: {} };
const listeners = new Set<() => void>();

function commit(next: GameState) {
  state = next;
  listeners.forEach((fn) => fn());
}

export function visitLocation(id: string) {
  if (state.currentLocationId !== id) commit({ ...state, currentLocationId: id });
}

export function setFlag(flag: string, value = true) {
  if (state.flags[flag] !== value) commit({ ...state, flags: { ...state.flags, [flag]: value } });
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
