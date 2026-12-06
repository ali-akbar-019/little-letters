export type Condition =
  | { kind: 'always' }
  | { kind: 'flag'; flag: string }
  | { kind: 'delivered'; letterId: string };

export type Flags = Record<string, boolean>;
export type LetterStatus = 'ready' | 'delivered'; // absent = still waiting at the desk

export interface StoryState {
  flags: Flags;
  letters: Record<string, LetterStatus>;
}

/** Pure unlock check so story rules stay testable and UI-free. */
export function isUnlocked(condition: Condition, state: StoryState): boolean {
  switch (condition.kind) {
    case 'always':
      return true;
    case 'flag':
      return state.flags[condition.flag] === true;
    case 'delivered':
      return state.letters[condition.letterId] === 'delivered';
  }
}
