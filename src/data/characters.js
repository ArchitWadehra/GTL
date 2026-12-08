// ============================================================
//  CHARACTERS: names, colours and looks.
//  Change a name here and it updates everywhere in the game.
//  Colours are hex codes (pick them at https://htmlcolorcodes.com).
// ============================================================

export const CHARACTERS = {
  jash: {
    name: 'Jash',
    blip: 'blipLow',
    look: {
      skin: '#a8714a',       // light chocolate brown
      hair: '#1c1418',
      hairStyle: 'wavy',     // slightly wavy
      beard: true,
      mustache: true,
      shirt: '#5f8fc9',      // casual shirt
      collar: '#e8eef8',
      pants: '#e3d3b4',      // casual pants
      shoes: '#5a3a28',
      watch: '#e8c35a',      // wrist watch
    },
  },
  girlfriend: {
    name: 'Ishi',
    blip: 'blipGirl',
    look: {
      skin: '#f3cfae',       // light skin
      hair: '#3a2220',
      hairStyle: 'shoulder', // shoulder-length, wavy
      dress: '#9b5de5',      // casual purple sundress
      shirtPattern: '#c9a6f5',
      sleeveless: true,
      shoes: '#fff4ea',
      blush: true,
    },
  },
  // Ishi at the rooftop bar (the finale): long black cocktail slip dress
  ishi_rooftop: {
    name: 'Ishi',
    blip: 'blipGirl',
    look: {
      skin: '#f3cfae',
      hair: '#3a2220',
      hairStyle: 'shoulder',
      dress: '#17121d',
      longDress: true,
      sleeveless: true,
      necklace: '#ff5fa2',
      shoes: '#17121d',
      blush: true,
    },
  },
  shopkeeper: {
    name: 'Mr. Bloom',
    blip: 'blip',
    look: {
      skin: '#e8b48f',
      hair: '#cfcfd8',
      hairStyle: 'balding',
      shirt: '#f2efe6',
      apron: '#4f9a5c',
      pants: '#4a4458',
      shoes: '#3a2a22',
      mustache: true,
    },
  },
  chilly: {
    name: 'Chilly',
    blip: 'blip',
    look: {
      skin: '#c88a5e', hair: '#2a1a1a', hairStyle: 'short',
      shirt: '#ffffff', apron: '#e0483a', pants: '#3a3448', shoes: '#2a2230',
      mustache: true, chefHat: true,
    },
  },
  barista: {
    name: 'Mira',
    blip: 'blipGirl',
    look: { skin: '#d8a07a', hair: '#5a2a1a', hairStyle: 'bun', shirt: '#2a2440', apron: '#7cf2a5', pants: '#3a3448', shoes: '#1a1a2a' },
  },
  receptionist: {
    name: 'Ms. Vega',
    blip: 'blipGirl',
    look: { skin: '#c98e6a', hair: '#2a1a2a', hairStyle: 'bun', dress: '#2a3a6a', shirtPattern: '#ffe07a', shoes: '#1a1a2a' },
  },
  // ---- people walking around the city ----
  tourist: {
    name: 'Tourist',
    blip: 'blip',
    look: { skin: '#f2c6a0', hair: '#e8c35a', hairStyle: 'cap', cap: '#ff7a3d', shirt: '#fdf06b', pants: '#5c8fd6', shoes: '#ffffff' },
  },
  jogger: {
    name: 'Jogger',
    blip: 'blip',
    look: { skin: '#8d5a3b', hair: '#111111', hairStyle: 'bun', shirt: '#ff3d8b', pants: '#2a2a3a', shoes: '#5ce1e6' },
  },
  grandma: {
    name: 'Mrs. Ortega',
    blip: 'blipGirl',
    look: { skin: '#e0b08c', hair: '#e6e6f0', hairStyle: 'bun', dress: '#9d7bd8', shirtPattern: '#c8b4f0', shoes: '#ffffff' },
  },
  skater: {
    name: 'Skater',
    blip: 'blip',
    look: { skin: '#b97a50', hair: '#6b3d22', hairStyle: 'cap', cap: '#5ce1e6', shirt: '#2a2440', shirtPattern: '#ffe07a', pants: '#3e6fb0', shoes: '#ff3d3d' },
  },
  vendor: {
    name: 'Coconut Guy',
    blip: 'blipLow',
    look: { skin: '#a8714a', hair: '#1a1a1a', hairStyle: 'short', shirt: '#ffffff', shirtPattern: '#5ce1e6', pants: '#e8d0a0', shoes: '#7a4a2a', mustache: true },
  },
  sunbather: {
    name: 'Sunbather',
    blip: 'blipGirl',
    look: { skin: '#e2a883', hair: '#f2d27a', hairStyle: 'long', dress: '#5ce1e6', shirtPattern: '#ffffff', shoes: '#ffd166' },
  },
};

// Relationship ranks unlocked by XP (shown on the mission complete screen)
export const RANKS = [
  { xp: 0, title: 'Professional Disappointment' },
  { xp: 100, title: 'Boyfriend in Training' },
  { xp: 300, title: 'Certified Romantic' },
  { xp: 600, title: 'Smooth Operator' },
  { xp: 1000, title: 'Legendary Partner' },
];

export function rankFor(xp) {
  let r = RANKS[0];
  for (const rank of RANKS) if (xp >= rank.xp) r = rank;
  return r;
}
