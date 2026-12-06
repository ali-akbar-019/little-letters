import { COLLECTIBLES } from './collectibles';
import { DIALOGUE } from './dialogue';
import { LETTERS } from './letters';
import { LOCATIONS } from './locations';
import { ARCS } from './stories';
import { VILLAGERS } from './villagers';
import type { Condition } from '../lib/story';

/** Returns a list of content problems. Empty means every story reference resolves. */
export function validateContent(): string[] {
  const problems: string[] = [];
  const letterIds = new Set(LETTERS.map((l) => l.id));
  const villagerIds = new Set(VILLAGERS.map((v) => v.id));
  const locationIds = new Set(LOCATIONS.map((l) => l.id));
  const collectibleIds = new Set(COLLECTIBLES.map((c) => c.id));
  const flagsSet = new Set(LETTERS.flatMap((l) => l.setsFlags ?? []));

  const check = (c: Condition, where: string) => {
    if (c.kind === 'delivered' && !letterIds.has(c.letterId)) problems.push(`${where}: unknown letter ${c.letterId}`);
    if (c.kind === 'flag' && !flagsSet.has(c.flag)) problems.push(`${where}: flag ${c.flag} is never set`);
  };

  VILLAGERS.forEach((v) => {
    if (!v.name || v.shortBio.length < 20) problems.push(`villager ${v.id}: needs a name and a readable bio`);
    if (!locationIds.has(v.homeLocationId)) problems.push(`villager ${v.id}: unknown home ${v.homeLocationId}`);
  });
  LOCATIONS.forEach((l) => {
    check(l.unlock, `location ${l.id}`);
    l.villagerIds.forEach((id) => !villagerIds.has(id) && problems.push(`location ${l.id}: unknown villager ${id}`));
  });
  LETTERS.forEach((l) => {
    check(l.unlock, `letter ${l.id}`);
    const recipient = VILLAGERS.find((v) => v.id === l.recipientId);
    if (!villagerIds.has(l.senderId)) problems.push(`letter ${l.id}: unknown sender`);
    if (!recipient) problems.push(`letter ${l.id}: unknown recipient`);
    else if (recipient.homeLocationId !== l.destinationLocationId)
      problems.push(`letter ${l.id}: destination is not ${recipient.name}’s home`);
    if (!villagerIds.has(l.response.speakerId)) problems.push(`letter ${l.id}: unknown reply speaker`);
    if (l.rewardId && !collectibleIds.has(l.rewardId)) problems.push(`letter ${l.id}: unknown reward ${l.rewardId}`);
  });
  Object.entries(DIALOGUE).forEach(([id, branches]) => {
    if (!villagerIds.has(id)) problems.push(`dialogue: unknown villager ${id}`);
    branches.forEach((b) => check(b.when, `dialogue ${id}/${b.id}`));
  });
  ARCS.forEach((a) => {
    a.letterIds.forEach((id) => !letterIds.has(id) && problems.push(`arc ${a.id}: unknown letter ${id}`));
    if (!flagsSet.has(a.completeFlag)) problems.push(`arc ${a.id}: complete flag is never set`);
  });
  return problems;
}
