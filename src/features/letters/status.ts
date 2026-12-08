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

export type Pending = 'pickup' | 'deliver' | null;

/** What is waiting for the player at a place: a letter to collect (post office) or one to hand over. */
export function pendingAt(locationId: string, all: Letter[], state: StoryState): Pending {
  const items = visibleLetters(all, state);
  if (items.some((i) => i.status === 'ready' && i.letter.destinationLocationId === locationId)) return 'deliver';
  if (locationId === 'post-office' && items.some((i) => i.status === 'waiting')) return 'pickup';
  return null;
}

export const waitingCount = (all: Letter[], state: StoryState) =>
  visibleLetters(all, state).filter((i) => i.status === 'waiting').length;
