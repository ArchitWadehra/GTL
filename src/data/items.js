// Every item that can appear in the inventory.
// `icon` is the name of a generated texture (see src/art/props.js).
export const ITEMS = {
  takeout: {
    name: "Chilly's Takeout",
    tag: 'food',
    icon: 'item_takeout',
    description: 'Warm, heavy, smells amazing. Do NOT open it in the car.',
  },
  cold_water: {
    name: 'Panda Thaani',
    icon: 'item_water',
    description: 'Thanda paani. Cold water. Ishi calls it panda thaani, so now we all do.',
  },
  postbox_key: {
    name: 'Little Brass Key',
    icon: 'item_key',
    description: 'A tiny key from a giant box. What does it even open?',
  },
  pendrive: {
    name: 'Her Note',
    icon: 'item_pendrive',
    description: "In her handwriting: 'Meet me at Social. Wear something black ;)'",
  },
  bunny_plush: {
    name: 'White Bunny',
    icon: 'item_bunny',
    description: 'Won from the claw machine on try number... it does not matter. Hers now.',
  },
  messi_jersey: {
    name: 'Messi Jersey',
    icon: 'item_jersey',
    description: 'Sky blue and white. Number 10. Found behind a crate. Lost for months. Never again.',
  },
  phone: {
    name: 'Phone',
    icon: 'icon_phone',
    description: '3% battery. 47 unopened reels. All from her.',
  },
  bouquet_roses: {
    name: 'Bouquet of Roses',
    tag: 'bouquet',
    icon: 'item_bouquet_roses',
    description: 'Twelve red roses. The classic apology. Works 60% of the time, every time.',
  },
  bouquet_peonies: {
    name: 'Bouquet of Peonies',
    tag: 'bouquet',
    icon: 'item_bouquet_peonies',
    description: 'Big, soft, pink and fluffy. Basically a cloud you can hold.',
  },
  bouquet_custom: {
    name: 'Custom Bouquet',
    tag: 'bouquet',
    icon: 'item_bouquet_custom',
    description: 'Hand-picked, flower by flower. By you. Personally. Wow.',
  },
  bouquet_sunflowers: {
    name: 'Sunflower Bouquet',
    tag: 'bouquet',
    icon: 'item_bouquet_sunflowers',
    description: 'Big, bright and impossible to stay mad at.',
  },
  bouquet_cactus: {
    name: 'Tiny Cactus',
    tag: 'bouquet',
    icon: 'item_bouquet_cactus',
    description: 'It has a little bow on it. It is still a cactus.',
  },
  laundry: {
    name: 'Pile of Laundry',
    tag: 'laundry',
    icon: 'item_laundry',
    description: 'Was it clean? Was it dirty? Nobody knows anymore.',
  },
  sock: { name: 'Lonely Sock', tag: 'laundry', icon: 'item_sock', description: 'Its partner left years ago.' },
  tshirt: { name: 'T-shirt', tag: 'laundry', icon: 'item_tshirt', description: 'Worn once. Or five times. Smells... fine.' },
  jeans: { name: 'Jeans', tag: 'laundry', icon: 'item_jeans', description: 'Still in the exact shape you stepped out of them.' },
  hoodie: { name: 'Her Hoodie', tag: 'laundry', icon: 'item_hoodie', description: 'Technically yours. Legally hers.' },
  towel: { name: 'Wet Towel', tag: 'laundry', icon: 'item_towel', description: 'On the bed. Again.' },
  wrapper: { name: 'Snack Wrapper', tag: 'trash', icon: 'item_wrapper', description: 'Evidence.' },
  pizzabox: { name: 'Pizza Box', tag: 'trash', icon: 'item_pizzabox', description: 'Empty. Archived for history.' },
  can: { name: 'Soda Can', tag: 'trash', icon: 'item_can', description: 'Rattles. Do not ask.' },
  chips: { name: 'Chips Bag', tag: 'trash', icon: 'item_chips', description: '90% air, 10% crumbs, now 100% trash.' },
  duster: { name: 'Feather Duster', icon: 'item_duster', description: 'Pink and fluffy. Weapon of mass cleaning.' },
  kiss_coupon: {
    name: 'Kiss Coupon',
    icon: 'item_coupon',
    description: 'Redeemable any time. Never expires. Probably.',
  },
};

// How many memory polaroids the backpack shows per row (see data/memories.js)
export const MEMORY_SLOTS = 10;
