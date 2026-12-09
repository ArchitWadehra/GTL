import { makeCanvas, rect, addTexture } from '../art/canvas.js';
import { CITY_W, CITY_H, CITY_BUILDINGS, buildCityGrid } from '../data/maps/city.js';
import { BUILDING_STYLES } from '../art/buildings.js';
import { TILE } from '../config.js';

// Colours for each ground letter of the city grid (see art/tiles.js)
const GROUND = {
  X: '#2a1840', S: '#f3d6cb', C: '#f3d6cb', K: '#f3d6cb', P: '#f3d6cb',
  R: '#4d4660', D: '#4d4660', E: '#4d4660', Z: '#8a8298', z: '#8a8298',
  G: '#5fae6b', A: '#9c8a9e', Y: '#f2d49b', F: '#cfe8f0', W: '#3aa6c4', B: '#c98d5e',
};

// Draws the city as a small picture, `k` pixels per tile.
export function makeCityMapTexture(scene, key, k) {
  if (scene.textures.exists(key)) return key;
  const grid = buildCityGrid();
  const { c, ctx } = makeCanvas(CITY_W * k, CITY_H * k);
  grid.forEach((row, y) => [...row].forEach((ch, x) => rect(ctx, x * k, y * k, k, k, GROUND[ch] || '#120b1c')));
  CITY_BUILDINGS.forEach((b) => {
    const st = BUILDING_STYLES[b.style];
    const top = 12 - b.h;
    const col = (st && (st.wall || st.base)) || '#ff7eb6';
    rect(ctx, b.x * k, Math.max(4, top) * k, b.w * k, (12 - Math.max(4, top)) * k, col);
    rect(ctx, b.x * k, 11 * k, b.w * k, k, '#1a1020');
  });
  addTexture(scene, key, c);
  return key;
}

// Which city building a scene is inside of (for the "you are here" dot)
export function buildingForScene(key) {
  return CITY_BUILDINGS.find((b) => b.target === key || (b.inside || []).includes(key)) || null;
}

// Where the player is on the city map, in tiles. null = not in the city at all.
export function playerTilePos(world) {
  if (!world || !world.player) return null;
  if (world.scene.key === 'City') return { x: world.player.x / TILE, y: world.player.y / TILE };
  const b = buildingForScene(world.scene.key);
  if (b) return { x: b.x + b.w / 2, y: 12.3, inside: b.name };
  return null;
}

// Small map in the bottom-left corner of the HUD.
export default class Minimap {
  constructor(scene) {
    this.scene = scene;
    const k = 3;
    this.k = k;
    const key = makeCityMapTexture(scene, 'minimap_city', k);
    const W = CITY_W * k;
    const H = CITY_H * k;
    this.c = scene.add.container(14, scene.scale.height - H - 34).setDepth(45);
    const frame = scene.add.graphics();
    frame.fillStyle(0x000000, 0.4);
    frame.fillRect(2, 4, W + 8, H + 26);
    frame.fillStyle(0x1b1030, 0.95);
    frame.fillRect(-4, -4, W + 8, H + 26);
    frame.lineStyle(2, 0x5ce1e6, 1);
    frame.strokeRect(-4, -4, W + 8, H + 26);
    this.map = scene.add.image(0, 0, key).setOrigin(0).setAlpha(0.92);
    this.goal = scene.add.image(0, 0, 'marker').setScale(1).setOrigin(0.5, 1).setVisible(false);
    this.dot = scene.add.rectangle(0, 0, 5, 5, 0xffe07a).setStrokeStyle(1, 0x1a1020);
    this.label = scene.add.text(0, H + 5, '', { fontFamily: '"Press Start 2P"', fontSize: '8px', color: '#c8b4f0' });
    this.c.add([frame, this.map, this.goal, this.dot, this.label]);
    this.W = W;
    this.H = H;
  }

  update(world, objective) {
    const pos = playerTilePos(world);
    if (!pos || pos.inside) { // hidden inside buildings
      this.c.setVisible(false);
      return;
    }
    this.c.setVisible(true);
    const k = this.k;
    const blink = Math.sin(this.scene.time.now / 160) > -0.3;
    this.dot.setPosition(pos.x * k, pos.y * k).setVisible(blink);
    this.label.setText(pos.inside ? `IN: ${pos.inside.toUpperCase()}` : 'M  BIG MAP');
    const m = objective && objective.marker;
    let goal = null;
    if (m && m.scene === 'City') goal = { x: m.x, y: m.y };
    else if (m && m.scene) {
      const b = buildingForScene(m.scene);
      if (b) goal = { x: b.x + b.w / 2, y: 12 };
    }
    if (goal) this.goal.setPosition(goal.x * k, goal.y * k).setVisible(true);
    else this.goal.setVisible(false);
  }
}
