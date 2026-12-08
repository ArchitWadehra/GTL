// Every item that can appear in the inventory.
// `icon` is the name of a generated texture (see src/art/props.js).
export const ITEMS = {
  phone: {
    name: 'Phone',
    icon: 'icon_phone',
    description: '3% battery. 47 unread messages. All from her.',
  },
  bouquet_roses: {
    name: 'Bouquet of Roses',
    tag: 'bouquet',
    icon: 'item_bouquet_roses',
    description: 'Twelve red roses. The classic apology. Works 60% of the time, every time.',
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
  kiss_coupon: {
    name: 'Kiss Coupon',
    icon: 'item_coupon',
    description: 'Redeemable any time. Never expires. Probably.',
  },
};

// How many memory polaroids the backpack shows per row (see data/memories.js)
export const MEMORY_SLOTS = 10;
