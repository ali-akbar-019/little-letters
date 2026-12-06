export interface Villager {
  id: string;
  name: string;
  role: string;
  shortBio: string;
  personalityTags: string[];
  homeLocationId: string;
  portraitSrc: string;
}

export const VILLAGERS: Villager[] = [
  {
    id: 'elias', name: 'Elias', role: 'Retired postmaster',
    shortBio: 'Kept the post office for forty years and still cannot stop rearranging the pigeonholes.',
    personalityTags: ['gentle', 'forgetful', 'dry-humoured'], homeLocationId: 'post-office',
    portraitSrc: 'characters/elias.webp',
  },
  {
    id: 'marisol', name: 'Marisol', role: 'Baker',
    shortBio: 'Up before the sun and laughing by six. Slow to write back, because her hands are always floury.',
    personalityTags: ['warm', 'generous', 'chatty'], homeLocationId: 'bakery',
    portraitSrc: 'characters/marisol.webp',
  },
  {
    id: 'wren', name: 'Wren', role: 'Bookseller',
    shortBio: 'Shy with people and brave with sentences. Writes in the margins of almost everything.',
    personalityTags: ['shy', 'observant', 'wry'], homeLocationId: 'bookshop',
    portraitSrc: 'characters/wren.webp',
  },
  {
    id: 'tobias', name: 'Tobias', role: 'Riverkeeper',
    shortBio: 'Mends the footbridge, collects odd things the river leaves behind, and speaks mostly about weather.',
    personalityTags: ['quiet', 'practical', 'secretly sentimental'], homeLocationId: 'riverside',
    portraitSrc: 'characters/tobias.webp',
  },
  {
    id: 'pip', name: 'Pip', role: 'Errand runner',
    shortBio: 'Nine and three-quarters. Knows every shortcut and every secret, and tells about half of them.',
    personalityTags: ['curious', 'fast', 'honest'], homeLocationId: 'town-square',
    portraitSrc: 'characters/pip.webp',
  },
];

export const findVillager = (id: string | undefined) => VILLAGERS.find((v) => v.id === id);
