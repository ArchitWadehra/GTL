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
    tagline: 'The wedding  -  28 Nov 2024',
    music: 'party',
    ishiAt: { x: 214, y: 150 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'Lucknow! The office wedding. We were not even dating yet. Just two frenemies.' },
      { speaker: 'jash', mood: 'smug', text: 'Two frenemies who sang the ENTIRE bus ride. I sang better, by the way.' },
      { speaker: 'girlfriend', mood: 'smug', text: 'And then you danced in the baraat like a maniac.' },
      { speaker: 'jash', mood: 'happy', text: 'WE danced. You were there. You were the main character.' },
      { speaker: 'girlfriend', mood: 'nervous', text: "I... don't remember that. Which means it didn't happen. Go find everything. I'll be near the snacks." },
    ],
    finds: [
      {
        id: 'puppy',
        name: 'Kallu the Puppy',
        icon: 'stk_puppy',
        x: 74,
        y: 186,
        world: 'puppy_world',
        label: 'Say hi to Kallu',
        lines: [
          { speaker: 'thought', text: 'Kallu. The tiniest black puppy in all of Lucknow. Wiggly. Absolutely in charge.' },
          { speaker: 'girlfriend', mood: 'love', text: 'KALLUUU! My baby! Can we keep him? Please? He already loves me more than you.' },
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
    tagline: 'The concert  -  26 Jan 2025',
    music: 'song3',
    ishiAt: { x: 100, y: 160 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'My first stadium concert. EVER. Can you hear that? My heart is doing the bass part.' },
      { speaker: 'jash', mood: 'happy', text: 'WOOOOOOH! Coldplay, Ishi! COLDPLAY!' },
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
          { speaker: 'thought', text: 'A wristband that lights up with the music. A whole stadium of them, blinking together.' },
          { speaker: 'girlfriend', mood: 'love', text: 'When they played Yellow and the whole stadium went yellow... and we sang it together. Okay. I need a minute.' },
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
          { speaker: 'thought', text: 'Mexican food. Extra cheese. Extra everything. Then a long walk by the river.' },
          { speaker: 'girlfriend', mood: 'happy', text: 'Full stomach, riverside walk, full heart. Best night.' },
        ],
      },
    ],
    photo: { x: 160, y: 116, label: 'Take a polaroid in front of the stage' },
  },

  rishikesh: {
    name: 'Rishikesh',
    tagline: 'The river  -  30 Mar 2025',
    music: 'title',
    ishiAt: { x: 180, y: 164 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'Our first road trip! The mountains. The river. That sound. I could live here.' },
      { speaker: 'girlfriend', mood: 'smug', text: 'I was SO scared on the raft. And you were just screaming LETSGOOO at the waves.' },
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
          { speaker: 'girlfriend', mood: 'happy', text: 'And then we just jumped in the river and SWAM. In that cold water. Who does that? Us.' },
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
    tagline: 'The mountains  -  28 Dec 2025',
    music: 'home',
    ishiAt: { x: 160, y: 176 },
    snow: true,
    arrive: [
      { speaker: 'girlfriend', mood: 'nervous', text: 'It is SO cold. My nose is a popsicle. Look at that lake though.' },
      { speaker: 'girlfriend', mood: 'happy', text: 'Mountains AND a whole little city to explore. Birthday trip, Jash!' },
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
    tagline: 'The islands  -  28 Nov 2026',
    music: 'song6',
    ishiAt: { x: 180, y: 150 },
    arrive: [
      { speaker: 'girlfriend', mood: 'love', text: 'Your first trip abroad. OUR first one together. Look at the WATER. Green and blue at the same time!' },
      { speaker: 'jash', mood: 'happy', text: 'THAILAND! My first trip abroad!' },
      { speaker: 'girlfriend', mood: 'happy', text: 'Snorkelling, drinks, shopping, dancing. In that order. Or all at once.' },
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
          { speaker: 'thought', text: 'Shopping day. Jash got her a little necklace with a single dark pink flower.' },
          { speaker: 'girlfriend', mood: 'sad', text: 'And I lost it before I could even wear it once. I was SO upset.' },
          { speaker: 'girlfriend', mood: 'love', text: 'But look. Here it is. At least in here, I get to keep it forever.' },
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
        name: 'Club Night Mic',
        icon: 'stk_mic',
        x: 172,
        y: 112,
        label: 'Pick up the mic',
        lines: [
          { speaker: 'thought', text: 'The clubs. Dancing till late. Somehow Jash came home knowing Russian club songs by heart.' },
          { speaker: 'girlfriend', mood: 'smug', text: 'You still sing them. In Russian. You do not know a single word of Russian, Jash.' },
        ],
      },
    ],
    photo: { x: 268, y: 152, label: 'Take a polaroid on the deck' },
  },
};

// sticker id for a find, e.g. 'lucknow_puppy'
export const stickerId = (tripId, findId) => `${tripId}_${findId}`;
export const photoId = (tripId) => `mem_trip_${tripId}`;
