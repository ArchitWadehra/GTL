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
  kiss_coupon: {
    name: 'Kiss Coupon',
    icon: 'item_coupon',
    description: 'Redeemable any time. Never expires. Probably.',
  },
};

// Placeholder slots for the future "memories" collectible photographs.
export const MEMORY_SLOTS = 8;
