// Pixel art for the city extras: Jash's black Hyryder, the hidden Messi
// jersey, and the animals you can pet around Ocean Drive.
import { makeCanvas, rect, px, ellipse, outlineRegion, addTexture } from './canvas.js';

const O = '#1a1020';

function sprite(scene, key, w, h, draw, { outline = true, frames = 0 } = {}) {
  const { c, ctx } = makeCanvas(w, h);
  const R = (x, y, ww, hh, col) => rect(ctx, x, y, ww, hh, col);
  const P = (x, y, col) => px(ctx, x, y, col);
  const E = (x, y, rx, ry, col) => ellipse(ctx, x, y, rx, ry, col);
  draw({ ctx, R, P, E, w, h });
  if (outline) {
    if (frames) for (let f = 0; f < w / frames; f++) outlineRegion(ctx, f * frames, 0, frames, h, O);
    else outlineRegion(ctx, 0, 0, w, h, O);
  }
  if (frames) addTexture(scene, key, c, frames, h);
  else addTexture(scene, key, c);
}

export function generateExtras(scene) {
  // Jash's black Toyota Hyryder, parked nose-in: we see the back of it
  sprite(scene, 'hyryder', 30, 36, ({ R, P, E }) => {
    R(4, 2, 22, 4, '#2a2a33'); // roof
    R(5, 1, 1, 2, '#8a8a99'); // roof rails
    R(24, 1, 1, 2, '#8a8a99');
    R(2, 6, 26, 24, '#16141c'); // body
    R(2, 6, 26, 1, '#3a3848');
    R(5, 8, 20, 9, '#2c3a52'); // rear window
    R(6, 9, 6, 1, '#6a84a8');
    R(6, 10, 3, 1, '#4a5e80');
    R(2, 19, 26, 2, '#c82a3a'); // full-width tail light bar
    R(2, 19, 4, 4, '#ff4a5a');
    R(24, 19, 4, 4, '#ff4a5a');
    R(11, 23, 8, 4, '#e8e8f0'); // number plate
    R(12, 24, 6, 1, '#3a3a4a');
    R(12, 25, 4, 1, '#3a3a4a');
    R(13, 18, 4, 1, '#b8b8c8'); // badge
    R(1, 28, 28, 3, '#0e0c12'); // bumper
    R(3, 31, 6, 5, '#1f1b26'); // tyres
    R(21, 31, 6, 5, '#1f1b26');
    E(15, 7, 2, 1, '#2a2a33'); // shark fin
    P(4, 7, '#5a5a6a');
    P(25, 7, '#5a5a6a');
  });

  // the jetski at the beach (faces right; flipped in code to face left)
  sprite(scene, 'jetski', 34, 16, ({ R, P }) => {
    R(3, 9, 26, 4, '#f4f1ea'); // hull
    R(5, 13, 22, 1, '#c9c4d6');
    R(29, 9, 2, 3, '#f4f1ea'); R(31, 9, 2, 2, '#f4f1ea'); // pointy nose
    R(2, 8, 4, 3, '#f4f1ea');
    R(3, 11, 28, 1, '#ff3d8b'); // pink racing stripe
    R(20, 10, 9, 1, '#ff7eb6');
    R(5, 6, 22, 3, '#ffffff'); // deck
    R(18, 5, 9, 2, '#ff3d8b'); // front cowl
    R(19, 5, 4, 1, '#ffa0c8');
    R(8, 4, 9, 3, '#2a2236'); // seat
    R(9, 4, 6, 1, '#4a3d5c');
    R(22, 1, 1, 5, '#3a3448'); // handlebar post
    R(20, 1, 5, 1, '#3a3448');
    P(20, 1, '#16141c'); P(24, 1, '#16141c');
    R(27, 7, 2, 1, '#9fe8ff'); // windshield glint
  });

  // the Messi jersey: sky blue and white stripes, number 10
  sprite(scene, 'item_jersey', 16, 16, ({ R }) => {
    R(3, 2, 10, 13, '#ffffff');
    R(5, 2, 2, 13, '#7ec8f0');
    R(9, 2, 2, 13, '#7ec8f0');
    R(0, 3, 4, 5, '#ffffff');
    R(12, 3, 4, 5, '#ffffff');
    R(0, 3, 2, 5, '#7ec8f0');
    R(14, 3, 2, 5, '#7ec8f0');
    R(6, 1, 4, 2, '#1a1020');
    R(6, 7, 1, 4, '#1a1020'); // 1
    R(8, 7, 3, 4, '#1a1020'); // 0
    R(9, 8, 1, 2, '#ffffff');
  });
  // the jersey folded on top of an old box, half hidden
  sprite(scene, 'jersey_box', 20, 16, ({ R }) => {
    R(1, 6, 18, 10, '#a77450');
    R(1, 6, 18, 2, '#c98d5e');
    R(9, 8, 2, 8, '#7a5238');
    R(3, 2, 14, 6, '#ffffff');
    R(6, 2, 2, 6, '#7ec8f0');
    R(11, 2, 2, 6, '#7ec8f0');
  });

  // a fluffy brown dog: 2 frames (sit, tail wag)
  sprite(scene, 'dog', 40, 18, ({ R, P, E }) => {
    for (let f = 0; f < 2; f++) {
      const o = f * 20;
      E(o + 9, 12, 6, 5, '#c98d5e'); // body
      E(o + 9, 6, 5, 4, '#d9a070'); // head
      R(o + 3, 3, 3, 6, '#8a5a3a'); // ears
      R(o + 12, 3, 3, 6, '#8a5a3a');
      P(o + 7, 6, O);
      P(o + 11, 6, O);
      R(o + 8, 8, 3, 2, '#f2e0c8');
      P(o + 9, 8, O);
      R(o + 5, 15, 3, 3, '#d9a070'); // paws
      R(o + 11, 15, 3, 3, '#d9a070');
      R(o + 7, 10, 5, 1, '#e8434b'); // collar
      if (f === 0) R(o + 15, 12, 4, 2, '#c98d5e');
      else R(o + 15, 8, 2, 5, '#c98d5e');
    }
  }, { frames: 20 });

  // a tiny black puppy (looks a lot like Kallu)
  sprite(scene, 'puppy_black', 28, 14, ({ R, P, E }) => {
    for (let f = 0; f < 2; f++) {
      const o = f * 14;
      E(o + 6, 10, 4, 3, '#2a2430');
      E(o + 6, 5, 4, 3, '#3a3440');
      R(o + 2, 3, 2, 4, '#1e1a24');
      R(o + 9, 3, 2, 4, '#1e1a24');
      P(o + 5, 5, '#ffffff');
      P(o + 8, 5, '#ffffff');
      P(o + 6, 7, '#ff7eb6');
      R(o + 3, 12, 2, 2, '#3a3440');
      R(o + 8, 12, 2, 2, '#3a3440');
      if (f === 0) R(o + 10, 9, 3, 1, '#2a2430');
      else R(o + 10, 7, 1, 3, '#2a2430');
    }
  }, { frames: 14 });

  // a black cat with green eyes
  sprite(scene, 'cat_black', 28, 12, ({ R, P }) => {
    for (let f = 0; f < 2; f++) {
      const o = f * 14;
      R(o + 3, 5, 7, 6, '#2a2430');
      R(o + 4, 1, 6, 5, '#2a2430');
      P(o + 4, 0, '#2a2430');
      P(o + 9, 0, '#2a2430');
      P(o + 5, 3, '#7cf2a5');
      P(o + 8, 3, '#7cf2a5');
      P(o + 6, 4, '#ff7eb6');
      if (f === 0) R(o + 10, 8, 3, 2, '#2a2430');
      else R(o + 10, 4, 2, 5, '#2a2430');
    }
  }, { frames: 14 });

  // pigeons: 2 frames (stand, peck)
  sprite(scene, 'pigeon', 24, 10, ({ R, P, E }) => {
    for (let f = 0; f < 2; f++) {
      const o = f * 12;
      E(o + 6, 6, 4, 3, '#8a8ea8');
      R(o + 7, 5, 3, 2, '#6a6e88');
      const hy = f === 0 ? 2 : 5;
      E(o + 3, hy, 2, 2, '#7a7e98');
      P(o + 2, hy, '#7cd6a0');
      P(o + 3, hy - 1, O);
      P(o + 1, hy + 1, '#e8a060');
      R(o + 5, 9, 1, 1, '#e8a060');
      R(o + 7, 9, 1, 1, '#e8a060');
    }
  }, { frames: 12 });

  // a duck family member for the beach
  sprite(scene, 'duck', 28, 12, ({ R, P, E }) => {
    for (let f = 0; f < 2; f++) {
      const o = f * 14;
      E(o + 7, 8, 5, 3, '#fff4ea');
      E(o + 4, f === 0 ? 4 : 5, 3, 3, '#fff4ea');
      R(o, f === 0 ? 4 : 5, 2, 1, '#ffb030');
      P(o + 3, f === 0 ? 3 : 4, O);
      R(o + 9, 6, 3, 2, '#e8e0d0');
      R(o + 5, 11, 1, 1, '#ffb030');
      R(o + 8, 11, 1, 1, '#ffb030');
    }
  }, { frames: 14 });

  missionArt(scene);
}

// ---------------------------------------------------------------- M005 / M006 / M009
function missionArt(scene) {
  // the white bunny plushie (the claw machine prize)
  sprite(scene, 'item_bunny', 16, 18, ({ R, P, E }) => {
    R(4, 0, 3, 8, '#fffaf2');
    R(9, 0, 3, 8, '#fffaf2');
    R(5, 1, 1, 6, '#ffc2df');
    R(10, 1, 1, 6, '#ffc2df');
    E(8, 9, 5, 4, '#fffaf2');
    E(8, 14, 6, 4, '#f2ece4');
    P(6, 9, O);
    P(10, 9, O);
    P(8, 10, '#ff7eb6');
    R(5, 11, 1, 1, '#ffc2df');
    R(11, 11, 1, 1, '#ffc2df');
    R(6, 13, 4, 2, '#ff7eb6'); // bow
  });
  sprite(scene, 'plush_frog', 16, 12, ({ R, P, E }) => {
    E(8, 7, 7, 5, '#6fcf7a');
    E(4, 3, 3, 3, '#6fcf7a');
    E(12, 3, 3, 3, '#6fcf7a');
    P(4, 3, O);
    P(12, 3, O);
    R(6, 8, 4, 1, '#3f8a4f');
  });
  sprite(scene, 'plush_bear', 16, 14, ({ R, P, E }) => {
    E(4, 3, 2, 2, '#b07a4a');
    E(12, 3, 2, 2, '#b07a4a');
    E(8, 7, 6, 6, '#c98d5e');
    E(8, 9, 3, 2, '#e8c49a');
    P(6, 6, O);
    P(10, 6, O);
    P(8, 8, O);
  });
  sprite(scene, 'plush_duck', 16, 12, ({ R, P, E }) => {
    E(8, 8, 6, 4, '#ffe07a');
    E(6, 4, 3, 3, '#ffe07a');
    R(1, 4, 3, 2, '#ff9a3d');
    P(6, 3, O);
  });
  sprite(scene, 'claw', 16, 20, ({ R }) => {
    R(6, 0, 4, 6, '#c0c4d0');
    R(2, 6, 12, 3, '#8a8ea8');
    R(1, 9, 2, 8, '#c0c4d0');
    R(13, 9, 2, 8, '#c0c4d0');
    R(3, 16, 2, 2, '#c0c4d0');
    R(11, 16, 2, 2, '#c0c4d0');
    R(7, 9, 2, 6, '#c0c4d0');
  });
  // race cars from above
  [['race_car_blue', '#3a7ec8'], ['race_car_pink', '#ff3d8b']].forEach(([key, col]) => {
    sprite(scene, key, 14, 22, ({ R }) => {
      R(2, 2, 10, 18, col);
      R(3, 5, 8, 4, '#bfe8ff');
      R(3, 14, 8, 3, '#2a3a52');
      R(0, 4, 2, 4, '#1f1b26');
      R(12, 4, 2, 4, '#1f1b26');
      R(0, 14, 2, 4, '#1f1b26');
      R(12, 14, 2, 4, '#1f1b26');
      R(6, 0, 2, 2, '#ffe07a');
      R(4, 20, 6, 1, '#ff4a5a');
    });
  });
  sprite(scene, 'race_cone', 12, 14, ({ R }) => {
    R(5, 0, 2, 2, '#ff7a3d');
    R(4, 2, 4, 4, '#ff7a3d');
    R(4, 5, 4, 2, '#ffffff');
    R(3, 7, 6, 4, '#ff7a3d');
    R(1, 11, 10, 3, '#e8602a');
  });
  sprite(scene, 'race_banana', 14, 10, ({ R }) => {
    R(2, 5, 10, 3, '#ffe07a');
    R(1, 3, 3, 3, '#ffe07a');
    R(10, 3, 3, 3, '#ffe07a');
    R(6, 2, 2, 3, '#e8c35a');
    R(1, 2, 1, 1, '#6a4a2a');
  });
  // arcade machines (32 x 48)
  const cabinet = (key, body, screen, draw) =>
    sprite(scene, key, 32, 48, (k) => {
      const { R } = k;
      R(2, 4, 28, 44, body);
      R(2, 4, 28, 3, '#ffffff');
      R(5, 10, 22, 16, '#120b1c');
      R(6, 11, 20, 14, screen);
      R(4, 28, 24, 6, '#2a1838');
      R(8, 29, 3, 3, '#ff3d8b');
      R(14, 30, 2, 2, '#5ce1e6');
      R(19, 29, 3, 3, '#ffe07a');
      R(6, 36, 20, 10, '#1a1020');
      if (draw) draw(k);
    });
  cabinet('arcade_racer', '#3a7ec8', '#3fa04f', ({ R }) => {
    R(14, 12, 4, 12, '#3a3448');
    R(15, 18, 2, 4, '#ff3d8b');
  });
  cabinet('arcade_door', '#7a3a8a', '#2a1838', ({ R }) => {
    R(8, 13, 4, 6, '#ff9ec4');
    R(20, 13, 4, 6, '#5ce1e6');
    R(15, 12, 2, 12, '#ffe07a');
  });
  sprite(scene, 'arcade_claw', 40, 56, ({ R, E }) => {
    R(2, 2, 36, 54, '#ff3d8b');
    R(2, 2, 36, 3, '#ffc2df');
    R(5, 8, 30, 28, '#bfe8ff');
    R(6, 9, 28, 26, '#2a1838');
    R(19, 9, 2, 8, '#c0c4d0');
    R(16, 16, 8, 3, '#c0c4d0');
    E(12, 31, 4, 3, '#fffaf2');
    E(22, 31, 4, 3, '#6fcf7a');
    E(29, 31, 3, 3, '#ffe07a');
    R(8, 40, 24, 6, '#2a1838');
    R(12, 41, 3, 3, '#ffe07a');
    R(24, 41, 4, 4, '#5ce1e6');
  });
  sprite(scene, 'airhockey_table', 64, 36, ({ R, E }) => {
    R(2, 6, 60, 24, '#eaf6ff');
    R(0, 4, 64, 4, '#3a7ec8');
    R(0, 28, 64, 4, '#3a7ec8');
    R(31, 8, 2, 20, '#ff7eb6');
    E(12, 18, 4, 4, '#ff3d8b');
    E(52, 18, 4, 4, '#3a7ec8');
    E(30, 16, 2, 2, '#1a1020');
    R(6, 32, 4, 4, '#2a2030');
    R(54, 32, 4, 4, '#2a2030');
  });
  sprite(scene, 'dance_pad', 48, 40, ({ R }) => {
    R(0, 0, 48, 40, '#2a1838');
    const cols = ['#ff7eb6', '#5ce1e6', '#7cf2a5', '#ffe07a'];
    [[16, 2], [2, 14], [30, 14], [16, 26]].forEach(([x, y], i) => R(x, y, 16, 12, cols[i]));
    R(18, 15, 12, 10, '#4a2d6a');
  });
  // club
  sprite(scene, 'disco_ball', 20, 26, ({ R, P, E }) => {
    R(9, 0, 2, 6, '#8a8ea8');
    E(10, 16, 9, 9, '#c0c4d0');
    for (let y = 9; y < 25; y += 3) for (let x = 3; x < 18; x += 3) P(x, y, (x + y) % 2 ? '#ffffff' : '#8a8ea8');
    P(6, 12, '#ff7eb6');
    P(14, 18, '#5ce1e6');
  });
  sprite(scene, 'speaker', 20, 32, ({ R, E }) => {
    R(1, 1, 18, 30, '#1e1a24');
    E(10, 9, 5, 5, '#3a3448');
    E(10, 9, 2, 2, '#5ce1e6');
    E(10, 22, 7, 7, '#3a3448');
    E(10, 22, 3, 3, '#ff3d8b');
  });
  sprite(scene, 'alley_door', 22, 34, ({ R, P }) => {
    R(0, 0, 22, 34, '#3a2a30');
    R(2, 2, 18, 32, '#5a2a3a');
    R(4, 6, 14, 6, '#2a1a22');
    R(6, 8, 10, 2, '#7cf2a5'); // peek slot glow
    R(15, 20, 2, 3, '#e8c35a');
    R(19, 12, 3, 8, '#2a2a36'); // keypad
    P(20, 14, '#ff3d3d');
    P(20, 17, '#7cf2a5');
  });
  sprite(scene, 'neon_club', 60, 14, ({ R }) => {
    R(0, 0, 60, 14, '#1a0c22');
    const c = '#7cf2a5';
    // a tiny neon "18.12" + heart
    [[4, 3], [4, 4], [4, 5], [4, 6], [4, 7], [4, 8], [4, 9], [4, 10]].forEach(([x, y]) => R(x, y, 1, 1, c));
    R(8, 3, 4, 1, c); R(8, 6, 4, 1, c); R(8, 10, 4, 1, c); R(8, 3, 1, 8, c); R(11, 3, 1, 8, c);
    R(15, 10, 1, 1, c);
    R(19, 3, 1, 8, c);
    R(23, 3, 4, 1, c); R(26, 3, 1, 4, c); R(23, 6, 4, 1, c); R(23, 6, 1, 5, c); R(23, 10, 4, 1, c);
    R(34, 4, 3, 3, '#ff3d8b'); R(39, 4, 3, 3, '#ff3d8b'); R(33, 6, 10, 2, '#ff3d8b'); R(35, 8, 6, 2, '#ff3d8b'); R(37, 10, 2, 2, '#ff3d8b');
    R(46, 5, 10, 1, c); R(46, 9, 10, 1, c);
  }, { outline: false });
  // telepathy department
  sprite(scene, 'screw', 10, 10, ({ R, P }) => {
    R(3, 0, 4, 3, '#c0c4d0');
    R(4, 1, 2, 1, '#6a6e88');
    R(4, 3, 2, 7, '#a8acc0');
    P(4, 4, '#6a6e88');
    P(5, 6, '#6a6e88');
    P(4, 8, '#6a6e88');
  });
  sprite(scene, 'filing_cabinet', 20, 34, ({ R }) => {
    R(1, 1, 18, 33, '#8a92a8');
    for (let y = 4; y < 32; y += 10) {
      R(3, y, 14, 8, '#a8b0c4');
      R(8, y + 3, 4, 2, '#4a5068');
    }
  });
  sprite(scene, 'officer_desk', 64, 30, ({ R }) => {
    R(1, 6, 62, 22, '#6a4a32');
    R(1, 4, 62, 4, '#8a6244');
    R(6, 0, 14, 5, '#fff4ea'); // papers
    R(8, 1, 10, 1, '#9aa3b5');
    R(26, 0, 6, 5, '#c2185b'); // stamp
    R(27, -0, 4, 2, '#1a1020');
    R(44, 0, 10, 4, '#2a2030'); // nameplate
    R(46, 1, 6, 1, '#e8c35a');
  });
  sprite(scene, 'brain_poster', 30, 26, ({ R, E, P }) => {
    R(0, 0, 30, 26, '#fff4ea');
    E(15, 12, 9, 7, '#ff9ec4');
    R(15, 5, 1, 14, '#e86a9a');
    P(10, 10, '#e86a9a');
    P(20, 13, '#e86a9a');
    R(6, 21, 18, 2, '#4a3a5a');
  });
  // the rooftop party: poker table + a champagne glass
  sprite(scene, 'poker_table', 44, 26, ({ R, E, P }) => {
    E(22, 10, 21, 9, '#5a3a28');
    E(22, 9, 19, 7, '#1f7a4a');
    E(22, 9, 15, 5, '#24894f');
    R(14, 7, 4, 5, '#ffffff'); R(19, 6, 4, 5, '#ffffff'); R(25, 8, 4, 5, '#ffffff'); // cards
    P(15, 8, '#ff3d8b'); P(20, 7, '#1d1724'); P(26, 9, '#ff3d8b');
    R(9, 9, 3, 2, '#ff3d8b'); R(9, 8, 3, 1, '#ffe07a'); R(32, 10, 3, 2, '#5ce1e6'); R(32, 9, 3, 1, '#ffffff'); // chips
    R(20, 18, 4, 6, '#3a2418');
    R(14, 24, 16, 2, '#3a2418');
  });
  sprite(scene, 'champagne', 5, 10, ({ R, P }) => {
    R(1, 0, 3, 4, 'rgba(255,240,200,0.9)');
    R(1, 1, 3, 3, '#ffe07a');
    P(2, 1, '#fffbe8');
    R(2, 4, 1, 4, '#e8eef5');
    R(1, 8, 3, 1, '#e8eef5');
  });
  sprite(scene, 'big_box', 48, 40, ({ R }) => {
    R(2, 8, 44, 30, '#c98d5e');
    R(2, 8, 44, 4, '#e0a878');
    R(22, 8, 4, 30, '#ff3d8b'); // ribbon
    R(2, 20, 44, 4, '#ff3d8b');
    R(16, 2, 8, 7, '#ff3d8b');
    R(24, 2, 8, 7, '#ff3d8b');
  });
}

