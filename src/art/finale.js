// Pixel art for Missions 008-010: small items, Social Cafe and its
// rooftop bar (the Skyline Bar), and the night skyline behind it.
import { makeCanvas, rect, px, ellipse, outlineRegion, addTexture, seeded } from './canvas.js';
import { drawNeonText, textWidth } from './pixelFont.js';

const O = '#1a1020';

function sprite(scene, key, w, h, draw, { outline = true } = {}) {
  const { c, ctx } = makeCanvas(w, h);
  const R = (x, y, ww, hh, col) => rect(ctx, x, y, ww, hh, col);
  const P = (x, y, col) => px(ctx, x, y, col);
  const E = (x, y, rx, ry, col) => ellipse(ctx, x, y, rx, ry, col);
  draw({ ctx, R, P, E, w, h });
  if (outline) outlineRegion(ctx, 0, 0, w, h, O);
  addTexture(scene, key, c);
}

function neonSign(scene, key, label, color, glow, bg = '#2a1030') {
  const w = textWidth(label, 1) + 12;
  sprite(scene, key, w, 13, ({ R, ctx }) => {
    R(0, 0, w, 13, bg);
    R(1, 1, w - 2, 11, '#1a0c22');
    drawNeonText(ctx, label, 6, 4, color, glow);
  });
}

export function generateFinale(scene) {
  // ---- items ----
  sprite(scene, 'item_water', 10, 16, ({ R, P }) => {
    R(3, 0, 4, 2, '#5ce1e6');
    R(2, 2, 6, 13, '#bff6f8');
    R(2, 6, 6, 4, '#5ce1e6');
    P(3, 3, '#ffffff');
    P(3, 11, '#ffffff');
  });
  sprite(scene, 'item_key', 16, 10, ({ R, E, P }) => {
    E(4, 5, 4, 4, '#e8c35a');
    E(4, 5, 2, 2, '#1a1020');
    R(7, 4, 8, 2, '#e8c35a');
    R(12, 6, 1, 2, '#e8c35a');
    R(14, 6, 1, 3, '#e8c35a');
    P(3, 2, '#fff0a0');
  });
  sprite(scene, 'item_pendrive', 16, 14, ({ R, P }) => {
    R(1, 4, 12, 9, '#fff4ea'); // the note
    R(2, 6, 8, 1, '#c8b4f0');
    R(2, 8, 6, 1, '#c8b4f0');
    R(8, 1, 6, 5, '#ff3d8b'); // heart pen drive
    R(9, 0, 2, 1, '#ff3d8b');
    R(12, 0, 2, 1, '#ff3d8b');
    R(10, 6, 2, 2, '#ff3d8b');
    R(10, 8, 2, 2, '#c0c4d0');
    P(9, 2, '#ffc2df');
  });

  // ---- Social Cafe ----
  neonSign(scene, 'sign_cafe', 'SOCIAL', '#ffb86b', '#ff6a1a', '#2a1018');
  sprite(scene, 'cafe_counter', 96, 30, ({ R, E }) => {
    R(1, 4, 94, 25, '#7a5238');
    R(1, 1, 94, 5, '#f2e6d0');
    R(1, 6, 94, 2, '#5a3a28');
    for (let x = 6; x < 92; x += 10) R(x, 12, 6, 14, '#8a6244');
    R(64, -0, 18, 6, '#3a3448'); // coffee machine
    R(66, 0, 4, 3, '#c0c4d0');
    R(74, 0, 4, 3, '#c0c4d0');
    E(20, 3, 6, 2, '#ffc2df'); // cakes
    E(34, 3, 6, 2, '#ffe07a');
  });
  sprite(scene, 'stairs', 40, 48, ({ R }) => {
    R(0, 0, 40, 48, '#3a2a40');
    for (let i = 0; i < 6; i++) {
      R(2, 4 + i * 7, 36, 6, '#c98d5e');
      R(2, 4 + i * 7, 36, 1, '#e0a878');
      R(2, 9 + i * 7, 36, 1, '#8a5c3c');
    }
    R(0, 0, 3, 48, '#7a5238');
    R(37, 0, 3, 48, '#7a5238');
  });
  sprite(scene, 'table_for_two', 36, 28, ({ R, E, P }) => {
    E(5, 20, 4, 4, '#7a5238');
    E(31, 20, 4, 4, '#7a5238');
    E(18, 12, 11, 6, '#fff4ea');
    E(18, 11, 10, 5, '#ffffff');
    R(17, 17, 2, 9, '#5a3a28');
    R(13, 26, 10, 2, '#5a3a28');
    R(17, 4, 2, 6, '#fff0d0'); // candle
    P(17, 3, '#ffd23f');
    P(18, 2, '#ff9a3d');
    R(10, 9, 3, 2, '#ff7eb6'); // rose petals
    R(23, 10, 3, 2, '#ff7eb6');
  });

  // the screen that plays songs with the lyrics on (they sat right in front of it)
  sprite(scene, 'lyrics_screen', 72, 40, ({ R, P }) => {
    R(0, 0, 72, 36, '#0e0a14');
    R(2, 2, 68, 32, '#1c1430');
    for (let y = 2; y < 34; y++) R(2, y, 68, 1, `rgba(255,140,60,${0.04 + 0.1 * (y / 34)})`);
    // a singer silhouette + lyric lines
    R(8, 12, 8, 16, '#2c2244');
    R(10, 8, 4, 4, '#2c2244');
    R(22, 10, 40, 2, '#fff4ea');
    R(22, 15, 32, 2, '#ffb86b');
    R(26, 20, 36, 2, '#fff4ea');
    R(22, 25, 24, 2, '#8a7aa8');
    P(64, 4, '#ff3d3d');
    R(32, 36, 8, 4, '#2a2030');
  });
  // the DJ booth
  sprite(scene, 'dj_booth', 52, 30, ({ R, E, P }) => {
    R(1, 10, 50, 19, '#22161e');
    R(1, 10, 50, 2, '#ff9a3d');
    R(4, 14, 44, 12, '#2e1e28');
    R(10, 16, 32, 6, '#ff6a1a');
    R(12, 17, 28, 4, '#ffb86b');
    E(10, 6, 6, 3, '#3a3448'); // turntables
    E(10, 6, 4, 2, '#1a1020');
    E(42, 6, 6, 3, '#3a3448');
    E(42, 6, 4, 2, '#1a1020');
    R(20, 2, 12, 7, '#2a2a36'); // laptop
    R(21, 3, 10, 4, '#5ce1e6');
    P(10, 5, '#ffb86b');
    P(42, 5, '#ffb86b');
  });
  sprite(scene, 'dj', 16, 26, ({ R, E }) => {
    E(8, 5, 4, 4, '#a8724e');
    R(4, 1, 8, 3, '#1a1020'); // beanie
    R(3, 4, 2, 3, '#ff9a3d'); // headphones
    R(11, 4, 2, 3, '#ff9a3d');
    R(3, 10, 10, 12, '#2e2a3c');
    R(5, 10, 6, 2, '#ff9a3d');
    R(1, 12, 3, 7, '#2e2a3c');
    R(12, 12, 3, 7, '#2e2a3c');
  });
  // indie posters + string lights on the wall
  sprite(scene, 'indie_posters', 56, 26, ({ R, E, P }) => {
    R(0, 2, 16, 22, '#ffb86b');
    E(8, 10, 5, 5, '#ff3d8b');
    R(3, 18, 10, 2, '#1a1020');
    R(20, 0, 14, 18, '#5ce1e6');
    R(23, 4, 8, 8, '#1a1020');
    P(27, 8, '#ffe07a');
    R(38, 4, 18, 20, '#7a3a8a');
    R(41, 8, 12, 2, '#ffe07a');
    R(41, 12, 8, 2, '#fff4ea');
    R(41, 16, 10, 2, '#fff4ea');
  }, { outline: true });
  sprite(scene, 'string_lights', 96, 10, ({ R, P }) => {
    for (let x = 0; x < 96; x++) P(x, 2 + Math.round(3 * Math.sin((x / 96) * Math.PI * 3) ** 2), '#3a2a30');
    for (let x = 4; x < 96; x += 8) {
      const y = 4 + Math.round(3 * Math.sin((x / 96) * Math.PI * 3) ** 2);
      R(x, y, 2, 3, x % 16 ? '#ffd27a' : '#ff9a3d');
    }
  }, { outline: false });
  sprite(scene, 'neon_mic', 18, 22, ({ R, E }) => {
    E(9, 6, 5, 5, '#ff9a3d');
    E(9, 6, 3, 3, '#ffd27a');
    R(8, 11, 2, 8, '#ff9a3d');
    R(4, 19, 10, 2, '#ff9a3d');
  }, { outline: false });

  // ---- the rooftop: the Skyline Bar ----
  neonSign(scene, 'sign_skyline', 'SKYLINE BAR', '#ff7eb6', '#ff3d8b');
  sprite(scene, 'skyline_bar', 84, 32, ({ R, P }) => {
    R(1, 6, 82, 25, '#2a1838');
    R(1, 3, 82, 5, '#5a4a6a');
    R(1, 8, 82, 2, '#ff3d8b');
    for (let x = 6; x < 80; x += 12) R(x, 14, 8, 14, '#3a2848');
    // bottles + glasses
    [[8, '#7cf2a5'], [14, '#ffe07a'], [56, '#5ce1e6'], [62, '#ff7eb6']].forEach(([x, c]) => {
      R(x, 0, 3, 4, c);
      P(x + 1, -0, '#ffffff');
    });
    R(30, 1, 3, 3, '#bff6f8');
    R(40, 1, 3, 3, '#bff6f8');
  });
  sprite(scene, 'lounge_sofa', 56, 24, ({ R }) => {
    R(2, 4, 52, 12, '#5a2a6a');
    R(2, 4, 52, 3, '#7a3a8a');
    R(0, 6, 6, 16, '#4a1a5a');
    R(50, 6, 6, 16, '#4a1a5a');
    R(2, 16, 52, 6, '#3a1048');
    R(12, 1, 10, 5, '#ff7eb6');
    R(34, 1, 10, 5, '#ffe07a');
  });

  // night skyline behind the rooftop (320 x 64)
  const { c, ctx } = makeCanvas(320, 64);
  for (let y = 0; y < 64; y++) {
    const t = y / 63;
    rect(ctx, 0, y, 320, 1, `rgb(${Math.round(18 + 50 * t)},${Math.round(12 + 18 * t)},${Math.round(44 + 46 * t)})`);
  }
  const r = seeded(42);
  for (let i = 0; i < 60; i++) px(ctx, Math.floor(r() * 320), Math.floor(r() * 30), '#e8e0ff');
  ellipse(ctx, 60, 14, 7, 7, '#fff4d6');
  let x = 0;
  while (x < 320) {
    const w = 14 + Math.floor(r() * 18);
    const h = 18 + Math.floor(r() * 36);
    const col = r() > 0.5 ? '#241a3c' : '#2e2248';
    rect(ctx, x, 64 - h, w, h, col);
    for (let wy = 64 - h + 4; wy < 62; wy += 5) {
      for (let wx = x + 3; wx < x + w - 2; wx += 4) {
        if (r() > 0.55) rect(ctx, wx, wy, 2, 2, r() > 0.3 ? '#ffd27a' : '#ff9ccb');
      }
    }
    if (r() > 0.7) {
      rect(ctx, x + Math.floor(w / 2), 64 - h - 6, 1, 6, '#5a5a6a');
      px(ctx, x + Math.floor(w / 2), 64 - h - 7, '#ff3d3d');
    }
    x += w + 1;
  }
  addTexture(scene, 'bg_skyline', c);
}
