// Procedural pixel-art characters.
//   Walk sheets: 20 x 32 frames, 3 per direction (stand, step, step),
//   rows: down, left, right, up. Shaded clothes and hair.
//   Portraits: 52 x 52 busts, one per mood (shown 2x in the dialogue box).
// Every look option is listed in src/data/characters.js.
import { makeCanvas, rect, px, shade, outlineRegion, mirrorRegion, addTexture, ellipse } from './canvas.js';
import { CHARACTERS } from '../data/characters.js';

// blend two #rrggbb colours (t = 0 -> a, 1 -> b)
function mix(a, b, t) {
  const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

export const FRAME_W = 20;
export const FRAME_H = 32;
export const DIRS = ['down', 'left', 'right', 'up'];
const OUTLINE = '#1a1020';
const EYE = '#24161f';
const LIP = '#b8505c';
const BLUSH = '#ff8fa3';

const long = (L) => L.hairStyle === 'shoulder' || L.hairStyle === 'long';
const topColor = (L) => L.dress || L.shirt || '#ffffff';

function pen(ctx, ox, oy) {
  return {
    R: (x, y, w, h, c) => rect(ctx, ox + x, oy + y, w, h, c),
    P: (x, y, c) => px(ctx, ox + x, oy + y, c),
  };
}

// ============================================================ FRONT / BACK
function drawFront(ctx, ox, oy, L, frame, back) {
  const { R, P } = pen(ctx, ox, oy);
  const b = frame === 0 ? 0 : 1; // bob on step frames
  const lift = [0, frame === 1 ? 1 : 0, frame === 2 ? 1 : 0]; // [_, left leg up, right leg up]
  const skin = L.skin;
  const skinD = shade(skin, -0.18);
  const skinL = shade(skin, 0.12);
  const top = topColor(L);
  const topD = shade(top, -0.22);
  const topL = shade(top, 0.18);
  const hair = L.hair;
  const hairD = shade(hair, -0.3);
  const hairL = shade(hair, 0.28);

  // ---- hair that hangs behind the shoulders (drawn first, back layer)
  if (long(L) && !back) {
    const end = L.hairStyle === 'long' ? 20 : 16;
    R(4, 5 + b, 3, end - 5, hair);
    R(13, 5 + b, 3, end - 5, hair);
    P(4, end + b, hair); P(6, end + b, hair); P(13, end + b, hair); P(15, end + b, hair);
    R(4, 9 + b, 1, end - 9, hairD);
    R(15, 9 + b, 1, end - 9, hairD);
  }

  // ---- legs / skirt / shoes
  const shoe = L.shoes || '#3a2a30';
  const shoeL = shade(shoe, 0.25);
  if (L.dress) {
    const hem = L.longDress ? 29 : L.mini ? 23 : 25;
    // bare legs under the skirt
    if (hem < 29) {
      R(7, hem, 2, 30 - hem - lift[1], skin);
      R(11, hem, 2, 30 - hem - lift[2], skin);
      R(8, hem, 1, 30 - hem - lift[1], skinD);
      R(12, hem, 1, 30 - hem - lift[2], skinD);
    }
    // shoes (heels: a thin heel + strap)
    R(6, 30 - lift[1], 3, 2, shoe);
    R(11, 30 - lift[2], 3, 2, shoe);
    if (L.heels) { P(7, 30 - lift[1], skin); P(12, 30 - lift[2], skin); }
    if (L.shoeDot) { P(6, 30 - lift[1], L.shoeDot); P(13, 30 - lift[2], L.shoeDot); }
  } else {
    const pants = L.pants || '#3a3448';
    const pantsD = shade(pants, -0.25);
    const wide = L.widePants ? 1 : 0;
    R(6 - wide, 22, 4 + wide, 8 - lift[1], pants);
    R(10, 22, 4 + wide, 8 - lift[2], pants);
    R(9, 22, 2, 2, pants);
    R(10, 24, 1, 6 - lift[2], pantsD); // crease between legs
    R(13 + wide, 22, 1, 8 - lift[2], pantsD);
    R(6 - wide, 29 - lift[1], 4 + wide, 1, pantsD);
    R(10, 29 - lift[2], 4 + wide, 1, pantsD);
    R(5, 30 - lift[1], 5, 2, shoe);
    R(10, 30 - lift[2], 5, 2, shoe);
    R(5, 30 - lift[1], 5, 1, shoeL);
    R(10, 30 - lift[2], 5, 1, shoeL);
  }

  // ---- torso
  if (L.dress) {
    const hem = L.longDress ? 29 : L.mini ? 23 : 25;
    R(6, 14 + b, 8, 6, top);
    R(5, 19 + b, 10, hem - 19 - b, top);
    if (!L.longDress && !L.mini) R(4, 22 + b, 12, hem - 22 - b, top);
    R(13, 14 + b, 1, 6, topD);
    R(14, 19 + b, 1, hem - 19 - b, topD);
    R(4, hem - 1, 12, 1, topD);
    R(6, 19 + b, 8, 1, topD); // waist
    if (L.sheen) { R(8, 15 + b, 1, 4, topL); R(7, 21 + b, 1, hem - 22 - b, topL); R(11, 22 + b, 1, hem - 24 - b, topL); }
    if (L.shirtPattern) [[7, 16], [11, 17], [6, 22], [9, 21], [12, 23], [8, 24]].forEach(([x, y]) => { if (y + b < hem) P(x, y + b, L.shirtPattern); });
    if (L.sleeveless && !back) {
      R(6, 14 + b, 8, 2, skin);
      R(6, 15 + b, 8, 1, skinD);
      if (L.halter) { P(9, 14 + b, top); P(10, 14 + b, top); P(8, 15 + b, top); P(11, 15 + b, top); R(6, 16 + b, 8, 1, top); }
      else { P(7, 14 + b, topD); P(12, 14 + b, topD); R(6, 16 + b, 8, 1, top); } // spaghetti straps
    }
    if (L.sleeveless && back) {
      R(6, 14 + b, 8, 2, skin);
      if (!L.halter) { P(7, 14 + b, topD); P(12, 14 + b, topD); }
    }
  } else {
    R(5, 14 + b, 10, 8, top);
    R(6, 22, 8, 1, top);
    R(14, 14 + b, 1, 8, topD);
    R(5, 21 + b, 10, 1, topD);
    R(5, 14 + b, 1, 7, topL);
    if (L.stripes) [15, 17, 19].forEach((y) => R(5, y + b, 10, 1, L.stripes));
    else if (L.shirtPattern) [[7, 16], [11, 18], [8, 20], [12, 15]].forEach(([x, y]) => P(x, y + b, L.shirtPattern));
    if (!back) {
      if (L.collar) { P(7, 14 + b, L.collar); P(8, 15 + b, L.collar); P(12, 14 + b, L.collar); P(11, 15 + b, L.collar); }
      if (L.buttons) { P(10, 16 + b, topD); P(10, 18 + b, topD); P(10, 20 + b, topD); }
      if (L.pocket) R(6, 16 + b, 2, 2, topD);
      if (L.apron) {
        R(6, 15 + b, 8, 8, L.apron);
        P(6, 14 + b, L.apron); P(13, 14 + b, L.apron);
        R(6, 22, 8, 1, shade(L.apron, -0.25));
        R(13, 15 + b, 1, 8, shade(L.apron, -0.18));
      }
    } else if (L.apron) R(5, 18 + b, 10, 1, L.apron);
  }

  // ---- arms (swing opposite to legs)
  const sl = L.sleeveless ? skin : top;
  const aL = frame === 1 ? -1 : frame === 2 ? 1 : 0;
  const aR = -aL;
  const sleeve = L.sleeveless ? 0 : L.shortSleeves ? 3 : 5;
  const arm = (x, dy, shadeIt) => {
    R(x, 14 + b + dy, 2, 7, skin);
    if (sleeve) R(x, 14 + b + dy, 2, sleeve, shadeIt ? shade(sl, -0.15) : sl);
    R(x + (shadeIt ? 1 : 0), 14 + b + dy, 1, 7, shadeIt ? skinD : skin);
    if (sleeve) R(x + (shadeIt ? 1 : 0), 14 + b + dy, 1, sleeve, shadeIt ? topD : sl);
    R(x, 20 + b + dy, 2, 2, skin);
  };
  arm(3, aL, false);
  arm(15, aR, true);
  if (L.watch) R(back ? 15 : 3, 19 + b + (back ? aR : aL), 2, 1, L.watch);
  if (L.bracelet) { P(back ? 3 : 15, 19 + b + (back ? aL : aR), L.bracelet); P(back ? 4 : 16, 19 + b + (back ? aL : aR), shade(L.bracelet, 0.3)); }

  // ---- neck + head
  R(8, 12 + b, 4, 2, skinD);
  R(7, 4 + b, 6, 1, skin);
  R(6, 5 + b, 8, 7, skin);
  R(7, 12 + b, 6, 1, skin);
  R(13, 6 + b, 1, 6, skinD);
  R(12, 12 + b, 1, 1, skinD);
  R(7, 5 + b, 2, 1, skinL);
  // ears
  P(5, 8 + b, skin); P(5, 9 + b, skinD);
  P(14, 8 + b, skinD); P(14, 9 + b, skinD);

  if (back) {
    drawHairBack(R, P, L, b, hair, hairD, hairL);
    if (L.chefHat) chefHat(R, b);
    return;
  }

  // ---- face
  // softer, lighter brows for the girls (a hard dark bar looked too thick)
  const brow = L.lashes ? mix(hair, skin, 0.4) : shade(hair, -0.1);
  R(7, 7 + b, 2, 2, EYE);
  R(11, 7 + b, 2, 2, EYE);
  P(7, 7 + b, '#ffffff');
  P(11, 7 + b, '#ffffff');
  if (L.lashes) { P(6, 7 + b, EYE); P(13, 7 + b, EYE); }
  if (L.brows !== false) { R(7, 6 + b, 2, 1, brow); R(11, 6 + b, 2, 1, brow); }
  P(10, 9 + b, skinD); // nose
  if (L.blush) { P(7, 10 + b, BLUSH); P(12, 10 + b, BLUSH); }
  R(9, 11 + b, 2, 1, L.lips || shade(skin, -0.35));
  if (L.beard) {
    const bd = shade(hair, 0.12);
    R(6, 9 + b, 1, 3, bd);
    R(13, 9 + b, 1, 3, bd);
    R(7, 11 + b, 2, 1, bd);
    R(11, 11 + b, 2, 1, bd);
    R(7, 12 + b, 6, 1, bd);
  }
  if (L.mustache) R(8, 10 + b, 4, 1, hair);
  if (L.earrings) { P(5, 10 + b, L.earrings); P(14, 10 + b, L.earrings); }
  if (L.necklace) { R(8, 14 + b, 4, 1, L.necklace); P(10, 15 + b, L.necklace); }
  if (L.glasses) { R(6, 7 + b, 3, 1, L.glasses); R(11, 7 + b, 3, 1, L.glasses); P(10, 7 + b, L.glasses); }
  if (L.sunglasses) { R(6, 7 + b, 3, 2, '#14101a'); R(11, 7 + b, 3, 2, '#14101a'); P(10, 7 + b, '#14101a'); P(7, 7 + b, '#5a5a7a'); P(12, 7 + b, '#5a5a7a'); }

  drawHairFront(R, P, L, b, hair, hairD, hairL);
  if (L.chefHat) chefHat(R, b);
}

function drawHairFront(R, P, L, b, hair, hairD, hairL) {
  switch (L.hairStyle) {
    case 'wavy': // short, slightly wavy (Jash)
      R(6, 2 + b, 8, 3, hair);
      R(5, 3 + b, 10, 2, hair);
      P(6, 1 + b, hair); P(8, 1 + b, hair); P(9, 1 + b, hair); P(12, 1 + b, hair);
      R(5, 5 + b, 2, 3, hair); R(13, 5 + b, 2, 3, hair); // sideburns
      R(6, 5 + b, 8, 1, hair); // hairline sits low on the forehead
      R(6, 1 + b, 8, 1, hair); R(4, 3 + b, 1, 3, hair); R(15, 3 + b, 1, 3, hair); // fuller, rounder top
      P(9, 6 + b, hair); P(10, 6 + b, hairD); P(12, 6 + b, hair); // fringe falls onto the forehead (not a flat line)
      P(8, 5 + b, hairD); P(11, 5 + b, hairD);
      P(8, 2 + b, hairL); P(9, 3 + b, hairL); P(11, 2 + b, hairL); P(12, 3 + b, hairL);
      R(5, 4 + b, 1, 2, hairD); R(14, 4 + b, 1, 3, hairD);
      break;
    case 'shoulder': // shoulder-length, wavy, open (Ishi)
    case 'long':
      R(6, 2 + b, 8, 3, hair);
      R(5, 3 + b, 10, 3, hair);
      R(7, 1 + b, 6, 1, hair); // smooth crown
      R(5, 5 + b, 2, 6, hair); R(13, 5 + b, 2, 6, hair); // frame the face
      R(6, 5 + b, 3, 1, hair); R(11, 5 + b, 3, 1, hair); // hairline, parted in the middle
      R(7, 0 + b, 6, 1, hair); R(4, 3 + b, 1, 3, hair); R(15, 3 + b, 1, 3, hair); // more volume on top
      P(7, 6 + b, hair); P(12, 6 + b, hair); P(8, 6 + b, hairD); P(11, 6 + b, hairD); // curtain bangs sweep out from the part
      P(6, 6 + b, hair); P(13, 6 + b, hair); P(6, 11 + b, hair); P(13, 11 + b, hair);
      P(9, 2 + b, hairD); P(10, 3 + b, hairD); P(9, 4 + b, hairD); // middle part
      P(7, 2 + b, hairL); P(8, 3 + b, hairL); P(12, 2 + b, hairL); P(6, 6 + b, hairL); P(13, 8 + b, hairL);
      break;
    case 'bun':
      R(6, 2 + b, 8, 3, hair); R(5, 3 + b, 10, 2, hair);
      R(8, 0 + b, 4, 2, hair); P(9, 0 + b, hairL);
      R(5, 5 + b, 1, 3, hair); R(14, 5 + b, 1, 3, hair);
      R(6, 5 + b, 3, 1, hair); R(11, 5 + b, 3, 1, hair);
      P(7, 3 + b, hairL);
      break;
    case 'short':
      R(6, 2 + b, 8, 3, hair); R(5, 3 + b, 10, 2, hair);
      R(5, 5 + b, 1, 2, hair); R(14, 5 + b, 1, 2, hair);
      R(6, 5 + b, 8, 1, hair); P(9, 5 + b, hairD);
      R(7, 1 + b, 6, 1, hair); P(10, 6 + b, hair); P(11, 6 + b, hairD); // little fringe
      P(8, 2 + b, hairL); P(9, 2 + b, hairL);
      break;
    case 'balding':
      R(5, 5 + b, 2, 4, hair); R(13, 5 + b, 2, 4, hair);
      P(8, 4 + b, shade(L.skin, 0.3));
      break;
    case 'cap': {
      const c = L.cap || '#ff7a3d';
      R(6, 1 + b, 8, 4, c); R(5, 3 + b, 10, 2, c);
      R(5, 5 + b, 10, 1, shade(c, -0.25));
      P(8, 2 + b, shade(c, 0.3));
      R(5, 6 + b, 1, 2, hair); R(14, 6 + b, 1, 2, hair);
      break;
    }
    default:
      R(6, 2 + b, 8, 3, hair);
  }
}

function drawHairBack(R, P, L, b, hair, hairD, hairL) {
  if (L.hairStyle === 'balding') { R(5, 7 + b, 10, 5, hair); P(9, 5 + b, shade(L.skin, 0.3)); return; }
  if (L.hairStyle === 'cap') {
    const c = L.cap || '#ff7a3d';
    R(6, 1 + b, 8, 5, c); R(5, 3 + b, 10, 3, c);
    R(5, 6 + b, 10, 6, hair);
    return;
  }
  R(6, 1 + b, 8, 2, hair);
  R(5, 3 + b, 10, 9, hair);
  R(6, 12 + b, 8, 1, hair);
  P(8, 2 + b, hairL); P(9, 3 + b, hairL); P(12, 4 + b, hairL); P(7, 6 + b, hairL);
  R(14, 5 + b, 1, 7, hairD);
  if (L.hairStyle === 'wavy') { P(6, 0 + b, hair); P(9, 0 + b, hair); P(12, 0 + b, hair); }
  if (L.hairStyle === 'bun') { R(8, 0 + b, 4, 2, hair); }
  if (long(L)) {
    const end = L.hairStyle === 'long' ? 21 : 17;
    R(4, 5 + b, 12, end - 5, hair);
    P(4, end + b, hair); P(6, end + b, hair); P(9, end + b, hair); P(11, end + b, hair); P(13, end + b, hair); P(15, end + b, hair);
    R(9, 6 + b, 1, end - 7, hairD);
    R(15, 6 + b, 1, end - 5, hairD);
    P(6, 9 + b, hairL); P(7, 13 + b, hairL); P(12, 10 + b, hairL); P(13, 14 + b, hairL);
  }
}

function chefHat(R, b) {
  R(6, -0 + b, 8, 4, '#ffffff');
  R(5, 1 + b, 1, 2, '#ffffff');
  R(14, 1 + b, 1, 2, '#ffffff');
  R(6, 4 + b, 8, 1, '#d6d0e0');
}

// ============================================================ SIDE (right)
function drawSide(ctx, ox, oy, L, frame) {
  const { R, P } = pen(ctx, ox, oy);
  const b = frame === 0 ? 0 : 1;
  const skin = L.skin;
  const skinD = shade(skin, -0.18);
  const top = topColor(L);
  const topD = shade(top, -0.22);
  const topL = shade(top, 0.18);
  const hair = L.hair;
  const hairD = shade(hair, -0.3);
  const hairL = shade(hair, 0.28);
  const shoe = L.shoes || '#3a2a30';

  // long hair behind
  if (long(L)) {
    const end = L.hairStyle === 'long' ? 20 : 16;
    R(5, 5 + b, 4, end - 5, hair);
    P(5, end + b, hair); P(7, end + b, hair);
    R(5, 8 + b, 1, end - 8, hairD);
  }

  // legs: frame 0 together, 1/2 striding
  const stride = frame === 0 ? 0 : 2;
  const back = frame === 0 ? 9 : 8;
  const front = frame === 0 ? 10 : 11;
  if (L.dress) {
    const hem = L.longDress ? 29 : L.mini ? 23 : 25;
    if (hem < 29) {
      R(back, hem, 2, 30 - hem, skinD);
      R(front, hem, 2, 30 - hem, skin);
    }
    R(back - (stride ? 1 : 0), 30, 3, 2, shade(shoe, -0.15));
    R(front, 30, 3, 2, shoe);
    if (L.heels) P(front, 31, skin);
    R(7, 14 + b, 6, 6, top);
    R(6, 19 + b, 8, hem - 19 - b, top);
    if (!L.longDress && !L.mini) R(5, 22 + b, 10, hem - 22 - b, top);
    R(6, hem - 1, 9, 1, topD);
    R(12, 14 + b, 1, 5, topD);
    if (L.sheen) R(9, 20 + b, 1, hem - 22 - b, topL);
    if (L.shirtPattern) [[8, 16], [10, 21], [7, 23]].forEach(([x, y]) => { if (y + b < hem) P(x, y + b, L.shirtPattern); });
    if (L.sleeveless) { R(7, 14 + b, 6, 2, skin); P(10, 14 + b, topD); R(7, 16 + b, 6, 1, top); }
  } else {
    const pants = L.pants || '#3a3448';
    const pantsD = shade(pants, -0.25);
    const wide = L.widePants ? 1 : 0;
    R(back - wide, 22, 3 + wide, 8, pantsD);
    R(front, 22, 3 + wide, 8, pants);
    R(8, 21, 5, 2, pants);
    R(back - 1, 30, 4, 2, shade(shoe, -0.15));
    R(front, 30, 4, 2, shoe);
    R(front, 30, 4, 1, shade(shoe, 0.25));
    R(7, 14 + b, 6, 8, top);
    R(12, 14 + b, 1, 8, topD);
    R(7, 21 + b, 6, 1, topD);
    if (L.stripes) [15, 17, 19].forEach((y) => R(7, y + b, 6, 1, L.stripes));
    else if (L.shirtPattern) [[8, 16], [10, 19]].forEach(([x, y]) => P(x, y + b, L.shirtPattern));
    if (L.collar) P(11, 14 + b, L.collar);
    if (L.apron) { R(11, 15 + b, 2, 8, L.apron); R(7, 18 + b, 4, 1, L.apron); }
  }

  // arm swings forward/back
  const dx = frame === 1 ? -2 : frame === 2 ? 2 : 0;
  const sl = L.sleeveless ? skin : top;
  const sleeve = L.sleeveless ? 0 : L.shortSleeves ? 3 : 5;
  R(9 + dx / 2, 14 + b, 2, 7, skin);
  if (sleeve) R(9 + dx / 2, 14 + b, 2, sleeve, shade(sl, -0.08));
  R(9 + dx, 20 + b, 2, 2, skin);
  if (L.watch) R(9 + dx, 19 + b, 2, 1, L.watch);

  // head
  R(9, 12 + b, 3, 2, skinD);
  R(7, 4 + b, 6, 1, skin);
  R(6, 5 + b, 8, 7, skin);
  R(7, 12 + b, 5, 1, skin);
  P(14, 8 + b, skin); P(14, 9 + b, skinD); // nose
  R(11, 7 + b, 1, 2, EYE);
  P(11, 7 + b, '#ffffff');
  R(11, 6 + b, 2, 1, L.lashes ? mix(L.hair, L.skin, 0.4) : shade(hair, -0.1));
  if (L.blush) P(11, 10 + b, BLUSH);
  P(12, 11 + b, L.lips || shade(skin, -0.35));
  P(8, 8 + b, skinD); P(8, 9 + b, skinD); // ear
  if (L.earrings) P(8, 10 + b, L.earrings);
  if (L.beard) { const bd = shade(hair, 0.12); R(7, 9 + b, 1, 3, bd); R(8, 11 + b, 4, 2, bd); P(13, 11 + b, bd); }
  if (L.mustache) R(11, 10 + b, 3, 1, hair);
  if (L.sunglasses) R(10, 7 + b, 4, 2, '#14101a');
  if (L.glasses) R(10, 7 + b, 4, 1, L.glasses);

  // hair
  switch (L.hairStyle) {
    case 'balding':
      R(6, 6 + b, 2, 4, hair);
      break;
    case 'cap': {
      const c = L.cap || '#ff7a3d';
      R(6, 1 + b, 8, 4, c); R(12, 4 + b, 4, 1, shade(c, -0.25));
      R(6, 5 + b, 2, 4, hair);
      break;
    }
    default:
      R(7, 2 + b, 6, 2, hair);
      R(6, 3 + b, 7, 2, hair);
      R(5, 4 + b, 4, 7, hair);
      R(9, 5 + b, 4, 1, hair); // hairline down to the brow
      R(7, 1 + b, 6, 1, hair); R(13, 3 + b, 1, 3, hair); P(14, 4 + b, hair); // fringe juts forward: a less egg-shaped head
      R(4, 4 + b, 1, 6, hair); // fuller at the back
      P(12, 6 + b, hairD);
      P(8, 2 + b, hairL); P(10, 3 + b, hairL); P(6, 6 + b, hairL);
      R(5, 9 + b, 1, 2, hairD);
      if (L.hairStyle === 'wavy') { P(7, 1 + b, hair); P(10, 1 + b, hair); }
      if (L.hairStyle === 'bun') R(4, 2 + b, 3, 3, hair);
      if (long(L)) { R(5, 5 + b, 3, 9, hair); P(12, 5 + b, hair); P(13, 6 + b, hair); }
  }
  if (L.chefHat) { R(6, 0 + b, 8, 4, '#ffffff'); R(6, 4 + b, 8, 1, '#d6d0e0'); }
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
    if (scene.anims.exists(walkKey)) scene.anims.remove(walkKey);
    scene.anims.create({
      key: walkKey,
      frames: [1, 0, 2, 0].map((f) => ({ key, frame: base + f })),
      frameRate: 8,
      repeat: -1,
    });
  });
}

// ============================================================ PORTRAITS
export const MOODS = ['neutral', 'happy', 'angry', 'smug', 'love', 'nervous', 'sad'];
const PW = 52;

function heart(R, x, y, color) {
  R(x, y, 2, 1, color);
  R(x + 3, y, 2, 1, color);
  R(x - 1, y + 1, 7, 2, color);
  R(x, y + 3, 5, 1, color);
  R(x + 1, y + 4, 3, 1, color);
  R(x + 2, y + 5, 1, 1, color);
}

function drawPortrait(ctx, ox, L, mood) {
  const { R, P } = pen(ctx, ox, 0);
  const E = (x, y, rx, ry, c) => ellipse(ctx, ox + x, y, rx, ry, c);
  const skin = L.skin;
  const skinD = shade(skin, -0.16);
  const skinDD = shade(skin, -0.3);
  const skinL = shade(skin, 0.14);
  const hair = L.hair;
  const hairD = shade(hair, -0.35);
  const hairL = shade(hair, 0.3);
  const hairLL = shade(hair, 0.5);
  const top = topColor(L);
  const topD = shade(top, -0.22);
  const topL = shade(top, 0.2);
  const longHair = long(L);

  // ---- hair mass behind the head
  if (longHair) {
    const end = L.hairStyle === 'long' ? 51 : 44;
    E(26, 22, 17, 16, hair);
    R(9, 22, 34, end - 22, hair);
    for (let x = 9; x < 43; x += 3) R(x, end, 2, 2, hair); // wavy ends
    R(9, 24, 2, end - 24, hairD);
    R(41, 24, 2, end - 24, hairD);
    [[12, 30], [13, 38], [39, 32], [38, 40]].forEach(([x, y]) => R(x, y, 1, 4, hairL));
  } else if (L.hairStyle !== 'balding' && L.hairStyle !== 'cap') {
    E(26, 20, 14, 13, hair);
  }

  // ---- shoulders / clothes
  E(26, 52, 24, 12, top);
  R(2, 46, 48, 6, top);
  E(26, 52, 24, 12, top);
  R(40, 44, 10, 8, topD);
  R(2, 46, 4, 6, topL);
  if (L.dress && L.sleeveless) {
    E(26, 50, 15, 7, skin); // bare shoulders, neckline
    R(11, 44, 30, 5, skin);
    R(11, 49, 30, 3, top);
    if (L.halter) { R(18, 40, 3, 9, top); R(31, 40, 3, 9, top); R(14, 47, 24, 5, top); }
    else { R(14, 43, 1, 6, topD); R(37, 43, 1, 6, topD); } // straps
    if (L.sheen) R(18, 49, 10, 1, topL);
  } else {
    if (L.collar) { R(19, 42, 5, 4, L.collar); R(28, 42, 5, 4, L.collar); R(20, 46, 3, 1, shade(L.collar, -0.2)); }
    if (L.buttons) { P(26, 47, topD); P(26, 50, topD); }
    if (L.apron) { R(15, 44, 4, 8, L.apron); R(33, 44, 4, 8, L.apron); R(15, 48, 22, 4, L.apron); }
    if (L.stripes) [47, 51].forEach((y) => R(4, y, 44, 2, L.stripes));
    else if (L.shirtPattern) [[8, 48], [14, 46], [38, 47], [44, 49], [22, 50]].forEach(([x, y]) => R(x, y, 2, 1, L.shirtPattern));
  }
  if (L.dress && L.shirtPattern && L.sleeveless) [[16, 50], [24, 51], [33, 50]].forEach(([x, y]) => R(x, y, 2, 1, L.shirtPattern));

  // ---- neck
  R(21, 35, 10, 9, skin);
  R(27, 35, 4, 9, skinD);
  R(21, 36, 10, 2, skinD);
  if (L.necklace) { R(20, 42, 12, 1, L.necklace); R(25, 43, 2, 2, L.necklace); }

  // ---- face (tapered jaw)
  const HW = { 11: 6, 12: 8, 13: 9, 14: 10, 30: 10, 31: 10, 32: 9, 33: 9, 34: 8, 35: 7, 36: 6, 37: 4 };
  for (let y = 11; y <= 37; y++) {
    const hw = HW[y] || 11;
    R(26 - hw, y, hw * 2, 1, skin);
    R(26 + hw - (y > 31 ? 2 : 3), y, y > 31 ? 2 : 3, 1, skinD); // shadow side
  }
  R(22, 37, 8, 1, skinD);
  R(17, 16, 2, 4, skinL);
  // ears
  R(12, 23, 3, 7, skin); R(13, 24, 1, 5, skinD);
  R(38, 23, 3, 7, skinD); R(39, 24, 1, 5, skinDD);
  if (L.earrings) { R(13, 30, 2, 2, L.earrings); P(12, 28, L.earrings); R(38, 30, 2, 2, L.earrings); P(40, 28, L.earrings); }

  // nose
  R(26, 27, 1, 4, skinD);
  R(25, 31, 3, 1, skinD);
  P(24, 30, skinDD); P(28, 30, skinDD);
  P(25, 28, skinL);

  // facial hair
  if (L.beard) {
    const bd = shade(hair, 0.1);
    const bdL = shade(hair, 0.3);
    R(14, 26, 3, 7, bd); R(35, 26, 3, 7, bd);
    R(15, 32, 22, 3, bd);
    R(17, 35, 18, 2, bd);
    R(20, 37, 12, 1, bd);
    [[16, 29], [20, 34], [27, 36], [33, 33], [36, 28]].forEach(([x, y]) => P(x, y, bdL));
  }

  // eyes / brows / mouth by mood
  const brow = L.hairStyle === 'balding' || L.hairStyle === 'cap' ? shade(hair, -0.3) : shade(hair, -0.05);
  const iris = L.iris || '#5a3420';
  const eyes = (style) => {
    const one = (x) => {
      if (style === 'closed') { R(x - 1, 24, 6, 1, EYE); P(x - 2, 25, EYE); P(x + 5, 25, EYE); return; }
      if (style === 'lidded') { R(x - 1, 23, 6, 1, skinD); R(x - 1, 24, 6, 1, EYE); R(x, 25, 4, 2, iris); P(x + 1, 25, EYE); P(x + 2, 25, EYE); return; }
      const top = style === 'narrow' ? 24 : 23;
      R(x, top, 4, 27 - top, '#fffaf2'); // white
      R(x + 1, top, 3, 27 - top, iris); // iris
      R(x + 2, top + 1, 1, 26 - top - 1, EYE); // pupil
      P(x + 1, top, '#ffffff'); // shine
      R(x - 1, top - 1, 6, 1, EYE); // upper lash line
      if (L.lashes) { P(x - 2, top - 1, EYE); P(x + 5, top - 2, EYE); P(x + 5, top - 1, EYE); }
      R(x, 27, 4, 1, skinD);
    };
    one(18);
    one(30);
  };
  const brows = (style) => {
    if (style === 'angry') { R(16, 18, 2, 1, brow); R(18, 19, 3, 1, brow); R(21, 20, 2, 1, brow); R(34, 18, 2, 1, brow); R(31, 19, 3, 1, brow); R(29, 20, 2, 1, brow); }
    else if (style === 'worried') { R(16, 20, 2, 1, brow); R(18, 19, 3, 1, brow); R(21, 18, 2, 1, brow); R(34, 20, 2, 1, brow); R(31, 19, 3, 1, brow); R(29, 18, 2, 1, brow); }
    else if (style === 'raised') { R(17, 20, 6, 1, brow); R(29, 17, 6, 1, brow); P(35, 18, brow); }
    else { R(17, 19, 6, 1, brow); R(29, 19, 6, 1, brow); P(16, 20, brow); P(35, 20, brow); }
  };
  const lips = L.lips || LIP;
  const mouth = (style) => {
    if (style === 'smile') { R(22, 33, 8, 1, shade(lips, -0.3)); P(21, 32, shade(lips, -0.3)); P(30, 32, shade(lips, -0.3)); R(23, 34, 6, 1, lips); }
    else if (style === 'grin') { R(21, 32, 10, 1, shade(lips, -0.35)); R(22, 33, 8, 2, '#6a2030'); R(23, 33, 6, 1, '#ffffff'); R(23, 35, 6, 1, lips); }
    else if (style === 'frown') { R(22, 34, 8, 1, shade(lips, -0.3)); P(21, 35, shade(lips, -0.3)); P(30, 35, shade(lips, -0.3)); }
    else if (style === 'smirk') { R(24, 34, 6, 1, shade(lips, -0.3)); P(30, 33, shade(lips, -0.3)); P(31, 32, shade(lips, -0.3)); }
    else if (style === 'wobble') { [[21, 34], [22, 33], [23, 34], [24, 33], [25, 34], [26, 33], [27, 34], [28, 33], [29, 34], [30, 33]].forEach(([x, y]) => P(x, y, shade(lips, -0.3))); }
    else { R(22, 33, 8, 1, shade(lips, -0.3)); R(23, 34, 6, 1, lips); }
  };
  const blush = (w = 4) => { R(16, 29, w, 2, BLUSH); R(36 - w, 29, w, 2, BLUSH); };

  switch (mood) {
    case 'happy': brows('normal'); eyes('closed'); mouth('grin'); blush(); break;
    case 'angry':
      brows('angry'); eyes('narrow'); mouth('frown');
      R(41, 6, 2, 1, '#ff3d3d'); R(44, 6, 2, 1, '#ff3d3d'); R(40, 7, 1, 2, '#ff3d3d'); R(46, 7, 1, 2, '#ff3d3d');
      R(41, 10, 2, 1, '#ff3d3d'); R(44, 10, 2, 1, '#ff3d3d'); R(40, 9, 1, 1, '#ff3d3d'); R(46, 9, 1, 1, '#ff3d3d');
      break;
    case 'smug': brows('raised'); eyes('lidded'); mouth('smirk'); break;
    case 'love':
      brows('normal'); eyes('open');
      heart(R, 18, 23, '#ff3d8b'); heart(R, 30, 23, '#ff3d8b');
      mouth('smile'); blush(5);
      heart(R, 42, 4, '#ff7eb6');
      break;
    case 'nervous':
      brows('worried'); eyes('open'); mouth('wobble');
      R(41, 16, 2, 4, '#8fd8ff'); P(41, 15, '#8fd8ff'); P(42, 20, '#5cb8e6');
      break;
    case 'sad':
      brows('worried'); eyes('narrow'); mouth('frown');
      R(20, 28, 1, 3, '#8fd8ff');
      break;
    default: brows('normal'); eyes('open'); mouth('neutral');
  }
  if (L.blush && mood !== 'love' && mood !== 'happy') blush(3);
  if (L.mustache) {
    const m = L.beard ? shade(hair, 0.05) : hair;
    R(20, 31, 12, 2, m); P(19, 32, m); P(32, 32, m);
  }
  if (L.glasses) { R(16, 22, 8, 1, L.glasses); R(28, 22, 8, 1, L.glasses); R(16, 22, 1, 6, L.glasses); R(23, 22, 1, 6, L.glasses); R(28, 22, 1, 6, L.glasses); R(35, 22, 1, 6, L.glasses); R(16, 27, 8, 1, L.glasses); R(28, 27, 8, 1, L.glasses); R(24, 23, 4, 1, L.glasses); }
  if (L.sunglasses) { R(15, 21, 10, 6, '#14101a'); R(27, 21, 10, 6, '#14101a'); R(25, 22, 2, 1, '#14101a'); R(16, 22, 3, 1, '#6a6a8a'); R(28, 22, 3, 1, '#6a6a8a'); }

  // ---- hair in front
  // cap: hair over the top of the head down to row `line`
  const cap = (line) => {
    for (let y = 2; y <= line; y++) {
      const dy = (y - 14) / 12;
      const hw = Math.round(16 * Math.sqrt(Math.max(0, 1 - dy * dy)));
      if (hw > 0) R(26 - hw, y, hw * 2, 1, hair);
    }
  };
  // strands: short curved highlight lines [x, y, length]
  const strands = (list) => list.forEach(([x, y, n]) => {
    for (let i = 0; i < n; i++) P(x + (x < 26 ? -Math.floor(i / 2) : Math.floor(i / 2)), y + i, i === 0 ? hairLL : hairL);
  });
  switch (L.hairStyle) {
    case 'wavy': { // short wavy (Jash): hairline above the forehead
      cap(15);
      R(13, 14, 3, 12, hair); R(36, 14, 3, 12, hair); // sideburns
      [[14, 6], [18, 4], [23, 3], [28, 3], [33, 4], [37, 6]].forEach(([x, y]) => R(x, y, 4, 2, hair));
      [[16, 15], [20, 16], [25, 15], [30, 16], [34, 15]].forEach(([x, y]) => R(x, y, 3, 1, hair)); // wavy hairline
      strands([[15, 9, 4], [20, 6, 4], [26, 6, 4], [31, 7, 4], [35, 10, 3]]);
      R(36, 10, 3, 6, hairD);
      break;
    }
    case 'shoulder':
    case 'long': { // open, wavy, parted in the middle (no fringe)
      cap(12);
      // side curtains sweep away from the middle part
      for (let y = 12; y < 22; y++) { const w = Math.max(0, 7 - Math.floor((y - 12) * 0.6)); R(15, y, w, 1, hair); R(37 - w, y, w, 1, hair); }
      R(11, 12, 5, 20, hair); R(36, 12, 5, 20, hair);
      R(9, 28, 5, 16, hair); R(38, 28, 5, 16, hair);
      R(25, 4, 2, 7, hairD); // the part
      P(24, 11, hairD); P(27, 11, hairD);
      strands([[16, 7, 5], [20, 5, 4], [31, 5, 4], [35, 7, 5], [12, 18, 6], [38, 20, 6], [10, 32, 6], [40, 34, 5]]);
      R(9, 40, 2, 4, hairD); R(41, 37, 2, 6, hairD);
      break;
    }
    case 'bun':
      E(26, 14, 14, 7, hair);
      E(26, 5, 6, 5, hair); P(24, 3, hairL);
      R(12, 14, 4, 10, hair); R(36, 14, 4, 10, hair);
      R(16, 15, 20, 2, hair);
      [[19, 10], [29, 10]].forEach(([x, y]) => R(x, y, 4, 1, hairL));
      break;
    case 'short':
      E(26, 14, 14, 7, hair);
      R(12, 14, 5, 8, hair); R(35, 14, 5, 8, hair);
      R(16, 16, 20, 2, hair);
      [[19, 10], [28, 9]].forEach(([x, y]) => R(x, y, 4, 1, hairL));
      break;
    case 'balding':
      R(12, 18, 4, 10, hair); R(36, 18, 4, 10, hair);
      R(20, 11, 6, 2, skinL);
      break;
    case 'cap': {
      const c = L.cap || '#ff7a3d';
      E(26, 12, 15, 9, c);
      R(11, 12, 30, 6, c);
      R(11, 17, 30, 2, shade(c, -0.3));
      R(30, 17, 16, 2, shade(c, -0.15));
      R(19, 7, 6, 2, shade(c, 0.3));
      R(12, 19, 3, 8, hair); R(37, 19, 3, 8, hair);
      break;
    }
    default:
      E(26, 14, 14, 7, hair);
  }
  if (L.chefHat) {
    E(18, 6, 7, 5, '#ffffff'); E(26, 4, 8, 5, '#ffffff'); E(34, 6, 7, 5, '#ffffff');
    R(12, 7, 28, 9, '#ffffff'); R(12, 14, 28, 2, '#d6d0e0');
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
