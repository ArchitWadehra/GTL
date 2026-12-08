// ============================================================
//  THE APARTMENT (interior). Positions are in PIXELS here.
//  Props use their feet (bottom-centre) position.
//  wall: true = hangs on the wall (no collision, drawn behind).
// ============================================================

export const APARTMENT = {
  width: 320,
  height: 208,
  grid: [
    '11111111111111111111',
    '22222222222222222222',
    '33333333333333333333',
    'wwwwwwwwwwwwwkkkkkkk',
    'wwwwwwwwwwwwwkkkkkkk',
    'wwwwwwwwwwwwwkkkkkkk',
    'wwwwwwwwwwwwwkkkkkkk',
    'wwwwwwwwwwwwwkkkkkkk',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  wallBottom: 50,
  spawns: {
    door: { x: 160, y: 188, facing: 'up' },
  },
  exit: { x: 140, y: 198, w: 40, h: 10, target: 'City', spawn: 'from_apartment' },
  props: [
    { type: 'sign_home', x: 34, y: 26, wall: true },
    { type: 'window_sunset', x: 88, y: 42, wall: true },
    { type: 'photo_frames', x: 140, y: 34, wall: true },
    { type: 'wall_clock', x: 232, y: 24, wall: true },
    { type: 'rug', x: 150, y: 156, floor: true },
    { type: 'doormat', x: 160, y: 208, floor: true },
    { type: 'bed', x: 34, y: 96, collide: [32, 40] },
    { type: 'nightstand', x: 62, y: 66, collide: [14, 10] },
    { type: 'plant_big', x: 94, y: 66, collide: [12, 8], talk: 'apt_plant' },
    { type: 'tv', x: 140, y: 72, collide: [40, 14] },
    { type: 'bookshelf', x: 188, y: 64, collide: [32, 12] },
    { type: 'couch', x: 150, y: 168, collide: [50, 14] },
    { type: 'kitchen', x: 257, y: 60, collide: [82, 14] },
    { type: 'fridge', x: 309, y: 58, collide: [20, 12] },
    { type: 'dining', x: 254, y: 122, collide: [36, 12] },
    { type: 'plant_big', x: 14, y: 198, collide: [12, 8] },
    { type: 'plant_big', x: 306, y: 198, collide: [12, 8] },
  ],
  // things you can inspect: x/y = spot in front of them
  inspect: [
    { x: 88, y: 56, label: 'Look out the window', talk: 'apt_window' },
    { x: 118, y: 60, label: 'Look at the photos', talk: 'apt_photos' },
    { x: 152, y: 80, label: 'Check the TV', talk: 'apt_tv' },
    { x: 309, y: 66, label: 'Open the fridge', talk: 'apt_fridge' },
    { x: 34, y: 102, label: 'Inspect the bed', talk: 'apt_bed' },
  ],
  girlfriend: { x: 208, y: 112, facing: 'down' },
};
