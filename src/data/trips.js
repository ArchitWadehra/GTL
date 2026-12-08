// ============================================================
//  MISSION 007: THE GREAT GETAWAY - the trips
//
//  Take the taxi from Ocean Drive to any of these places. In each
//  place, find every souvenir (each one becomes a STICKER in the
//  scrapbook) and take the polaroid photo.
//
//  For every place:
//    name, tagline    shown on the taxi's destination card
//    arrive           what Ishi says when you get there
//    finds            the souvenirs: name, icon (art/trips.js), x, y (pixels),
//                     world (optional: a different picture for it in the place)
//                     and lines (what you both say when you find it)
//    photo            where to take the polaroid (x, y) - its picture and
//                     caption are in data/memories.js (TRIP_PHOTOS)
//  Positions are in pixels (each place is 320 x 208, one tile = 16 px).
// ============================================================

export const TRIP_ORDER = ['lucknow', 'ahmedabad', 'rishikesh', 'sikkim', 'thailand'];

export const TRIPS = {
  lucknow: {
    name: 'Lucknow',
    tagline: 'The wedding',
    music: 'party',
    ishiAt: { x: 214, y: 150 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'The wedding! Marigolds everywhere. The music. The FOOD.' },
      { speaker: 'girlfriend', mood: 'smug', text: 'Okay. You go find everything. I will be here. Near the snacks.' },
    ],
    finds: [
      {
        id: 'puppy',
        name: 'Little Black Puppy',
        icon: 'stk_puppy',
        x: 74,
        y: 186,
        world: 'puppy_world',
        label: 'Say hi to the puppy',
        lines: [
          { speaker: 'thought', text: 'The cutest little black puppy in the whole world. Tiny. Wiggly. Absolutely in charge.' },
          { speaker: 'girlfriend', mood: 'love', text: 'BABY! Can we keep him? Please? I will name him. I already named him.' },
        ],
      },
      {
        id: 'mushroom',
        name: 'Fried Stuffed Mushroom',
        icon: 'stk_mushroom',
        x: 268,
        y: 110,
        label: 'Try a fried stuffed mushroom',
        lines: [
          { speaker: 'thought', text: 'Fried. Stuffed. A mushroom. Somehow the best thing at the whole wedding.' },
          { speaker: 'girlfriend', mood: 'happy', text: 'Save me one! ...Save me three.' },
        ],
      },
    ],
    photo: { x: 160, y: 112, label: 'Take a polaroid at the mandap' },
  },

  ahmedabad: {
    name: 'Ahmedabad',
    tagline: 'The concert',
    music: 'song3',
    ishiAt: { x: 100, y: 160 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'THE CONCERT! Can you hear that? My heart is doing the bass part.' },
      { speaker: 'girlfriend', mood: 'happy', text: 'Grab the wristbands! And the glasses! And food! GO!' },
    ],
    finds: [
      {
        id: 'wristband',
        name: 'Light-up Wristband',
        icon: 'stk_wristband',
        x: 44,
        y: 126,
        label: 'Grab a light-up wristband',
        lines: [
          { speaker: 'thought', text: 'A wristband that lights up with the music. Thousands of them, blinking together.' },
          { speaker: 'girlfriend', mood: 'happy', text: 'Mine is pink, yours is pink. We match. Shut up, we match.' },
        ],
      },
      {
        id: 'glasses',
        name: 'Heart Diffraction Glasses',
        icon: 'stk_glasses',
        x: 286,
        y: 176,
        label: 'Try the heart glasses',
        lines: [
          { speaker: 'thought', text: 'Diffraction glasses. Every light turns into a little heart.' },
          { speaker: 'girlfriend', mood: 'love', text: 'Everything is hearts! YOU are hearts! Look at me. Am I hearts?' },
        ],
      },
      {
        id: 'mexican',
        name: 'Mexican Food',
        icon: 'stk_mexican',
        x: 250,
        y: 134,
        label: 'Get food from the truck',
        lines: [
          { speaker: 'thought', text: 'Concert fuel: Mexican food from the truck. Extra cheese. Extra everything.' },
          { speaker: 'girlfriend', mood: 'smug', text: 'Best food of the trip and it came from a truck. Iconic.' },
        ],
      },
    ],
    photo: { x: 160, y: 116, label: 'Take a polaroid in front of the stage' },
  },

  rishikesh: {
    name: 'Rishikesh',
    tagline: 'The river',
    music: 'title',
    ishiAt: { x: 180, y: 164 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'The mountains. The river. That sound. I could live here.' },
      { speaker: 'girlfriend', mood: 'smug', text: 'You were SO scared on the raft. Do not deny it.' },
    ],
    finds: [
      {
        id: 'paddle',
        name: 'Rafting Paddle',
        icon: 'stk_paddle',
        x: 96,
        y: 134,
        label: 'Pick up the rafting paddle',
        lines: [
          { speaker: 'thought', text: 'The paddle. Forward! Back! FORWARD! Everybody screaming. Best day.' },
          { speaker: 'girlfriend', mood: 'happy', text: 'Remember when the wave hit us? Your FACE.' },
        ],
      },
      {
        id: 'maggi',
        name: 'Maggi from the Stall',
        icon: 'stk_maggi',
        x: 268,
        y: 146,
        label: 'Get Maggi from the stall',
        lines: [
          { speaker: 'thought', text: 'Maggi from a tiny stall by the river. Cold hands, hot noodles. Five stars.' },
          { speaker: 'girlfriend', mood: 'love', text: 'Mountain Maggi just hits different. Science.' },
        ],
      },
      {
        id: 'diya',
        name: 'Diya on a Leaf Plate',
        icon: 'stk_diya',
        x: 150,
        y: 124,
        label: 'Float a diya on the river',
        lines: [
          { speaker: 'thought', text: 'A small leaf plate with flowers and a diya, floating away on the river. Make a wish.' },
          { speaker: 'girlfriend', mood: 'love', text: 'What did you wish for? ...No, don\'t tell me. I think I know.' },
        ],
      },
    ],
    photo: { x: 220, y: 178, label: 'Take a polaroid by the river' },
  },

  sikkim: {
    name: 'Sikkim',
    tagline: 'The mountains',
    music: 'home',
    ishiAt: { x: 160, y: 176 },
    snow: true,
    arrive: [
      { speaker: 'girlfriend', mood: 'nervous', text: 'It is SO cold. My nose is a popsicle. Look at that lake though.' },
      { speaker: 'girlfriend', mood: 'happy', text: 'There is so much to find here. Birthday trip, babe!' },
    ],
    finds: [
      {
        id: 'orchid',
        name: 'Orchids',
        icon: 'stk_orchid',
        x: 30,
        y: 160,
        label: 'Look at the orchids',
        lines: [
          { speaker: 'thought', text: 'Orchids, growing wild in the cold. Show-offs.' },
          { speaker: 'girlfriend', mood: 'love', text: 'They are so pretty I am almost not cold anymore. Almost.' },
        ],
      },
      {
        id: 'tea',
        name: 'Tea Leaves',
        icon: 'stk_tea',
        x: 290,
        y: 172,
        label: 'Pick some tea leaves',
        lines: [
          { speaker: 'thought', text: 'Fresh tea leaves from the hills. They smell like rain.' },
          { speaker: 'girlfriend', mood: 'happy', text: 'We are bringing tea home. A LOT of tea.' },
        ],
      },
      {
        id: 'cake',
        name: 'Birthday Cake',
        icon: 'stk_cake',
        x: 100,
        y: 138,
        label: 'Blow out the birthday candles',
        lines: [
          { speaker: 'thought', text: 'A birthday cake in the mountains. Candles that keep blowing out in the wind.' },
          { speaker: 'girlfriend', mood: 'love', text: 'Best birthday. Even if the wind blew the candles out four times.' },
        ],
      },
      {
        id: 'ramen',
        name: 'Ramen Bento Box',
        icon: 'stk_ramen',
        x: 222,
        y: 138,
        label: 'Open the ramen bento box',
        lines: [
          { speaker: 'thought', text: 'A ramen bento box. Hot broth in freezing weather. Perfect.' },
          { speaker: 'girlfriend', mood: 'happy', text: 'Slurping is allowed in the mountains. It is a rule.' },
        ],
      },
      {
        id: 'catcap',
        name: 'Cat-ears Woollen Cap',
        icon: 'stk_catcap',
        x: 60,
        y: 196,
        label: 'Pick up the cat-ears cap',
        lines: [
          { speaker: 'thought', text: 'A woollen cap. With CAT EARS. She wore it the whole trip.' },
          { speaker: 'girlfriend', mood: 'smug', text: 'I look adorable and I know it. Meow.' },
        ],
      },
      {
        id: 'coat',
        name: 'Tan Trench Coat',
        icon: 'stk_coat',
        x: 268,
        y: 196,
        label: 'Take the tan trench coat',
        lines: [
          { speaker: 'thought', text: 'The tan trench coat. Mountain detective energy.' },
          { speaker: 'girlfriend', mood: 'love', text: 'You looked SO good in that coat. Wear it more. That is an order.' },
        ],
      },
    ],
    photo: { x: 160, y: 132, label: 'Take a polaroid by the lake' },
  },

  thailand: {
    name: 'Thailand',
    tagline: 'The ferry',
    music: 'song6',
    ishiAt: { x: 180, y: 150 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'Look at the WATER. It is green and blue at the same time. How?!' },
      { speaker: 'girlfriend', mood: 'happy', text: 'Big boat, island hopping, no phones. Okay, some phones.' },
    ],
    finds: [
      {
        id: 'pendant',
        name: 'Pink Flower Pendant',
        icon: 'stk_pendant',
        x: 60,
        y: 112,
        label: 'Look at the flower pendant',
        lines: [
          { speaker: 'thought', text: 'A single dark pink flower on a little necklace. She picked it in one second.' },
          { speaker: 'girlfriend', mood: 'love', text: 'I still wear it. You know I still wear it.' },
        ],
      },
      {
        id: 'shoes',
        name: 'Matching Blue Shoes',
        icon: 'stk_shoes',
        x: 256,
        y: 176,
        label: 'Pick up the matching shoes',
        lines: [
          { speaker: 'thought', text: 'Two pairs of blue shoes. One small, one big. We got matching shoes in Thailand.' },
          { speaker: 'girlfriend', mood: 'smug', text: 'Couple shoes. We are THAT couple. And I love it.' },
        ],
      },
      {
        id: 'goggles',
        name: 'Snorkelling Goggles',
        icon: 'stk_goggles',
        x: 110,
        y: 180,
        label: 'Grab the snorkelling goggles',
        lines: [
          { speaker: 'thought', text: 'Snorkelling goggles. Fish everywhere. She tried to high-five one.' },
          { speaker: 'girlfriend', mood: 'happy', text: 'That fish WANTED a high five. I could tell.' },
        ],
      },
      {
        id: 'mic',
        name: 'Karaoke Mic',
        icon: 'stk_mic',
        x: 172,
        y: 112,
        label: 'Pick up the karaoke mic',
        lines: [
          { speaker: 'thought', text: 'Karaoke on a boat. In the middle of the sea. Nobody could escape us.' },
          { speaker: 'girlfriend', mood: 'love', text: 'We were AMAZING. The other passengers were... also there.' },
        ],
      },
    ],
    photo: { x: 268, y: 152, label: 'Take a polaroid on the deck' },
  },
};

// sticker id for a find, e.g. 'lucknow_puppy'
export const stickerId = (tripId, findId) => `${tripId}_${findId}`;
export const photoId = (tripId) => `mem_trip_${tripId}`;
