// "Die-cut" sticker versions of the small 16x16 souvenir icons, for the
// scrapbook journal: drawn twice as big, with light from the top-left,
// shade on the bottom-right, a little shine, a thick white sticker border
// and a soft shadow. Made automatically from any 16x16 texture.
import { makeCanvas, addTexture } from './canvas.js';

const ART = 32; // the icon, scaled 2x
const PAD = 6; // room for the white border + shadow
export const STICKER_SIZE = ART + PAD * 2;

const OUTLINE = [26, 16, 32];

function isOutline(d, i) {
  return d[i + 3] > 0 && Math.abs(d[i] - OUTLINE[0]) < 6 && Math.abs(d[i + 1] - OUTLINE[1]) < 6 && Math.abs(d[i + 2] - OUTLINE[2]) < 6;
}
function tint(d, i, k) {
  for (let c = 0; c < 3; c++) d[i + c] = k > 0 ? d[i + c] + (255 - d[i + c]) * k : d[i + c] * (1 + k);
}

export function makeDieCutSticker(scene, srcKey, outKey) {
  const src = scene.textures.get(srcKey).getSourceImage();
  // 1) the art at 2x
  const a = makeCanvas(ART, ART);
  a.ctx.imageSmoothingEnabled = false;
  a.ctx.drawImage(src, 0, 0, 16, 16, 0, 0, ART, ART);
  const img = a.ctx.getImageData(0, 0, ART, ART);
  const d = img.data;
  const solid = (x, y) => x >= 0 && y >= 0 && x < ART && y < ART && d[(y * ART + x) * 4 + 3] > 0 && !isOutline(d, (y * ART + x) * 4);
  const copy = new Uint8ClampedArray(d);
  const solidOrig = (x, y) => x >= 0 && y >= 0 && x < ART && y < ART && copy[(y * ART + x) * 4 + 3] > 0 && !isOutline(copy, (y * ART + x) * 4);
  // 2) shading: rim light top-left, rim shade bottom-right, soft lower half
  for (let y = 0; y < ART; y++) {
    for (let x = 0; x < ART; x++) {
      const i = (y * ART + x) * 4;
      if (!solidOrig(x, y)) continue;
      if (!solidOrig(x, y - 2) || !solidOrig(x - 2, y)) tint(d, i, 0.28);
      else if (!solidOrig(x, y + 2) || !solidOrig(x + 2, y)) tint(d, i, -0.22);
      else if ((x + y) % 2 === 0 && y > ART * 0.6) tint(d, i, -0.07);
    }
  }
  // a little shine on the first solid spot near the top-left
  outer: for (let s = 4; s < ART; s++) {
    for (let x = 0; x <= s; x++) {
      const y = s - x;
      if (solid(x, y) && solid(x + 1, y) && solid(x, y + 1)) {
        [[x + 1, y + 1], [x + 2, y + 1], [x + 1, y + 2]].forEach(([sx, sy]) => {
          if (solid(sx, sy)) {
            const i = (sy * ART + sx) * 4;
            d[i] = 255; d[i + 1] = 255; d[i + 2] = 255;
          }
        });
        break outer;
      }
    }
  }
  a.ctx.putImageData(img, 0, 0);

  // 3) border mask: everything within 3px of the art
  const out = makeCanvas(STICKER_SIZE, STICKER_SIZE);
  const mask = new Uint8Array(STICKER_SIZE * STICKER_SIZE);
  for (let y = 0; y < ART; y++) {
    for (let x = 0; x < ART; x++) {
      if (copy[(y * ART + x) * 4 + 3] === 0) continue;
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          if (dx * dx + dy * dy > 10) continue;
          const mx = x + PAD + dx;
          const my = y + PAD + dy;
          if (mx >= 0 && my >= 0 && mx < STICKER_SIZE && my < STICKER_SIZE) mask[my * STICKER_SIZE + mx] = 1;
        }
      }
    }
  }
  const o = out.ctx;
  const fill = (ox, oy, col) => {
    o.fillStyle = col;
    for (let y = 0; y < STICKER_SIZE; y++) for (let x = 0; x < STICKER_SIZE; x++) if (mask[y * STICKER_SIZE + x]) o.fillRect(x + ox, y + oy, 1, 1);
  };
  fill(2, 2, 'rgba(60,30,20,0.28)'); // shadow
  fill(0, 0, '#d9cdbd'); // border edge
  // white border, 1px inside the edge
  o.fillStyle = '#fffaf2';
  for (let y = 1; y < STICKER_SIZE - 1; y++) {
    for (let x = 1; x < STICKER_SIZE - 1; x++) {
      const k = y * STICKER_SIZE + x;
      if (mask[k] && mask[k - 1] && mask[k + 1] && mask[k - STICKER_SIZE] && mask[k + STICKER_SIZE]) o.fillRect(x, y, 1, 1);
    }
  }
  o.drawImage(a.c, PAD, PAD);
  addTexture(scene, outKey, out.c);
  return outKey;
}

// a "not found yet" spot: a dashed outline with a question mark
export function makeEmptySticker(scene, key) {
  const { c, ctx } = makeCanvas(STICKER_SIZE, STICKER_SIZE);
  ctx.fillStyle = '#c9b89c';
  const r = STICKER_SIZE / 2 - 2;
  for (let a = 0; a < Math.PI * 2; a += 0.22) {
    ctx.fillRect(Math.round(STICKER_SIZE / 2 + Math.cos(a) * r), Math.round(STICKER_SIZE / 2 + Math.sin(a) * r), 2, 2);
  }
  ctx.fillRect(20, 14, 4, 2);
  ctx.fillRect(24, 16, 2, 4);
  ctx.fillRect(21, 20, 3, 2);
  ctx.fillRect(21, 22, 2, 3);
  ctx.fillRect(21, 27, 2, 2);
  addTexture(scene, key, c);
}
