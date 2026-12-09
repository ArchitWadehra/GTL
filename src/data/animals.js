// ============================================================
//  ANIMALS you can pet around Ocean Drive.
//
//  x, y      where they sit (in tiles)
//  sprite    texture from src/art/extras.js or props.js (2 frames)
//  name      shown on the name tag when they 'talk' (kind = what they are)
//  sound     sound effect when you pet them
//  lines     what happens when you pet them. The game picks the first
//            group whose `when` matches:
//              mission: 'm003'   that mission is being played right now
//              mood: 'low'       Ishi is upset (happiness under 40)
//              mood: 'high'      Ishi is very happy (70 or more)
//              done: 'm004'      that mission is finished
//            and then the next line in that group each time you pet.
// ============================================================

export const CITY_ANIMALS = [
  {
    id: 'cat',
    name: 'Mango',
    kind: 'orange cat',
    sprite: 'cat',
    x: 63,
    y: 10.8,
    sound: 'meow',
    lines: [
      {
        when: { mood: 'low' },
        say: [
          [{ speaker: 'sign', text: 'Meow.' }, { speaker: 'jash', mood: 'nervous', text: 'Rough day, buddy? Same.' }],
          [{ speaker: 'sign', text: '...mrrrow.' }, { speaker: 'thought', text: 'Even the cat is giving me the silent treatment.' }],
        ],
      },
      {
        when: { mission: 'm003' },
        say: [[{ speaker: 'sign', text: 'The cat stares at the takeout bag. Then at you. Then at the bag.' }, { speaker: 'jash', mood: 'smug', text: 'No. Not even the crispy bits.' }]],
      },
      {
        when: { mood: 'high' },
        say: [
          [{ speaker: 'sign', text: 'Purrrrrrr.' }, { speaker: 'jash', mood: 'happy', text: 'She is happy, I am happy, you are happy.' }],
          [{ speaker: 'sign', text: 'The cat rolls over. Belly up. Maximum trust.' }],
        ],
      },
      {
        when: {},
        say: [
          [{ speaker: 'sign', text: 'Meow.' }, { speaker: 'jash', mood: 'nervous', text: '...Same, buddy. Same.' }],
          [{ speaker: 'sign', text: 'Mrrrow?' }, { speaker: 'thought', text: 'He headbutts my hand. We are friends now.' }],
        ],
      },
    ],
  },
  {
    id: 'dog',
    name: 'Bruno',
    kind: 'dog',
    sprite: 'dog',
    x: 37.4,
    y: 21.3,
    sound: 'woof',
    lines: [
      {
        when: { mood: 'low' },
        say: [[{ speaker: 'sign', text: 'Bruno puts his head on your knee. He knows.' }, { speaker: 'jash', mood: 'sad', text: 'Thanks, Bruno. Flowers first, then I come back for more pats.' }]],
      },
      {
        when: { mission: 'm004' },
        say: [[{ speaker: 'sign', text: 'Bruno howls along to the song in your head.' }, { speaker: 'jash', mood: 'happy', text: 'Samjho naaa... AWOOOO. Good boy. Great range.' }]],
      },
      {
        when: { mission: 'm007' },
        say: [[{ speaker: 'sign', text: 'Bruno sniffs your bag. It smells like five different places.' }]],
      },
      {
        when: {},
        say: [
          [{ speaker: 'sign', text: 'WOOF! (Bruno wants the ball. There is no ball.)' }, { speaker: 'jash', mood: 'happy', text: 'Who is a good boy? You.' }],
          [{ speaker: 'sign', text: 'Bruno rolls over for belly rubs. You give belly rubs.' }],
          [{ speaker: 'sign', text: 'Bruno licks your hand. Thoroughly.' }],
        ],
      },
    ],
  },
  {
    id: 'puppy',
    name: 'Chhotu',
    kind: 'black puppy',
    sprite: 'puppy_black',
    x: 9.2,
    y: 20.9,
    sound: 'yip',
    lines: [
      {
        when: { done: 'm007' },
        say: [[{ speaker: 'sign', text: 'Yip! Yip!' }, { speaker: 'jash', mood: 'love', text: 'You look exactly like Kallu. Ishi is going to lose her mind.' }]],
      },
      {
        when: {},
        say: [
          [{ speaker: 'sign', text: 'Yip!' }, { speaker: 'thought', text: 'A tiny black puppy. Wiggly. Absolutely in charge. Reminds me of someone from Lucknow.' }],
          [{ speaker: 'sign', text: 'The puppy chews your shoelace with great focus.' }],
        ],
      },
    ],
  },
  {
    id: 'cat_black',
    name: 'Shadow',
    kind: 'black cat',
    sprite: 'cat_black',
    x: 25.2,
    y: 10.6,
    sound: 'meow',
    lines: [
      {
        when: { mission: 'm006' },
        say: [[{ speaker: 'sign', text: 'The black cat looks at the alley. Then at you. It knows a secret.' }]],
      },
      {
        when: {},
        say: [
          [{ speaker: 'sign', text: 'The black cat allows exactly one pat. Then leaves. Then comes back.' }],
          [{ speaker: 'sign', text: 'Mrrp.' }, { speaker: 'jash', mood: 'smug', text: 'You are very mysterious. Ishi would call you "baby" in one second.' }],
        ],
      },
    ],
  },
  {
    id: 'pigeons',
    name: 'Pigeons',
    kind: '',
    sprite: 'pigeon',
    x: 18.6,
    y: 13.9,
    sound: 'coo',
    lines: [
      {
        when: { mission: 'm003' },
        say: [[{ speaker: 'sign', text: 'The pigeons have seen the takeout bag. They are forming a plan.' }]],
      },
      {
        when: {},
        say: [
          [{ speaker: 'sign', text: 'Coo. Coo.' }, { speaker: 'thought', text: 'They are outside Social. Probably regulars. Like us.' }],
          [{ speaker: 'sign', text: 'The pigeons flap off and land exactly where they were.' }],
        ],
      },
    ],
  },
  {
    id: 'duck',
    name: 'Quackers',
    kind: 'duck',
    sprite: 'duck',
    x: 31.4,
    y: 28.3,
    sound: 'quack',
    lines: [
      {
        when: { mood: 'high' },
        say: [[{ speaker: 'sign', text: 'QUACK. (The duck approves of your relationship.)' }]],
      },
      {
        when: {},
        say: [
          [{ speaker: 'sign', text: 'Quack.' }, { speaker: 'jash', mood: 'happy', text: 'A beach duck. Living its best life. Respect.' }],
          [{ speaker: 'sign', text: 'The duck waddles in a circle and sits down. Content.' }],
        ],
      },
    ],
  },
];
