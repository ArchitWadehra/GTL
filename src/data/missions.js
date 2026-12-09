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
    status: 'ready',
    summary: 'A new arcade on Ocean Drive. Five games. Only playable together.',
    location: 'Player Two Arcade, Ocean Drive',
    intro: [
      {
        phone: [
          { from: '{gf} <3', text: 'jash' },
          { from: '{gf} <3', text: 'new arcade on ocean drive. PLAYER TWO.' },
          { from: '{gf} <3', text: "that's me btw. i'm player two 🥺 come nowww" },
        ],
      },
      { say: 'm005_intro' },
    ],
    objectives: [
      {
        id: 'go_arcade',
        text: 'Meet {gf} at the arcade',
        hint: 'Ocean Drive, the purple building',
        trigger: { type: 'scene', id: 'Arcade' },
        marker: { scene: 'City', x: 48, y: 12.2 },
      },
      {
        id: 'games',
        text: 'Play all 5 games together',
        hint: 'Every machine glows. Talk to Ishi for tips',
        trigger: { type: 'minigame', tag: 'arcade', count: 5 },
        marker: null,
      },
      {
        id: 'cash_in',
        text: 'Give {gf} the white bunny',
        trigger: { type: 'talk', id: 'arcade_done' },
        marker: { scene: 'Arcade', x: 7.5, y: 8.4 },
      },
    ],
    reward: { xp: 250, item: 'bunny_plush', memories: ['mem_m005'] },
  },

  m006: {
    id: 'm006',
    number: '006',
    title: "DANCE LIKE NOBODY'S WATCHING",
    status: 'ready',
    summary: 'Find the secret club, teach her the hook step, and dance like a chhamiya.',
    location: 'A hidden door in an alley off Ocean Drive',
    intro: [
      {
        phone: [
          { from: '{gf} <3', text: "u know what we haven't done in a while" },
          { from: '{gf} <3', text: 'DANCE 💃' },
          { from: '{gf} <3', text: "meet me at the secret club. u know the one. (u don't. find it 🙄)" },
        ],
      },
      { say: 'm006_intro' },
    ],
    objectives: [
      {
        id: 'find_door',
        text: 'Find the secret club',
        hint: 'Check the alleys. The black cat knows something',
        trigger: { type: 'event', id: 'm006:door_found' },
        marker: null,
      },
      {
        id: 'password',
        text: 'Get past the door',
        hint: 'Eight digits. A very important date',
        trigger: { type: 'minigame', id: 'club_keypad' },
        marker: { scene: 'City', x: 25, y: 6.4 },
      },
      {
        id: 'enter',
        text: 'Go in',
        trigger: { type: 'scene', id: 'Club' },
        marker: { scene: 'City', x: 25, y: 6.4 },
      },
      {
        id: 'teach',
        text: 'Teach {gf} the hook step',
        hint: 'Talk to her on the dance floor',
        trigger: { type: 'minigame', id: 'saree_lesson' },
        marker: { scene: 'Club', x: 11.5, y: 7.6 },
      },
      {
        id: 'dance',
        text: 'Dance with {gf}',
        trigger: { type: 'event', id: 'm006:dip' },
        marker: { scene: 'Club', x: 11.5, y: 7.6 },
      },
    ],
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
    status: 'ready',
    summary: 'Floor 42 of Skyline Tower. A very strict officer. One shared brain cell, pending approval.',
    location: 'Skyline Tower, floor 42',
    intro: [
      {
        phone: [
          { from: 'DEPT. OF TELEPATHY', text: 'Your application for ONE (1) shared brain cell has been received.', urgent: true },
          { from: 'DEPT. OF TELEPATHY', text: 'Report to Skyline Tower, floor 42. Bring your partner.' },
          { from: '{gf} <3', text: 'jash what did u apply for 😭' },
        ],
      },
      { say: 'm009_intro' },
    ],
    objectives: [
      {
        id: 'tower',
        text: 'Go to floor 42 of Skyline Tower',
        hint: 'The left elevator in the lobby',
        trigger: { type: 'scene', id: 'Telepathy' },
        marker: { scene: 'City', x: 58, y: 12.2 },
      },
      {
        id: 'officer',
        text: 'Report to Officer Sharma',
        trigger: { type: 'talk', id: 'officer_intro' },
        marker: { scene: 'Telepathy', x: 10, y: 5.6 },
      },
      {
        id: 'signals',
        text: 'Test 1: read her signals',
        hint: 'Talk to the officer when ready',
        trigger: { type: 'minigame', id: 'telepathy_signals' },
        marker: { scene: 'Telepathy', x: 10, y: 5.6 },
      },
      {
        id: 'screws',
        text: 'Test 2: find the missing screws',
        hint: 'Five of them, somewhere in this office',
        trigger: { type: 'event', tag: 'screw', count: 5 },
        marker: null,
      },
      {
        id: 'word',
        text: 'Test 3: the word',
        hint: 'Back to the officer',
        trigger: { type: 'minigame', id: 'telepathy_word' },
        marker: { scene: 'Telepathy', x: 10, y: 5.6 },
      },
      {
        id: 'approved',
        text: 'Collect your brain cell',
        trigger: { type: 'event', id: 'm009:approved' },
        marker: { scene: 'Telepathy', x: 10, y: 5.6 },
      },
    ],
    // the tiny key opens the post box in the final mission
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
          { from: '{gf} <3', text: 'did u figure out what the tiny key opens yet 🙄' },
          { from: '{gf} <3', text: 'no? ok. hint: it is NOT for the giant box.' },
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
