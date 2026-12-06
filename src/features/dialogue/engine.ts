import { DIALOGUE, NEUTRAL_GREETING } from '../../content/dialogue';
import { isUnlocked, type StoryState } from '../../lib/story';

export interface PickedDialogue {
  branchId: string;
  lines: string[];
  fallback: boolean;
}

/** First matching branch wins. A missing branch falls back to a neutral greeting. */
export function pickDialogue(villagerId: string, state: StoryState): PickedDialogue {
  const hit = (DIALOGUE[villagerId] ?? []).find((b) => isUnlocked(b.when, state));
  if (hit) return { branchId: hit.id, lines: hit.lines, fallback: false };
  return { branchId: 'fallback', lines: [NEUTRAL_GREETING], fallback: true };
}
