import type { Condition } from '../lib/story';

export interface Letter {
  id: string;
  senderId: string;
  recipientId: string;
  destinationLocationId: string;
  subject: string;
  preview: string;
  body: string[];
  sign: string;
  unlock: Condition;
  response: { speakerId: string; lines: string[] };
  rewardId?: string;
  setsFlags?: string[];
}

export const LETTERS: Letter[] = [
  {
    id: 'l01-welcome',
    senderId: 'elias', recipientId: 'marisol', destinationLocationId: 'bakery',
    subject: 'A very small favour',
    preview: 'The new postmaster has arrived, and I am no longer allowed to touch the pigeonholes…',
    body: [
      'Dear Marisol,',
      'The new postmaster has arrived, and I have been told, quite firmly, that I am no longer allowed to rearrange the pigeonholes. I am writing this from the wrong side of the counter and it feels very strange.',
      'Would you be kind enough to welcome them with something from the oven? A small something. I would also like to apologise about the incident with the brass bell, which I maintain was a draught.',
    ],
    sign: 'Yours, with flour on my sleeve though I cannot think how, Elias',
    unlock: { kind: 'always' },
    response: {
      speakerId: 'marisol',
      lines: [
        'Ha! A draught. Of course it was.',
        'Welcome, postmaster! Here, take this. I found it between two pages of my recipe book years ago and never could bring myself to throw it out.',
        'Now, I have a letter of my own that wants writing. Come back to the desk in a little while.',
      ],
    },
    rewardId: 'pressed-flower',
  },
  {
    id: 'l02-the-tin',
    senderId: 'marisol', recipientId: 'pip', destinationLocationId: 'town-square',
    subject: 'Where did you put it?',
    preview: 'My grandmother\'s recipe tin has gone missing. The green one with the dent in the lid…',
    body: [
      'Dear Pip,',
      'Do not act surprised. I know you can read this. My grandmother\'s recipe tin has gone missing from the shelf behind the counter, the green one with the dent in the lid. You know every shortcut and half the secrets in this village.',
      'If you have seen it, or know who has, I will pay in cinnamon buns. If you have taken it, I will pay in cinnamon buns anyway, but I would like it back.',
    ],
    sign: 'Marisol',
    unlock: { kind: 'delivered', letterId: 'l01-welcome' },
    response: {
      speakerId: 'pip',
      lines: [
        'A tin? Green? Dented? Never heard of it.',
        'That was my "I definitely know something" voice. Sorry. I am practising not using it.',
        'I saw Wren hurrying past the bookshop yesterday, hugging something shaped exactly like a tin. That is all I am saying. That is actually everything.',
        'Tell Marisol I am owed a bun for the tip. And the bookshop door sticks, but it opens if you ask it nicely.',
      ],
    },
    rewardId: 'marble',
    setsFlags: ['bookshop-open'],
  },
];

export const findLetter = (id: string) => LETTERS.find((l) => l.id === id);
