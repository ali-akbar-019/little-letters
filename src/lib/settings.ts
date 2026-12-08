import { useSyncExternalStore } from 'react';

export interface Settings {
  reducedMotion: boolean;
  sound: boolean;
}

const KEY = 'little-letters:settings';
const systemPrefersReduced = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

function load(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (typeof parsed?.reducedMotion === 'boolean')
        return { reducedMotion: parsed.reducedMotion, sound: parsed.sound === true };
    }
  } catch {
    /* storage unavailable or corrupt: fall back to system preference */
  }
  return { reducedMotion: systemPrefersReduced(), sound: false };
}

let state = load();
const listeners = new Set<() => void>();

function apply() {
  if (typeof document === 'undefined') return;
  document.documentElement.dataset.motion = state.reducedMotion ? 'reduced' : 'full';
}
apply();

export const getSettings = (): Settings => state;

export function setSettings(patch: Partial<Settings>) {
  state = { ...state, ...patch };
  apply();
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* progress warnings arrive with the save service */
  }
  listeners.forEach((fn) => fn());
}

export function useSettings(): Settings {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => state,
  );
}
