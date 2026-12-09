// Procedural art-deco building facades.
import { makeCanvas, rect, px, shade, outlineRegion, addTexture, seeded, ellipse } from './canvas.js';
import { drawNeonText, textWidth } from './pixelFont.js';

const T = 16;
const GROUND_H = 46;

// Visual definitions. w/h are in tiles.
export const BUILDING_STYLES = {
  apartment: {
    w: 11, h: 9, base: '#ff9ec4', trim: '#fff4ea', accent: '#5ce1e6', door: '#5ce1e6',
    sign: { text: 'FLAMINGO APTS', color: '#ffe9f3', glow: '#ff3d8b' },
    balconies: true, seed: 11,
  },
  cafe: {
    w: 9, h: 7, base: '#4a2a36', trim: '#ffb86b', accent: '#ff9a3d', door: '#ff9a3d',
    awning: ['#ff9a3d', '#2a1620'], sign: { text: 'SOCIAL', color: '#fff0e0', glow: '#ff6a1a' },
    storefront: 'cafe', seed: 22,
  },
  restaurant: {
    w: 10, h: 7, base: '#ffbf8f', trim: '#fff4ea', accent: '#e8434b', door: '#8a3a2a',
    awning: ['#e8434b', '#3c8f4f'], sign: { text: "CHILLY'S", color: '#fff0e0', glow: '#ff3d3d' },
    storefront: 'restaurant', icon: 'chili', seed: 33,
  },
  karaoke: {
    w: 8, h: 8, base: '#4a2d7a', trim: '#ff7eb6', accent: '#5ce1e6', door: '#2a1840',
    awning: ['#2a1840', '#ff3d8b'], sign: { text: 'MIC DROP', color: '#ffe9ff', glow: '#ff3d8b' },
    storefront: 'karaoke', icon: 'star', seed: 44, darkWindows: true,
  },
  tower: {
    w: 8, h: 12, base: '#fff0d6', trim: '#5ce1e6', accent: '#ffa45c', door: '#9fe6f0',
    sign: { text: 'SKYLINE', color: '#ffffff', glow: '#5ce1e6' },
    tower: true, seed: 55,
  },
  // where Jash used to live
  essel: {
    w: 10, h: 11, base: '#e6d6bc', trim: '#fff4ea', accent: '#4a7ac8', door: '#4a7ac8',
    sign: { text: 'ESSEL TOWERS', color: '#eef4ff', glow: '#4a7ac8' },
    balconies: true, seed: 77,
  },
  // the office where they met
  office: {
    w: 9, h: 10, base: '#aebdd0', trim: '#4a5a7a', accent: '#5ce1e6', door: '#9fe6f0',
    sign: { text: 'THE OFFICE', color: '#ffffff', glow: '#5ce1e6' },
    tower: true, seed: 88,
  },
  flowershop: {
    w: 9, h: 7, base: '#d6c2ff', trim: '#fff4ea', accent: '#ffd23f', door: '#3c8f4f',
    awning: ['#ffd23f', '#fff4ea'], sign: { text: 'PETAL PUSHERS', color: '#fffbe0', glow: '#ff7eb6' },
    storefront: 'flowers', flowerBoxes: true, seed: 66,
  },
};

function window1(R, P, x, y, s, lit, rng) {
  R(x - 1, y - 1, 12, 16, s.trim);
  if (lit) {
    R(x, y, 10, 14, '#ffd98a');
    R(x, y + 9, 10, 5, '#ffb35c');
    if (rng() < 0.5) R(x + 6, y + 6, 3, 8, '#c97a4a'); // silhouette / plant
  } else {
    R(x, y, 10, 14, s.darkWindows ? '#2a1840' : '#3a2d6e');
    R(x, y + 8, 10, 6, s.darkWindows ? '#5a2d7a' : '#6a3d8a');
    P(x + 1, y + 1, '#ff9ccb');
    P(x + 2, y + 2, '#ff9ccb');
    P(x + 2, y + 1, '#c46aa8');
  }
  R(x + 4, y, 1, 14, s.trim);
  R(x - 2, y + 14, 14, 2, shade(s.trim, -0.1));
}

function storefront(R, P, ctx, s, x, y, w, h) {
  R(x - 1, y - 1, w + 2, h + 2, s.trim);
  R(x, y, w, h, '#2e3a6a');
  R(x, y, w, 4, '#4a5a9a');
  R(x + 2, y + 1, 4, 1, '#bfe8ff');
  // display items
  const floor = y + h - 1;
  if (s.storefront === 'flowers') {
    const cols = ['#ff3d55', '#ffd23f', '#ff7eb6', '#ffffff', '#a86cff'];
    for (let i = 2; i < w - 2; i += 4) {
      R(x + i, floor - 5, 3, 5, '#9aa3b5');
      R(x + i, floor - 8, 3, 3, cols[i % cols.length]);
    }
  } else if (s.storefront === 'cafe') {
    R(x + 2, floor - 6, w - 4, 2, '#c4905e');
    for (let i = 3; i < w - 3; i += 5) R(x + i, floor - 8, 2, 2, '#fff4ea');
    R(x + 3, y + 5, w - 6, 1, '#ffd98a');
  } else if (s.storefront === 'restaurant') {
    R(x + 2, floor - 7, w - 4, 3, '#ffd98a');
    for (let i = 3; i < w - 3; i += 6) R(x + i, floor - 4, 3, 4, '#8a3a2a');
  } else if (s.storefront === 'karaoke') {
    R(x, y, w, h, '#2a1840');
    for (let i = 1; i < w; i += 3) P(x + i, y + 2 + (i % 4), ['#ff3d8b', '#5ce1e6', '#ffe07a'][i % 3]);
    R(x + Math.floor(w / 2), y + 4, 1, h - 5, '#9aa3b5');
    ellipse(ctx, x + Math.floor(w / 2), y + 4, 1, 1, '#c4ccd8');
  }
  R(x + Math.floor(w / 2), y, 1, h, s.trim);
}

function icon(R, P, kind, x, y) {
  if (kind === 'chili') {
    R(x + 2, y, 2, 2, '#3c8f4f');
    R(x, y + 2, 4, 3, '#ff3d3d');
    R(x + 1, y + 5, 3, 2, '#ff3d3d');
    R(x + 2, y + 7, 2, 1, '#ff3d3d');
    P(x + 1, y + 3, '#ffb3b3');
  } else if (kind === 'star') {
    R(x + 2, y, 1, 7, '#ffe07a');
    R(x, y + 2, 5, 2, '#ffe07a');
    R(x + 1, y + 1, 3, 4, '#ffe07a');
    P(x, y + 6, '#ffe07a');
    P(x + 4, y + 6, '#ffe07a');
  }
}

export function makeBuilding(scene, key, s) {
  const W = s.w * T;
  const H = s.h * T;
  const { c, ctx } = makeCanvas(W, H);
  const R = (x, y, w, h, col) => rect(ctx, x, y, w, h, col);
  const P = (x, y, col) => px(ctx, x, y, col);
  const rng = seeded(s.seed);
  const light = shade(s.base, 0.25);
  const dark = shade(s.base, -0.25);
  const cx = Math.floor(W / 2);

  // deco crown
  R(cx - 18, 4, 36, 6, light);
  R(cx - 12, 1, 24, 4, light);
  R(cx - 5, 0, 10, 2, s.accent);
  R(cx - 12, 4, 24, 1, s.accent);
  if (s.tower) {
    R(cx - 1, 0, 2, 2, '#ff3d3d');
  }
  // body
  R(0, 9, W, H - 9, s.base);
  R(0, 9, W, 3, light);
  R(0, 12, W, 1, s.trim);
  R(0, 13, W, 1, dark);
  // pilasters & deco speed lines
  R(0, 14, 4, H - 14, light);
  R(W - 4, 14, 4, H - 14, dark);
  for (let i = 0; i < 3; i++) {
    R(6, 17 + i * 3, 12, 1, s.trim);
    R(W - 18, 17 + i * 3, 12, 1, s.trim);
  }

  // upper windows
  const groundTop = H - GROUND_H;
  const upperTop = 28;
  const cols = Math.max(2, Math.floor((W - 16) / 18));
  const spacing = (W - 16) / cols;
  for (let y = upperTop; y + 16 <= groundTop - 2; y += 24) {
    for (let i = 0; i < cols; i++) {
      const x = Math.round(8 + spacing * i + (spacing - 10) / 2);
      window1(R, P, x, y, s, rng() < 0.35, rng);
      if (s.balconies) {
        R(x - 4, y + 12, 18, 1, '#ffffff');
        for (let bx = x - 4; bx < x + 14; bx += 3) R(bx, y + 12, 1, 5, '#ffffff');
        R(x - 4, y + 17, 18, 1, dark);
      }
      if (s.flowerBoxes) {
        R(x - 1, y + 14, 12, 3, '#a77450');
        for (let fx = 0; fx < 10; fx += 2) P(x + fx, y + 13, ['#ff3d55', '#ffd23f', '#ffffff'][fx % 3]);
      }
    }
  }
  if (s.tower) {
    // vertical deco fins between windows
    for (let i = 1; i < cols; i++) R(Math.round(8 + spacing * i) - 1, upperTop - 4, 2, groundTop - upperTop, s.trim);
  }

  // ground floor
  R(0, groundTop, W, GROUND_H, shade(s.base, -0.08));
  R(0, groundTop, W, 2, s.trim);
  R(0, groundTop + 2, W, 1, dark);

  // sign
  const sign = s.sign;
  const tw = textWidth(sign.text);
  const sw = tw + 10 + (s.icon ? 14 : 0);
  const sx = cx - Math.floor(sw / 2);
  const sy = groundTop + 4;
  R(sx - 1, sy - 1, sw + 2, 13, s.accent);
  R(sx, sy, sw, 11, '#22143a');
  drawNeonText(ctx, sign.text, sx + 5 + (s.icon ? 7 : 0), sy + 3, sign.color, sign.glow);
  if (s.icon) {
    icon(R, P, s.icon, sx + 3, sy + 2);
    icon(R, P, s.icon, sx + sw - 8, sy + 2);
  }

  // awning
  const awY = groundTop + 17;
  if (s.awning) {
    for (let x = 2; x < W - 2; x++) {
      const col = Math.floor((x - 2) / 5) % 2 === 0 ? s.awning[0] : s.awning[1];
      R(x, awY, 1, 6, col);
      if ((x - 2) % 5 < 3) P(x, awY + 6, col);
    }
    R(2, awY, W - 4, 1, shade(s.awning[0], 0.3));
  } else if (!s.tower) {
    R(cx - 16, awY + 2, 32, 3, s.accent);
    R(cx - 16, awY + 5, 32, 1, shade(s.accent, -0.3));
  }

  // door
  const doorW = 16;
  const doorH = 22;
  const dx = cx - doorW / 2;
  const dy = H - doorH;
  R(dx - 2, dy - 2, doorW + 4, doorH + 2, s.trim);
  if (s.tower) {
    R(dx - 10, dy - 2, doorW + 20, doorH + 2, s.trim);
    R(dx - 8, dy, doorW + 16, doorH, '#9fe6f0');
    R(dx - 8, dy, doorW + 16, 3, '#d4f8ff');
    R(cx - 1, dy, 2, doorH, s.trim);
    R(dx - 8, dy + 10, doorW + 16, 1, '#6ab8c8');
  } else {
    R(dx, dy, doorW, doorH, s.door);
    R(dx + 2, dy + 2, doorW - 4, 9, '#bfe8ff');
    R(dx + 2, dy + 2, 4, 2, '#ffffff');
    R(dx + 7, dy + 2, 1, 9, s.door);
    R(dx + 12, dy + 13, 2, 2, '#ffd23f');
    R(dx, dy + 12, doorW, 1, shade(s.door, -0.3));
  }

  // storefront windows / ground windows
  const wy = awY + 9;
  const wh = H - wy - 4;
  if (s.storefront) {
    storefront(R, P, ctx, s, 7, wy, dx - 14, wh);
    storefront(R, P, ctx, s, dx + doorW + 7, wy, W - (dx + doorW + 7) - 7, wh);
  } else {
    window1(R, P, 12, wy, s, true, rng);
    window1(R, P, W - 22, wy, s, false, rng);
    if (W > 120) {
      window1(R, P, 30, wy, s, false, rng);
      window1(R, P, W - 40, wy, s, true, rng);
    }
  }
  // base line
  R(0, H - 2, W, 2, shade(s.base, -0.35));

  outlineRegion(ctx, 0, 0, W, H, '#1a1020');
  addTexture(scene, key, c);

  return {
    width: W,
    height: H,
    signX: cx,
    signY: sy + 5,
    signW: sw,
    doorX: cx,
  };
}

export function generateBuildings(scene) {
  const meta = {};
  Object.entries(BUILDING_STYLES).forEach(([id, style]) => {
    meta[id] = makeBuilding(scene, `bld_${id}`, style);
  });
  scene.registry.set('buildingMeta', meta);
}
