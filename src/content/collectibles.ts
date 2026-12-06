export interface Collectible {
  id: string;
  name: string;
  description: string;
  assetSrc: string;
  category: 'keepsake' | 'postcard';
}

export const COLLECTIBLES: Collectible[] = [
  { id: 'pressed-flower', name: 'Pressed Flower', category: 'keepsake', assetSrc: 'collectibles/pressed-flower.webp',
    description: 'A flower flattened between recipe pages, still faintly smelling of cinnamon.' },
  { id: 'marble', name: 'Swirled Marble', category: 'keepsake', assetSrc: 'collectibles/marble.webp',
    description: 'A glass marble with a red-and-blue ribbon inside. Pip insists it is lucky.' },
  { id: 'brass-key', name: 'Brass Key', category: 'keepsake', assetSrc: 'collectibles/brass-key.webp',
    description: 'An ornate little key with no obvious lock. Someone clearly meant to come back for it.' },
  { id: 'sea-shell', name: 'Blue Shell', category: 'keepsake', assetSrc: 'collectibles/sea-shell.webp',
    description: 'Far too far from the sea. Somebody carried it a long way.' },
  { id: 'wooden-bird', name: 'Wooden Bird', category: 'keepsake', assetSrc: 'collectibles/wooden-bird.webp',
    description: 'Carved by hand, smoothed by years of being held in a pocket.' },
  { id: 'old-postcard', name: 'Old Postcard', category: 'postcard', assetSrc: 'collectibles/old-postcard.webp',
    description: 'Faded handwriting on the back, written to someone who never quite replied.' },
  { id: 'green-ribbon', name: 'Green Ribbon', category: 'keepsake', assetSrc: 'collectibles/green-ribbon.webp',
    description: 'A soft ribbon that once tied up something important.' },
  { id: 'winding-key', name: 'Winding Key', category: 'keepsake', assetSrc: 'collectibles/winding-key.webp',
    description: 'It fits a clock, or a music box, or something stranger.' },
];

export const findCollectible = (id: string) => COLLECTIBLES.find((c) => c.id === id);
