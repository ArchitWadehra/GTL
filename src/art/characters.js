// Procedural pixel-art characters: walk sheets (16x24 frames) + dialogue portraits (48x48).
import { makeCanvas, rect, px, shade, outlineRegion, mirrorRegion, addTexture, ellipse } from './canvas.js';
import { CHARACTERS } from '../data/characters.js';

export const FRAME_W = 16;
export const FRAME_H = 24;
export const DIRS = ['down', 'left', 'right', 'up'];
const EYE = '#2b1d2e';
const OUTLINE = '#1a1020';

const PATTERN_DOWN = [[5, 14], [9, 13], [7, 16], [10, 16], [6, 13]];
const PATTERN_SIDE = [[6, 14], [9, 15], [7, 13]];

function sleeveColor(L) {
  if (L.sleeveless) return L.skin;
  return L.dress || L.shirt || '#ffffff';
}
// hair that hangs down past the head (behind the body)
const longish = (L) => L.hairStyle === 'long' || L.hairStyle === 'shoulder';

// ---------------------------------------------------------- front (down)
// tall white chef hat on top of the head (sprite frames)
function chefHat(R, b) {
  R(4, 0 + b, 8, 3, '#ffffff');
  R(3, 0 + b, 1, 2, '#ffffff');
  R(12, 0 + b, 1, 2, '#ffffff');
  R(4, 3 + b, 8, 1, '#d6d0e0');
}

function drawFront(ctx, ox, oy, L, frame, back = false) {
  const R = (x, y, w, h, c) => rect(ctx, ox + x, oy + y, w, h, c);
  const P = (x, y, c) => px(ctx, ox + x, oy + y, c);
  const b = frame === 0 ? 0 : 1; // body bob on step frames
  const liftL = frame === 1 ? 1 : 0;
  const liftR = frame === 2 ? 1 : 0;
  const skinD = shade(L.skin, -0.2);

  // legs + shoes
  if (L.longDress) {
    R(4, 19, 8, 3, L.dress);
    R(4, 21, 8, 1, shade(L.dress, -0.25));
    R(5, 22 - liftL, 2, 1, L.shoes);
    R(9, 22 - liftR, 2, 1, L.shoes);
  } else if (L.dress) {
    R(5, 19, 2, 3 - liftL, L.skin);
    R(9, 19, 2, 3 - liftR, L.skin);
    R(5, 22 - liftL, 2, 1, L.shoes);
    R(9, 22 - liftR, 2, 1, L.shoes);
  } else {
    R(5, 18, 3, 4 - liftL, L.pants);
    R(8, 18, 3, 4 - liftR, L.pants);
    R(7, 18, 1, 4, shade(L.pants, -0.25));
    R(5, 22 - liftL, 3, 1, L.shoes);
    R(8, 22 - liftR, 3, 1, L.shoes);
  }

  // long hair behind the body (back view)
  if (back && L.hairStyle === 'long') R(4, 6 + b, 8, 10, L.hair);
  if (back && L.hairStyle === 'shoulder') R(4, 6 + b, 8, 7, L.hair);

  // torso
  const sl = sleeveColor(L);
  if (L.dress) {
    R(4, 13 + b, 8, 3, L.dress);
    R(3, 16 + b, 10, 3, L.dress);
    R(3, 18 + b, 10, 1, shade(L.dress, -0.22));
    R(11, 13 + b, 1, 3, shade(L.dress, -0.15));
    if (L.shirtPattern) PATTERN_DOWN.forEach(([x, y]) => P(x, y + b + 1, L.shirtPattern));
    if (L.sleeveless && !back) {
      R(4, 13 + b, 8, 1, L.skin); // bare shoulders + thin straps
      P(5, 13 + b, L.dress);
      P(10, 13 + b, L.dress);
    }
    if (back && L.hairStyle === 'long') R(4, 13 + b, 8, 2, L.hair);
  } else {
    R(4, 13 + b, 8, 5, L.shirt);
    R(4, 17 + b, 8, 1, shade(L.shirt, -0.22));
    R(11, 13 + b, 1, 4, shade(L.shirt, -0.12));
    if (L.shirtPattern) PATTERN_DOWN.forEach(([x, y]) => P(x, y + b, L.shirtPattern));
    if (L.collar && !back) {
      P(6, 13 + b, L.collar);
      P(9, 13 + b, L.collar);
      R(8, 14 + b, 1, 3, shade(L.shirt, -0.18)); // button line
    }
    if (L.apron && !back) {
      R(5, 14 + b, 6, 5, L.apron);
      R(5, 13 + b, 1, 1, L.apron);
      R(10, 13 + b, 1, 1, L.apron);
      R(5, 18 + b, 6, 1, shade(L.apron, -0.25));
    }
    if (L.apron && back) R(4, 15 + b, 8, 1, L.apron);
  }
  // arms swing opposite to legs
  const aL = frame === 1 ? 1 : frame === 2 ? -1 : 0;
  const aR = -aL;
  R(3, 13 + b + aL, 1, 3, sl);
  R(3, 16 + b + aL, 1, 1, L.skin);
  R(12, 13 + b + aR, 1, 3, shade(sl, -0.12));
  R(12, 16 + b + aR, 1, 1, L.skin);
  if (L.watch) P(3, 16 + b + aL, L.watch);

  // neck + head
  R(7, 12 + b, 2, 1, skinD);
  R(5, 4 + b, 6, 1, L.skin);
  R(4, 5 + b, 8, 6, L.skin);
  R(5, 11 + b, 6, 1, L.skin);
  R(11, 6 + b, 1, 5, skinD);

  const hair = L.hair;
  const hl = shade(hair, 0.3);
  if (back) {
    // back of the head: mostly hair
    if (L.hairStyle === 'balding') {
      R(4, 7 + b, 8, 4, hair);
      P(6, 5 + b, shade(L.skin, 0.3));
    } else if (L.hairStyle === 'cap') {
      R(4, 3 + b, 8, 4, L.cap);
      R(4, 7 + b, 8, 4, hair);
    } else {
      R(4, 3 + b, 8, 8, hair);
      R(5, 11 + b, 6, 1, hair);
      P(6, 4 + b, hl);
      P(7, 4 + b, hl);
      if (L.hairStyle === 'long') R(3, 5 + b, 10, 10, hair);
      if (L.hairStyle === 'shoulder') {
        R(3, 5 + b, 10, 7, hair);
        P(2, 11 + b, hair);
        P(13, 11 + b, hair);
      }
      if (L.hairStyle === 'wavy') {
        P(4, 2 + b, hair);
        P(7, 2 + b, hair);
        P(10, 2 + b, hair);
      }
      if (L.hairStyle === 'bun') R(6, 1 + b, 4, 2, hair);
    }
    P(4, 8 + b, L.skin);
    P(11, 8 + b, skinD);
    if (L.chefHat) chefHat(R, b);
    return;
  }

  // face
  R(6, 8 + b, 1, 2, EYE);
  R(9, 8 + b, 1, 2, EYE);
  if (L.blush) {
    P(5, 10 + b, '#ff8fa3');
    P(10, 10 + b, '#ff8fa3');
  }
  P(7, 10 + b, shade(L.skin, -0.35));
  P(8, 10 + b, shade(L.skin, -0.35));
  if (L.beard) {
    // short trimmed beard along the jaw
    R(5, 11 + b, 6, 1, shade(hair, 0.15));
    P(4, 10 + b, shade(hair, 0.15));
    P(11, 10 + b, shade(hair, 0.15));
  }
  if (L.mustache) R(6, 10 + b, 4, 1, hair);

  switch (L.hairStyle) {
    case 'shoulder':
      R(4, 3 + b, 8, 3, hair);
      R(3, 5 + b, 2, 8, hair);
      R(11, 5 + b, 2, 8, hair);
      P(2, 12 + b, hair);
      P(13, 12 + b, hair);
      P(2, 8 + b, hair);
      P(13, 9 + b, hair);
      P(5, 6 + b, hair);
      P(10, 6 + b, hair);
      P(6, 4 + b, hl);
      P(9, 4 + b, hl);
      break;
    case 'wavy':
      R(4, 3 + b, 8, 3, hair);
      P(4, 2 + b, hair);
      P(7, 2 + b, hair);
      P(10, 2 + b, hair);
      R(4, 6 + b, 1, 2, hair);
      R(11, 6 + b, 1, 2, hair);
      P(6, 6 + b, hair);
      P(9, 6 + b, hair);
      P(5, 4 + b, hl);
      P(8, 3 + b, hl);
      break;
    case 'long':
      R(4, 3 + b, 8, 3, hair);
      R(3, 5 + b, 2, 10, hair);
      R(11, 5 + b, 2, 10, hair);
      P(5, 6 + b, hair);
      P(10, 6 + b, hair);
      P(6, 4 + b, hl);
      P(7, 4 + b, hl);
      break;
    case 'bun':
      R(4, 3 + b, 8, 3, hair);
      R(6, 1 + b, 4, 2, hair);
      P(4, 6 + b, hair);
      P(11, 6 + b, hair);
      P(7, 1 + b, hl);
      break;
    case 'balding':
      R(4, 5 + b, 1, 4, hair);
      R(11, 5 + b, 1, 4, hair);
      P(5, 4 + b, hair);
      P(10, 4 + b, hair);
      P(6, 5 + b, shade(L.skin, 0.35));
      break;
    case 'cap':
      R(4, 3 + b, 8, 3, L.cap);
      R(3, 6 + b, 10, 1, shade(L.cap, -0.25));
      P(5, 4 + b, shade(L.cap, 0.3));
      P(4, 7 + b, hair);
      P(11, 7 + b, hair);
      break;
    default: // short
      R(4, 3 + b, 8, 3, hair);
      R(4, 6 + b, 1, 2, hair);
      R(11, 6 + b, 1, 2, hair);
      P(5, 6 + b, hair);
      P(6, 6 + b, hair);
      P(9, 6 + b, hair);
      P(6, 4 + b, hl);
      P(7, 4 + b, hl);
      break;
  }
  if (L.chefHat) chefHat(R, b);
}

// ---------------------------------------------------------- side (right)
function drawSide(ctx, ox, oy, L, frame) {
  const R = (x, y, w, h, c) => rect(ctx, ox + x, oy + y, w, h, c);
  const P = (x, y, c) => px(ctx, ox + x, oy + y, c);
  const b = frame === 0 ? 0 : 1;
  const skinD = shade(L.skin, -0.2);
  const legC = L.dress ? L.skin : L.pants;
  const legD = shade(legC, -0.25);

  // legs
  if (L.longDress) {
    R(4, 18, 8, 4, L.dress);
    R(4, 21, 8, 1, shade(L.dress, -0.25));
    R(frame === 1 ? 5 : 7, 22, 4, 1, L.shoes);
  } else if (frame === 0) {
    R(6, 18, 4, 4, legC);
    R(6, 22, 5, 1, L.shoes);
  } else {
    const front = frame === 1 ? legC : legD;
    const backC = frame === 1 ? legD : legC;
    R(5, 18, 2, 3, backC);
    R(4, 21, 3, 1, L.shoes);
    R(8, 18, 2, 4, front);
    R(9, 22, 3, 1, L.shoes);
  }
  // long hair behind
  if (L.hairStyle === 'long') R(3, 6 + b, 4, 10, L.hair);
  if (L.hairStyle === 'shoulder') R(3, 6 + b, 4, 7, L.hair);

  // torso
  if (L.dress) {
    R(5, 13 + b, 6, 3, L.dress);
    if (L.sleeveless) R(5, 13 + b, 6, 1, L.skin);
    R(4, 16 + b, 8, 3, L.dress);
    R(4, 18 + b, 8, 1, shade(L.dress, -0.22));
    if (L.shirtPattern) PATTERN_SIDE.forEach(([x, y]) => P(x, y + b + 1, L.shirtPattern));
  } else {
    R(5, 13 + b, 6, 5, L.shirt);
    R(5, 17 + b, 6, 1, shade(L.shirt, -0.22));
    if (L.shirtPattern) PATTERN_SIDE.forEach(([x, y]) => P(x, y + b, L.shirtPattern));
    if (L.apron) R(9, 14 + b, 2, 5, L.apron);
  }
  // arm (swings forward/back)
  const dx = frame === 1 ? -1 : frame === 2 ? 1 : 0;
  const sl = sleeveColor(L);
  R(7 + dx, 13 + b, 2, 3, shade(sl, -0.1));
  R(7 + dx, 16 + b, 2, 1, L.skin);
  if (L.watch) P(7 + dx, 16 + b, L.watch);

  // head
  R(7, 12 + b, 2, 1, skinD);
  R(5, 4 + b, 6, 1, L.skin);
  R(4, 5 + b, 8, 6, L.skin);
  R(5, 11 + b, 6, 1, L.skin);
  P(12, 8 + b, L.skin); // nose
  R(10, 8 + b, 1, 2, EYE);
  if (L.blush) P(10, 10 + b, '#ff8fa3');
  P(11, 10 + b, shade(L.skin, -0.35));
  if (L.beard) {
    R(7, 9 + b, 1, 3, L.hair);
    R(8, 11 + b, 4, 1, L.hair);
    P(11, 10 + b, L.hair);
  }
  if (L.mustache) R(9, 10 + b, 3, 1, L.hair);

  const hair = L.hair;
  const hl = shade(hair, 0.3);
  switch (L.hairStyle) {
    case 'shoulder':
      R(4, 3 + b, 8, 3, hair);
      R(4, 6 + b, 3, 6, hair);
      P(3, 12 + b, hair);
      P(11, 6 + b, hair);
      P(7, 4 + b, hl);
      break;
    case 'wavy':
      R(4, 3 + b, 8, 3, hair);
      P(5, 2 + b, hair);
      P(8, 2 + b, hair);
      R(4, 6 + b, 3, 3, hair);
      P(11, 6 + b, hair);
      P(7, 4 + b, hl);
      break;
    case 'balding':
      R(4, 6 + b, 2, 4, hair);
      P(7, 5 + b, shade(L.skin, 0.35));
      break;
    case 'cap':
      R(4, 3 + b, 8, 3, L.cap);
      R(10, 6 + b, 3, 1, shade(L.cap, -0.25));
      R(4, 6 + b, 2, 3, hair);
      break;
    case 'bun':
      R(4, 3 + b, 8, 3, hair);
      R(4, 6 + b, 3, 3, hair);
      R(3, 2 + b, 3, 3, hair);
      P(6, 4 + b, hl);
      break;
    case 'long':
      R(4, 3 + b, 8, 3, hair);
      R(4, 6 + b, 3, 4, hair);
      P(11, 6 + b, hair);
      P(7, 4 + b, hl);
      break;
    default:
      R(4, 3 + b, 8, 3, hair);
      R(4, 6 + b, 3, 3, hair);
      P(11, 6 + b, hair);
      P(7, 4 + b, hl);
      break;
  }
  // ear
  P(7, 8 + b, skinD);
  if (L.chefHat) chefHat(R, b);
}

export function makeCharacterSheet(scene, key, L) {
  const { c, ctx } = makeCanvas(FRAME_W * 3, FRAME_H * 4);
  for (let f = 0; f < 3; f++) {
    drawFront(ctx, f * FRAME_W, 0, L, f, false); // down
    drawSide(ctx, f * FRAME_W, FRAME_H * 2, L, f); // right
    drawFront(ctx, f * FRAME_W, FRAME_H * 3, L, f, true); // up
  }
  for (let f = 0; f < 3; f++) {
    for (const row of [0, 2, 3]) outlineRegion(ctx, f * FRAME_W, row * FRAME_H, FRAME_W, FRAME_H, OUTLINE);
  }
  for (let f = 0; f < 3; f++) mirrorRegion(ctx, f * FRAME_W, FRAME_H * 2, FRAME_W, FRAME_H, f * FRAME_W, FRAME_H);
  addTexture(scene, key, c, FRAME_W, FRAME_H);

  // animations: walk cycle uses frames step1, stand, step2, stand
  DIRS.forEach((dir, row) => {
    const base = row * 3;
    const walkKey = `${key}-walk-${dir}`;
    if (!scene.anims.exists(walkKey)) {
      scene.anims.create({
        key: walkKey,
        frames: [1, 0, 2, 0].map((f) => ({ key, frame: base + f })),
        frameRate: 8,
        repeat: -1,
      });
    }
  });
}

// ---------------------------------------------------------- portraits
export const MOODS = ['neutral', 'happy', 'angry', 'smug', 'love', 'nervous', 'sad'];
const PW = 48;

function heart(ctx, x, y, color) {
  rect(ctx, x, y, 2, 1, color);
  rect(ctx, x + 3, y, 2, 1, color);
  rect(ctx, x - 1, y + 1, 7, 2, color);
  rect(ctx, x, y + 3, 5, 1, color);
  rect(ctx, x + 1, y + 4, 3, 1, color);
  rect(ctx, x + 2, y + 5, 1, 1, color);
}

function drawPortrait(ctx, ox, L, mood) {
  const R = (x, y, w, h, c) => rect(ctx, ox + x, y, w, h, c);
  const P = (x, y, c) => px(ctx, ox + x, y, c);
  const E = (x, y, rx, ry, c) => ellipse(ctx, ox + x, y, rx, ry, c);
  const skin = L.skin;
  const skinD = shade(skin, -0.2);
  const hair = L.hair;
  const cloth = L.dress || L.shirt;

  // long hair behind shoulders
  if (L.hairStyle === 'long') E(24, 30, 16, 15, hair);
  if (L.hairStyle === 'shoulder') E(24, 28, 15, 11, hair);

  // shoulders / clothes
  E(24, 47, 19, 9, cloth);
  R(5, 44, 38, 4, cloth);
  R(5, 46, 38, 2, shade(cloth, -0.2));
  if (L.shirtPattern) {
    [[10, 42], [16, 45], [33, 42], [38, 45], [28, 46], [12, 46]].forEach(([x, y]) => {
      R(x, y, 2, 2, L.shirtPattern);
    });
  }
  if (L.apron) {
    R(15, 40, 18, 8, L.apron);
    R(15, 38, 2, 3, L.apron);
    R(31, 38, 2, 3, L.apron);
  }
  // neck + collar
  R(20, 32, 8, 7, skinD);
  if (L.shirt && !L.dress) {
    R(17, 37, 5, 3, L.collar || shade(L.shirt, 0.25));
    R(26, 37, 5, 3, L.collar || shade(L.shirt, 0.25));
    if (L.collar) R(23, 40, 2, 8, shade(L.shirt, -0.18));
  } else if (L.sleeveless) {
    R(14, 38, 20, 5, skin); // bare shoulders
    R(17, 40, 14, 3, skin);
    R(15, 38, 1, 6, cloth); // straps
    R(32, 38, 1, 6, cloth);
    if (L.necklace) {
      R(19, 39, 10, 1, L.necklace);
      R(23, 40, 2, 2, L.necklace);
    }
  } else {
    R(19, 38, 10, 2, skin); // neckline
  }

  // head
  R(11, 21, 3, 6, skin); // ears
  R(34, 21, 3, 6, skin);
  P(12, 23, skinD);
  P(35, 23, skinD);
  E(24, 22, 11, 13, skin);
  R(14, 33, 20, 1, skinD);
  if (L.beard) {
    // trimmed beard: thin sideburns + jawline + chin
    const bc = shade(hair, 0.12);
    R(13, 23, 2, 6, bc);
    R(33, 23, 2, 6, bc);
    R(14, 29, 3, 3, bc);
    R(31, 29, 3, 3, bc);
    E(24, 33, 8, 3, bc);
    R(17, 32, 14, 2, bc);
  }

  // hair
  const hl = shade(hair, 0.3);
  switch (L.hairStyle) {
    case 'balding':
      R(12, 15, 3, 9, hair);
      R(33, 15, 3, 9, hair);
      R(20, 11, 4, 1, shade(skin, 0.3));
      break;
    case 'cap':
      E(24, 13, 13, 6, L.cap);
      R(10, 15, 28, 3, shade(L.cap, -0.25));
      R(19, 9, 5, 1, shade(L.cap, 0.3));
      R(12, 18, 2, 5, hair);
      R(34, 18, 2, 5, hair);
      break;
    default: {
      E(24, 14, 13, 7, hair);
      R(12, 14, 3, 10, hair);
      R(33, 14, 3, 10, hair);
      // fringe
      for (let x = 14; x < 34; x++) {
        const d = (x * 7) % 5 === 0 ? 3 : (x % 3 === 0 ? 2 : 1);
        R(x, 17, 1, d, hair);
      }
      R(18, 9, 6, 1, hl);
      R(17, 10, 3, 1, hl);
      if (L.hairStyle === 'long') {
        R(11, 16, 4, 24, hair);
        R(33, 16, 4, 24, hair);
      }
      if (L.hairStyle === 'shoulder') {
        R(10, 16, 5, 20, hair);
        R(33, 16, 5, 20, hair);
        // waves
        [[9, 20], [9, 28], [38, 24], [38, 32], [9, 34], [38, 36]].forEach(([x, y]) => R(x, y, 2, 3, hair));
        R(12, 25, 1, 3, hl);
        R(35, 21, 1, 3, hl);
      }
      if (L.hairStyle === 'wavy') {
        E(16, 10, 4, 3, hair);
        E(24, 8, 5, 3, hair);
        E(32, 10, 4, 3, hair);
        R(21, 8, 3, 1, hl);
      }
      if (L.hairStyle === 'bun') E(24, 6, 5, 4, hair);
    }
  }

  // nose
  P(24, 26, skinD);
  P(24, 27, skinD);
  P(23, 28, skinD);

  // eyebrows / eyes / mouth by mood
  const browC = L.hairStyle === 'balding' || L.hairStyle === 'cap' ? shade(hair, -0.3) : hair;
  const mouthC = '#7a2a3a';
  const blushC = '#ff8fa3';
  const eyes = (style) => {
    if (style === 'open') {
      R(17, 22, 3, 4, EYE);
      R(28, 22, 3, 4, EYE);
      P(17, 22, '#ffffff');
      P(28, 22, '#ffffff');
    } else if (style === 'closed') {
      P(16, 24, EYE); P(17, 23, EYE); P(18, 23, EYE); P(19, 24, EYE);
      P(28, 24, EYE); P(29, 23, EYE); P(30, 23, EYE); P(31, 24, EYE);
    } else if (style === 'lidded') {
      R(17, 24, 3, 2, EYE);
      R(28, 24, 3, 2, EYE);
      R(16, 23, 5, 1, skinD);
      R(27, 23, 5, 1, skinD);
    } else if (style === 'narrow') {
      R(17, 23, 3, 3, EYE);
      R(28, 23, 3, 3, EYE);
    }
  };
  const brows = (style) => {
    if (style === 'angry') {
      R(15, 19, 2, 1, browC); R(17, 20, 2, 1, browC); R(19, 21, 2, 1, browC);
      R(31, 19, 2, 1, browC); R(29, 20, 2, 1, browC); R(27, 21, 2, 1, browC);
    } else if (style === 'worried') {
      R(15, 21, 2, 1, browC); R(17, 20, 2, 1, browC); R(19, 19, 2, 1, browC);
      R(31, 21, 2, 1, browC); R(29, 20, 2, 1, browC); R(27, 19, 2, 1, browC);
    } else if (style === 'raised') {
      R(16, 20, 4, 1, browC);
      R(28, 18, 4, 1, browC);
    } else {
      R(16, 19, 4, 1, browC);
      R(28, 19, 4, 1, browC);
    }
  };

  switch (mood) {
    case 'happy':
      brows('normal'); eyes('closed');
      R(20, 30, 8, 1, mouthC); R(21, 31, 6, 2, mouthC); R(22, 32, 4, 1, '#ff6f7f');
      R(14, 28, 3, 1, blushC); R(31, 28, 3, 1, blushC);
      break;
    case 'angry':
      brows('angry'); eyes('narrow');
      R(21, 31, 6, 1, mouthC); P(20, 32, mouthC); P(27, 32, mouthC);
      // anger vein
      R(38, 8, 2, 1, '#ff3d3d'); R(41, 8, 2, 1, '#ff3d3d'); R(37, 9, 1, 2, '#ff3d3d'); R(43, 9, 1, 2, '#ff3d3d');
      R(38, 12, 2, 1, '#ff3d3d'); R(41, 12, 2, 1, '#ff3d3d'); R(37, 11, 1, 1, '#ff3d3d'); R(43, 11, 1, 1, '#ff3d3d');
      break;
    case 'smug':
      brows('raised'); eyes('lidded');
      R(23, 31, 5, 1, mouthC); P(28, 30, mouthC);
      break;
    case 'love':
      brows('normal');
      heart(ctx, ox + 16, 22, '#ff3d8b');
      heart(ctx, ox + 27, 22, '#ff3d8b');
      R(21, 30, 6, 1, mouthC); P(20, 29, mouthC); P(27, 29, mouthC);
      R(13, 28, 4, 2, blushC); R(31, 28, 4, 2, blushC);
      heart(ctx, ox + 39, 6, '#ff7eb6');
      break;
    case 'nervous':
      brows('worried'); eyes('open');
      [[20, 31], [21, 30], [22, 31], [23, 30], [24, 31], [25, 30], [26, 31], [27, 30]].forEach(([x, y]) => P(x, y, mouthC));
      R(37, 14, 2, 3, '#8fd8ff'); P(37, 13, '#8fd8ff'); P(38, 17, '#5cb8e6');
      break;
    case 'sad':
      brows('worried'); eyes('narrow');
      R(21, 31, 6, 1, mouthC); P(20, 32, mouthC); P(27, 32, mouthC);
      break;
    default:
      brows('normal'); eyes('open');
      R(21, 31, 6, 1, mouthC);
  }
  if (L.blush && mood !== 'love' && mood !== 'happy') {
    R(14, 28, 3, 1, blushC);
    R(31, 28, 3, 1, blushC);
  }
  if (L.mustache) R(L.beard ? 20 : 19, 29, L.beard ? 8 : 10, 1, L.beard ? shade(hair, 0.12) : hair);
  if (L.chefHat) {
    E(17, 5, 6, 5, '#ffffff');
    E(24, 3, 7, 5, '#ffffff');
    E(31, 5, 6, 5, '#ffffff');
    R(13, 6, 22, 8, '#ffffff');
    R(13, 12, 22, 2, '#d6d0e0');
  }
}

export function makePortraits(scene, key, L) {
  const { c, ctx } = makeCanvas(PW * MOODS.length, PW);
  MOODS.forEach((mood, i) => {
    drawPortrait(ctx, i * PW, L, mood);
    outlineRegion(ctx, i * PW, 0, PW, PW, OUTLINE);
  });
  addTexture(scene, key, c, PW, PW);
}

export function generateAllCharacters(scene) {
  Object.entries(CHARACTERS).forEach(([id, def]) => {
    makeCharacterSheet(scene, `char_${id}`, def.look);
    makePortraits(scene, `portrait_${id}`, def.look);
  });
}
