// ============================================================
//  MISSIONS
//  Each objective completes when the matching event happens:
//   scene   - player enters a scene        (id = scene key)
//   talk    - a conversation fires a talk  (id = talk id)
//   collect - player picks up an item      (id = item id or tag)
//   zone    - player walks into a zone     (id = zone id)
//  `marker` shows the pink arrow: scene + x/y in tiles.
// ============================================================

export const MISSIONS = {
  m001: {
    id: 'm001',
    number: '001',
    title: 'THE FIRST DELIVERY',
    objectives: [
      {
        id: 'find_shop',
        text: 'Find the flower shop',
        hint: 'Head east along Ocean Drive',
        trigger: { type: 'zone', id: 'flowershop_front' },
        marker: null, // no arrow: you have to FIND it!
      },
      {
        id: 'enter_shop',
        text: 'Enter Petal Pushers',
        trigger: { type: 'scene', id: 'FlowerShop' },
        marker: { scene: 'City', x: 68.5, y: 12.2 },
      },
      {
        id: 'talk_shopkeeper',
        text: 'Speak to the shopkeeper',
        trigger: { type: 'talk', id: 'shopkeeper' },
        marker: { scene: 'FlowerShop', x: 10, y: 4.1 },
      },
      {
        id: 'collect_bouquet',
        text: 'Collect the bouquet',
        trigger: { type: 'collect', id: 'bouquet' },
        marker: { scene: 'FlowerShop', x: 11.625, y: 4.75 },
      },
      {
        id: 'return_home',
        text: 'Return to the apartment',
        trigger: { type: 'scene', id: 'Apartment' },
        marker: { scene: 'City', x: 7.5, y: 12.2 },
      },
      {
        id: 'give_bouquet',
        text: 'Give the bouquet to {gf}',
        trigger: { type: 'talk', id: 'girlfriend_bouquet' },
        marker: { scene: 'Apartment', x: 13, y: 5.9 },
      },
    ],
    reward: { xp: 100, item: 'kiss_coupon' },
  },
  // m002: { ... next mission goes here ... }
};

export const MISSION_ORDER = ['m001'];
