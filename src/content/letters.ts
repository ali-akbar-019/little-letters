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
  {
    id: 'l03-ask-nicely',
    senderId: 'pip', recipientId: 'wren', destinationLocationId: 'bookshop',
    subject: 'I was told to ask nicely',
    preview: 'I am writing to ask, nicely, as instructed by a door, whether you have a green tin…',
    body: [
      'Dear Wren,',
      'I am writing to ask, nicely, as instructed by a door, whether you happen to have a green tin. Marisol is very worried and is baking out of sorrow, which is good for me and bad for her.',
      'I have not told her I saw you. Probably.',
    ],
    sign: 'Pip',
    unlock: { kind: 'delivered', letterId: 'l02-the-tin' },
    response: {
      speakerId: 'wren',
      lines: [
        'Oh. Oh no. Is that how it looks?',
        'I borrowed it. I swear I was going to bring it back. There was a letter pressed behind the lining of the lid, addressed to the post office and never posted. It is very old.',
        'I could not decide whether it was mine to read, or hers, or nobody’s, so I kept it safe. Would you take a note to Elias for me? It is addressed to his counter.',
      ],
    },
    rewardId: 'old-postcard',
  },
  {
    id: 'l04-behind-the-lid',
    senderId: 'wren', recipientId: 'elias', destinationLocationId: 'post-office',
    subject: 'Found behind a recipe tin lid',
    preview: 'A letter has turned up that I think belongs to your counter. I did not open it…',
    body: [
      'Dear Elias,',
      'A letter has turned up that I think belongs to your counter. It is yellow with age and addressed only to “The Postmaster”. I did not open it.',
      'I would like you to know that, because I am the sort of person who very nearly did.',
    ],
    sign: 'Wren',
    unlock: { kind: 'delivered', letterId: 'l03-ask-nicely' },
    response: {
      speakerId: 'elias',
      lines: [
        'That is Odile’s hand. I would know that loop on her O anywhere.',
        'She asked me once whether I ever tired of carrying other people’s words. I said never. I think this is what she meant to answer.',
        'I shall read it later. Properly, with tea. And I shall tell Marisol myself, if you would carry something to her for me.',
      ],
    },
    rewardId: 'green-ribbon',
  },
  {
    id: 'l05-odiles-letter',
    senderId: 'elias', recipientId: 'marisol', destinationLocationId: 'bakery',
    subject: 'Your grandmother’s last letter',
    preview: 'The tin is safe, and it will be home by evening. Inside its lid was a letter…',
    body: [
      'Dear Marisol,',
      'The tin is safe with Wren, and it will be home by evening. Inside its lid was a letter your grandmother wrote to me and never sent. I will not tell you what it says. It is mine to keep, and the answer is mine to give.',
      'I enclose the key she left with it. It opens nothing I know of, which seems very like her.',
    ],
    sign: 'Elias',
    unlock: { kind: 'delivered', letterId: 'l04-behind-the-lid' },
    response: {
      speakerId: 'marisol',
      lines: [
        'Oh, Elias.',
        'She always said the tin kept things warm. I thought she meant the recipes.',
        'Keep the key with the post office. Who else is going to find what it opens?',
        'And Tobias has not been in for bread since the bridge broke. The river path is open now, if you would take him a loaf.',
      ],
    },
    rewardId: 'brass-key',
    setsFlags: ['riverside-open', 'arc1-complete'],
  },
  {
    id: 'l06-bread-and-a-hint',
    senderId: 'marisol', recipientId: 'tobias', destinationLocationId: 'riverside',
    subject: 'Bread, and a hint',
    preview: 'You owe nobody an apology for the bridge. The storm is not receiving visitors…',
    body: [
      'Dear Tobias,',
      'You owe nobody an apology for the bridge. It was the storm’s fault, and the storm is not receiving visitors.',
      'Here is a loaf, still warm when it left me. Eat it before you start talking about the weather.',
    ],
    sign: 'Marisol',
    unlock: { kind: 'delivered', letterId: 'l05-odiles-letter' },
    response: {
      speakerId: 'tobias',
      lines: [
        'Rain is likely. Bread is good.',
        '…That is the longest thing I have said all week. Thank you.',
        'I found this in the reeds after the storm. Fits no lock I own, but it winds something. A clock, maybe. A box.',
        'Give it to someone who reads. They will know what it is.',
      ],
    },
    rewardId: 'winding-key',
  },
  {
    id: 'l07-reeds',
    senderId: 'tobias', recipientId: 'wren', destinationLocationId: 'bookshop',
    subject: 'A question about reeds',
    preview: 'I found a key in the reeds. Small, three holes, the kind that winds things…',
    body: [
      'Dear Wren,',
      'I found a key in the reeds. Small, three holes, the kind that winds things. I do not read much. You do. If a book anywhere says what it belongs to, I would take it as a kindness.',
      'The shell is for you. It was on the same sandbank, and shells are not usually from here.',
    ],
    sign: 'Tobias',
    unlock: { kind: 'delivered', letterId: 'l06-bread-and-a-hint' },
    response: {
      speakerId: 'wren',
      lines: [
        'A winding key, and a shell that crossed the whole country. The river has been busy.',
        'There is a footnote in the old village ledger. The first postmaster had a music box that played whenever the last letter of the day was delivered. It was lost, they say, in the flood.',
        'But it cannot be lost if the key is here. I would bet it is still in the post office. Would you take this on to Elias? He tidies. He may have tidied it.',
      ],
    },
    rewardId: 'sea-shell',
  },
  {
    id: 'l08-last-letter',
    senderId: 'wren', recipientId: 'elias', destinationLocationId: 'post-office',
    subject: 'The last letter of the day',
    preview: 'I think the pigeonhole nobody uses, the one with the broken latch, is not a pigeonhole…',
    body: [
      'Dear Elias,',
      'I think the pigeonhole nobody uses, the one with the broken latch, is not a pigeonhole. I think the footnote in the old ledger means a small box with a bird on top.',
      'Tobias has the key that winds it. Odile’s brass key, I suspect, opens it. You, I suspect, have the box.',
    ],
    sign: 'Wren',
    unlock: { kind: 'delivered', letterId: 'l07-reeds' },
    response: {
      speakerId: 'elias',
      lines: [
        '…The pigeonhole with the broken latch. I have been leaving umbrellas in it for thirty years.',
        'There is a small click, and then a thin, bright tune fills the post office, a little out of tune with age.',
        'Odile used to hum this at the counter. I always thought she made it up.',
        'Thank you, postmaster. It is a good post office. It was always going to be, with you in it.',
      ],
    },
    rewardId: 'wooden-bird',
    setsFlags: ['arc2-complete', 'story-complete'],
  },
];

export const findLetter = (id: string) => LETTERS.find((l) => l.id === id);
