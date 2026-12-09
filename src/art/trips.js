// Pixel art for Mission 007 (The Great Getaway): souvenir stickers,
// the backdrop for each place, their props, and the taxi stand.
import { makeCanvas, rect, px, ellipse, outlineRegion, addTexture, seeded } from './canvas.js';
import { drawPixelText } from './pixelFont.js';
import { makeDieCutSticker, makeEmptySticker } from './stickers.js';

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

// ------------------------------------------------------------ stickers (16x16)
const STICKERS = {
  stk_puppy: ({ R, P, E }) => {
    E(8, 10, 5, 4, '#2a2230');
    E(8, 6, 4, 4, '#2a2230');
    R(3, 3, 3, 4, '#1a141e'); // floppy ears
    R(10, 3, 3, 4, '#1a141e');
    P(6, 6, '#ffffff');
    P(10, 6, '#ffffff');
    R(7, 8, 2, 1, '#ff7eb6'); // tongue
    R(4, 13, 2, 2, '#2a2230');
    R(10, 13, 2, 2, '#2a2230');
    P(14, 9, '#2a2230');
  },
  stk_mushroom: ({ R, P, E }) => {
    E(8, 7, 6, 4, '#d9a050');
    E(8, 6, 5, 3, '#e8b868');
    R(6, 9, 4, 5, '#c98d4a');
    P(5, 5, '#f2d090');
    P(10, 6, '#f2d090');
    R(7, 10, 2, 2, '#4fae62'); // herb stuffing
    R(1, 14, 14, 1, '#c0c4d0');
  },
  stk_wristband: ({ R, P, E }) => {
    E(8, 8, 6, 5, '#ff3d8b');
    E(8, 8, 4, 3, '#1a1020');
    P(3, 6, '#ffe07a');
    P(13, 9, '#5ce1e6');
    P(8, 3, '#ffffff');
    R(6, 12, 4, 1, '#ffe07a');
  },
  stk_glasses: ({ R, P }) => {
    R(0, 6, 16, 1, '#ff7eb6');
    const heart = (x) => {
      R(x, 6, 2, 2, '#ff3d8b');
      R(x + 3, 6, 2, 2, '#ff3d8b');
      R(x, 7, 5, 2, '#ff3d8b');
      R(x + 1, 9, 3, 1, '#ff3d8b');
      P(x + 2, 10, '#ff3d8b');
      P(x + 1, 7, '#ffc2df');
    };
    heart(1);
    heart(10);
  },
  stk_mexican: ({ R, P, E }) => {
    E(8, 10, 7, 4, '#f2c25a');
    R(3, 7, 10, 2, '#4fae62');
    P(5, 6, '#e0483a');
    P(9, 6, '#e0483a');
    P(11, 7, '#ffe07a');
    R(4, 4, 2, 3, '#fff4ea');
    R(10, 3, 2, 4, '#fff4ea');
  },
  stk_paddle: ({ R }) => {
    R(7, 0, 2, 10, '#a77450');
    R(5, 9, 6, 6, '#ffd23f');
    R(6, 15, 4, 1, '#ffd23f');
    R(6, 1, 4, 2, '#5a3a28');
  },
  stk_maggi: ({ R, P, E }) => {
    E(8, 10, 7, 4, '#ffffff');
    E(8, 9, 6, 3, '#ffd23f');
    for (let i = 3; i < 13; i += 2) P(i, 8 + (i % 4 === 1 ? 1 : 0), '#e8b030');
    P(6, 9, '#4fae62');
    R(11, 2, 1, 7, '#c4905e'); // fork
    R(10, 2, 3, 1, '#c4905e');
    R(4, 2, 1, 3, 'rgba(255,255,255,0.6)'); // steam
    R(6, 1, 1, 3, 'rgba(255,255,255,0.6)');
  },
  stk_diya: ({ R, P, E }) => {
    E(8, 11, 7, 3, '#4f9a5c'); // leaf plate
    E(8, 11, 5, 2, '#5fae6b');
    E(8, 9, 3, 2, '#c4703e'); // clay diya
    R(8, 4, 1, 4, '#ffd23f');
    P(8, 3, '#fff4ea');
    P(3, 10, '#ff7a3d'); // flowers
    P(13, 11, '#ffd23f');
    P(4, 12, '#ff3d8b');
  },
  stk_orchid: ({ R, P, E }) => {
    R(7, 8, 2, 8, '#4f9a5c');
    E(5, 5, 3, 3, '#c86fe0');
    E(11, 5, 3, 3, '#c86fe0');
    E(8, 3, 2, 2, '#d890f0');
    E(8, 7, 2, 2, '#d890f0');
    P(8, 5, '#ffe07a');
    R(3, 12, 4, 2, '#5fae6b');
  },
  stk_tea: ({ R, P, E }) => {
    E(5, 8, 4, 2, '#4fae62');
    E(11, 6, 4, 2, '#5fc06b');
    E(8, 11, 4, 2, '#3f8e4c');
    P(5, 8, '#2f6e3a');
    P(11, 6, '#2f6e3a');
    R(8, 1, 1, 4, '#5a3a28');
  },
  stk_cake: ({ R, P }) => {
    R(2, 8, 12, 6, '#ffc2df');
    R(2, 8, 12, 2, '#ffffff');
    R(3, 11, 10, 1, '#ff7eb6');
    [4, 8, 11].forEach((x) => {
      R(x, 4, 1, 4, ['#5ce1e6', '#ffe07a', '#7cf2a5'][x % 3]);
      P(x, 3, '#ff7a3d');
    });
    R(1, 14, 14, 1, '#c0c4d0');
  },
  stk_ramen: ({ R, P }) => {
    R(1, 6, 14, 9, '#1a1020');
    R(2, 7, 12, 7, '#b8332a'); // bento box
    R(3, 8, 7, 5, '#f2d49b'); // broth + noodles
    R(4, 9, 5, 1, '#ffe07a');
    R(4, 11, 5, 1, '#ffe07a');
    P(5, 10, '#ffffff'); // egg
    P(6, 10, '#ffb000');
    R(11, 8, 2, 2, '#4fae62');
    R(11, 11, 2, 2, '#ff7eb6');
    R(0, 4, 16, 1, '#c4905e'); // chopsticks
  },
  stk_catcap: ({ R, P, E }) => {
    E(8, 10, 6, 4, '#9c7bd8');
    R(2, 10, 12, 4, '#9c7bd8');
    R(2, 13, 12, 2, '#7a5cc0');
    R(3, 4, 3, 4, '#9c7bd8'); // ears
    R(10, 4, 3, 4, '#9c7bd8');
    P(4, 5, '#ffc2df');
    P(11, 5, '#ffc2df');
    for (let x = 3; x < 13; x += 3) P(x, 12, '#c8b4f0');
  },
  stk_coat: ({ R, P }) => {
    R(4, 2, 8, 13, '#c9a070');
    R(2, 4, 2, 9, '#b88e5e');
    R(12, 4, 2, 9, '#b88e5e');
    R(6, 2, 4, 3, '#e3c294'); // collar
    R(4, 8, 8, 1, '#8a6a42'); // belt
    P(7, 6, '#5a3a28');
    P(7, 10, '#5a3a28');
    P(9, 6, '#5a3a28');
    P(9, 10, '#5a3a28');
  },
  stk_pendant: ({ R, P }) => {
    for (let i = 0; i < 7; i++) {
      P(2 + i, 1 + i, '#e8e0f0');
      P(13 - i, 1 + i, '#e8e0f0');
    }
    R(6, 8, 4, 4, '#c2185b');
    R(5, 9, 6, 2, '#c2185b');
    R(7, 7, 2, 6, '#c2185b');
    P(7, 9, '#ffe07a');
    P(8, 10, '#ff7eb6');
  },
  stk_shoes: ({ R, P }) => {
    // big pair
    R(1, 4, 8, 4, '#3a7ed6');
    R(1, 7, 9, 2, '#ffffff');
    R(2, 4, 3, 1, '#ffffff');
    // small pair
    R(8, 10, 6, 3, '#5ca8f0');
    R(8, 12, 7, 2, '#ffffff');
    R(9, 10, 2, 1, '#ffffff');
    P(5, 5, '#1a1020');
  },
  stk_goggles: ({ R, P, E }) => {
    R(0, 7, 16, 2, '#1a1020');
    E(5, 8, 4, 3, '#5ce1e6');
    E(11, 8, 4, 3, '#5ce1e6');
    E(5, 8, 2, 1, '#bff6f8');
    E(11, 8, 2, 1, '#bff6f8');
    R(7, 7, 2, 2, '#ff7a3d');
    R(13, 1, 2, 6, '#ffd23f'); // snorkel
    P(13, 0, '#ff7a3d');
  },
  stk_mic: ({ R, P, E }) => {
    E(10, 5, 4, 4, '#c0c4d0');
    E(10, 5, 3, 3, '#9ca0b0');
    P(9, 4, '#ffffff');
    for (let i = 0; i < 6; i++) R(7 - i, 8 + i, 2, 2, '#2a2440');
    P(3, 11, '#ff3d8b');
  },
};

// ------------------------------------------------------------ backdrops (320x64)
function backdrop(scene, key, top, bottom, draw) {
  const { c, ctx } = makeCanvas(320, 64);
  const [r1, g1, b1] = top;
  const [r2, g2, b2] = bottom;
  for (let y = 0; y < 64; y++) {
    const t = y / 63;
    rect(ctx, 0, y, 320, 1, `rgb(${Math.round(r1 + (r2 - r1) * t)},${Math.round(g1 + (g2 - g1) * t)},${Math.round(b1 + (b2 - b1) * t)})`);
  }
  draw(ctx, seeded(key.length * 13));
  addTexture(scene, key, c);
}

function mountains(ctx, base, h, color, seed, snow = null) {
  const r = seeded(seed);
  let y = base - h * 0.5;
  for (let x = 0; x < 320; x++) {
    y += (r() - 0.5) * 3;
    if (x % 60 < 30) y -= 0.35;
    else y += 0.35;
    y = Math.max(base - h, Math.min(base - 4, y));
    rect(ctx, x, Math.round(y), 1, 64 - Math.round(y), color);
    if (snow && y < base - h * 0.6) rect(ctx, x, Math.round(y), 1, 3, snow);
  }
}

function backdrops(scene) {
  // Lucknow: palace arches at night, string lights, marigolds
  backdrop(scene, 'bg_lucknow', [26, 14, 46], [70, 30, 70], (ctx, r) => {
    for (let i = 0; i < 40; i++) px(ctx, Math.floor(r() * 320), Math.floor(r() * 30), '#e8e0ff');
    rect(ctx, 40, 26, 240, 38, '#5a2a4a');
    for (let x = 52; x < 280; x += 36) {
      ellipse(ctx, x + 10, 40, 9, 10, '#2a1030');
      rect(ctx, x + 1, 40, 18, 24, '#2a1030');
      ellipse(ctx, x + 10, 41, 7, 8, '#ffb347');
      rect(ctx, x + 3, 41, 14, 23, '#ffb347');
    }
    [70, 160, 250].forEach((x) => {
      ellipse(ctx, x, 20, 14, 10, '#6a3458');
      rect(ctx, x - 1, 6, 2, 6, '#ffc94a');
    });
    for (let x = 0; x < 320; x += 4) {
      const y = 52 + Math.round(Math.sin(x / 20) * 4);
      px(ctx, x, y, x % 8 ? '#ff9a1f' : '#ffd23f');
      px(ctx, x + 1, y + 1, '#ff7a1f');
    }
  });
  // Ahmedabad: concert stage, lights, big screen
  backdrop(scene, 'bg_ahmedabad', [10, 6, 24], [40, 16, 60], (ctx, r) => {
    for (let i = 0; i < 5; i++) {
      ctx.globalAlpha = 0.18;
      const x = 30 + i * 65;
      for (let y = 0; y < 50; y++) rect(ctx, x - y * 0.4, y, 6 + y * 0.8, 1, ['#ff3d8b', '#5ce1e6', '#ffe07a'][i % 3]);
      ctx.globalAlpha = 1;
    }
    rect(ctx, 60, 6, 200, 3, '#5a5a6a'); // truss
    rect(ctx, 60, 6, 3, 50, '#5a5a6a');
    rect(ctx, 257, 6, 3, 50, '#5a5a6a');
    rect(ctx, 110, 14, 100, 30, '#2a1838'); // screen
    rect(ctx, 112, 16, 96, 26, '#ff3d8b');
    ellipse(ctx, 152, 25, 7, 6, '#ffffff');
    ellipse(ctx, 166, 25, 7, 6, '#ffffff');
    for (let y = 0; y < 10; y++) rect(ctx, 146 + y, 28 + y, 26 - y * 2, 1, '#ffffff');
    rect(ctx, 40, 46, 240, 8, '#3a2a48'); // stage
    for (let x = 0; x < 320; x += 7) {
      const hh = 6 + Math.floor(r() * 5);
      rect(ctx, x, 64 - hh, 6, hh, '#120a1e');
      if (r() > 0.5) rect(ctx, x + 2, 64 - hh - 4, 1, 4, '#120a1e');
      if (r() > 0.6) px(ctx, x + 2, 64 - hh - 4, ['#ff3d8b', '#5ce1e6', '#7cf2a5'][Math.floor(r() * 3)]);
    }
  });
  // Rishikesh: green mountains, a hanging bridge
  backdrop(scene, 'bg_rishikesh', [150, 200, 240], [210, 235, 245], (ctx) => {
    mountains(ctx, 56, 44, '#7fae8a', 3);
    mountains(ctx, 62, 30, '#4f8a5c', 7);
    for (let x = 0; x < 320; x++) {
      const y = 34 + Math.round(((x - 160) * (x - 160)) / 2600);
      px(ctx, x, y, '#e8e0d0');
      if (x % 10 === 0) rect(ctx, x, y - 6, 1, 6, '#c8c0b0');
    }
    rect(ctx, 0, 27, 4, 20, '#d06a3a');
    rect(ctx, 316, 27, 4, 20, '#d06a3a');
  });
  // Sikkim: snowy peaks, pines
  backdrop(scene, 'bg_sikkim', [170, 200, 235], [225, 235, 248], (ctx, r) => {
    mountains(ctx, 50, 46, '#8a9ab8', 11, '#ffffff');
    mountains(ctx, 60, 26, '#6a7a98', 5, '#eef2fb');
    for (let x = 4; x < 320; x += 11 + Math.floor(r() * 6)) {
      const h = 10 + Math.floor(r() * 8);
      for (let i = 0; i < h; i++) rect(ctx, x - Math.floor(i / 3), 64 - h + i, 1 + Math.floor(i / 3) * 2, 1, '#2f5a48');
      px(ctx, x, 64 - h, '#ffffff');
    }
  });
  // Thailand: emerald sea, limestone islands
  backdrop(scene, 'bg_thailand', [120, 200, 245], [200, 240, 250], (ctx, r) => {
    rect(ctx, 0, 36, 320, 28, '#1fb3a0');
    for (let i = 0; i < 30; i++) rect(ctx, Math.floor(r() * 310), 38 + Math.floor(r() * 24), 6, 1, '#7fe6d0');
    [[40, 22, 16], [90, 16, 10], [210, 26, 20], [270, 18, 12]].forEach(([x, top, w]) => {
      ellipse(ctx, x, top + 6, w / 2, 6, '#3f9a5c');
      rect(ctx, x - w / 2, top + 6, w, 36 - top - 6, '#8a8a7a');
      rect(ctx, x - w / 2 + 2, top + 10, 2, 36 - top - 12, '#a8a898');
    });
    ellipse(ctx, 280, 10, 6, 6, '#fff4b0');
  });
}

// ------------------------------------------------------------ props
function props(scene) {
  // taxi stand
  sprite(scene, 'taxi_parked', 44, 24, ({ R, E }) => {
    R(2, 10, 40, 9, '#ffd23f');
    R(8, 3, 26, 8, '#ffd23f');
    R(11, 4, 9, 6, '#9ad8f0');
    R(22, 4, 9, 6, '#9ad8f0');
    R(15, 0, 12, 3, '#1a1020');
    R(16, 1, 10, 1, '#ffffff');
    for (let x = 4; x < 40; x += 4) R(x, 13, 2, 2, '#1a1020');
    E(11, 20, 4, 4, '#1a1020');
    E(33, 20, 4, 4, '#1a1020');
    E(11, 20, 1, 1, '#c0c4d0');
    E(33, 20, 1, 1, '#c0c4d0');
    R(40, 12, 2, 2, '#fff4b0');
  });
  sprite(scene, 'taxi_sign', 26, 40, ({ R, ctx }) => {
    R(12, 12, 2, 28, '#5a5a6a');
    R(1, 0, 24, 13, '#ffd23f');
    R(2, 1, 22, 11, '#1a1020');
    drawPixelText(ctx, 'TAXI', 5, 4, '#ffd23f');
  });

  // Lucknow
  sprite(scene, 'mandap', 72, 60, ({ R, P }) => {
    R(2, 50, 68, 9, '#c94a3a');
    R(2, 50, 68, 2, '#ffc94a');
    [4, 64].forEach((x) => {
      R(x, 14, 4, 37, '#ffc94a');
      R(x + 1, 14, 1, 37, '#fff0a0');
    });
    R(0, 6, 72, 9, '#c2185b');
    R(0, 12, 72, 3, '#ffc94a');
    R(20, 0, 32, 8, '#c2185b');
    R(34, 0, 4, 2, '#ffc94a');
    for (let x = 6; x < 66; x += 6) for (let y = 15; y < 34; y += 3) P(x + (y % 6 === 0 ? 1 : 0), y, y % 2 ? '#ff9a1f' : '#ffd23f');
    R(30, 40, 12, 10, '#ff7a1f'); // sacred fire stand
    R(33, 36, 6, 4, '#ffd23f');
  });
  sprite(scene, 'wedding_table', 40, 26, ({ R, E }) => {
    E(6, 20, 5, 4, '#ffc94a');
    E(34, 20, 5, 4, '#ffc94a');
    R(4, 8, 32, 12, '#fff4ea');
    R(4, 8, 32, 2, '#ffffff');
    for (let x = 6; x < 36; x += 6) R(x, 18, 3, 2, '#ff9a1f');
    R(12, 5, 4, 3, '#c0c4d0');
    R(24, 5, 4, 3, '#c0c4d0');
    R(19, 3, 2, 5, '#ff3d55');
  });
  sprite(scene, 'marigold_pole', 10, 44, ({ R, P }) => {
    R(4, 6, 2, 38, '#c4905e');
    for (let y = 2; y < 40; y += 3) {
      P(2 + (y % 2), y, '#ff9a1f');
      P(7 - (y % 2), y + 1, '#ffd23f');
    }
    R(2, 0, 6, 4, '#ff7a1f');
  });
  sprite(scene, 'buffet', 72, 30, ({ R, E }) => {
    R(1, 8, 70, 21, '#8a1f3a');
    R(1, 6, 70, 4, '#fff4ea');
    for (let x = 6; x < 70; x += 16) {
      E(x + 4, 5, 6, 3, '#c9a040');
      E(x + 4, 3, 5, 2, '#e8c35a');
    }
    for (let x = 4; x < 70; x += 8) R(x, 16, 4, 1, '#ffc94a');
  });
  sprite(scene, 'puppy_world', 14, 10, ({ R, P, E }) => {
    E(7, 6, 5, 3, '#2a2230');
    E(11, 3, 3, 3, '#2a2230');
    R(12, 0, 2, 3, '#1a141e');
    P(12, 3, '#ffffff');
    R(2, 8, 2, 2, '#2a2230');
    R(9, 8, 2, 2, '#2a2230');
    P(1, 4, '#2a2230');
  });

  // Ahmedabad
  sprite(scene, 'speaker_stack', 24, 44, ({ R, E }) => {
    R(1, 0, 22, 44, '#2a2440');
    [10, 30].forEach((y) => {
      E(12, y, 8, 8, '#1a1020');
      E(12, y, 4, 4, '#3a3448');
      E(12, y, 1, 1, '#5ce1e6');
    });
    R(3, 40, 18, 2, '#ff3d8b');
  });
  sprite(scene, 'crowd', 64, 26, ({ R, P, E }) => {
    // people seen from behind, arms up, wristbands glowing
    const r = seeded(5);
    const shirts = ['#5a4a88', '#4a5a98', '#6a4a78', '#3a5a78'];
    for (let x = 1; x < 60; x += 8) {
      const top = 8 + Math.floor(r() * 4);
      const c = shirts[Math.floor(r() * shirts.length)];
      R(x, top + 5, 7, 26 - top - 5, c);
      E(x + 3, top + 2, 3, 3, '#2a1a2a');
      if (r() > 0.35) {
        R(x + 6, top - 4, 1, 8, c);
        P(x + 6, top - 4, ['#ff3d8b', '#5ce1e6', '#ffe07a', '#7cf2a5'][Math.floor(r() * 4)]);
      }
    }
  });
  sprite(scene, 'merch_stall', 56, 40, ({ R, ctx }) => {
    R(2, 18, 52, 22, '#3a3448');
    R(0, 4, 56, 14, '#5ce1e6');
    for (let x = 0; x < 56; x += 8) R(x, 4, 4, 14, '#ff3d8b');
    R(4, 22, 48, 3, '#fff4ea');
    drawPixelText(ctx, 'MERCH', 18, 28, '#ffe07a');
  });
  sprite(scene, 'food_truck', 66, 40, ({ R, E, ctx }) => {
    R(2, 6, 62, 26, '#7cf2a5');
    R(2, 6, 62, 4, '#5ac080');
    R(10, 12, 34, 12, '#1a1020');
    R(12, 14, 30, 8, '#ffe07a');
    R(8, 22, 38, 2, '#c0c4d0');
    R(48, 12, 12, 10, '#9ad8f0');
    drawPixelText(ctx, 'TACO', 16, 15, '#e0483a');
    E(14, 33, 5, 5, '#1a1020');
    E(52, 33, 5, 5, '#1a1020');
  });
  sprite(scene, 'barrier', 48, 14, ({ R }) => {
    R(0, 2, 48, 2, '#9ca0b0');
    R(0, 10, 48, 2, '#9ca0b0');
    for (let x = 0; x < 48; x += 6) R(x, 2, 2, 12, '#9ca0b0');
  });

  // Rishikesh
  sprite(scene, 'raft', 52, 22, ({ R, E }) => {
    E(26, 12, 25, 9, '#ff7a3d');
    E(26, 12, 20, 6, '#e05a2a');
    R(12, 9, 2, 7, '#ffd23f');
    R(25, 9, 2, 7, '#ffd23f');
    R(38, 9, 2, 7, '#ffd23f');
  });
  sprite(scene, 'tea_stall', 52, 44, ({ R, ctx }) => {
    R(4, 18, 44, 26, '#a77450');
    R(0, 8, 52, 10, '#ffd23f');
    R(0, 16, 52, 2, '#c4a020');
    R(6, 22, 40, 3, '#fff4ea');
    R(10, 14, 32, 1, '#e0483a');
    drawPixelText(ctx, 'MAGGI', 15, 10, '#e0483a');
    R(36, 24, 6, 6, '#c0c4d0'); // kettle
    R(41, 25, 2, 2, '#c0c4d0');
  });
  sprite(scene, 'pine', 22, 44, ({ R }) => {
    R(10, 34, 3, 10, '#6b4630');
    for (let i = 0; i < 34; i++) R(11 - Math.floor(i / 3.4), i, 1 + Math.floor(i / 3.4) * 2, 1, i % 8 < 2 ? '#3f7e4a' : '#2f6e3a');
  });
  sprite(scene, 'pine_snow', 22, 44, ({ R }) => {
    R(10, 34, 3, 10, '#6b4630');
    for (let i = 0; i < 34; i++) R(11 - Math.floor(i / 3.4), i, 1 + Math.floor(i / 3.4) * 2, 1, i % 8 < 2 ? '#ffffff' : '#2f5a48');
  });
  sprite(scene, 'rock', 20, 12, ({ E, P }) => {
    E(10, 7, 9, 5, '#9c9aa8');
    E(9, 6, 6, 3, '#b8b6c4');
    P(6, 5, '#d0d0dc');
  });

  // Sikkim
  sprite(scene, 'prayer_flags', 96, 22, ({ R }) => {
    R(0, 2, 2, 20, '#7a5238');
    R(94, 2, 2, 20, '#7a5238');
    const cols = ['#3a7ed6', '#ffffff', '#e0483a', '#4fae62', '#ffd23f'];
    for (let x = 4; x < 92; x += 6) {
      const y = 3 + Math.round(Math.sin((x / 92) * Math.PI) * 5);
      R(x, y, 5, 6, cols[(x / 6) % 5 | 0]);
    }
  });
  sprite(scene, 'tea_bush', 26, 14, ({ E, P }) => {
    E(13, 8, 12, 6, '#3f8e4c');
    E(13, 6, 10, 4, '#4fae62');
    for (let i = 0; i < 6; i++) P(5 + i * 3, 4 + (i % 2), '#7cd08a');
  });
  sprite(scene, 'snowman', 18, 26, ({ R, P, E }) => {
    E(9, 19, 7, 6, '#ffffff');
    E(9, 8, 5, 5, '#ffffff');
    P(7, 7, '#1a1020');
    P(11, 7, '#1a1020');
    R(9, 9, 3, 1, '#ff7a3d');
    R(4, 12, 10, 2, '#e0483a');
    R(5, 1, 8, 3, '#9c7bd8');
    R(6, 0, 1, 1, '#9c7bd8');
    R(11, 0, 1, 1, '#9c7bd8');
  });
  sprite(scene, 'coat_stand', 16, 34, ({ R }) => {
    R(7, 4, 2, 28, '#5a3a28');
    R(3, 32, 10, 2, '#5a3a28');
    R(4, 6, 8, 14, '#c9a070');
    R(5, 6, 6, 3, '#e3c294');
    R(4, 13, 8, 1, '#8a6a42');
  });

  // Thailand
  sprite(scene, 'ferry_cabin', 96, 48, ({ R }) => {
    R(2, 10, 92, 38, '#ffffff');
    R(0, 4, 96, 8, '#2a8fd0');
    for (let x = 8; x < 90; x += 16) R(x, 18, 10, 10, '#9ad8f0');
    R(42, 30, 12, 18, '#2a8fd0');
    R(2, 44, 92, 4, '#c0d0e0');
  });
  sprite(scene, 'rail', 64, 14, ({ R }) => {
    R(0, 2, 64, 2, '#c0d0e0');
    R(0, 8, 64, 2, '#c0d0e0');
    for (let x = 0; x < 64; x += 8) R(x, 2, 2, 12, '#9aa8b8');
  });
  sprite(scene, 'life_ring', 16, 16, ({ E, R }) => {
    E(8, 8, 7, 7, '#ff3d3d');
    E(8, 8, 4, 4, '#1a1020');
    R(7, 1, 2, 3, '#ffffff');
    R(7, 12, 2, 3, '#ffffff');
    R(1, 7, 3, 2, '#ffffff');
    R(12, 7, 3, 2, '#ffffff');
  });
  sprite(scene, 'karaoke_box', 22, 28, ({ R }) => {
    R(1, 6, 20, 22, '#3a3448');
    R(3, 8, 16, 9, '#1a1020');
    R(4, 9, 14, 7, '#ff3d8b');
    R(5, 11, 8, 1, '#ffffff');
    R(5, 13, 10, 1, '#ffffff');
    R(5, 20, 4, 4, '#5ce1e6');
    R(13, 20, 4, 4, '#5ce1e6');
    R(8, 0, 6, 6, '#c0c4d0');
  });
  sprite(scene, 'souvenir_stand', 40, 32, ({ R, P }) => {
    R(2, 14, 36, 18, '#c4905e');
    R(0, 4, 40, 10, '#ff7eb6');
    for (let x = 0; x < 40; x += 8) R(x, 4, 4, 10, '#fff4ea');
    for (let x = 6; x < 36; x += 6) P(x, 17, ['#c2185b', '#5ce1e6', '#ffd23f'][x % 3]);
  });
}

export function generateTrips(scene) {
  Object.entries(STICKERS).forEach(([key, draw]) => sprite(scene, key, 16, 16, draw));
  // a sticker that hasn't been found yet (grey silhouette)
  sprite(scene, 'stk_locked', 16, 16, ({ R, E }) => {
    E(8, 8, 7, 7, '#3a2a50');
    R(7, 4, 2, 5, '#6a5a80');
    R(7, 11, 2, 2, '#6a5a80');
  });
  // big die-cut versions for the scrapbook: 'stkd_puppy' etc.
  Object.keys(STICKERS).forEach((key) => makeDieCutSticker(scene, key, key.replace('stk_', 'stkd_')));
  makeEmptySticker(scene, 'stkd_empty');
  backdrops(scene);
  props(scene);
}
