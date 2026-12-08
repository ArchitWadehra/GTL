// Pixel art for Mission 004 (Till 7 AM): cassettes, the night beach.
import { makeCanvas, rect, px, ellipse, outlineRegion, addTexture, seeded } from './canvas.js';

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

export function generateNight(scene) {
  // cassette tape (the songs you find)
  sprite(scene, 'cassette', 14, 10, ({ R, P }) => {
    R(0, 0, 14, 10, '#ff3d8b');
    R(2, 1, 10, 4, '#fff4ea');
    R(3, 2, 8, 1, '#5ce1e6');
    R(3, 6, 8, 3, '#2a1838');
    R(4, 7, 2, 1, '#c8b4f0');
    R(8, 7, 2, 1, '#c8b4f0');
    P(1, 8, '#ffe07a');
    P(12, 8, '#ffe07a');
  });

  // picnic blanket (lies on the sand)
  sprite(scene, 'beach_blanket', 56, 30, ({ R }) => {
    R(0, 0, 56, 30, '#ff7eb6');
    for (let y = 0; y < 30; y += 6) R(0, y, 56, 3, '#ffc2df');
    for (let x = 0; x < 56; x += 8) R(x, 0, 4, 30, 'rgba(255,255,255,0.18)');
    R(0, 28, 56, 2, '#e05a96');
  }, { outline: true });

  sprite(scene, 'boombox', 22, 14, ({ R, E, P }) => {
    R(1, 3, 20, 10, '#3a3448');
    R(6, 0, 10, 2, '#5a5468');
    R(5, 0, 1, 4, '#5a5468');
    R(16, 0, 1, 4, '#5a5468');
    E(6, 8, 3, 3, '#1a1020');
    E(16, 8, 3, 3, '#1a1020');
    E(6, 8, 1, 1, '#ff3d8b');
    E(16, 8, 1, 1, '#ff3d8b');
    R(9, 5, 4, 2, '#5ce1e6');
    P(10, 10, '#ffe07a');
  });

  sprite(scene, 'bonfire', 24, 22, ({ R, E }) => {
    R(3, 17, 18, 3, '#7a5238');
    R(5, 15, 14, 3, '#5a3a28');
    E(12, 12, 6, 7, '#ff7a3d');
    E(12, 13, 4, 5, '#ffd23f');
    E(12, 15, 2, 2, '#fff4ea');
    R(8, 4, 2, 4, '#ff7a3d');
    R(15, 6, 2, 3, '#ff7a3d');
    for (let x = 1; x < 24; x += 5) R(x, 20, 3, 2, '#9c8a9e');
  });

  // one bulb of a string of fairy lights on a little pole
  sprite(scene, 'light_pole', 6, 30, ({ R }) => {
    R(2, 4, 2, 26, '#7a5238');
    R(1, 0, 4, 4, '#ffe07a');
    R(2, 1, 2, 2, '#fff4ea');
  });

  // the night sky that sits over the sunrise sky (it fades away at 7 AM)
  const W = 320;
  const H = 64;
  const { c, ctx } = makeCanvas(W, H);
  for (let y = 0; y < H; y++) {
    const t = y / H;
    const r = Math.round(14 + 30 * t);
    const g = Math.round(10 + 16 * t);
    const b = Math.round(40 + 50 * t);
    rect(ctx, 0, y, W, 1, `rgb(${r},${g},${b})`);
  }
  const rnd = seeded(77);
  for (let i = 0; i < 90; i++) {
    const x = Math.floor(rnd() * W);
    const y = Math.floor(rnd() * (H - 10));
    px(ctx, x, y, rnd() > 0.8 ? '#ffe07a' : '#e8e0ff');
    if (rnd() > 0.9) {
      px(ctx, x - 1, y, 'rgba(232,224,255,0.5)');
      px(ctx, x + 1, y, 'rgba(232,224,255,0.5)');
    }
  }
  // moon
  ellipse(ctx, 250, 20, 9, 9, '#fff4d6');
  ellipse(ctx, 254, 17, 8, 8, `rgb(20,13,46)`);
  ellipse(ctx, 248, 22, 2, 2, '#ece0c0');
  // far city lights on the horizon
  for (let x = 0; x < W; x += 3) {
    const h = 2 + Math.floor(rnd() * 6);
    rect(ctx, x, H - h, 3, h, '#1e1636');
    if (rnd() > 0.6) px(ctx, x + 1, H - h + 1, '#ffd27a');
  }
  addTexture(scene, 'night_sky', c);
}
