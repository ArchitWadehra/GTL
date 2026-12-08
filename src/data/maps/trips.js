// ============================================================
//  THE TRIP PLACES (Mission 007). Positions are in PIXELS.
//  Each place is 320 x 208. The top 64 px is the painted backdrop
//  (art/trips.js). Ground letters: see art/tiles.js
//    G grass  g mountain grass  v wedding carpet  h concert floor
//    d dirt   n snow   L lake   W river   f ferry deck   e emerald sea
//  blockers: extra no-walk rectangles [x, y, w, h] (water etc.)
// ============================================================

const sky = ['....................', '....................', '....................', '....................'];
const rows = (row, n) => Array(n).fill(row);

export const TRIP_MAPS = {
  lucknow: {
    grid: [...sky, ...rows('GGGGGGGGvvvvGGGGGGGG', 9)],
    wallBottom: 72,
    props: [
      { type: 'mandap', x: 160, y: 104, collide: [68, 12] },
      { type: 'marigold_pole', x: 24, y: 84, collide: [6, 4] },
      { type: 'marigold_pole', x: 104, y: 84, collide: [6, 4] },
      { type: 'marigold_pole', x: 216, y: 84, collide: [6, 4] },
      { type: 'marigold_pole', x: 296, y: 84, collide: [6, 4] },
      { type: 'buffet', x: 268, y: 116, collide: [70, 12] },
      { type: 'wedding_table', x: 60, y: 146, collide: [32, 8] },
      { type: 'wedding_table', x: 262, y: 176, collide: [32, 8] },
      { type: 'wedding_table', x: 100, y: 200, collide: [32, 8] },
      { type: 'taxi_parked', x: 232, y: 206, collide: [40, 8] },
    ],
    taxi: { x: 232, y: 190 },
  },

  ahmedabad: {
    grid: [...sky, ...rows('hhhhhhhhhhhhhhhhhhhh', 9)],
    wallBottom: 72,
    props: [
      { type: 'speaker_stack', x: 18, y: 104, collide: [22, 8] },
      { type: 'speaker_stack', x: 302, y: 104, collide: [22, 8] },
      { type: 'barrier', x: 88, y: 98, collide: [48, 4] },
      { type: 'barrier', x: 136, y: 98, collide: [48, 4] },
      { type: 'barrier', x: 184, y: 98, collide: [48, 4] },
      { type: 'barrier', x: 232, y: 98, collide: [48, 4] },
      { type: 'merch_stall', x: 44, y: 128, collide: [52, 10] },
      { type: 'food_truck', x: 276, y: 136, collide: [62, 10] },
      { type: 'crowd', x: 190, y: 170 },
      { type: 'crowd', x: 210, y: 198 },
      { type: 'taxi_parked', x: 60, y: 206, collide: [40, 8] },
    ],
    taxi: { x: 60, y: 190 },
  },

  rishikesh: {
    grid: [...sky, ...rows('WWWWWWWWWWWWWWWWWWWW', 3), ...rows('dddddddddddddddddddd', 2), ...rows('gggggggggggggggggggg', 4)],
    wallBottom: 116,
    river: { y: 64, h: 52 },
    props: [
      { type: 'raft', x: 52, y: 136, collide: [48, 8] },
      { type: 'tea_stall', x: 268, y: 148, collide: [48, 10] },
      { type: 'rock', x: 196, y: 130, collide: [16, 6] },
      { type: 'rock', x: 120, y: 182, collide: [16, 6] },
      { type: 'pine', x: 14, y: 204, collide: [6, 4] },
      { type: 'pine', x: 306, y: 204, collide: [6, 4] },
      { type: 'pine', x: 160, y: 206, collide: [6, 4] },
      { type: 'taxi_parked', x: 60, y: 206, collide: [40, 8] },
    ],
    taxi: { x: 60, y: 190 },
  },

  sikkim: {
    grid: [...sky, ...rows('LLLLLLLLLLLLLLLLLLLL', 3), ...rows('nnnnnnnnnnnnnnnnnnnn', 6)],
    wallBottom: 116,
    props: [
      { type: 'prayer_flags', x: 70, y: 122 },
      { type: 'prayer_flags', x: 250, y: 122 },
      { type: 'pine_snow', x: 12, y: 150, collide: [6, 4] },
      { type: 'pine_snow', x: 308, y: 150, collide: [6, 4] },
      { type: 'pine_snow', x: 12, y: 206, collide: [6, 4] },
      { type: 'wedding_table', x: 100, y: 148, collide: [32, 8] },
      { type: 'wedding_table', x: 222, y: 148, collide: [32, 8] },
      { type: 'tea_bush', x: 290, y: 176, collide: [22, 6] },
      { type: 'snowman', x: 200, y: 200, collide: [12, 6] },
      { type: 'taxi_parked', x: 120, y: 206, collide: [40, 8] },
    ],
    taxi: { x: 120, y: 190 },
  },

  thailand: {
    grid: [...sky, ...rows('eeffffffffffffffffee', 9)],
    wallBottom: 80,
    blockers: [
      [0, 0, 32, 208],
      [288, 0, 32, 208],
    ],
    props: [
      { type: 'rail', x: 64, y: 84, collide: [64, 4] },
      { type: 'rail', x: 128, y: 84, collide: [64, 4] },
      { type: 'rail', x: 192, y: 84, collide: [64, 4] },
      { type: 'rail', x: 256, y: 84, collide: [64, 4] },
      { type: 'life_ring', x: 98, y: 80, wall: true },
      { type: 'life_ring', x: 226, y: 80, wall: true },
      { type: 'ferry_cabin', x: 236, y: 132, collide: [92, 12] },
      { type: 'souvenir_stand', x: 60, y: 114, collide: [36, 8] },
      { type: 'karaoke_box', x: 150, y: 104, collide: [18, 6] },
      { type: 'bench', x: 96, y: 152, collide: [30, 6] },
      { type: 'taxi_sign', x: 48, y: 206, collide: [6, 4] },
    ],
    taxi: { x: 48, y: 190, label: 'Call the water taxi' },
  },
};
