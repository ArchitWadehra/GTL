// ============================================================
//  OCEAN DRIVE: the city map.
//  All positions are in TILES (1 tile = 16 pixels).
//  Props/NPCs use their "feet" position (bottom centre).
// ============================================================

export const CITY_W = 98;
export const CITY_H = 36;
const STREET_ROW = 12; // first sidewalk row; buildings sit right above it

// Buildings along the north side of Ocean Drive.
// style -> look from src/art/buildings.js, x = left tile column
export const CITY_BUILDINGS = [
  { id: 'apartment', style: 'apartment', x: 2, w: 11, h: 9, name: 'Flamingo Apartments', target: 'Apartment' },
  { id: 'cafe', style: 'cafe', x: 15, w: 9, h: 7, name: 'Social Cafe', locked: 'locked_cafe', target: 'SocialCafe', opensWith: 'm010' },
  { id: 'restaurant', style: 'restaurant', x: 32, w: 10, h: 7, name: "Chilly's", locked: 'locked_restaurant', target: 'Restaurant', opensWith: 'm003' },
  { id: 'karaoke', style: 'karaoke', x: 44, w: 8, h: 8, name: 'Player Two Arcade', locked: 'locked_karaoke', target: 'Arcade', opensWith: 'm005' },
  { id: 'tower', style: 'tower', x: 54, w: 8, h: 12, name: 'Skyline Tower', locked: 'locked_tower', target: 'TowerLobby', opensWith: 'm009' },
  { id: 'flowershop', style: 'flowershop', x: 64, w: 9, h: 7, name: 'Petal Pushers', target: 'FlowerShop' },
  { id: 'essel', style: 'essel', x: 76, w: 10, h: 11, name: 'Essel Towers', locked: 'locked_essel' },
  { id: 'office', style: 'office', x: 88, w: 9, h: 10, name: 'The Office', locked: 'locked_office' },
];

// the jetski Jash can ride, waiting at the water's edge (feet position in tiles)
export const CITY_JETSKI = { x: 10.5, y: 30.4 };

export const CROSS_STREET = { x: 26, w: 4 };
export const CROSSWALK_X = 31;

// Build the ground grid (one character per tile, see src/art/tiles.js)
export function buildCityGrid() {
  const grid = [];
  for (let y = 0; y < CITY_H; y++) {
    let row = '';
    for (let x = 0; x < CITY_W; x++) row += cityTile(x, y);
    grid.push(row);
  }
  return grid;
}

function cityTile(x, y) {
  const inCross = x >= CROSS_STREET.x && x < CROSS_STREET.x + CROSS_STREET.w;
  const crossLine = x === CROSS_STREET.x + 2;
  if (y < 4) return 'X';
  if (y < STREET_ROW) {
    if (inCross) return crossLine ? 'E' : 'R';
    if ((x >= 73 && x < 76) || x >= 97) return 'G';
    // under building = sky/void (hidden), alley elsewhere
    const b = CITY_BUILDINGS.find((bb) => x >= bb.x && x < bb.x + bb.w);
    if (b) return y < STREET_ROW - b.h ? 'X' : 'A';
    return 'A';
  }
  if (y === 12) return inCross ? 'z' : 'S';
  if (y === 13) return inCross ? 'R' : 'C';
  if (y >= 14 && y <= 17) {
    if (x === CROSSWALK_X || x === CROSSWALK_X + 1) return 'Z';
    return y === 16 ? 'D' : 'R';
  }
  if (y === 18) return 'K';
  if (y === 19) return 'S';
  const boardwalk = x === CROSSWALK_X || x === CROSSWALK_X + 1 || x === 8 || x === 66;
  if (y >= 20 && y <= 22) return boardwalk ? 'B' : 'G';
  if (y >= 23 && y <= 28) return boardwalk && y <= 24 ? 'B' : 'Y';
  if (y === 29) return 'F';
  return 'W';
}

// Extra labels on the big map (press M). Positions in tiles.
export const MAP_SPOTS = [
  { x: 3.4, y: 14.6, label: 'POST BOX' },
  { x: 38, y: 26, label: 'BEACH' },
  { x: 50, y: 22.4, label: 'TAXI' },
];

export const CITY_SPAWNS = {
  start: { x: 7.5, y: 13.2, facing: 'down' },
  from_apartment: { x: 7.5, y: 13.0, facing: 'down' },
  from_flowershop: { x: 68.5, y: 13.0, facing: 'down' },
  from_tower: { x: 58, y: 13.0, facing: 'down' },
  from_restaurant: { x: 37, y: 13.0, facing: 'down' },
  from_beach: { x: 38, y: 25, facing: 'down' },
  from_taxi: { x: 50, y: 21.2, facing: 'down' },
  from_cafe: { x: 19.5, y: 13.0, facing: 'down' },
  from_arcade: { x: 48, y: 13.0, facing: 'down' },
  from_club: { x: 25, y: 7.4, facing: 'down' },
};

// Walking into this zone completes "Find the flower shop"
export const CITY_ZONES = [{ id: 'flowershop_front', x: 61, y: 11, w: 14, h: 10 }];

// Decorations. type = texture key; collide = [width, height] of the solid base in pixels.
export const CITY_PROPS = [
  // north sidewalk
  { type: 'planter', x: 4.4, y: 12.9, collide: [24, 8] },
  { type: 'planter', x: 10.6, y: 12.9, collide: [24, 8] },
  { type: 'mailbox', x: 1.4, y: 12.8, collide: [10, 6], talk: 'mailbox' },
  { type: 'cafe_table', x: 16.8, y: 13.1, collide: [26, 8] },
  { type: 'cafe_table', x: 22.3, y: 13.1, collide: [26, 8] },
  { type: 'trashcan', x: 24.6, y: 12.7, collide: [10, 6] },
  { type: 'bike_rack', x: 34.5, y: 12.8, collide: [26, 6] },
  { type: 'hydrant', x: 43.0, y: 12.8, collide: [8, 5] },
  { type: 'potted_palm', x: 45.0, y: 12.8, collide: [10, 6] },
  { type: 'potted_palm', x: 51.0, y: 12.8, collide: [10, 6] },
  { type: 'planter', x: 55.6, y: 12.9, collide: [24, 8] },
  { type: 'planter', x: 60.4, y: 12.9, collide: [24, 8] },
  { type: 'trashcan', x: 62.8, y: 12.7, collide: [10, 6] },
  { type: 'bucket_red', x: 65.2, y: 12.8, collide: [12, 6] },
  { type: 'bucket_yellow', x: 66.3, y: 12.8, collide: [12, 6] },
  { type: 'bucket_pink', x: 70.7, y: 12.8, collide: [12, 6] },
  { type: 'bucket_purple', x: 71.8, y: 12.8, collide: [12, 6] },
  // streetlights
  { type: 'streetlight', x: 2.0, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 12.4, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 25.2, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 31.0, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 43.5, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 53.0, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 63.0, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 74.0, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 10.0, y: 19.4, collide: [6, 4], light: true },
  { type: 'streetlight', x: 26.0, y: 19.4, collide: [6, 4], light: true },
  { type: 'streetlight', x: 42.0, y: 19.4, collide: [6, 4], light: true },
  { type: 'streetlight', x: 58.0, y: 19.4, collide: [6, 4], light: true },
  { type: 'streetlight', x: 72.0, y: 19.4, collide: [6, 4], light: true },
  // south sidewalk palms
  { type: 'palm', x: 4, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 15, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 21, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 36, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 47, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 53, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 63, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 70, y: 19.9, collide: [8, 5] },
  { type: 'hydrant', x: 29.5, y: 19.3, collide: [8, 5] },
  { type: 'trashcan', x: 34.2, y: 19.3, collide: [10, 6] },
  // promenade
  { type: 'bench', x: 12, y: 21.6, collide: [30, 6] },
  { type: 'bench', x: 18, y: 21.6, collide: [30, 6] },
  { type: 'bench', x: 40, y: 21.6, collide: [30, 6] },
  { type: 'bench', x: 56, y: 21.6, collide: [30, 6] },
  { type: 'bush', x: 2.5, y: 21.5, collide: [20, 6] },
  { type: 'bush', x: 24.5, y: 21.8, collide: [20, 6] },
  { type: 'bush', x: 45, y: 21.6, collide: [20, 6] },
  { type: 'bush', x: 74, y: 21.6, collide: [20, 6] },
  { type: 'palm', x: 28, y: 22.6, collide: [8, 5] },
  { type: 'palm', x: 50, y: 22.8, collide: [8, 5] },
  { type: 'palm', x: 1.5, y: 23.5, collide: [8, 5] },
  { type: 'coconut_cart', x: 60, y: 22.9, collide: [30, 8] },
  // greenery (art/plants.js)
  { type: 'blossom_tree', x: 5.8, y: 22.6, collide: [8, 5] },
  { type: 'blossom_tree', x: 42.6, y: 22.7, collide: [8, 5] },
  { type: 'blossom_tree', x: 68.6, y: 22.6, collide: [8, 5] },
  { type: 'leafy_tree', x: 34.6, y: 22.7, collide: [8, 5] },
  { type: 'leafy_tree', x: 63.5, y: 22.6, collide: [8, 5] },
  { type: 'flower_bed', x: 15.2, y: 22.8, collide: [36, 6] },
  { type: 'flower_bed', x: 21.4, y: 22.8, collide: [36, 6] },
  { type: 'flower_bed', x: 52.5, y: 22.8, collide: [36, 6] },
  { type: 'hedge', x: 11, y: 20.4, collide: [30, 6] },
  { type: 'hedge', x: 57.5, y: 20.4, collide: [30, 6] },
  { type: 'vines', x: 15.7, y: 9.2, depth: 60 },
  { type: 'vines', x: 23.3, y: 9.2, depth: 60 },
  { type: 'vines', x: 64.7, y: 9.6, depth: 60 },
  { type: 'vines', x: 2.8, y: 7.6, depth: 60 },
  // beach
  { type: 'towel', x: 13, y: 27.2, depth: -5 },
  { type: 'beach_umbrella', x: 15.5, y: 26.8, collide: [4, 3] },
  { type: 'lounger', x: 20, y: 27.2, collide: [14, 8] },
  { type: 'lounger', x: 22, y: 27.2, collide: [14, 8] },
  { type: 'surfboard', x: 4.5, y: 25.2, collide: [8, 4] },
  { type: 'surfboard', x: 5.5, y: 25.3, collide: [8, 4] },
  { type: 'beachball', x: 27, y: 27.6 },
  { type: 'sandcastle', x: 37, y: 27.8, collide: [24, 6], talk: 'sandcastle' },
  { type: 'lifeguard', x: 47, y: 28.0, collide: [36, 6] },
  { type: 'beach_umbrella', x: 57, y: 26.2, collide: [4, 3] },
  { type: 'towel', x: 58.5, y: 27.3, depth: -5 },
  { type: 'beach_umbrella', x: 70, y: 26.6, collide: [4, 3] },
  // alleys + back
  { type: 'crate', x: 13.5, y: 6.6, collide: [16, 8] },
  // Jash's black Hyryder, parked in the alley left of the apartment
  { type: 'hyryder', x: 1.0, y: 10.8, collide: [28, 10], talk: 'hyryder' },
  { type: 'dumpster', x: 42.9, y: 8, collide: [28, 8] },
  { type: 'trashcan', x: 31, y: 9, collide: [10, 6] },
  { type: 'crate', x: 52.4, y: 9.5, collide: [16, 8] },
  { type: 'bush', x: 74.4, y: 9, collide: [20, 6] },
  { type: 'potted_palm', x: 74.2, y: 12, collide: [10, 6] },
  // the east end: Essel Towers and the office
  { type: 'leafy_tree', x: 74.6, y: 11.2, collide: [8, 5] },
  { type: 'planter', x: 78.2, y: 12.9, collide: [24, 8] },
  { type: 'planter', x: 83.8, y: 12.9, collide: [24, 8] },
  { type: 'bike_rack', x: 86.9, y: 12.8, collide: [26, 6] },
  { type: 'potted_palm', x: 89.0, y: 12.8, collide: [10, 6] },
  { type: 'potted_palm', x: 95.0, y: 12.8, collide: [10, 6] },
  { type: 'blossom_tree', x: 97.2, y: 11.4, collide: [8, 5] },
  { type: 'hedge', x: 86.9, y: 9.0, collide: [30, 6] },
  { type: 'vines', x: 76.8, y: 8.6, depth: 60 },
  { type: 'streetlight', x: 86.0, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 96.5, y: 13.7, collide: [6, 4], light: true },
  { type: 'streetlight', x: 86.0, y: 19.4, collide: [6, 4], light: true },
  { type: 'palm', x: 78, y: 19.9, collide: [8, 5] },
  { type: 'palm', x: 92, y: 19.9, collide: [8, 5] },
  { type: 'bench', x: 82, y: 21.6, collide: [30, 6] },
  { type: 'bench', x: 90, y: 21.6, collide: [30, 6] },
  { type: 'blossom_tree', x: 85.8, y: 22.6, collide: [8, 5] },
  { type: 'flower_bed', x: 94.5, y: 22.8, collide: [36, 6] },
  { type: 'beach_umbrella', x: 84, y: 26.6, collide: [4, 3] },
  { type: 'towel', x: 85.5, y: 27.3, depth: -5 },
  { type: 'surfboard', x: 93.5, y: 25.3, collide: [8, 4] },
  // road works on the side street
  { type: 'barrier', x: 26.9, y: 7.0, collide: [34, 6], talk: 'road_closed' },
  { type: 'barrier', x: 29.1, y: 7.0, collide: [34, 6], talk: 'road_closed' },
  { type: 'cone', x: 26.4, y: 8.3 },
  { type: 'cone', x: 29.6, y: 8.5 },
];

// fence pieces at the back of every alley
export function alleyFences() {
  const out = [];
  for (let x = 0; x < CITY_W; x++) {
    const inBuilding = CITY_BUILDINGS.some((b) => x >= b.x && x < b.x + b.w);
    const inCross = x >= CROSS_STREET.x && x < CROSS_STREET.x + CROSS_STREET.w;
    if (!inBuilding && !inCross) out.push({ type: 'fence', x: x + 0.5, y: 5.0 });
  }
  return out;
}

// People. wander = area (in tiles) they stroll around in.
export const CITY_NPCS = [
  { id: 'tourist', x: 20, y: 13.5, wander: { x: 15, y: 12.6, w: 10, h: 1.2 } },
  { id: 'skater', x: 38, y: 13.4, wander: { x: 33, y: 12.6, w: 10, h: 1.2 }, speed: 45 },
  { id: 'jogger', x: 30, y: 19.6, path: [[3, 19.6], [95, 19.6]], speed: 52 },
  { id: 'grandma', x: 18, y: 22.6, wander: { x: 15, y: 22.2, w: 6, h: 0.8 }, speed: 18 },
  { id: 'vendor', x: 60, y: 24.0, facing: 'down' },
  { id: 'sunbather', x: 13, y: 26.9, facing: 'down' },
];

// the Messi jersey, hidden behind a crate in an alley
export const CITY_JERSEY = { x: 52.9, y: 7.4 };

// Cars: lane y in tiles; dir 1 = east, -1 = west.
export const CITY_CARS = [
  { variant: 'pink', lane: 15.2, dir: -1, x: 20, speed: 62 },
  { variant: 'taxi', lane: 15.2, dir: -1, x: 60, speed: 58 },
  { variant: 'teal', lane: 17.6, dir: 1, x: 10, speed: 66 },
  { variant: 'white', lane: 17.6, dir: 1, x: 44, speed: 60 },
  { variant: 'purple', lane: 15.2, dir: -1, x: 40, speed: 55 },
];
