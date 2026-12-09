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
}
