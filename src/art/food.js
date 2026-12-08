// Pixel-art food for Chilly's (Mission 003), the takeout bag,
// the restaurant furniture and the tiny rom-com that plays on the TV.
import { makeCanvas, rect, px, ellipse, outlineRegion, addTexture } from './canvas.js';
import { drawNeonText, textWidth } from './pixelFont.js';

const O = '#1a1020';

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
}

// 16x16 dish icons: food_<id> (ids match data/food.js)
const DRAW = {
  sushi: ({ R, P }) => {
    R(1, 11, 14, 3, '#3a3448'); // board
    [[2, 6], [9, 6]].forEach(([x, y]) => {
      R(x, y, 6, 5, '#2b4a2e');
      R(x + 1, y + 1, 4, 3, '#fff4ea');
      R(x + 2, y + 2, 2, 1, '#ff7a5c');
    });
    R(5, 2, 7, 4, '#fff4ea');
    R(5, 2, 7, 2, '#ff8a5c');
    P(6, 2, '#ffc2a0');
  },
  pizza: ({ R, P, E }) => {
    E(8, 8, 7, 7, '#d98a3a');
    E(8, 8, 6, 6, '#ffd23f');
    [[5, 5], [10, 6], [7, 10], [11, 10], [4, 9]].forEach(([x, y]) => R(x, y, 2, 2, '#e0483a'));
    P(8, 7, '#4fae62');
    P(6, 12, '#4fae62');
  },
  biryani: ({ R, P, E }) => {
    E(8, 9, 7, 4, '#c0c4d0');
    E(8, 7, 6, 4, '#ffcf6b');
    [[5, 6], [9, 5], [11, 8], [6, 9]].forEach(([x, y]) => P(x, y, '#ffffff'));
    R(7, 6, 3, 2, '#a0502a'); // chicken
    P(4, 8, '#4fae62');
    P(12, 6, '#4fae62');
    R(3, 11, 10, 2, '#9ca0b0');
  },
  tacos: ({ R, P, E }) => {
    E(5, 10, 4, 4, '#f2c25a');
    E(11, 10, 4, 4, '#f2c25a');
    R(2, 7, 6, 2, '#4fae62');
    R(8, 7, 6, 2, '#4fae62');
    P(4, 8, '#e0483a');
    P(11, 8, '#e0483a');
    P(6, 7, '#ffe07a');
    P(12, 7, '#ffe07a');
    R(1, 13, 14, 1, '#c09040');
  },
  chole_bhature: ({ R, E }) => {
    E(6, 7, 5, 5, '#f2cc80'); // puffy bhatura
    E(5, 6, 3, 2, '#ffe0a8');
    E(11, 11, 4, 3, '#9ca0b0');
    E(11, 10, 3, 2, '#b8642a'); // chole
    R(10, 10, 1, 1, '#ffe07a');
    R(12, 9, 1, 1, '#4fae62');
    R(1, 13, 14, 1, '#c0c4d0');
  },
  dal_paranthe: ({ R, P, E }) => {
    E(6, 9, 5, 4, '#e0b060'); // paratha
    R(3, 8, 6, 1, '#c08840');
    P(5, 10, '#c08840');
    P(8, 7, '#fff4a0'); // butter
    E(12, 10, 3, 3, '#9ca0b0');
    E(12, 9, 2, 2, '#ffbf3a'); // dal
    P(12, 8, '#4fae62');
    R(1, 13, 14, 1, '#c0c4d0');
  },
  donuts: ({ R, P, E }) => {
    E(8, 8, 6, 6, '#d99a5a');
    E(8, 7, 5, 5, '#ff7eb6');
    E(8, 8, 2, 2, '#1a1020');
    [[5, 5], [10, 4], [11, 9], [4, 9], [7, 11]].forEach(([x, y], i) => P(x, y, ['#ffffff', '#5ce1e6', '#ffe07a'][i % 3]));
    R(7, 8, 3, 1, '#d99a5a');
  },
  cake: ({ R, P }) => {
    R(2, 6, 12, 8, '#7a4a30');
    R(2, 9, 12, 1, '#ff9ccb');
    R(2, 5, 12, 2, '#ffffff');
    R(3, 7, 1, 1, '#ffffff');
    R(9, 7, 1, 2, '#ffffff');
    R(7, 2, 2, 3, '#ff3d55'); // cherry
    P(8, 1, '#4fae62');
    R(1, 14, 14, 1, '#c0c4d0');
  },
  ice_cream: ({ R, P, E }) => {
    R(6, 9, 4, 6, '#e0a860');
    P(7, 11, '#c08840');
    P(8, 13, '#c08840');
    E(8, 8, 4, 2, '#ffffff');
    E(6, 5, 3, 3, '#ff9ccb');
    E(10, 5, 3, 3, '#7a4a30');
    E(8, 3, 3, 2, '#a0f0b0');
    P(8, 1, '#ff3d55');
  },
};

export function generateFood(scene) {
  Object.entries(DRAW).forEach(([id, draw]) => sprite(scene, `food_${id}`, 16, 16, draw));

  // takeout bag
  sprite(scene, 'item_takeout', 14, 16, ({ R, P }) => {
    R(1, 4, 12, 11, '#c98d5e');
    R(1, 4, 12, 2, '#a77450');
    R(4, 0, 1, 4, '#7a5238');
    R(9, 0, 1, 4, '#7a5238');
    R(4, 0, 6, 1, '#7a5238');
    R(4, 8, 6, 4, '#e0483a'); // Chilly's sticker
    P(6, 9, '#ffe07a');
    P(7, 10, '#ffe07a');
    R(2, 14, 10, 1, '#a77450');
  });

  // Chilly's counter (red and white)
  sprite(scene, 'diner_counter', 96, 30, ({ R }) => {
    R(1, 4, 94, 25, '#e0483a');
    R(1, 1, 94, 5, '#fff4ea');
    R(1, 6, 94, 2, '#b8332a');
    for (let x = 4; x < 92; x += 8) R(x, 12, 4, 14, '#fff4ea');
    R(70, 0, 16, 6, '#3a3448'); // register
    R(72, 0, 12, 2, '#7cf2a5');
    R(10, 0, 8, 3, '#ffe07a'); // bell
    R(13, 0, 2, 1, '#fff4ea');
  });

  // diner table with two red stools
  sprite(scene, 'diner_table', 40, 28, ({ R, E }) => {
    E(6, 20, 5, 3, '#e0483a');
    E(34, 20, 5, 3, '#e0483a');
    R(5, 22, 2, 5, '#9ca0b0');
    R(33, 22, 2, 5, '#9ca0b0');
    E(20, 11, 12, 6, '#fff4ea');
    E(20, 10, 11, 5, '#5ce1e6');
    R(19, 16, 2, 10, '#9ca0b0');
    R(15, 26, 10, 2, '#9ca0b0');
    R(14, 8, 3, 3, '#e0483a'); // ketchup
    R(23, 8, 3, 3, '#ffd23f'); // mustard
  });

  // pizza oven on the back wall
  sprite(scene, 'pizza_oven', 40, 34, ({ R, E }) => {
    R(2, 10, 36, 24, '#a0503a');
    E(20, 10, 18, 9, '#a0503a');
    for (let y = 12; y < 34; y += 5) for (let x = 3 + ((y / 5) % 2) * 3; x < 37; x += 7) R(x, y, 5, 1, '#80402e');
    E(20, 20, 9, 6, '#1a1020');
    E(20, 22, 7, 3, '#ff7a3d');
    E(20, 23, 5, 2, '#ffe07a');
    R(16, 0, 8, 4, '#5a5a6a'); // chimney
  });

  // the big menu board on the wall
  sprite(scene, 'menu_board', 80, 30, ({ R, ctx }) => {
    R(0, 0, 80, 30, '#7a5238');
    R(2, 2, 76, 26, '#22302a');
    drawNeonText(ctx, 'MENU', 32, 4, '#ffe07a', '#ffb000');
    const cols = ['#ffd23f', '#e0483a', '#ffcf6b', '#f2c25a', '#f2cc80', '#e0b060', '#ff7eb6', '#7a4a30', '#ff9ccb'];
    cols.forEach((c, i) => {
      const x = 6 + (i % 3) * 25;
      const y = 12 + Math.floor(i / 3) * 5;
      R(x, y, 3, 3, c);
      R(x + 5, y + 1, 12, 1, '#d0d8d0');
    });
  });

  const t = "CHILLY'S";
  const w = textWidth(t, 1) + 12;
  sprite(scene, 'sign_chillys', w, 13, ({ R, ctx }) => {
    R(0, 0, w, 13, '#2a1030');
    R(1, 1, w - 2, 11, '#3a1838');
    drawNeonText(ctx, t, 6, 4, '#ff6b5c', '#ff3d3d');
  }, { outline: true });

  // the rom-com on the TV: 3 frames, 28x13 (fits the TV screen)
  sprite(scene, 'movie_frames', 28 * 3, 13, ({ R, P }) => {
    for (let f = 0; f < 3; f++) {
      const ox = f * 28;
      R(ox, 0, 28, 13, f === 2 ? '#ffb3d1' : '#6a7ac9');
      R(ox, 9, 28, 4, f === 2 ? '#ff7eb6' : '#3a4a8a');
      if (f < 2) for (let i = 0; i < 6; i++) P(ox + ((i * 7 + f * 3) % 27), (i * 5 + f * 2) % 9, '#c8d8ff'); // rain
      // two people
      const gap = f === 0 ? 10 : f === 1 ? 6 : 3;
      R(ox + 14 - gap - 2, 5, 3, 6, '#1a1020');
      R(ox + 14 + gap - 1, 5, 3, 6, '#1a1020');
      R(ox + 14 - gap - 2, 3, 3, 2, '#1a1020');
      R(ox + 14 + gap - 1, 3, 3, 2, '#1a1020');
      if (f >= 1) {
        // one umbrella
        R(ox + 8, 1, 12, 2, '#ff3d8b');
        R(ox + 13, 3, 1, 3, '#1a1020');
      }
      if (f === 2) {
        R(ox + 12, 0, 1, 1, '#ff3d55');
        R(ox + 14, 0, 1, 1, '#ff3d55');
        R(ox + 12, 1, 3, 1, '#ff3d55');
        P(ox + 13, 2, '#ff3d55');
      }
    }
  }, { outline: false, frames: 28 });

  // small plates of food for the couch picnic (just the dish icons on a plate)
  sprite(scene, 'plate', 18, 8, ({ E }) => {
    E(9, 4, 8, 3, '#c0c4d0');
    E(9, 4, 6, 2, '#ffffff');
  });
}
