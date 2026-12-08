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
};
