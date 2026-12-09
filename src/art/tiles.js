// Ground tiles, painted into one big background image per map.
import { makeCanvas, rect, px, shade, seeded, ellipse, addTexture } from './canvas.js';

const T = 16;

// Each painter draws one 16x16 tile at (x, y).
const PAINTERS = {
  // grass: two-tone base, blade tufts, little flower clumps
  G(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#5aa866');
    for (let i = 0; i < 6; i++) ellipse(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), 2 + Math.floor(r() * 2), 1, r() < 0.5 ? '#63b46f' : '#529d5e');
    for (let i = 0; i < 7; i++) {
      const bx = x + Math.floor(r() * 15);
      const by = y + 2 + Math.floor(r() * 13);
      px(ctx, bx, by, '#3f8a4f');
      px(ctx, bx, by - 1, '#7cc985');
      if (r() < 0.5) px(ctx, bx + 1, by - 1, '#4f9a5c');
    }
    if (r() < 0.35) {
      const fx = x + 3 + Math.floor(r() * 10);
      const fy = y + 3 + Math.floor(r() * 10);
      const col = ['#ff9ccb', '#fff4b0', '#ffffff', '#c9a6f5', '#ffb36b'][Math.floor(r() * 5)];
      [[0, 0], [2, 1], [1, 2], [-1, 2]].forEach(([dx, dy]) => { px(ctx, fx + dx, fy + dy, col); px(ctx, fx + dx, fy + dy + 1, '#3f8a4f'); });
      px(ctx, fx + 1, fy + 1, '#ffe07a');
    }
  },
  // sidewalk: pastel pavers with a little colour variation, highlights and seams
  S(ctx, x, y, r) {
    const base = ['#f3d6cb', '#f1d1c5', '#f5dbd0', '#efcdc1'][Math.floor(r() * 4)];
    rect(ctx, x, y, T, T, '#d9b4a7');
    const off = ((y / T) % 2) * 4;
    [[0, 0, 8], [8, 0, 8], [0, 8, 8], [8, 8, 8]].forEach(([dx, dy, w], i) => {
      const sx = x + ((dx + (dy ? off : 0)) % 16);
      const c = i % 2 ? base : shade(base, -0.03);
      rect(ctx, sx, y + dy, Math.min(w - 1, x + T - sx), 7, c);
      if (sx + w - 1 > x + T) rect(ctx, x, y + dy, sx + w - 1 - x - T, 7, c);
      rect(ctx, sx, y + dy, Math.min(w - 1, x + T - sx), 1, shade(base, 0.25));
    });
    if (r() < 0.12) { px(ctx, x + 3 + Math.floor(r() * 10), y + 7, '#7cb070'); px(ctx, x + 4 + Math.floor(r() * 9), y + 15, '#8cc080'); } // moss in seams
    if (r() < 0.06) { px(ctx, x + 5, y + 3, '#c9a598'); px(ctx, x + 6, y + 4, '#c9a598'); px(ctx, x + 7, y + 4, '#c9a598'); } // crack
  },
  // sidewalk with curb along the bottom
  C(ctx, x, y, r) {
    PAINTERS.S(ctx, x, y, r);
    rect(ctx, x, y + 12, T, 2, '#fff4ea');
    rect(ctx, x, y + 12, T, 1, '#ffffff');
    rect(ctx, x, y + 14, T, 2, '#a8887e');
    rect(ctx, x, y + 15, T, 1, '#8a6e66');
  },
  // sidewalk with curb along the top
  K(ctx, x, y, r) {
    PAINTERS.S(ctx, x, y, r);
    rect(ctx, x, y, T, 2, '#4a4458');
    rect(ctx, x, y + 2, T, 2, '#fff4ea');
    rect(ctx, x, y + 4, T, 1, '#e2c2b6');
  },
  // road: asphalt grain, darker patches, tiny glints
  R(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#4d4660');
    if (r() < 0.2) ellipse(ctx, x + 4 + Math.floor(r() * 8), y + 4 + Math.floor(r() * 8), 3 + Math.floor(r() * 3), 2, '#48415a');
    for (let i = 0; i < 12; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#585070' : '#433c55');
    if (r() < 0.3) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), '#6e6688');
  },
  // road with dashed centre line on top edge
  D(ctx, x, y, r) {
    PAINTERS.R(ctx, x, y, r);
    if ((x / T) % 2 === 0) rect(ctx, x + 2, y - 1, 12, 2, '#ffd66b');
  },
  // road with dashed vertical line on left edge
  E(ctx, x, y, r) {
    PAINTERS.R(ctx, x, y, r);
    if ((y / T) % 2 === 0) rect(ctx, x - 1, y + 2, 2, 12, '#ffd66b');
  },
  // crosswalk (stripes run vertically, crossing the main road)
  Z(ctx, x, y, r) {
    PAINTERS.R(ctx, x, y, r);
    rect(ctx, x + 2, y + 1, 12, 3, '#f4efe8');
    rect(ctx, x + 2, y + 9, 12, 3, '#f4efe8');
  },
  // crosswalk across the side street
  z(ctx, x, y, r) {
    PAINTERS.R(ctx, x, y, r);
    rect(ctx, x + 1, y + 2, 3, 12, '#f4efe8');
    rect(ctx, x + 9, y + 2, 3, 12, '#f4efe8');
  },
  // alley cobblestones with moss between the stones
  A(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#6e6280');
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 3; i++) {
        const ox = x + i * 6 + (j % 2) * 3 - 3;
        const c = ['#978aa3', '#8f829c', '#a094ac'][Math.floor(r() * 3)];
        const x0 = Math.max(x, ox);
        const w = Math.min(ox + 5, x + T) - x0;
        if (w > 0) { rect(ctx, x0, y + j * 4, w, 3, c); rect(ctx, x0, y + j * 4, w, 1, shade(c, 0.15)); }
      }
    }
    if (r() < 0.3) px(ctx, x + Math.floor(r() * T), y + 3 + 4 * Math.floor(r() * 3), '#6aa070');
  },
  // plaza tiles
  P(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#f7e3c8');
    rect(ctx, x, y, T, 1, '#e4c9a8');
    rect(ctx, x, y, 1, T, '#e4c9a8');
    if (((x + y) / T) % 2 === 0) rect(ctx, x + 6, y + 6, 4, 4, '#9fe6f0');
  },
  // sand: wind ripples, shells, pebbles
  Y(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#f6dca4');
    for (let j = 0; j < 3; j++) {
      const ry = y + 3 + j * 5 + Math.floor(r() * 2);
      for (let i = 0; i < T; i++) if (Math.sin((x + i) / 2.6 + j) > 0.2) px(ctx, x + i, ry + Math.round(Math.sin((x + i) / 4)), '#ebcd8f');
    }
    for (let i = 0; i < 5; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#fde9bd' : '#e2c286');
    if (r() < 0.07) { px(ctx, x + 5, y + 7, '#ffb3c6'); px(ctx, x + 6, y + 7, '#ffd1dc'); px(ctx, x + 5, y + 6, '#fff0f4'); }
    if (r() < 0.05) { px(ctx, x + 10, y + 11, '#b8a080'); px(ctx, x + 11, y + 11, '#a08868'); }
  },
  // wet sand + foam line (shoreline)
  F(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#e8c98e');
    rect(ctx, x, y + 9, T, 7, '#58c4d6');
    for (let i = 0; i < T; i++) {
      const h = 2 + Math.round(Math.sin((x + i) / 3) * 1.5);
      rect(ctx, x + i, y + 8 - h + 2, 1, h, '#ffffff');
    }
  },
  // water
  W(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#3aa6c4');
  },
  // boardwalk: planks with grain and nails
  B(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#c4925e');
    for (let j = 0; j < 4; j++) {
      const c = ['#c4925e', '#bc8a56', '#cc9a66'][Math.floor(r() * 3)];
      rect(ctx, x, y + j * 4, T, 3, c);
      rect(ctx, x, y + j * 4 + 3, T, 1, '#8a5a32');
      rect(ctx, x + 1 + Math.floor(r() * 8), y + j * 4 + 1, 4 + Math.floor(r() * 4), 1, shade(c, -0.08));
      px(ctx, x + 2, y + j * 4 + 1, '#6a4a2a');
      px(ctx, x + 13, y + j * 4 + 1, '#6a4a2a');
    }
  },
  // ----- interiors -----
  w(ctx, x, y, r) {
    // wooden floor
    rect(ctx, x, y, T, T, '#c98d5e');
    rect(ctx, x, y + 7, T, 1, '#a8703f');
    rect(ctx, x, y + 15, T, 1, '#a8703f');
    const off = ((y / T) % 2) * 6;
    rect(ctx, x + ((4 + off) % 16), y, 1, 7, '#a8703f');
    rect(ctx, x + ((12 + off) % 16), y + 8, 1, 7, '#a8703f');
    if (r() < 0.4) rect(ctx, x + 2, y + 3, 3, 1, '#d9a070');
  },
  t(ctx, x, y) {
    // checkered shop floor
    const a = ((x + y) / 8) % 2 === 0;
    rect(ctx, x, y, 8, 8, a ? '#fff4ea' : '#9fd8c4');
    rect(ctx, x + 8, y, 8, 8, a ? '#9fd8c4' : '#fff4ea');
    rect(ctx, x, y + 8, 8, 8, a ? '#9fd8c4' : '#fff4ea');
    rect(ctx, x + 8, y + 8, 8, 8, a ? '#fff4ea' : '#9fd8c4');
  },
  k(ctx, x, y) {
    // kitchen tiles
    rect(ctx, x, y, T, T, '#f2f0f7');
    rect(ctx, x, y, T, 1, '#d4d0e0');
    rect(ctx, x, y, 1, T, '#d4d0e0');
    rect(ctx, x + 8, y + 8, 8, 8, '#e6e2f0');
  },
  // apartment walls: 1 = top (crown), 2 = wallpaper, 3 = bottom (skirting)
  1(ctx, x, y) {
    rect(ctx, x, y, T, T, '#3a2850');
    rect(ctx, x, y + 12, T, 4, '#fff4ea');
    rect(ctx, x, y + 15, T, 1, '#e0d0c4');
  },
  2(ctx, x, y) {
    rect(ctx, x, y, T, T, '#ffcfdc');
    rect(ctx, x + 3, y, 2, T, '#ffbfd0');
    rect(ctx, x + 11, y, 2, T, '#ffbfd0');
    px(ctx, x + 8, y + 5, '#ff9ccb');
    px(ctx, x + 8, y + 12, '#ff9ccb');
  },
  3(ctx, x, y) {
    PAINTERS[2](ctx, x, y);
    rect(ctx, x, y + 10, T, 5, '#fff4ea');
    rect(ctx, x, y + 15, T, 1, '#a88a9a');
  },
  // flower shop walls
  4(ctx, x, y) {
    rect(ctx, x, y, T, T, '#2a4a3a');
    rect(ctx, x, y + 12, T, 4, '#fff4ea');
  },
  5(ctx, x, y) {
    rect(ctx, x, y, T, T, '#bfe6c8');
    for (let i = 0; i < 4; i++) {
      px(ctx, x + 3 + i * 4, y + 4 + (i % 2) * 6, '#8fcf9f');
      px(ctx, x + 4 + i * 4, y + 5 + (i % 2) * 6, '#8fcf9f');
    }
  },
  6(ctx, x, y) {
    PAINTERS[5](ctx, x, y);
    rect(ctx, x, y + 8, T, 7, '#fff4ea');
    for (let i = 0; i < T; i += 4) rect(ctx, x + i, y + 8, 1, 7, '#e0d6c8');
    rect(ctx, x, y + 15, T, 1, '#8aa894');
  },
  // marble lobby floor
  m(ctx, x, y, r) {
    const a = ((x + y) / T) % 2 === 0;
    rect(ctx, x, y, T, T, a ? '#f4eef6' : '#e2d8ea');
    rect(ctx, x, y, T, 1, '#cfc2dc');
    rect(ctx, x, y, 1, T, '#cfc2dc');
    if (r() < 0.5) rect(ctx, x + 3 + Math.floor(r() * 8), y + 4 + Math.floor(r() * 8), 4, 1, a ? '#e2d8ea' : '#d4c8e0');
  },
  // tower walls: 7 = top, 8 = panels, 9 = bottom with gold trim
  7(ctx, x, y) {
    rect(ctx, x, y, T, T, '#1d2140');
    rect(ctx, x, y + 13, T, 3, '#d9b45a');
  },
  8(ctx, x, y) {
    rect(ctx, x, y, T, T, '#2d3566');
    rect(ctx, x + 7, y, 2, T, '#252c58');
    px(ctx, x + 3, y + 4, '#5ce1e6');
  },
  9(ctx, x, y) {
    PAINTERS[8](ctx, x, y);
    rect(ctx, x, y + 9, T, 6, '#1d2140');
    rect(ctx, x, y + 9, T, 1, '#d9b45a');
    rect(ctx, x, y + 15, T, 1, '#111428');
  },
  // ----- trip places (Mission 007) -----
  // snow
  n(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#eef2fb');
    for (let i = 0; i < 7; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#d6deef' : '#ffffff');
    if (r() < 0.1) rect(ctx, x + 4, y + 9, 3, 1, '#c8d2e6');
  },
  // dirt path / river bank
  d(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#c9a57a');
    for (let i = 0; i < 8; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#b08c62' : '#dcbf96');
    if (r() < 0.2) rect(ctx, x + 6, y + 6, 2, 2, '#9c8a7e');
  },
  // wedding carpet (maroon with gold dots)
  v(ctx, x, y) {
    rect(ctx, x, y, T, T, '#8a1f3a');
    rect(ctx, x, y, T, 1, '#a8304e');
    px(ctx, x + 4, y + 4, '#ffc94a');
    px(ctx, x + 12, y + 12, '#ffc94a');
    px(ctx, x + 12, y + 4, '#d9465f');
    px(ctx, x + 4, y + 12, '#d9465f');
  },
  // ferry deck (painted steel planks)
  f(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#dfe6ee');
    rect(ctx, x, y + 7, T, 1, '#b8c4d2');
    rect(ctx, x, y + 15, T, 1, '#b8c4d2');
    px(ctx, x + 1, y + 2, '#9aa8b8');
    px(ctx, x + 14, y + 10, '#9aa8b8');
    if (r() < 0.1) px(ctx, x + 8, y + 4, '#f2b84a');
  },
  // concert floor (dark, confetti)
  h(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#2a1838');
    const cols = ['#ff3d8b', '#5ce1e6', '#ffe07a', '#7cf2a5'];
    for (let i = 0; i < 3; i++) if (r() < 0.6) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), cols[Math.floor(r() * 4)]);
  },
  // darker mountain grass
  g(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#4f9a5c');
    for (let i = 0; i < 9; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#5fae6b' : '#3f7e4a');
  },
  // mountain lake
  L(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#3a7ea8');
    if (r() < 0.5) rect(ctx, x + Math.floor(r() * 10), y + Math.floor(r() * T), 5, 1, '#6aa8cc');
  },
  // emerald sea
  e(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#1fb3a0');
    if (r() < 0.6) rect(ctx, x + Math.floor(r() * 10), y + Math.floor(r() * T), 4, 1, '#7fe6d0');
    if (r() < 0.3) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), '#2a8fd0');
  },
  // ----- Social Cafe: dark, neon orange, indie -----
  // dark stained floorboards with a warm orange sheen
  o(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#2a1a22');
    rect(ctx, x, y + 7, T, 1, '#1c1018');
    rect(ctx, x, y + 15, T, 1, '#1c1018');
    rect(ctx, x + ((y / T) % 2 ? 5 : 11), y, 1, 7, '#1c1018');
    rect(ctx, x + ((y / T) % 2 ? 11 : 3), y + 8, 1, 7, '#1c1018');
    if (r() < 0.35) rect(ctx, x + 2 + Math.floor(r() * 9), y + 2 + 8 * Math.floor(r() * 2), 4, 1, '#3e2630');
    if (r() < 0.08) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), '#ff9a3d');
  },
  // wall top: exposed dark brick
  u(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#2e1a26');
    for (let row = 0; row < 4; row++) {
      const off = row % 2 ? 4 : 0;
      for (let bx = -off; bx < T; bx += 8) rect(ctx, x + Math.max(0, bx) + 1, y + row * 4 + 1, Math.min(6, T - Math.max(0, bx) - 1), 2, r() < 0.5 ? '#3c2230' : '#46283a');
    }
  },
  // wall middle: brick with a warm orange wash
  q(ctx, x, y, r) {
    PAINTERS.u(ctx, x, y, r);
    rect(ctx, x, y + 12, T, 4, 'rgba(255,120,40,0.18)');
  },
  // wall bottom: wood panelling with an orange neon strip
  Q(ctx, x, y) {
    rect(ctx, x, y, T, T, '#3a2228');
    rect(ctx, x, y + 2, T, 1, '#ff9a3d');
    rect(ctx, x, y + 3, T, 1, '#b8541f');
    for (let i = 2; i < T; i += 5) rect(ctx, x + i, y + 5, 1, 10, '#2a161c');
    rect(ctx, x, y + 15, T, 1, '#160c12');
  },
  // dark void
  '.'(ctx, x, y) {
    rect(ctx, x, y, T, T, '#120b1c');
  },
};

// Synthwave sunset sky with sun and distant skyline (for 'X' tiles).
function paintSky(width, height, horizon, sunX) {
  const { c, ctx } = makeCanvas(width, height);
  const bands = ['#2a1748', '#3d1d5e', '#5a2370', '#7d2a7e', '#a8327f', '#d4447f', '#f2607a', '#ff8270', '#ffa262', '#ffc35c'];
  for (let y = 0; y < height; y++) {
    const t = Math.min(0.999, y / horizon);
    rect(ctx, 0, y, width, 1, y >= horizon ? '#35184a' : bands[Math.floor(t * bands.length)]);
  }
  // stars
  const r = seeded(7);
  for (let i = 0; i < 40; i++) px(ctx, Math.floor(r() * width), Math.floor(r() * horizon * 0.35), '#ffe9ff');
  // sun with stripes
  const sr = 26;
  for (let y = -sr; y <= 0; y++) {
    const w = Math.round(Math.sqrt(sr * sr - y * y));
    const gy = horizon + y - 2;
    const stripe = y > -14 && (y + 30) % 4 < 1 + Math.floor((y + 14) / 5);
    if (!stripe) {
      const col = y < -18 ? '#fff3a8' : y < -9 ? '#ffd76b' : '#ffa24a';
      rect(ctx, sunX - w, gy, w * 2, 1, col);
    }
  }
  // distant skyline silhouettes
  let x = 0;
  while (x < width) {
    const bw = 10 + Math.floor(r() * 22);
    const bh = 6 + Math.floor(r() * 22);
    const col = r() < 0.5 ? '#4a2260' : '#3d1d55';
    rect(ctx, x, horizon - bh, bw, bh, col);
    if (r() < 0.3) rect(ctx, x + Math.floor(bw / 2), horizon - bh - 5, 1, 5, col);
    for (let wy = horizon - bh + 3; wy < horizon - 2; wy += 4) {
      for (let wx = x + 2; wx < x + bw - 2; wx += 4) if (r() < 0.25) px(ctx, wx, wy, '#ffb35c');
    }
    x += bw + Math.floor(r() * 4);
  }
  // palm silhouettes
  for (let p = 0; p < 9; p++) {
    const px0 = 20 + Math.floor(r() * (width - 40));
    const h = 16 + Math.floor(r() * 10);
    for (let i = 0; i < h; i++) rect(ctx, px0 + Math.round(i / 8), horizon - i, 2, 1, '#2a1238');
    const tx = px0 + Math.round(h / 8);
    const ty = horizon - h;
    for (let a = 0; a < 6; a++) {
      const ang = Math.PI + (a / 5) * Math.PI;
      for (let t = 0; t < 8; t++) px(ctx, Math.round(tx + Math.cos(ang) * t), Math.round(ty + Math.sin(ang) * t * 0.5 + (t * t) / 14), '#2a1238');
    }
  }
  return c;
}

// Paints a full map image from a grid of characters.
export function paintGround(scene, key, grid, { seed = 1, horizon = 64, sunX = 0 } = {}) {
  const rows = grid.length;
  const cols = grid[0].length;
  const { c, ctx } = makeCanvas(cols * T, rows * T);
  const r = seeded(seed);
  let sky = null;
  let skyRows = 0;
  grid.forEach((row, i) => {
    if (row.includes('X')) skyRows = i + 1;
  });
  for (let ty = 0; ty < rows; ty++) {
    for (let tx = 0; tx < cols; tx++) {
      const ch = grid[ty][tx];
      if (ch === 'X') {
        if (!sky) sky = paintSky(cols * T, Math.max(horizon + 2, skyRows * T), horizon, sunX);
        ctx.drawImage(sky, tx * T, ty * T, T, T, tx * T, ty * T, T, T);
        continue;
      }
      const painter = PAINTERS[ch] || PAINTERS['.'];
      painter(ctx, tx * T, ty * T, r);
    }
  }
  // grass edges: blades spill over onto the next tile, with a soft shadow
  const er = seeded(seed + 5);
  for (let ty = 0; ty < rows; ty++) {
    for (let tx = 0; tx < cols; tx++) {
      if (grid[ty][tx] !== 'G') continue;
      const x = tx * T;
      const y = ty * T;
      if (ty + 1 < rows && grid[ty + 1][tx] !== 'G' && grid[ty + 1][tx] !== 'X') {
        rect(ctx, x, y + T, T, 1, 'rgba(40,60,40,0.35)');
        for (let i = 0; i < T; i += 2) if (er() < 0.6) { px(ctx, x + i, y + T, '#4f9a5c'); if (er() < 0.4) px(ctx, x + i, y + T + 1, '#3f8a4f'); }
      }
      if (ty > 0 && grid[ty - 1][tx] !== 'G' && grid[ty - 1][tx] !== 'X') {
        rect(ctx, x, y, T, 1, '#7cc985');
        for (let i = 1; i < T; i += 2) if (er() < 0.6) px(ctx, x + i, y - 1, '#63b46f');
      }
    }
  }
  addTexture(scene, key, c);
  return c;
}

// Animated ocean texture (scrolled as a TileSprite).
export function makeWaterTexture(scene) {
  const { c, ctx } = makeCanvas(64, 32);
  rect(ctx, 0, 0, 64, 32, '#3aa6c4');
  const r = seeded(99);
  for (let i = 0; i < 18; i++) {
    const x = Math.floor(r() * 60);
    const y = Math.floor(r() * 30);
    const col = r() < 0.6 ? '#5ec4dc' : r() < 0.5 ? '#ff9ccb' : '#ffc46b';
    rect(ctx, x, y, 3 + Math.floor(r() * 4), 1, col);
  }
  for (let x = 0; x < 64; x += 16) {
    rect(ctx, x + 2, 8, 6, 1, '#7fd8ea');
    rect(ctx, x + 10, 24, 5, 1, '#7fd8ea');
  }
  addTexture(scene, 'water', c);
  // sunset reflection strip
  const s = makeCanvas(32, 32);
  for (let y = 0; y < 32; y += 2) {
    const w = 6 + Math.floor(r() * 18);
    rect(s.ctx, 16 - w / 2, y, w, 1, y % 4 === 0 ? '#ffd76b' : '#ff9e6b');
  }
  addTexture(scene, 'water_reflection', s.c);
}

export { shade, ellipse };
