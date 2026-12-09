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
      beard: true,           // trimmed
      mustache: true,
      shirt: '#e6dccb',      // plain linen shirt, neutral
      collar: '#f4eee2',
      buttons: true,
      pants: '#4a4a55',      // Korean-style wide pants
      widePants: true,
      shoes: '#f2efe8',
      watch: '#e8c35a',      // wristwatch
      bracelet: '#8a5a3a',   // brown beaded bracelet
    },
  },
  girlfriend: {
    name: 'Ishi',
    blip: 'blipGirl',
    look: {
      skin: '#f3cfae',       // light skin
      hair: '#3a2220',
      hairStyle: 'shoulder', // shoulder-length, wavy, open
      dress: '#9b5de5',      // purple sundress
      shirtPattern: '#c9a6f5',
      sleeveless: true,
      shoes: '#fff4ea',      // flowery boxed heels
      shoeDot: '#ff7eb6',
      heels: true,
      earrings: '#ffe07a',   // two piercings on each lobe
      lashes: true,
      blush: true,
    },
  },
  // Ishi at the rooftop bar (the finale): black satin cocktail dress, spaghetti straps
  ishi_rooftop: {
    name: 'Ishi',
    blip: 'blipGirl',
    look: {
      skin: '#f3cfae',
      hair: '#3a2220',
      hairStyle: 'shoulder',
      dress: '#1d1724',
      sheen: true,
      sleeveless: true,
      shoes: '#1d1724',
      heels: true,
      earrings: '#ffe07a',
      lashes: true,
      lips: '#c0405a',
      blush: true,
    },
  },
  // Ishi at the secret dance club: green mini halter dress
  ishi_club: {
    name: 'Ishi',
    blip: 'blipGirl',
    look: {
      skin: '#f3cfae',
      hair: '#3a2220',
      hairStyle: 'shoulder',
      dress: '#3fbf6a',
      mini: true,
      halter: true,
      sleeveless: true,
      shoes: '#f2efe8',
      heels: true,
      earrings: '#ffe07a',
      lashes: true,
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
  // ---- friends at the rooftop party (after the finale) ----
  mehek: { name: 'Mehek', blip: 'blipGirl', look: { skin: '#d9a47e', hair: '#1e1412', hairStyle: 'shoulder', dress: '#a9c9ec', sleeveless: true, shoes: '#fff4ea', heels: true, lashes: true, blush: true } },
  archit: { name: 'Archit', blip: 'blip', look: { skin: '#e0b088', hair: '#1a1214', hairStyle: 'wavy', shirt: '#22263a', stripes: '#f2efe8', pants: '#5a6a8a', shoes: '#f2efe8' } },
  adarsh: { name: 'Adarsh', blip: 'blip', look: { skin: '#b98258', hair: '#1a1214', hairStyle: 'short', beard: true, shirt: '#efe6c8', collar: '#f7f0dc', buttons: true, pants: '#6a6a70', shoes: '#f2efe8' } },
  mardav: { name: 'Mardav', blip: 'blipLow', look: { skin: '#d6a07a', hair: '#1a1214', hairStyle: 'short', shirt: '#1d1b22', collar: '#2a2832', buttons: true, pants: '#2a2a32', shoes: '#2a2230' } },
  karni: { name: 'Karni', blip: 'blip', look: { skin: '#d9a47e', hair: '#141010', hairStyle: 'wavy', sunglasses: true, shirt: '#161420', pants: '#3a3448', shoes: '#f2efe8' } },
  ayush: { name: 'Ayush', blip: 'blip', look: { skin: '#d6a07a', hair: '#1a1214', hairStyle: 'short', shirt: '#3e4a3a', collar: '#2e382c', pants: '#2a2a32', shoes: '#2a2230' } },
  ankur: { name: 'Ankur', blip: 'blip', look: { skin: '#e0b088', hair: '#141010', hairStyle: 'short', shirt: '#7a5038', pants: '#2a2a32', shoes: '#2a2230' } },
  nikhil: { name: 'Nikhil', blip: 'blip', look: { skin: '#c48c66', hair: '#1a1214', hairStyle: 'short', beard: true, sunglasses: true, shirt: '#d4ecdf', collar: '#e6f5ec', buttons: true, pants: '#3a3448', shoes: '#f2efe8' } },
  suvarchala: { name: 'Suvarchala', blip: 'blipGirl', look: { skin: '#c48c66', hair: '#1a1214', hairStyle: 'long', dress: '#f2ece0', shirtPattern: '#6a9a70', shoes: '#c8a070', lashes: true, blush: true } },
  aish: { name: 'Aish', blip: 'blipGirl', look: { skin: '#eac0a0', hair: '#5a3a28', hairStyle: 'long', shirt: '#f2ead8', pants: '#e2d6bc', widePants: true, shoes: '#ffffff', lashes: true, blush: true } },
  // ---- the Department of Telepathy ----
  officer: { name: 'Officer Sharma', blip: 'blipLow', look: { skin: '#b98258', hair: '#3a3a42', hairStyle: 'short', mustache: true, glasses: '#1a1a22', shirt: '#c8b88a', collar: '#e8dcb0', buttons: true, pocket: true, pants: '#5a4a32', shoes: '#2a1a12' } },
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
