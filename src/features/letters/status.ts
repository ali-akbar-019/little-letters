import type { Letter } from '../../content/letters';
import { isUnlocked, type StoryState } from '../../lib/story';

export type DeskStatus = 'waiting' | 'ready' | 'delivered';

/** Letters the player can currently see, in story order, with their desk status. */
export interface DeskItem { letter: Letter; status: DeskStatus }

export function visibleLetters(all: Letter[], state: StoryState): DeskItem[] {
  return all.flatMap((letter): DeskItem[] => {
    const s = state.letters[letter.id];
    if (s === 'delivered') return [{ letter, status: 'delivered'  }];
    if (s === 'ready') return [{ letter, status: 'ready'  }];
    return isUnlocked(letter.unlock, state) ? [{ letter, status: 'waiting'  }] : [];
  });
}

export const STATUS_LABEL: Record<DeskStatus, string> = {
  waiting: 'Waiting at the desk',
  ready: 'In your bag',
  delivered: 'Delivered',
};
