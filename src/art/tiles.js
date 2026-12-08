// Ground tiles, painted into one big background image per map.
import { makeCanvas, rect, px, shade, seeded, ellipse, addTexture } from './canvas.js';

const T = 16;

// Each painter draws one 16x16 tile at (x, y).
const PAINTERS = {
  // grass
  G(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#5fae6b');
    for (let i = 0; i < 10; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#72c27d' : '#4f9a5c');
    if (r() < 0.25) {
      const fx = x + 2 + Math.floor(r() * 12);
      const fy = y + 2 + Math.floor(r() * 12);
      px(ctx, fx, fy, r() < 0.5 ? '#ff9ccb' : '#fff4b0');
    }
  },
  // sidewalk (pastel tiles)
  S(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#f3d6cb');
    rect(ctx, x, y + 7, T, 1, '#dcb7ab');
    rect(ctx, x + 7, y, 1, 7, '#dcb7ab');
    rect(ctx, x + 15, y + 8, 1, 8, '#dcb7ab');
    rect(ctx, x, y, T, 1, '#f9e4dc');
    for (let i = 0; i < 3; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), '#e6c4b8');
  },
  // sidewalk with curb along the bottom
  C(ctx, x, y, r) {
    PAINTERS.S(ctx, x, y, r);
    rect(ctx, x, y + 12, T, 2, '#fff4ea');
    rect(ctx, x, y + 14, T, 2, '#b89a90');
  },
  // sidewalk with curb along the top
  K(ctx, x, y, r) {
    PAINTERS.S(ctx, x, y, r);
    rect(ctx, x, y, T, 2, '#5a5468');
    rect(ctx, x, y + 2, T, 2, '#fff4ea');
  },
  // road
  R(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#4d4660');
    for (let i = 0; i < 7; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#585070' : '#433c55');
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
  // alley cobblestones
  A(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#8a7d96');
    for (let j = 0; j < 4; j++) {
      for (let i = 0; i < 2; i++) {
        const ox = x + i * 8 + (j % 2) * 4;
        rect(ctx, ox, y + j * 4, 7, 3, r() < 0.5 ? '#978aa3' : '#9d90aa');
      }
    }
  },
  // plaza tiles
  P(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#f7e3c8');
    rect(ctx, x, y, T, 1, '#e4c9a8');
    rect(ctx, x, y, 1, T, '#e4c9a8');
    if (((x + y) / T) % 2 === 0) rect(ctx, x + 6, y + 6, 4, 4, '#9fe6f0');
  },
  // sand
  Y(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#f6dca4');
    for (let i = 0; i < 8; i++) px(ctx, x + Math.floor(r() * T), y + Math.floor(r() * T), r() < 0.5 ? '#ecd096' : '#fde9bd');
    if (r() < 0.06) {
      px(ctx, x + 5, y + 7, '#ffb3c6');
      px(ctx, x + 6, y + 7, '#ffd1dc');
    }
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
  // boardwalk
  B(ctx, x, y, r) {
    rect(ctx, x, y, T, T, '#c4925e');
    for (let j = 0; j < 4; j++) rect(ctx, x, y + j * 4 + 3, T, 1, '#9c6a3e');
    if (r() < 0.5) px(ctx, x + 3, y + 1, '#7a5238');
    if (r() < 0.5) px(ctx, x + 12, y + 9, '#7a5238');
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
