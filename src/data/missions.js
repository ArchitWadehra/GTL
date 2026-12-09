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
          { from: '{gf} <3', text: 'hmph.' },
        ],
      },
      { say: 'intro_thoughts' },
    ],
    objectives: [
      {
        id: 'find_shop',
        text: 'Find the flower shop',
        hint: 'Head east along Ocean Drive, past Skyline Tower',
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
    status: 'ready',
    summary: 'The apartment is a disaster zone. Laundry, dusting, trash. Go.',
    introScene: 'Apartment',
    introHint: 'Head home',
    introFade: true,
    intro: [{ wait: 300 }, { say: 'm002_intro' }],
    objectives: [
      {
        id: 'laundry',
        text: 'Put the laundry in the hamper',
        hint: 'Pick up one thing at a time (E)',
        trigger: { type: 'deliver', tag: 'laundry', count: 5 },
        marker: null,
      },
      {
        id: 'duster',
        text: 'Grab the feather duster',
        hint: 'In the kitchen',
        trigger: { type: 'collect', id: 'duster' },
        marker: { scene: 'Apartment', x: 14.75, y: 3.4 },
      },
      {
        id: 'dust',
        text: 'Dust the furniture',
        hint: 'Look for the grey dust clouds',
        trigger: { type: 'event', tag: 'dust', count: 4 },
        marker: null,
      },
      {
        id: 'trash',
        text: 'Throw out the snack trash',
        hint: 'The bin is by the fridge',
        trigger: { type: 'deliver', tag: 'trash', count: 4 },
        marker: null,
      },
      {
        id: 'show_gf',
        text: 'Show {gf} the clean apartment',
        trigger: { type: 'talk', id: 'girlfriend_clean' },
        marker: { scene: 'Apartment', x: 13, y: 5.9 },
      },
    ],
    reward: { xp: 150, memories: ['mem_m002'] },
  },

  m003: {
    id: 'm003',
    number: '003',
    title: 'THE GREAT FOOD HEIST',
    status: 'ready',
    summary: "Order everything she loves from Chilly's, bring it home, and finally watch the rom-com.",
    location: "Chilly's on Ocean Drive, then home",
    introScene: 'Apartment',
    intro: [{ wait: 600 }, { say: 'm003_intro' }],
    objectives: [
      {
        id: 'go_chillys',
        text: "Go to Chilly's",
        hint: 'On Ocean Drive, the red sign',
        trigger: { type: 'scene', id: 'Restaurant' },
        marker: { scene: 'City', x: 37, y: 12.2 },
      },
      {
        id: 'order',
        text: 'Order dinner from Chilly',
        hint: 'He is behind the counter',
        trigger: { type: 'talk', id: 'chilly_order' },
        marker: { scene: 'Restaurant', x: 10, y: 4.1 },
      },
      {
        id: 'take_bag',
        text: 'Grab the takeout bag',
        trigger: { type: 'collect', id: 'takeout' },
        marker: { scene: 'Restaurant', x: 12, y: 4.2 },
      },
      {
        id: 'go_home',
        text: 'Bring dinner home',
        hint: 'Before it gets cold!',
        trigger: { type: 'scene', id: 'Apartment' },
        marker: { scene: 'City', x: 7.5, y: 12.2 },
      },
      {
        id: 'dinner',
        text: 'Dinner and a movie with {gf}',
        trigger: { type: 'talk', id: 'girlfriend_dinner' },
        marker: { scene: 'Apartment', x: 13, y: 5.9 },
      },
    ],
    reward: { xp: 200, memories: ['mem_m003'] },
  },

  // ------------------------------------------------------------------ ACT 2
  m004: {
    id: 'm004',
    number: '004',
    title: 'TILL 7 AM',
    status: 'ready',
    summary: 'Find 7 songs around the city, make her a playlist and play it on the beach until sunrise.',
    location: 'All over Ocean Drive, then the beach at night',
    intro: [{ wait: 500 }, { say: 'm004_intro' }],
    objectives: [
      {
        id: 'songs',
        text: 'Find 7 songs around the city',
        hint: 'Glowing cassettes. Check the big map (M)',
        trigger: { type: 'collect', tag: 'song', count: 7 },
        marker: null,
      },
      {
        id: 'mix',
        text: 'Put the playlist in order',
        trigger: { type: 'event', id: 'playlist_made' },
        marker: null,
      },
      {
        id: 'date',
        text: 'Take {gf} to the beach tonight',
        hint: 'She is at home',
        trigger: { type: 'scene', id: 'BeachNight' },
        marker: { scene: 'Apartment', x: 13, y: 5.9 },
      },
      {
        id: 'listen',
        text: 'Play the playlist for {gf}',
        hint: 'Talk to her on the blanket',
        trigger: { type: 'event', id: 'playlist_heard' },
        marker: { scene: 'BeachNight', x: 10.9, y: 9.6 },
      },
    ],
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
    status: 'ready',
    summary: 'Take the taxi to five trips, find every souvenir and fill the travel scrapbook.',
    location: 'Taxi stand -> Lucknow, Ahmedabad, Rishikesh, Sikkim, Thailand',
    intro: [{ wait: 500 }, { say: 'm007_intro' }],
    objectives: [
      {
        id: 'taxi',
        text: 'Take a taxi from Ocean Drive',
        hint: 'The taxi stand is by the beach',
        trigger: { type: 'event', id: 'taxi_open' },
        marker: { scene: 'City', x: 50, y: 19.6 },
      },
      {
        id: 'trips',
        text: 'Fill the scrapbook: all 5 places',
        hint: 'Souvenirs sparkle. Take a photo too. (B = book)',
        trigger: { type: 'event', tag: 'trip', count: 5 },
        marker: null,
      },
      {
        id: 'show',
        text: 'Show {gf} the scrapbook at home',
        trigger: { type: 'talk', id: 'girlfriend_scrapbook' },
        marker: { scene: 'Apartment', x: 13, y: 5.9 },
      },
    ],
    reward: { xp: 300, memories: ['mem_m007'] },
  },

  m008: {
    id: 'm008',
    number: '008',
    title: 'THE GREAT REVERSAL',
    status: 'ready',
    summary: 'You invented a secret language. She is fluent now. You... forgot it. Panda thaani, anyone?',
    location: 'Home',
    introScene: 'Apartment',
    intro: [{ wait: 600 }, { say: 'm008_intro' }],
    objectives: [
      {
        id: 'decode',
        text: 'Remember your own secret language',
        hint: 'Talk to her',
        trigger: { type: 'minigame', id: 'great_reversal' },
        marker: { scene: 'Apartment', x: 13, y: 5.9 },
      },
      {
        id: 'water',
        text: 'Get her some panda thaani',
        hint: 'The fridge, obviously',
        trigger: { type: 'collect', id: 'cold_water' },
        marker: { scene: 'Apartment', x: 19.3, y: 4.1 },
      },
      {
        id: 'give',
        text: 'Give {gf} the panda thaani',
        trigger: { type: 'talk', id: 'girlfriend_water' },
        marker: { scene: 'Apartment', x: 13, y: 5.9 },
      },
    ],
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
    // the key opens the post box in the final mission (m010 hands it out
    // itself while this mission isn't built yet)
    reward: { xp: 400, item: 'postbox_key', memories: ['mem_m009'] },
  },

  // ------------------------------------------------------------------ FINALE
  m010: {
    id: 'm010',
    number: '010',
    title: 'THE REASON BEHIND IT ALL',
    status: 'ready',
    summary: 'A key, a post box, a note. The Social Cafe rooftop, where it all started.',
    location: 'Post box -> Social Cafe -> the Skyline Bar on its rooftop',
    intro: [
      {
        phone: [
          { from: 'DEPT. OF TELEPATHY', text: 'Your file is complete. One (1) shared brain cell: confirmed.', urgent: true },
          { from: 'DEPT. OF TELEPATHY', text: 'Enclosed: a key. You will know what it opens.' },
        ],
      },
      { give: 'postbox_key' },
      { say: 'm010_key' },
    ],
    objectives: [
      {
        id: 'postbox',
        text: 'Open the post box',
        hint: 'West end of Ocean Drive',
        trigger: { type: 'event', id: 'postbox_open' },
        marker: { scene: 'City', x: 1.4, y: 12.4 },
      },
      {
        id: 'cafe',
        text: 'Go to Social Cafe',
        trigger: { type: 'scene', id: 'SocialCafe' },
        marker: { scene: 'City', x: 19.5, y: 12.2 },
      },
      {
        id: 'roof',
        text: 'Go up to the rooftop',
        hint: 'The stairs at the back',
        trigger: { type: 'scene', id: 'Rooftop' },
        marker: { scene: 'SocialCafe', x: 17.75, y: 4.4 },
      },
      {
        id: 'meet',
        text: 'Meet {gf}',
        trigger: { type: 'talk', id: 'ishi_finale' },
        marker: { scene: 'Rooftop', x: 12.5, y: 5.6 },
      },
    ],
    reward: { xp: 1000, memories: ['mem_m010'] },
  },
};

export const MISSION_ORDER = ['m001', 'm002', 'm003', 'm004', 'm005', 'm006', 'm007', 'm008', 'm009', 'm010'];
