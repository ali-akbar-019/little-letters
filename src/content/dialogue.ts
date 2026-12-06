import type { Condition } from '../lib/story';

export interface DialogueBranch {
  id: string;
  when: Condition;
  lines: string[];
}

export const NEUTRAL_GREETING = 'Hello there. Lovely day for a letter.';

/** Branches are checked in order, so list the most advanced story state first. */
export const DIALOGUE: Record<string, DialogueBranch[]> = {
  elias: [
    { id: 'after-music-box', when: { kind: 'delivered', letterId: 'l08-last-letter' },
      lines: ['The box plays every evening now, when the last letter goes out.', 'I used to think this place was quiet. It was only waiting.'] },
    { id: 'after-odile', when: { kind: 'delivered', letterId: 'l04-behind-the-lid' },
      lines: ['I am reading Odile’s letter slowly. One line a day, with tea.', 'At my age, you learn to make good news last.'] },
    { id: 'start', when: { kind: 'always' },
      lines: ['The desk is yours now. Take a letter, read it twice, deliver it once.', 'And do not touch the brass bell. It has opinions.'] },
  ],
  marisol: [
    { id: 'tin-home', when: { kind: 'delivered', letterId: 'l05-odiles-letter' },
      lines: ['The tin is back on its shelf, and it is staying there.', 'Cinnamon buns are on the house this week. Do not argue, I have already decided.'] },
    { id: 'tin-hunt', when: { kind: 'delivered', letterId: 'l01-welcome' },
      lines: ['Still no tin. Pip has been suspiciously helpful, which is how I know he knows something.'] },
    { id: 'start', when: { kind: 'always' },
      lines: ['Welcome! You smell of paper. I smell of bread. Fair trade, I say.'] },
  ],
  wren: [
    { id: 'after-footnote', when: { kind: 'delivered', letterId: 'l07-reeds' },
      lines: ['I wrote the footnote down properly this time. In pen.', 'Margins are for ideas. Pens are for promises.'] },
    { id: 'after-tin', when: { kind: 'delivered', letterId: 'l03-ask-nicely' },
      lines: ['I have decided to be braver. Starting with this sentence.', 'How did it go? Did Marisol forgive me?'] },
    { id: 'start', when: { kind: 'always' },
      lines: ['Shh. …Oh, sorry. Hello. I was reading the same line for the fourth time.'] },
  ],
  tobias: [
    { id: 'after-bread', when: { kind: 'delivered', letterId: 'l06-bread-and-a-hint' },
      lines: ['Bread was good. Rain is still likely.', 'Bridge will be fixed by spring. Maybe sooner, if the river cooperates.'] },
    { id: 'start', when: { kind: 'always' },
      lines: ['Weather is turning.', 'You are the new postmaster. Good. The old one waved too much.'] },
  ],
  pip: [
    { id: 'after-wren', when: { kind: 'delivered', letterId: 'l03-ask-nicely' },
      lines: ['Did she cry? Did Wren cry? I am owed a bun regardless.'] },
    { id: 'after-tin', when: { kind: 'delivered', letterId: 'l02-the-tin' },
      lines: ['I am not saying anything. Everything is fine. Ask me nothing.'] },
    { id: 'start', when: { kind: 'always' },
      lines: ['Postmaster! I am not doing anything suspicious. Yet.'] },
  ],
};
