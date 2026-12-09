// Procedural pixel-art props, furniture, items and effects.
import { generatePlants } from './plants.js';
import { generateExtras } from './extras.js';
import { makeCanvas, rect, px, ellipse, shade, outlineRegion, addTexture, seeded } from './canvas.js';
import { drawPixelText, drawNeonText, textWidth } from './pixelFont.js';
import { makeBouquetTexture, refreshCustomBouquet } from './bouquet.js';
import { generateFood } from './food.js';
import { generateNight } from './night.js';
import { generateTrips } from './trips.js';
import { generateFinale } from './finale.js';

const O = '#1a1020';

// Build a canvas, run a draw function, outline it, register it as a texture.
function sprite(scene, key, w, h, draw, { outline = true, frames = null } = {}) {
  const { c, ctx } = makeCanvas(w, h);
  const R = (x, y, ww, hh, col) => rect(ctx, x, y, ww, hh, col);
  const P = (x, y, col) => px(ctx, x, y, col);
  const E = (x, y, rx, ry, col) => ellipse(ctx, x, y, rx, ry, col);
  draw({ ctx, R, P, E, w, h });
  if (outline) {
    if (frames) for (let i = 0; i < w / frames; i++) outlineRegion(ctx, i * frames, 0, frames, h, O);
    else outlineRegion(ctx, 0, 0, w, h, O);
  }
  addTexture(scene, key, c, frames || undefined, frames ? h : undefined);
  return c;
}

// ------------------------------------------------------------ outdoor
function palm(scene) {
  sprite(scene, 'palm', 48, 68, ({ R, P, ctx }) => {
    // trunk
    for (let i = 0; i < 46; i++) {
      const y = 66 - i;
      const x = 21 + Math.round(Math.sin(i / 16) * 3 + i / 12);
      const ring = i % 5 === 0;
      R(x, y, 5, 1, ring ? '#7a5238' : '#a77450');
      P(x, y, ring ? '#6a4630' : '#c4905e');
      P(x + 4, y, '#7a5238');
    }
    R(19, 64, 10, 3, '#8a5c3c');
    const cx = 27;
    const cy = 20;
    const leaf = (ang, len, dark) => {
      for (let t = 2; t < len; t++) {
        const x = cx + Math.cos(ang) * t;
        const y = cy + Math.sin(ang) * t * 0.7 + (t * t) / 28;
        const col = dark ? '#2b6e3d' : t % 4 === 0 ? '#6fd07e' : '#45a85a';
        R(Math.round(x), Math.round(y), 2, 2, col);
        if (t % 3 === 0) {
          P(Math.round(x), Math.round(y) + 2, dark ? '#24593a' : '#2f7d45');
          P(Math.round(x) + 1, Math.round(y) + 3, '#2f7d45');
        }
      }
    };
    [
      [Math.PI * 1.05, 22, true],
      [Math.PI * 1.95, 22, true],
      [Math.PI * 1.25, 20, false],
      [Math.PI * 1.75, 20, false],
      [Math.PI * 0.95, 19, false],
      [Math.PI * 0.05, 19, false],
      [Math.PI * 1.5, 12, false],
      [Math.PI * 0.6, 14, true],
      [Math.PI * 0.4, 14, false],
    ].forEach(([a, l, d]) => leaf(a, l, d));
    ellipse(ctx, cx, cy + 2, 3, 2, '#3c8f4f');
    [[cx - 3, cy + 3], [cx + 1, cy + 4], [cx - 1, cy + 5]].forEach(([x, y]) => {
      R(x, y, 3, 3, '#6b4026');
      P(x, y, '#8a5a36');
    });
  });
}

function streetlight(scene) {
  sprite(scene, 'streetlight', 16, 46, ({ R, P }) => {
    R(7, 10, 2, 33, '#2d4a5a');
    P(7, 10, '#4b7488');
    R(7, 20, 1, 20, '#4b7488');
    R(5, 41, 6, 4, '#2d4a5a');
    R(6, 40, 4, 1, '#4b7488');
    // deco lamp
    R(3, 3, 10, 2, '#2d4a5a');
    R(4, 5, 8, 5, '#ffe9a8');
    R(5, 6, 6, 3, '#fff7d6');
    R(4, 9, 8, 1, '#ffc46b');
    R(6, 1, 4, 2, '#2d4a5a');
    P(7, 0, '#ff7eb6');
    P(8, 0, '#ff7eb6');
  });
}

function bench(scene) {
  sprite(scene, 'bench', 32, 18, ({ R }) => {
    R(2, 1, 28, 3, '#d4955e');
    R(2, 4, 28, 1, '#9c6338');
    R(2, 5, 28, 3, '#d4955e');
    R(2, 8, 28, 1, '#9c6338');
    R(1, 10, 30, 3, '#e0a46c');
    R(1, 13, 30, 1, '#9c6338');
    R(3, 14, 2, 3, '#3a3448');
    R(27, 14, 2, 3, '#3a3448');
    R(3, 0, 2, 10, '#3a3448');
    R(27, 0, 2, 10, '#3a3448');
  });
}

function smallProps(scene) {
  sprite(scene, 'hydrant', 10, 14, ({ R, P }) => {
    R(2, 2, 6, 10, '#e8434b');
    R(3, 0, 4, 2, '#e8434b');
    R(0, 5, 10, 2, '#c22f39');
    R(1, 12, 8, 2, '#a3262f');
    P(3, 3, '#ff8a8f');
    R(3, 4, 1, 6, '#ff6b72');
  });
  sprite(scene, 'trashcan', 12, 16, ({ R }) => {
    R(1, 3, 10, 12, '#4f8a8b');
    R(0, 1, 12, 3, '#3d6e70');
    R(4, 0, 4, 1, '#3d6e70');
    R(3, 5, 1, 8, '#6fb0b0');
    R(6, 5, 1, 8, '#6fb0b0');
    R(9, 5, 1, 8, '#3d6e70');
  });
  sprite(scene, 'newsbox', 12, 16, ({ R }) => {
    R(1, 1, 10, 14, '#ff7eb6');
    R(2, 3, 8, 5, '#d8e8f0');
    R(3, 4, 6, 1, '#555566');
    R(3, 6, 4, 1, '#555566');
    R(2, 10, 8, 1, '#c25588');
  });
  sprite(scene, 'mailbox', 12, 20, ({ R }) => {
    R(5, 10, 2, 9, '#3a3448');
    R(1, 2, 10, 9, '#3f6fd6');
    R(2, 1, 8, 1, '#3f6fd6');
    R(2, 4, 8, 1, '#2a4ea0');
    R(3, 6, 6, 1, '#ffffff');
    R(9, 1, 2, 4, '#e8434b');
  });
  sprite(scene, 'cone', 10, 12, ({ R }) => {
    R(4, 0, 2, 2, '#ff7a2a');
    R(3, 2, 4, 2, '#ffffff');
    R(3, 4, 4, 3, '#ff7a2a');
    R(2, 7, 6, 2, '#ffffff');
    R(0, 9, 10, 2, '#ff7a2a');
  });
  sprite(scene, 'barrier', 36, 18, ({ R }) => {
    for (let x = 0; x < 34; x += 6) {
      R(1 + x, 3, 3, 6, '#ffffff');
      R(4 + x, 3, 3, 6, '#ff5b3a');
    }
    R(1, 2, 34, 1, '#c24a2a');
    R(1, 9, 34, 1, '#c24a2a');
    R(3, 10, 2, 7, '#5a5468');
    R(31, 10, 2, 7, '#5a5468');
    R(1, 16, 6, 1, '#5a5468');
    R(29, 16, 6, 1, '#5a5468');
    R(16, 0, 4, 3, '#ffd23f');
  });
  sprite(scene, 'crate', 16, 14, ({ R }) => {
    R(0, 0, 16, 14, '#b98550');
    R(0, 0, 16, 1, '#d9a56c');
    R(0, 6, 16, 1, '#8a5c34');
    R(2, 1, 1, 12, '#8a5c34');
    R(13, 1, 1, 12, '#8a5c34');
  });
  sprite(scene, 'dumpster', 30, 22, ({ R }) => {
    R(1, 5, 28, 15, '#3f8a5c');
    R(0, 2, 30, 4, '#2f6e48');
    R(3, 8, 24, 1, '#55a873');
    R(3, 12, 24, 1, '#2f6e48');
    R(3, 20, 3, 2, '#222');
    R(24, 20, 3, 2, '#222');
  });
  sprite(scene, 'fence', 16, 18, ({ R }) => {
    for (let x = 1; x < 16; x += 4) {
      R(x, 2, 3, 15, '#f2ece0');
      R(x + 1, 1, 1, 1, '#f2ece0');
      R(x + 2, 3, 1, 14, '#c9bfae');
    }
    R(0, 6, 16, 2, '#d9cfbd');
    R(0, 12, 16, 2, '#d9cfbd');
  });
  sprite(scene, 'bush', 24, 16, ({ E, P }) => {
    E(7, 9, 6, 6, '#3c8f4f');
    E(16, 9, 7, 6, '#3c8f4f');
    E(11, 6, 6, 5, '#4fae62');
    E(17, 6, 4, 3, '#5cc46e');
    [[6, 6], [12, 4], [18, 8], [9, 10], [15, 11]].forEach(([x, y]) => P(x, y, '#7fe08c'));
    [[5, 8], [14, 5], [19, 10]].forEach(([x, y]) => P(x, y, '#ff7eb6'));
  });
  sprite(scene, 'planter', 26, 20, ({ R, E, P }) => {
    R(1, 10, 24, 9, '#e8c9a8');
    R(1, 10, 24, 2, '#f7dfc4');
    R(1, 17, 24, 2, '#c9a88a');
    E(7, 8, 6, 4, '#3c8f4f');
    E(18, 8, 6, 4, '#3c8f4f');
    E(13, 6, 5, 4, '#4fae62');
    [[5, 6, '#ff5e8a'], [9, 4, '#ffd23f'], [14, 3, '#ff7eb6'], [18, 5, '#ffffff'], [21, 7, '#ff5e8a'], [11, 7, '#c48aff']].forEach(([x, y, c]) => {
      R(x, y, 2, 2, c);
      P(x, y, '#fff3b0');
    });
  });
  sprite(scene, 'potted_palm', 16, 28, ({ R, P }) => {
    R(4, 20, 8, 7, '#e07a4f');
    R(3, 19, 10, 2, '#f09a6a');
    R(7, 10, 2, 10, '#8a5c3c');
    const leaves = [[7, 10, -6, 4], [8, 10, 6, 4], [7, 9, -4, -3], [8, 9, 4, -3], [7, 8, 0, -7]];
    leaves.forEach(([x, y, dx, dy]) => {
      for (let t = 0; t <= 6; t++) {
        const lx = Math.round(x + (dx * t) / 6);
        const ly = Math.round(y + (dy * t) / 6 + (t * t) / 12);
        R(lx, ly, 2, 2, t % 2 ? '#45a85a' : '#5cc46e');
      }
    });
    P(5, 22, '#f5b08a');
  });
  sprite(scene, 'bike_rack', 28, 14, ({ R }) => {
    for (let x = 2; x < 26; x += 6) {
      R(x, 2, 1, 11, '#9aa3b5');
      R(x + 4, 2, 1, 11, '#9aa3b5');
      R(x, 1, 5, 1, '#9aa3b5');
    }
    R(0, 12, 28, 1, '#6b7385');
  });
  sprite(scene, 'cafe_table', 30, 22, ({ R, E }) => {
    // chairs
    R(1, 10, 6, 9, '#ffffff');
    R(1, 8, 6, 2, '#5ce1e6');
    R(23, 10, 6, 9, '#ffffff');
    R(23, 8, 6, 2, '#5ce1e6');
    // table
    E(15, 9, 9, 4, '#fff4ea');
    E(15, 9, 7, 3, '#f2e6d8');
    R(14, 12, 2, 8, '#3a3448');
    R(11, 19, 8, 2, '#3a3448');
    R(11, 7, 3, 2, '#c97a4a'); // coffee cup
    R(17, 8, 3, 2, '#ff7eb6');
  });
  sprite(scene, 'parasol', 34, 40, ({ R, P }) => {
    for (let y = 0; y < 12; y++) {
      const half = Math.min(16, 3 + y * 1.4);
      for (let x = -half; x < half; x++) {
        const stripe = Math.floor((x + 32) / 5) % 2 === 0;
        P(17 + Math.round(x), 2 + y, stripe ? '#ff7eb6' : '#fff4ea');
      }
    }
    for (let x = 1; x < 33; x += 4) R(x, 14, 2, 1, '#ff7eb6');
    R(16, 14, 2, 25, '#e0dcd0');
    P(17, 0, '#ff7eb6');
  });
  sprite(scene, 'lounger', 18, 32, ({ R }) => {
    R(2, 2, 14, 10, '#5ce1e6');
    R(2, 12, 14, 18, '#ffffff');
    for (let y = 4; y < 30; y += 4) R(2, y, 14, 1, '#bde9ee');
    R(3, 30, 2, 2, '#9aa3b5');
    R(13, 30, 2, 2, '#9aa3b5');
  });
  sprite(scene, 'towel', 16, 26, ({ R }) => {
    R(1, 1, 14, 24, '#ffd23f');
    for (let y = 3; y < 24; y += 6) R(1, y, 14, 3, '#ff5e8a');
  }, { outline: false });
  sprite(scene, 'beach_umbrella', 36, 42, ({ R, P }) => {
    for (let y = 0; y < 13; y++) {
      const half = Math.min(17, 3 + y * 1.5);
      for (let x = -half; x < half; x++) {
        const seg = Math.floor(((Math.atan2(y + 2, x) + Math.PI) / Math.PI) * 8) % 2;
        P(18 + Math.round(x), 2 + y, seg ? '#5ce1e6' : '#ffffff');
      }
    }
    R(17, 15, 2, 26, '#c9b089');
    P(18, 0, '#ff3d8b');
  });
  sprite(scene, 'surfboard', 12, 30, ({ E, R }) => {
    E(6, 15, 4, 13, '#ff7a3d');
    R(5, 4, 2, 22, '#ffd23f');
    R(3, 14, 6, 1, '#ffffff');
  });
  sprite(scene, 'sandcastle', 28, 22, ({ R, P }) => {
    const s = '#e9c27f';
    const d = '#c79e5c';
    R(2, 12, 24, 9, s);
    R(2, 19, 24, 2, d);
    R(4, 6, 6, 7, s);
    R(18, 6, 6, 7, s);
    R(11, 2, 6, 11, s);
    [4, 8, 18, 22].forEach((x) => R(x, 5, 2, 1, s));
    [11, 13, 15].forEach((x) => R(x, 1, 1, 1, s));
    R(13, 16, 3, 5, d);
    R(14, 0, 1, 2, '#9a6b4a');
    R(15, 0, 3, 2, '#ff3d8b');
    P(6, 9, d);
    P(20, 9, d);
    P(13, 6, d);
  });
  sprite(scene, 'beachball', 10, 10, ({ E, R }) => {
    E(5, 5, 4, 4, '#ffffff');
    R(1, 4, 8, 2, '#ff3d8b');
    R(4, 1, 2, 8, '#5ce1e6');
    R(3, 2, 1, 1, '#ffffff');
  });
  sprite(scene, 'lifeguard', 44, 60, ({ R }) => {
    // legs
    R(6, 30, 3, 29, '#f2ece0');
    R(35, 30, 3, 29, '#f2ece0');
    R(14, 32, 2, 27, '#d9cfbd');
    R(28, 32, 2, 27, '#d9cfbd');
    for (let y = 36; y < 58; y += 6) R(8, y, 28, 1, '#d9cfbd');
    // hut
    R(3, 10, 38, 22, '#ff7eb6');
    R(3, 10, 38, 3, '#ff9ccb');
    R(8, 15, 28, 10, '#ffd1e6');
    R(9, 16, 26, 8, '#5cc3d6');
    R(9, 16, 26, 2, '#9ce6f2');
    R(3, 28, 38, 4, '#e05a9a');
    R(1, 4, 42, 6, '#5ce1e6');
    R(1, 4, 42, 2, '#9ef2f5');
    R(18, 0, 8, 4, '#ff3d3d');
  });
  sprite(scene, 'coconut_cart', 34, 32, ({ R, E }) => {
    R(2, 14, 30, 12, '#3fb0a8');
    R(2, 14, 30, 2, '#6fd6cc');
    R(2, 24, 30, 2, '#2a807a');
    E(9, 12, 4, 3, '#6b4026');
    E(17, 11, 4, 3, '#7a4c2e');
    E(25, 12, 4, 3, '#6b4026');
    R(4, 0, 26, 3, '#ffd23f');
    R(4, 3, 26, 2, '#ff7eb6');
    R(4, 3, 1, 11, '#e0dcd0');
    R(29, 3, 1, 11, '#e0dcd0');
    E(8, 28, 3, 3, '#2a2a33');
    E(26, 28, 3, 3, '#2a2a33');
  });
  // cat: 2 frames (sit, tail flick)
  sprite(scene, 'cat', 28, 12, ({ R, P }) => {
    for (let f = 0; f < 2; f++) {
      const o = f * 14;
      R(o + 3, 5, 7, 6, '#ff9e4a');
      R(o + 4, 1, 6, 5, '#ff9e4a');
      P(o + 4, 0, '#ff9e4a');
      P(o + 9, 0, '#ff9e4a');
      P(o + 5, 3, '#1a1020');
      P(o + 8, 3, '#1a1020');
      P(o + 6, 4, '#ff7eb6');
      R(o + 4, 7, 2, 1, '#e07a2a');
      R(o + 7, 8, 2, 1, '#e07a2a');
      if (f === 0) R(o + 10, 8, 3, 2, '#ff9e4a');
      else R(o + 10, 5, 2, 4, '#ff9e4a');
    }
  }, { frames: 14 });
}

function cars(scene) {
  const variants = {
    pink: { body: '#ff6fa8', convertible: true },
    teal: { body: '#2ec4b6' },
    white: { body: '#efe9df', convertible: true },
    taxi: { body: '#ffd23f', taxi: true },
    purple: { body: '#8a5cd6' },
  };
  Object.entries(variants).forEach(([name, v]) => {
    sprite(scene, `car_${name}`, 48, 30, ({ R, P, E }) => {
      const b = v.body;
      const d = shade(b, -0.25);
      const l = shade(b, 0.3);
      // wheels
      R(8, 21, 8, 7, '#1f1b26');
      R(32, 21, 8, 7, '#1f1b26');
      R(10, 23, 4, 3, '#8a8a99');
      R(34, 23, 4, 3, '#8a8a99');
      // body
      R(2, 12, 44, 12, b);
      R(4, 10, 40, 2, b);
      R(2, 22, 44, 2, d);
      R(4, 12, 40, 1, l);
      R(2, 17, 44, 1, shade(b, 0.15));
      R(45, 14, 2, 4, '#fff7c2'); // headlight
      R(1, 14, 2, 3, '#ff3d3d'); // tail light
      R(1, 19, 46, 2, '#d9d9e6'); // chrome bumper line
      if (v.convertible) {
        R(14, 8, 20, 4, d);
        R(15, 6, 4, 6, '#3a2a30'); // seats
        R(26, 6, 4, 6, '#3a2a30');
        R(33, 5, 2, 6, '#bde9ee'); // windshield
        P(33, 5, '#ffffff');
      } else {
        R(13, 2, 22, 9, b);
        R(14, 3, 20, 7, '#7fd0e6');
        R(14, 3, 20, 2, '#c4f0ff');
        R(23, 3, 2, 7, b);
        P(16, 5, '#ffffff');
        P(30, 4, '#ff9ccb');
        R(13, 2, 22, 1, l);
      }
      if (v.taxi) {
        R(20, 0, 8, 2, '#ffffff');
        R(21, 0, 6, 1, '#1a1020');
        for (let x = 4; x < 44; x += 4) R(x, 15, 2, 2, '#1a1020');
      }
    });
  });
}

// ------------------------------------------------------------ indoor
function furniture(scene) {
  sprite(scene, 'bed', 34, 46, ({ R }) => {
    R(1, 0, 32, 8, '#8a5c3c');
    R(1, 0, 32, 2, '#a77450');
    R(2, 8, 30, 36, '#fff4ea');
    R(4, 9, 12, 7, '#ffffff');
    R(18, 9, 12, 7, '#ffffff');
    R(4, 15, 12, 1, '#e0d6e8');
    R(18, 15, 12, 1, '#e0d6e8');
    R(2, 20, 30, 24, '#ff9ccb');
    R(2, 20, 30, 3, '#ffc2df');
    for (let x = 5; x < 32; x += 7) R(x, 27, 3, 3, '#ff6fa8');
    for (let x = 8; x < 32; x += 7) R(x, 35, 3, 3, '#ff6fa8');
    R(2, 42, 30, 2, '#e07aa8');
    R(1, 44, 32, 2, '#8a5c3c');
  });
  sprite(scene, 'nightstand', 16, 22, ({ R }) => {
    R(1, 8, 14, 13, '#a77450');
    R(1, 8, 14, 2, '#c4905e');
    R(3, 13, 10, 1, '#7a5238');
    R(7, 15, 2, 1, '#ffd23f');
    R(5, 3, 6, 5, '#ffe9a8'); // lamp
    R(7, 1, 2, 2, '#ffe9a8');
    R(4, 2, 8, 2, '#ff9ccb');
  });
  sprite(scene, 'couch', 52, 26, ({ R }) => {
    // seen from behind
    R(2, 4, 48, 14, '#6c5ce7');
    R(2, 4, 48, 3, '#8f82f0');
    R(0, 6, 6, 16, '#5a4bd1');
    R(46, 6, 6, 16, '#5a4bd1');
    R(2, 18, 48, 6, '#4a3cb8');
    R(25, 7, 2, 11, '#5a4bd1');
    R(3, 24, 3, 2, '#3a2a30');
    R(46, 24, 3, 2, '#3a2a30');
    R(10, 1, 10, 5, '#ffd23f'); // cushion peeking
    R(32, 1, 9, 5, '#ff7eb6');
  });
  sprite(scene, 'tv', 44, 34, ({ R, P }) => {
    R(2, 18, 40, 15, '#8a5c3c');
    R(2, 18, 40, 2, '#a77450');
    R(5, 23, 15, 8, '#6b4630');
    R(24, 23, 15, 8, '#6b4630');
    R(11, 26, 3, 1, '#ffd23f');
    R(30, 26, 3, 1, '#ffd23f');
    R(6, 0, 32, 18, '#2a2440');
    R(8, 2, 28, 13, '#ff7eb6');
    R(8, 2, 28, 5, '#ffa45c');
    R(8, 11, 28, 4, '#6a3d9a');
    R(18, 5, 8, 4, '#ffe07a');
    R(13, 9, 3, 2, '#1a1020');
    R(27, 9, 3, 2, '#1a1020');
    P(21, 10, '#ff3d8b');
    P(22, 10, '#ff3d8b');
    R(20, 16, 4, 2, '#2a2440');
  });
  sprite(scene, 'rug', 72, 40, ({ R, E }) => {
    E(36, 20, 35, 19, '#ff9e7a');
    E(36, 20, 31, 16, '#ffd6a8');
    E(36, 20, 26, 13, '#ff7eb6');
    E(36, 20, 20, 9, '#ffd6a8');
    E(36, 20, 10, 4, '#5ce1e6');
  }, { outline: false });
  sprite(scene, 'fridge', 20, 40, ({ R }) => {
    R(1, 1, 18, 38, '#e8f4f2');
    R(1, 1, 18, 2, '#ffffff');
    R(1, 14, 18, 1, '#9ab8b4');
    R(15, 5, 2, 6, '#9ab8b4');
    R(15, 18, 2, 10, '#9ab8b4');
    R(4, 18, 4, 4, '#ff7eb6'); // photo magnet
    R(9, 22, 3, 3, '#ffd23f');
    R(5, 6, 3, 3, '#5ce1e6');
  });
  sprite(scene, 'kitchen', 82, 30, ({ R }) => {
    R(1, 6, 80, 23, '#f2e6d8');
    R(1, 4, 80, 4, '#ffffff');
    R(1, 8, 80, 1, '#c9b8a6');
    for (let x = 4; x < 80; x += 20) {
      R(x, 12, 15, 14, '#e8d6c2');
      R(x + 12, 17, 2, 3, '#a77450');
    }
    // sink
    R(8, 4, 18, 4, '#9ab8c4');
    R(16, 0, 2, 4, '#c4ccd8');
    // stove
    R(50, 4, 20, 4, '#3a3448');
    R(52, 5, 5, 2, '#5a5468');
    R(62, 5, 5, 2, '#5a5468');
    R(52, 13, 16, 11, '#3a3448');
    R(54, 15, 12, 6, '#ff9e4a');
    R(31, 1, 5, 4, '#ff3d3d'); // hot sauce
    R(32, 0, 3, 1, '#2ec4b6');
  });
  sprite(scene, 'dining', 40, 30, ({ R, E }) => {
    R(2, 12, 8, 14, '#a77450');
    R(2, 10, 8, 3, '#c4905e');
    R(30, 12, 8, 14, '#a77450');
    R(30, 10, 8, 3, '#c4905e');
    E(20, 12, 11, 6, '#c4905e');
    E(20, 11, 10, 5, '#ffffff');
    R(19, 17, 2, 10, '#7a5238');
    R(15, 27, 10, 2, '#7a5238');
    R(14, 8, 4, 3, '#5ce1e6');
    R(22, 9, 5, 2, '#ffd23f');
  });
  sprite(scene, 'bookshelf', 34, 42, ({ R }) => {
    R(1, 1, 32, 40, '#8a5c3c');
    R(3, 3, 28, 36, '#5a3a26');
    const cols = ['#ff7eb6', '#5ce1e6', '#ffd23f', '#7cf2a5', '#c48aff', '#ff9e4a', '#ffffff'];
    let i = 0;
    for (let shelf = 0; shelf < 3; shelf++) {
      const y = 4 + shelf * 12;
      R(3, y + 10, 28, 2, '#8a5c3c');
      for (let x = 4; x < 30; x += 3) {
        const h = 6 + ((x * 3 + shelf) % 4);
        R(x, y + 10 - h, 2, h, cols[i++ % cols.length]);
      }
    }
  });
  sprite(scene, 'plant_big', 20, 34, ({ R, E, P }) => {
    R(5, 24, 10, 9, '#ffffff');
    R(4, 23, 12, 2, '#e0dcd0');
    R(5, 28, 10, 1, '#ff7eb6');
    E(10, 14, 8, 9, '#3c8f4f');
    E(7, 10, 5, 6, '#4fae62');
    E(13, 9, 5, 6, '#5cc46e');
    E(10, 5, 3, 4, '#4fae62');
    [[6, 8], [13, 7], [9, 14], [14, 15], [5, 16]].forEach(([x, y]) => P(x, y, '#7fe08c'));
  });
  sprite(scene, 'window_sunset', 44, 30, ({ R, ctx }) => {
    R(0, 0, 44, 30, '#f2ece0');
    const sky = ['#5a2d7a', '#8a3d8f', '#c94d8a', '#ff6f7f', '#ff9e5c', '#ffc46b'];
    for (let y = 0; y < 22; y++) R(3, 3 + y, 38, 1, sky[Math.floor((y / 22) * sky.length)]);
    ellipse(ctx, 22, 20, 7, 6, '#ffe07a');
    R(3, 19, 38, 6, '#3a7fb0');
    R(3, 19, 38, 1, '#ffb08a');
    R(10, 21, 20, 1, '#ffd6a0');
    R(3, 14, 4, 5, '#3a1d4a');
    R(34, 11, 6, 8, '#3a1d4a');
    R(21, 3, 2, 22, '#f2ece0');
    R(3, 13, 38, 1, '#f2ece0');
    R(0, 26, 44, 4, '#ffffff');
    R(0, 28, 44, 2, '#c9bfae');
  });
  sprite(scene, 'photo_frames', 46, 22, ({ R }) => {
    const frame = (x, y, w, h, scene2) => {
      R(x, y, w, h, '#8a5c3c');
      R(x + 1, y + 1, w - 2, h - 2, '#fff4ea');
      R(x + 2, y + 2, w - 4, h - 4, scene2[0]);
      R(x + 2, y + h - 6, w - 4, 4, scene2[1]);
      R(x + Math.floor(w / 2) - 3, y + 4, 2, 5, '#1a1020');
      R(x + Math.floor(w / 2) + 1, y + 4, 2, 5, '#5a2d3a');
    };
    frame(1, 2, 14, 16, ['#ffa45c', '#f4d9a0']);
    frame(17, 0, 12, 13, ['#6a3d9a', '#3a2a40']);
    frame(31, 4, 14, 14, ['#5ce1e6', '#3fb0c9']);
  });
  sprite(scene, 'wall_clock', 12, 12, ({ E, R }) => {
    E(6, 6, 5, 5, '#ff7eb6');
    E(6, 6, 4, 4, '#ffffff');
    R(6, 3, 1, 4, '#1a1020');
    R(6, 6, 3, 1, '#1a1020');
  });
  sprite(scene, 'kevin', 10, 14, ({ R, P }) => {
    R(2, 9, 6, 5, '#e07a4f');
    R(3, 2, 4, 7, '#4fae62');
    R(1, 4, 2, 3, '#4fae62');
    R(7, 3, 2, 3, '#4fae62');
    P(4, 4, '#a0f0b0');
    R(4, 0, 2, 2, '#ff3d8b');
  });
  sprite(scene, 'doormat', 34, 12, ({ R }) => {
    R(1, 1, 32, 10, '#c4905e');
    R(3, 3, 28, 6, '#a77450');
  }, { outline: true });
  // flower shop
  sprite(scene, 'shop_counter', 84, 30, ({ R }) => {
    R(1, 4, 82, 25, '#7cc48a');
    R(1, 1, 82, 5, '#fff4ea');
    R(1, 6, 82, 2, '#5aa46c');
    for (let x = 6; x < 80; x += 12) R(x, 11, 8, 14, '#6ab47a');
    // register
    R(56, 0, 16, 6, '#3a3448');
    R(58, 0, 12, 2, '#5ce1e6');
    R(8, 0, 12, 3, '#c4905e'); // ribbon roll
    R(10, 0, 3, 1, '#ff3d8b');
  });
  sprite(scene, 'cooler', 36, 46, ({ R, P }) => {
    R(1, 1, 34, 44, '#e8f4f2');
    R(3, 5, 14, 36, '#aee0ec');
    R(19, 5, 14, 36, '#aee0ec');
    const fl = ['#c48aff', '#ffffff', '#ff7eb6', '#ffd23f'];
    for (let s = 0; s < 3; s++) {
      R(3, 15 + s * 11, 30, 1, '#7fb0c0');
      for (let x = 4; x < 33; x += 3) {
        if (x > 16 && x < 20) continue;
        R(x, 11 + s * 11, 2, 3, fl[(x + s) % fl.length]);
        P(x, 14 + s * 11, '#3c8f4f');
      }
    }
    R(4, 6, 2, 30, '#d4f4fa');
    R(20, 6, 2, 30, '#d4f4fa');
    R(1, 1, 34, 3, '#5ce1e6');
  });
  sprite(scene, 'flower_shelf', 52, 34, ({ R, E }) => {
    for (let s = 0; s < 2; s++) {
      const y = 12 + s * 14;
      R(1, y, 50, 3, '#c4905e');
      R(1, y + 3, 50, 1, '#8a5c3c');
      for (let x = 4; x < 50; x += 9) {
        R(x, y - 5, 6, 5, s ? '#e07a4f' : '#ffffff');
        E(x + 3, y - 8, 4, 3, s ? '#4fae62' : '#3c8f4f');
        R(x + 2, y - 10, 2, 2, ['#ff7eb6', '#ffd23f', '#c48aff', '#ff5e5e', '#ffffff'][(x + s) % 5]);
      }
    }
    R(2, 15, 2, 18, '#8a5c3c');
    R(48, 15, 2, 18, '#8a5c3c');
  });
  sprite(scene, 'hanging_plant', 16, 24, ({ R, E }) => {
    R(7, 0, 1, 8, '#c9bfae');
    R(4, 8, 8, 6, '#ffffff');
    R(4, 8, 8, 1, '#e0dcd0');
    E(8, 9, 6, 3, '#4fae62');
    for (let i = 0; i < 4; i++) R(3 + i * 3, 12, 2, 6 + (i % 2) * 5, '#3c8f4f');
  });
  const bucketColors = { red: '#ff3d55', yellow: '#ffd23f', pink: '#ff7eb6', purple: '#a86cff', white: '#ffffff' };
  Object.entries(bucketColors).forEach(([name, col]) => {
    sprite(scene, `bucket_${name}`, 16, 22, ({ R, P }) => {
      R(3, 12, 10, 9, '#9aa3b5');
      R(2, 11, 12, 2, '#c4ccd8');
      R(4, 14, 1, 6, '#d8dee8');
      for (let i = 0; i < 6; i++) {
        const x = 3 + ((i * 5) % 10);
        const y = 2 + ((i * 3) % 6);
        R(x + 1, y + 2, 1, 11 - y, '#3c8f4f');
        R(x, y, 3, 3, col);
        P(x + 1, y + 1, shade(col, 0.4));
      }
    });
  });
}

// ------------------------------------------------------------ items & fx
function items(scene) {
  const bouquet = (key, flower, center) =>
    sprite(scene, key, 16, 18, ({ R, P }) => {
      R(6, 10, 4, 7, '#3c8f4f');
      R(4, 9, 8, 3, '#fff4ea');
      R(5, 12, 6, 2, '#fff4ea');
      R(6, 11, 4, 2, '#ff3d8b'); // ribbon
      [[3, 3], [7, 1], [10, 4], [5, 6], [9, 7], [2, 7], [12, 7]].forEach(([x, y]) => {
        R(x, y, 3, 3, flower);
        P(x + 1, y + 1, center);
      });
      P(1, 9, '#4fae62');
      P(14, 9, '#4fae62');
    });
  bouquet('item_bouquet_roses', '#ff3d55', '#a3162b');
  makeBouquetTexture(scene, 'item_bouquet_peonies', { peony: 7, babysbreath: 2 });
  refreshCustomBouquet(scene);
  bouquet('item_bouquet_sunflowers', '#ffd23f', '#7a4c2e');
  sprite(scene, 'item_bouquet_cactus', 16, 18, ({ R, P }) => {
    R(4, 11, 8, 6, '#e07a4f');
    R(3, 10, 10, 2, '#f09a6a');
    R(6, 2, 4, 9, '#4fae62');
    R(3, 5, 3, 2, '#4fae62');
    R(3, 3, 2, 2, '#4fae62');
    R(10, 4, 3, 2, '#4fae62');
    R(11, 2, 2, 2, '#4fae62');
    P(7, 4, '#a0f0b0');
    P(8, 7, '#a0f0b0');
    R(6, 9, 4, 2, '#ff3d8b');
    R(7, 0, 2, 2, '#ff7eb6');
  });
  sprite(scene, 'item_coupon', 18, 12, ({ R, P }) => {
    R(1, 1, 16, 10, '#ffe0ec');
    R(1, 1, 16, 2, '#ff7eb6');
    R(5, 5, 2, 1, '#ff3d8b');
    R(8, 5, 2, 1, '#ff3d8b');
    R(4, 6, 7, 2, '#ff3d8b');
    R(5, 8, 5, 1, '#ff3d8b');
    P(7, 9, '#ff3d8b');
    R(13, 5, 2, 4, '#c9bfae');
  });
  sprite(scene, 'item_laundry', 16, 12, ({ R, P }) => {
    // a pile of clothes (for the carry system / Mission 002)
    R(1, 6, 14, 5, '#5ce1e6');
    R(3, 3, 8, 4, '#ff7eb6');
    R(8, 4, 6, 3, '#ffe07a');
    R(4, 1, 3, 3, '#ffffff');
    R(2, 8, 4, 2, '#3aa6c4');
    P(10, 5, '#ffffff');
  });
  // ---- Mission 002: the mess ----
  sprite(scene, 'item_sock', 10, 10, ({ R, P }) => {
    R(3, 0, 4, 6, '#ffffff');
    R(3, 5, 6, 3, '#ffffff');
    R(3, 1, 4, 1, '#ff7eb6');
    P(8, 7, '#d6d0e0');
  });
  sprite(scene, 'item_tshirt', 14, 12, ({ R }) => {
    R(3, 2, 8, 9, '#ffd23f');
    R(0, 2, 3, 4, '#ffd23f');
    R(11, 2, 3, 4, '#ffd23f');
    R(5, 2, 4, 1, '#e0b020');
    R(5, 5, 4, 3, '#ff7eb6');
  });
  sprite(scene, 'item_jeans', 12, 14, ({ R }) => {
    R(2, 1, 8, 4, '#3e6fb0');
    R(2, 5, 3, 8, '#3e6fb0');
    R(7, 5, 3, 8, '#3e6fb0');
    R(2, 1, 8, 1, '#2a4f88');
    R(5, 5, 2, 2, '#2a4f88');
  });
  sprite(scene, 'item_hoodie', 14, 12, ({ R }) => {
    R(3, 2, 8, 9, '#9b5de5');
    R(0, 3, 3, 6, '#9b5de5');
    R(11, 3, 3, 6, '#9b5de5');
    R(5, 0, 4, 3, '#7a3fc4');
    R(5, 7, 4, 2, '#7a3fc4');
  });
  sprite(scene, 'item_towel', 14, 8, ({ R }) => {
    R(0, 1, 14, 6, '#5ce1e6');
    R(0, 3, 14, 1, '#ffffff');
    R(0, 5, 14, 1, '#ffffff');
  });
  sprite(scene, 'item_wrapper', 10, 8, ({ R, P }) => {
    R(1, 2, 8, 4, '#ff5a5a');
    R(0, 3, 1, 2, '#ff8a8a');
    R(9, 3, 1, 2, '#ff8a8a');
    P(4, 3, '#ffe07a');
    P(5, 4, '#ffe07a');
  });
  sprite(scene, 'item_pizzabox', 14, 8, ({ R }) => {
    R(0, 2, 14, 6, '#e8c08a');
    R(0, 2, 14, 1, '#f4d6a8');
    R(4, 4, 6, 2, '#e8434b');
  });
  sprite(scene, 'item_can', 6, 10, ({ R }) => {
    R(1, 1, 4, 8, '#5ce1e6');
    R(1, 0, 4, 1, '#c8c8d8');
    R(1, 4, 4, 2, '#ffffff');
  });
  sprite(scene, 'item_chips', 10, 12, ({ R }) => {
    R(1, 1, 8, 10, '#ffa94d');
    R(1, 1, 8, 2, '#e8803a');
    R(3, 5, 4, 3, '#ffe07a');
  });
  sprite(scene, 'item_duster', 8, 16, ({ R, P }) => {
    R(3, 7, 2, 9, '#8a5c3c');
    R(1, 1, 6, 7, '#ff9ec4');
    R(0, 2, 8, 4, '#ff9ec4');
    P(2, 2, '#ffd1e6');
    P(5, 4, '#ffd1e6');
  });
  sprite(scene, 'trash_bin', 14, 16, ({ R }) => {
    R(2, 4, 10, 12, '#7a8a9a');
    R(1, 2, 12, 3, '#9aaaba');
    R(5, 0, 4, 2, '#9aaaba');
    R(4, 6, 1, 8, '#6a7a8a');
    R(7, 6, 1, 8, '#6a7a8a');
    R(10, 6, 1, 8, '#6a7a8a');
  });
  sprite(scene, 'dust', 24, 14, ({ R, P }) => {
    R(3, 5, 18, 6, '#b8aec4');
    R(6, 2, 12, 10, '#b8aec4');
    R(8, 4, 3, 2, '#d0c8dc');
    R(15, 6, 3, 2, '#d0c8dc');
    P(2, 3, '#9a90a8');
    P(21, 2, '#9a90a8');
    P(12, 0, '#9a90a8');
  }, { outline: false });
  sprite(scene, 'hamper', 16, 18, ({ R }) => {
    R(2, 3, 12, 14, '#c9a46a');
    R(1, 2, 14, 3, '#e0c08a');
    for (let y = 6; y < 16; y += 3) R(3, y, 10, 1, '#a8844a');
  });
  sprite(scene, 'icon_phone', 12, 18, ({ R }) => {
    R(1, 1, 10, 16, '#2a2440');
    R(2, 3, 8, 11, '#5ce1e6');
    R(2, 3, 8, 3, '#ff7eb6');
    R(5, 15, 2, 1, '#9c86b8');
    R(3, 8, 6, 1, '#ffffff');
    R(3, 10, 4, 1, '#ffffff');
  });
  // pink objective arrow (2 frames for a little pulse)
  sprite(scene, 'marker', 13, 12, ({ R }) => {
    R(1, 0, 11, 4, '#ff3d8b');
    R(2, 4, 9, 2, '#ff3d8b');
    R(3, 6, 7, 2, '#ff3d8b');
    R(4, 8, 5, 1, '#ff3d8b');
    R(5, 9, 3, 1, '#ff3d8b');
    R(6, 10, 1, 1, '#ff3d8b');
    R(2, 1, 4, 1, '#ffb3d1');
  });
  sprite(scene, 'heart', 9, 8, ({ R }) => {
    R(1, 0, 3, 1, '#ff3d8b');
    R(5, 0, 3, 1, '#ff3d8b');
    R(0, 1, 9, 3, '#ff3d8b');
    R(1, 4, 7, 1, '#ff3d8b');
    R(2, 5, 5, 1, '#ff3d8b');
    R(3, 6, 3, 1, '#ff3d8b');
    R(4, 7, 1, 1, '#ff3d8b');
    R(1, 1, 2, 1, '#ffb3d1');
  }, { outline: false });
  sprite(scene, 'heart_big', 9, 8, ({ R }) => {
    R(1, 0, 3, 1, '#ff3d8b');
    R(5, 0, 3, 1, '#ff3d8b');
    R(0, 1, 9, 3, '#ff3d8b');
    R(1, 4, 7, 1, '#ff3d8b');
    R(2, 5, 5, 1, '#ff3d8b');
    R(3, 6, 3, 1, '#ff3d8b');
    R(4, 7, 1, 1, '#ff3d8b');
    R(1, 1, 2, 1, '#ffb3d1');
  });
  sprite(scene, 'heart_empty', 9, 8, ({ R }) => {
    R(1, 0, 3, 1, '#4a3a60');
    R(5, 0, 3, 1, '#4a3a60');
    R(0, 1, 9, 3, '#4a3a60');
    R(1, 4, 7, 1, '#4a3a60');
    R(2, 5, 5, 1, '#4a3a60');
    R(3, 6, 3, 1, '#4a3a60');
    R(4, 7, 1, 1, '#4a3a60');
  });
  sprite(scene, 'sparkle', 7, 7, ({ R }) => {
    R(3, 0, 1, 7, '#fff7c2');
    R(0, 3, 7, 1, '#fff7c2');
    R(2, 2, 3, 3, '#ffffff');
  }, { outline: false });
  sprite(scene, 'pixel', 2, 2, ({ R }) => R(0, 0, 2, 2, '#ffffff'), { outline: false });
  sprite(scene, 'shadow', 14, 5, ({ ctx }) => {
    ctx.globalAlpha = 0.28;
    ellipse(ctx, 7, 2, 6, 2, '#1a1020');
    ctx.globalAlpha = 1;
  }, { outline: false });
  // emote bubbles
  const bubble = (key, drawIcon) =>
    sprite(scene, key, 14, 14, ({ R, P }) => {
      R(1, 0, 12, 11, '#ffffff');
      R(0, 1, 14, 9, '#ffffff');
      R(5, 11, 3, 1, '#ffffff');
      R(6, 12, 1, 1, '#ffffff');
      drawIcon(R, P);
    });
  bubble('emote_angry', (R) => {
    // cartoon anger vein: four little arcs bending away from the centre
    const c = '#ff2d3d';
    R(5, 1, 2, 3, c); R(2, 3, 4, 2, c); // top-left
    R(8, 1, 2, 3, c); R(9, 3, 4, 2, c); // top-right
    R(2, 6, 4, 2, c); R(5, 7, 2, 3, c); // bottom-left
    R(9, 6, 4, 2, c); R(8, 7, 2, 3, c); // bottom-right
  });
  bubble('emote_heart', (R) => {
    R(3, 3, 3, 1, '#ff3d8b'); R(8, 3, 3, 1, '#ff3d8b'); R(2, 4, 10, 2, '#ff3d8b');
    R(3, 6, 8, 1, '#ff3d8b'); R(4, 7, 6, 1, '#ff3d8b'); R(6, 8, 2, 1, '#ff3d8b');
  });
  bubble('emote_dots', (R) => {
    R(3, 5, 2, 2, '#1a1020'); R(6, 5, 2, 2, '#1a1020'); R(9, 5, 2, 2, '#1a1020');
  });
  bubble('emote_exclaim', (R) => {
    R(6, 2, 2, 5, '#ff7a2a'); R(6, 8, 2, 1, '#ff7a2a');
  });
  bubble('emote_music', (R) => {
    R(5, 2, 5, 1, '#6c5ce7'); R(5, 2, 1, 6, '#6c5ce7'); R(9, 2, 1, 5, '#6c5ce7');
    R(3, 7, 3, 2, '#6c5ce7'); R(8, 6, 2, 2, '#6c5ce7');
  });

  // soft glow for lamps / neon (not pixel-perfect on purpose)
  const { c, ctx } = makeCanvas(64, 64);
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  addTexture(scene, 'glow', c);
}

// Painted wall sign (used inside the flower shop)
function signs(scene) {
  const t = 'PETAL PUSHERS';
  const w = textWidth(t, 1) + 12;
  sprite(scene, 'sign_shop_inside', w, 13, ({ R, ctx }) => {
    R(0, 0, w, 13, '#3c8f4f');
    R(1, 1, w - 2, 11, '#fff4ea');
    drawPixelText(ctx, t, 6, 4, '#3c8f4f');
  }, { outline: false });
  const t2 = 'HOME SWEET HOME';
  const w2 = textWidth(t2, 1) + 10;
  sprite(scene, 'sign_home', w2, 11, ({ R, ctx }) => {
    R(0, 0, w2, 11, '#ffd6e8');
    R(1, 1, w2 - 2, 9, '#fff4ea');
    drawNeonText(ctx, t2, 5, 3, '#ff3d8b', '#ff7eb6');
  }, { outline: true });
}

function lobby(scene) {
  sprite(scene, 'reception_desk', 72, 26, ({ R }) => {
    R(0, 4, 72, 22, '#f4eef6');
    R(0, 4, 72, 3, '#d9b45a');
    R(0, 22, 72, 4, '#1d2140');
    for (let x = 6; x < 72; x += 12) R(x, 10, 6, 10, '#e2d8ea');
    R(10, 0, 8, 4, '#2a2a3a'); // monitor
    R(11, 1, 6, 2, '#5ce1e6');
    R(52, 1, 3, 3, '#ffe07a'); // bell
    R(51, 3, 5, 1, '#b8944a');
  });
  sprite(scene, 'elevator', 32, 40, ({ R, P }) => {
    R(0, 0, 32, 40, '#d9b45a');
    R(2, 6, 28, 34, '#8a8fa8');
    R(3, 7, 12, 33, '#b8bdd0');
    R(17, 7, 12, 33, '#b8bdd0');
    R(15, 7, 2, 33, '#5a5f78');
    R(10, 1, 12, 4, '#1a1020');
    P(12, 3, '#ff3d8b');
    P(14, 3, '#ff3d8b');
    P(17, 3, '#ffe07a');
    P(19, 3, '#ffe07a');
  });
  sprite(scene, 'lobby_sofa', 40, 20, ({ R }) => {
    R(0, 4, 40, 12, '#ff7eb6');
    R(0, 4, 40, 3, '#ffa8cf');
    R(0, 2, 5, 16, '#e0609a');
    R(35, 2, 5, 16, '#e0609a');
    R(2, 16, 3, 3, '#3a2a30');
    R(35, 16, 3, 3, '#3a2a30');
  });
  const t = 'SKYLINE TOWER';
  const w = textWidth(t, 1) + 12;
  sprite(scene, 'sign_tower', w, 13, ({ R, ctx }) => {
    R(0, 0, w, 13, '#d9b45a');
    R(1, 1, w - 2, 11, '#1d2140');
    drawNeonText(ctx, t, 6, 4, '#5ce1e6', '#9ff0f2');
  }, { outline: false });
}

export function generateProps(scene) {
  lobby(scene);
  palm(scene);
  streetlight(scene);
  bench(scene);
  smallProps(scene);
  cars(scene);
  furniture(scene);
  items(scene);
  signs(scene);
  generateFood(scene);
  generateNight(scene);
  generateTrips(scene);
  generateFinale(scene);
  generatePlants(scene);
  generateExtras(scene);
}

export { seeded };
