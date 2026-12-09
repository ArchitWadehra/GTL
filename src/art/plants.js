// Lush plants for the city: blossom trees, leafy trees, flower beds,
// hedges and bougainvillea vines for building walls. Soft, layered
// canopies (dark -> mid -> light -> petals) for a richer look.
import { makeCanvas, rect, px, ellipse, outlineRegion, addTexture, seeded, shade } from './canvas.js';

const O = '#1a1020';

function sprite(scene, key, w, h, draw, { outline = true } = {}) {
  const { c, ctx } = makeCanvas(w, h);
  draw({ ctx, R: (x, y, ww, hh, col) => rect(ctx, x, y, ww, hh, col), P: (x, y, col) => px(ctx, x, y, col), E: (x, y, rx, ry, col) => ellipse(ctx, x, y, rx, ry, col) });
  if (outline) outlineRegion(ctx, 0, 0, w, h, O);
  addTexture(scene, key, c);
}

// A fluffy canopy: blobs in three tones, lit from the top-left.
function canopy(ctx, cx, cy, rx, ry, tones, seed, blobs = 22) {
  const r = seeded(seed);
  const [dark, mid, light, hi] = tones;
  const pts = [];
  for (let i = 0; i < blobs; i++) {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r());
    pts.push([cx + Math.cos(a) * d * rx, cy + Math.sin(a) * d * ry, 4 + Math.floor(r() * 5)]);
  }
  pts.forEach(([x, y, s]) => ellipse(ctx, x, y + 2, s, s - 1, dark));
  pts.forEach(([x, y, s]) => ellipse(ctx, x - 1, y, s - 1, s - 2, mid));
  pts.forEach(([x, y, s]) => { if (x < cx + rx * 0.3 && y < cy + ry * 0.2) ellipse(ctx, x - 2, y - 2, Math.max(1, s - 3), Math.max(1, s - 4), light); });
  for (let i = 0; i < blobs; i++) {
    const [x, y] = pts[i];
    if (y < cy) { px(ctx, Math.round(x - 3), Math.round(y - 3), hi); px(ctx, Math.round(x - 2), Math.round(y - 4), hi); }
  }
}

function trunk(R, P, x, top, bottom, col = '#7a5238') {
  for (let y = top; y < bottom; y++) {
    const w = y > bottom - 5 ? 6 : 4;
    R(x - w / 2, y, w, 1, col);
    P(x - w / 2, y, shade(col, 0.2));
    P(x + w / 2 - 1, y, shade(col, -0.3));
  }
  R(x - 5, bottom - 2, 2, 2, col);
  R(x + 3, bottom - 2, 2, 2, col);
}

export function generatePlants(scene) {
  // pink blossom tree (like a cherry / bougainvillea tree)
  sprite(scene, 'blossom_tree', 56, 64, ({ ctx, R, P }) => {
    trunk(R, P, 28, 34, 63, '#6e4030');
    R(22, 38, 6, 2, '#6e4030'); R(30, 42, 7, 2, '#6e4030'); // branches
    canopy(ctx, 28, 24, 22, 16, ['#c2477a', '#ec7aa8', '#ffb3cf', '#fff0f6'], 3, 26);
    const r = seeded(9);
    for (let i = 0; i < 30; i++) px(ctx, 6 + Math.floor(r() * 44), 8 + Math.floor(r() * 32), r() < 0.5 ? '#ffffff' : '#ffd6e6');
  });
  // fallen petals under the blossom tree (ground decal)
  sprite(scene, 'petals', 48, 14, ({ P }) => {
    const r = seeded(4);
    for (let i = 0; i < 40; i++) {
      const x = Math.floor(r() * 48);
      const y = Math.floor(7 + (r() - 0.5) * 12 * Math.sqrt(1 - Math.pow((x - 24) / 24, 2)));
      P(x, y, r() < 0.5 ? '#ffb3cf' : '#ec7aa8');
    }
  }, { outline: false });
  // round leafy tree
  sprite(scene, 'leafy_tree', 52, 60, ({ ctx, R, P }) => {
    trunk(R, P, 26, 34, 59, '#7a5238');
    canopy(ctx, 26, 22, 20, 15, ['#2f7d45', '#45a85a', '#6fd07e', '#c8f5b0'], 11, 24);
    const r = seeded(12);
    for (let i = 0; i < 6; i++) { const x = 10 + Math.floor(r() * 32); const y = 12 + Math.floor(r() * 18); P(x, y, '#ff7a5a'); P(x + 1, y, '#ffb36b'); } // little fruit
  });
  // flower bed with a wooden edge
  sprite(scene, 'flower_bed', 40, 18, ({ ctx, R, P, E }) => {
    E(20, 11, 19, 6, '#6a4a32');
    E(20, 10, 18, 5, '#4f3a28');
    canopy(ctx, 20, 7, 16, 4, ['#2f7d45', '#45a85a', '#6fd07e', '#c8f5b0'], 21, 12);
    const r = seeded(22);
    const cols = ['#ff7eb6', '#ffe07a', '#ffffff', '#c9a6f5', '#ff8a5c'];
    for (let i = 0; i < 16; i++) {
      const x = 5 + Math.floor(r() * 30);
      const y = 3 + Math.floor(r() * 8);
      const c = cols[i % cols.length];
      P(x, y, c); P(x + 1, y, c); P(x, y + 1, c); P(x + 1, y + 1, shade(c, -0.2));
    }
  });
  // trimmed hedge
  sprite(scene, 'hedge', 32, 18, ({ ctx, R }) => {
    R(1, 6, 30, 11, '#2f7d45');
    canopy(ctx, 16, 8, 14, 5, ['#2f7d45', '#45a85a', '#6fd07e', '#c8f5b0'], 31, 16);
    R(1, 15, 30, 2, '#24593a');
  });
  // bougainvillea hanging down a wall (place with wall: true)
  sprite(scene, 'vines', 30, 40, ({ ctx, P }) => {
    canopy(ctx, 15, 8, 14, 6, ['#2f7d45', '#45a85a', '#6fd07e', '#c8f5b0'], 41, 12);
    const r = seeded(42);
    for (let s = 0; s < 6; s++) {
      let x = 3 + s * 5;
      const len = 14 + Math.floor(r() * 22);
      for (let y = 8; y < len; y++) {
        if (r() < 0.25) x += r() < 0.5 ? -1 : 1;
        P(x, y, '#3f8a4f');
        if (y % 3 === 0) { P(x - 1, y, '#ec7aa8'); P(x + 1, y + 1, '#ff9cc6'); }
      }
    }
    for (let i = 0; i < 18; i++) { const x = 2 + Math.floor(r() * 26); const y = 2 + Math.floor(r() * 10); P(x, y, '#ec7aa8'); P(x + 1, y, '#ffb3cf'); }
  });
  // a soft round shadow used under trees
  const { c, ctx } = makeCanvas(48, 14);
  ellipse(ctx, 24, 7, 22, 6, 'rgba(20,10,40,0.28)');
  ellipse(ctx, 24, 7, 16, 4, 'rgba(20,10,40,0.12)');
  addTexture(scene, 'tree_shadow', c);
}
