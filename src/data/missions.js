// ============================================================
//  MISSIONS
//
//  status: 'ready'   = playable
//          'planned' = in the story, not built yet (shows "coming soon")
//
//  intro:  steps played before the mission starts (see systems/Cutscene.js)
//          e.g. { phone: [...] }, { say: 'dialogueId' }, { wait: 500 }
//
//  objectives: each completes when a matching event happens.
//   trigger types:
//     scene    - player enters a scene            { type: 'scene', id: 'FlowerShop' }
//     talk     - a conversation fires a talk id   { type: 'talk', id: 'shopkeeper' }
//     collect  - player picks up an item          { type: 'collect', id: 'bouquet' } or { tag: 'food', count: 7 }
//     deliver  - player drops a carried item      { type: 'deliver', tag: 'laundry', count: 5 }
//     zone     - player walks into a zone         { type: 'zone', id: 'flowershop_front' }
//     minigame - a mini-game is won               { type: 'minigame', id: 'karaoke_till7' }
//     event    - any custom story event           { type: 'event', id: 'm002:apartment_clean' }
//   count: how many DIFFERENT matching things are needed (progress shows as 3/7)
//   marker: pink arrow position { scene, x, y } in tiles (null = no arrow)
//
//  reward: { xp, item, memories: ['memoryId'] }
// ============================================================

export const MISSIONS = {
  // ------------------------------------------------------------------ ACT 1
  m001: {
    id: 'm001',
    number: '001',
    title: 'THE FIRST DELIVERY',
    status: 'ready',
    summary: 'Find the flower shop, pick a bouquet and win back her smile.',
    introScene: 'City', // where the intro plays (leave out = anywhere)
    intro: [
      {
        phone: [
          { from: 'RELATIONSHIP HQ', text: 'URGENT: GIRLFRIEND NOT HAPPY.', urgent: true },
          { from: 'RELATIONSHIP HQ', text: 'You have 24 hours to fix this. Good luck, champ.' },
          { from: '{gf} <3', text: 'k.' },
        ],
      },
      { say: 'intro_thoughts' },
    ],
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
    reward: { xp: 100, item: 'kiss_coupon', memories: ['mem_m001'] },
  },

  m002: {
    id: 'm002',
    number: '002',
    title: 'OPERATION: CLEAN SWEEP',
    status: 'planned',
    summary: 'The apartment is a disaster zone. Restore order before her patience runs out.',
    location: 'Apartment (messy version)',
    mechanics: ['carry & deliver (laundry to hamper, dishes to sink...)', 'timer / patience meter', 'items hidden in funny places'],
    objectives: [],
    reward: { xp: 150, memories: ['mem_m002'] },
  },

  m003: {
    id: 'm003',
    number: '003',
    title: 'THE GREAT FOOD HEIST',
    status: 'planned',
    summary: 'A city-wide quest for sushi, pizza, biryani, Taco Bell, chole bhature, dal paranthe and dessert.',
    location: "Ocean Drive food trucks + Chilly's + new food spots",
    mechanics: ['collect count (7 foods)', 'vendors with mini-challenges', 'a food-coma meter'],
    objectives: [],
    reward: { xp: 200, memories: ['mem_m003'] },
  },

  // ------------------------------------------------------------------ ACT 2
  m004: {
    id: 'm004',
    number: '004',
    title: 'TILL 7 AM',
    status: 'planned',
    summary: 'Recover the missing playlist and sing until the sun comes up.',
    location: 'Mic Drop Karaoke (+ the sky turns from night to sunrise)',
    mechanics: ['collect playlist tracks around the city', 'rhythm mini-game (karaoke skin)'],
    objectives: [],
    reward: { xp: 250, memories: ['mem_m004'] },
  },

  m005: {
    id: 'm005',
    number: '005',
    title: 'TWO PLAYER MODE',
    status: 'planned',
    summary: 'An arcade of co-op challenges: the only way through is together.',
    location: 'New arcade building',
    mechanics: ['switch control between Jash and Ishi', 'pressure plates / co-op puzzles', 'boss-style finale'],
    objectives: [],
    reward: { xp: 250, memories: ['mem_m005'] },
  },

  m006: {
    id: 'm006',
    number: '006',
    title: "DANCE LIKE NOBODY'S WATCHING",
    status: 'planned',
    summary: 'Find the secret dance club and dance like it is just the two of you.',
    location: 'Secret club (hidden alley entrance)',
    mechanics: ['find the secret entrance', 'rhythm mini-game (dance skin)', 'teach-her-the-moves tutorial'],
    objectives: [],
    reward: { xp: 300, memories: ['mem_m006'] },
  },

  // ------------------------------------------------------------------ ACT 3
  m007: {
    id: 'm007',
    number: '007',
    title: 'THE GREAT GETAWAY',
    status: 'planned',
    summary: 'Travel through places from your trips and recover lost photos and souvenirs.',
    location: 'Travel hub -> destination scenes',
    mechanics: ['travel between mini-destinations', 'collect photos & souvenirs (memories)'],
    objectives: [],
    reward: { xp: 300, memories: ['mem_m007'] },
  },

  m008: {
    id: 'm008',
    number: '008',
    title: 'THE GREAT REVERSAL',
    status: 'planned',
    summary: 'Decode a mysterious reversed language. Panda thaani, anyone?',
    location: 'The city goes reversed: signs, NPC lines',
    mechanics: ['decoder quiz mini-game (type the answer)', 'reversed signs around the city'],
    objectives: [],
    reward: { xp: 350, memories: ['mem_m008'] },
  },

  m009: {
    id: 'm009',
    number: '009',
    title: 'THE DEPARTMENT OF TELEPATHY',
    status: 'planned',
    summary: 'Somewhere in Skyline Tower, a department manages your one shared brain cell.',
    location: 'Skyline Tower lobby -> Department of Telepathy',
    mechanics: ['finish-her-sentence quiz', 'telepathy gesture puzzle', 'find the missing screws', 'Kuchupuchu'],
    objectives: [],
    reward: { xp: 400, memories: ['mem_m009'] },
  },

  // ------------------------------------------------------------------ FINALE
  m010: {
    id: 'm010',
    number: '010',
    title: 'THE REASON BEHIND IT ALL',
    status: 'planned',
    summary: 'The rooftop. The city was never just a city.',
    location: 'Skyline Tower rooftop',
    mechanics: ['cutscene: photo montage', 'video message', 'anniversary letter', 'final scene together'],
    objectives: [],
    reward: { xp: 1000, memories: ['mem_m010'] },
  },
};

export const MISSION_ORDER = ['m001', 'm002', 'm003', 'm004', 'm005', 'm006', 'm007', 'm008', 'm009', 'm010'];
