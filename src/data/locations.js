// ============================================================
//  LOCATIONS built from data alone (no code needed).
//
//  Each entry becomes a place you can walk around in. To add one:
//    1. copy TowerLobby below and give it a new key
//    2. on Ocean Drive (data/maps/city.js) set the building's
//       target: '<your key>'  and add a spawn  from_<something>
//  Positions are in PIXELS. One floor tile = 16 px.
//
//  map.grid letters (see art/tiles.js):
//    m marble   w wood   t checkered   k kitchen tiles
//    7 8 9 tower wall (top, middle, bottom)   1 2 3 home wall   4 5 6 shop wall
//
//  opensWith on a city building: the door stays locked until that
//  mission has started, e.g. opensWith: 'm009'
// ============================================================

export const LOCATIONS = {
  TowerLobby: {
    key: 'TowerLobby',
    name: 'Skyline Tower',
    music: 'home',
    ambience: 0.08,
    map: {
      width: 320,
      height: 192,
      grid: [
        '77777777777777777777',
        '88888888888888888888',
        '99999999999999999999',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
        'mmmmmmmmmmmmmmmmmmmm',
      ],
      wallBottom: 50,
      spawns: { door: { x: 160, y: 174, facing: 'up' } },
      exit: { x: 140, y: 184, w: 40, h: 8, target: 'City', spawn: 'from_tower' },
      props: [
        { type: 'sign_tower', x: 160, y: 22, wall: true },
        { type: 'elevator', x: 40, y: 50, wall: true },
        { type: 'elevator', x: 280, y: 50, wall: true },
        { type: 'reception_desk', x: 160, y: 96, collide: [72, 14] },
        { type: 'lobby_sofa', x: 60, y: 140, collide: [40, 10] },
        { type: 'lobby_sofa', x: 260, y: 140, collide: [40, 10] },
        { type: 'potted_palm', x: 14, y: 188, collide: [10, 6] },
        { type: 'potted_palm', x: 306, y: 188, collide: [10, 6] },
        { type: 'plant_big', x: 100, y: 64, collide: [12, 8] },
        { type: 'plant_big', x: 220, y: 64, collide: [12, 8] },
        { type: 'doormat', x: 160, y: 192, floor: true },
      ],
      inspect: [
        {
          x: 40,
          y: 56,
          label: 'Press the elevator button',
          talk: [{ speaker: 'sign', text: 'OUT OF ORDER. Floor 42 is "closed for telepathic maintenance".' }],
        },
        {
          x: 280,
          y: 56,
          label: 'Press the elevator button',
          talk: [{ speaker: 'sign', text: 'ROOFTOP ACCESS: by special reservation only.' }],
        },
      ],
    },
    npcs: [
      {
        id: 'receptionist',
        x: 160,
        y: 78,
        facing: 'down',
        behindCounter: true,
        talkPoint: { x: 160, y: 104 },
        talk: [
          { speaker: 'receptionist', mood: 'neutral', text: 'Welcome to Skyline Tower. Do you have an appointment?' },
          { speaker: 'jash', mood: 'nervous', text: 'Not yet. I think I will, though.' },
          { speaker: 'receptionist', mood: 'smug', text: 'Then I will see you again soon, Mr. {player}.' },
        ],
      },
    ],
    // soft lights: [x, y, colour, size, strength]
    glows: [
      [160, 40, 0xfff0d0, 3, 0.15],
      [40, 30, 0xffe07a, 1, 0.25],
      [280, 30, 0xffe07a, 1, 0.25],
    ],
  },

  // ---------------------------------------------------------- Mission 003
  Restaurant: {
    key: 'Restaurant',
    name: "Chilly's",
    music: 'shop',
    ambience: 0.1,
    map: {
      width: 320,
      height: 192,
      grid: [
        '44444444444444444444',
        '55555555555555555555',
        '66666666666666666666',
        'kkkkkkkkkkkkkkkkkkkk',
        'kkkkkkkkkkkkkkkkkkkk',
        'tttttttttttttttttttt',
        'tttttttttttttttttttt',
        'tttttttttttttttttttt',
        'tttttttttttttttttttt',
        'tttttttttttttttttttt',
        'tttttttttttttttttttt',
        'tttttttttttttttttttt',
      ],
      wallBottom: 50,
      spawns: { door: { x: 160, y: 174, facing: 'up' } },
      exit: { x: 140, y: 184, w: 40, h: 8, target: 'City', spawn: 'from_restaurant' },
      props: [
        { type: 'sign_chillys', x: 160, y: 20, wall: true },
        { type: 'menu_board', x: 250, y: 44, wall: true },
        { type: 'pizza_oven', x: 60, y: 54, collide: [36, 8] },
        { type: 'diner_counter', x: 160, y: 92, collide: [96, 14] },
        { type: 'cooler', x: 296, y: 66, collide: [18, 10] },
        { type: 'diner_table', x: 50, y: 136, collide: [24, 8] },
        { type: 'diner_table', x: 270, y: 136, collide: [24, 8] },
        { type: 'diner_table', x: 50, y: 174, collide: [24, 8] },
        { type: 'diner_table', x: 270, y: 174, collide: [24, 8] },
        { type: 'plant_big', x: 112, y: 128, collide: [12, 8] },
        { type: 'plant_big', x: 208, y: 128, collide: [12, 8] },
        { type: 'doormat', x: 160, y: 192, floor: true },
      ],
      inspect: [
        {
          x: 250,
          y: 56,
          label: 'Read the menu',
          talk: [
            { speaker: 'sign', text: 'MAINS: Sushi. Pizza. Biryani. Tacos. Chole Bhature. Dal Paranthe.' },
            { speaker: 'sign', text: 'DESSERTS: Donuts. Cake. Ice Cream.' },
            { speaker: 'thought', text: 'This is not a menu. This is a love letter.' },
          ],
        },
        {
          x: 60,
          y: 62,
          label: 'Warm your hands',
          talk: [{ speaker: 'thought', text: 'The pizza oven. It hums like it knows something.' }],
        },
      ],
    },
    npcs: [
      {
        id: 'chilly',
        x: 160,
        y: 74,
        facing: 'down',
        behindCounter: true,
        talkPoint: { x: 160, y: 100 },
        talk: [
          { speaker: 'chilly', mood: 'happy', text: "Welcome to Chilly's! If it's delicious, we make it." },
          { speaker: 'chilly', mood: 'smug', text: 'Come back hungry. Or with someone who is.' },
        ],
      },
    ],
    glows: [
      [160, 26, 0xff6b5c, 1.6, 0.3],
      [60, 44, 0xff9a3d, 1.4, 0.35],
      [250, 40, 0xffe07a, 1.2, 0.15],
    ],
  },

  // ---------------------------------------------------------- Mission 010
  // Social Cafe: where the first date happened. Upstairs: the Skyline Bar.
  SocialCafe: {
    key: 'SocialCafe',
    name: 'Social Cafe',
    music: 'home',
    ambience: 0.12,
    // dark, neon orange, indie: a DJ, and a screen that plays songs with the lyrics on
    map: {
      width: 320,
      height: 192,
      grid: [
        'uuuuuuuuuuuuuuuuuuuu',
        'qqqqqqqqqqqqqqqqqqqq',
        'QQQQQQQQQQQQQQQQQQQQ',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
        'oooooooooooooooooooo',
      ],
      wallBottom: 50,
      spawns: {
        door: { x: 160, y: 174, facing: 'up' },
        from_roof: { x: 284, y: 82, facing: 'down' },
      },
      exit: { x: 140, y: 184, w: 40, h: 8, target: 'City', spawn: 'from_cafe' },
      props: [
        { type: 'string_lights', x: 70, y: 12, wall: true },
        { type: 'string_lights', x: 200, y: 12, wall: true },
        { type: 'sign_cafe', x: 150, y: 30, wall: true },
        { type: 'neon_mic', x: 112, y: 34, wall: true },
        { type: 'indie_posters', x: 218, y: 40, wall: true },
        { type: 'stairs', x: 284, y: 66, wall: true },
        { type: 'dj', x: 44, y: 72 },
        { type: 'dj_booth', x: 44, y: 86, collide: [50, 12] },
        { type: 'cafe_counter', x: 160, y: 88, collide: [96, 14] },
        { type: 'lyrics_screen', x: 92, y: 146, collide: [60, 6] },
        { type: 'table_for_two', x: 92, y: 176, collide: [26, 8] },
        { type: 'table_for_two', x: 236, y: 134, collide: [26, 8] },
        { type: 'table_for_two', x: 262, y: 176, collide: [26, 8] },
        { type: 'table_for_two', x: 40, y: 134, collide: [26, 8] },
        { type: 'plant_big', x: 14, y: 186, collide: [12, 8] },
        { type: 'plant_big', x: 306, y: 186, collide: [12, 8] },
        { type: 'doormat', x: 160, y: 192, floor: true },
      ],
      inspect: [
        {
          x: 92,
          y: 182,
          label: 'Look at our table',
          talk: [
            { speaker: 'thought', text: 'Our table. Right by the entrance, in front of the lyrics screen. 30 December 2024.' },
            { speaker: 'thought', text: 'Banarasi patialas. Crispy corn. Drinks. And the two of us singing so loud the whole cafe turned around.' },
            { speaker: 'thought', text: 'Nobody was nervous. It just felt like we had been doing this forever.' },
          ],
        },
        {
          x: 92,
          y: 152,
          label: 'Look at the lyrics screen',
          talk: [
            { speaker: 'thought', text: 'Still playing songs with the lyrics on. Still the best seat in the house.' },
          ],
        },
        {
          x: 44,
          y: 94,
          label: 'Talk to the DJ',
          talk: [
            { speaker: 'sign', text: 'DJ: You two again? Keep it down this time. ...Kidding. Request something.' },
            { speaker: 'thought', text: 'He is playing Tu Meri. Of course he is.' },
          ],
        },
      ],
    },
    doors: [
      {
        x: 284,
        y: 74,
        label: 'Go up to the rooftop',
        target: 'Rooftop',
        spawn: 'stairs',
        opensWith: 'm010',
        locked: [{ speaker: 'sign', text: 'SKYLINE BAR - rooftop. Closed for a private event.' }],
      },
    ],
    npcs: [
      {
        id: 'barista',
        x: 140,
        y: 70,
        facing: 'down',
        behindCounter: true,
        talkPoint: { x: 140, y: 96 },
        talk: [
          { speaker: 'barista', mood: 'happy', text: 'Oh, you guys are back! I remember when you were here two years ago.' },
          { speaker: 'barista', mood: 'smug', text: 'You two sang SO loud. The whole place stared. Best night we ever had.' },
          { speaker: 'barista', mood: 'happy', text: 'Someone is waiting upstairs. Dressed in black. Go!' },
        ],
      },
    ],
    glows: [
      [150, 30, 0xff9a3d, 1.6, 0.35],
      [92, 130, 0xff8a3d, 1.2, 0.3],
      [44, 76, 0xff6a1a, 1.0, 0.35],
      [92, 166, 0xffd98a, 0.8, 0.3],
      [236, 124, 0xffd98a, 0.7, 0.25],
      [262, 166, 0xffd98a, 0.7, 0.25],
      [40, 124, 0xffd98a, 0.7, 0.25],
      [284, 40, 0xff7eb6, 1.0, 0.25],
    ],
  },
};
