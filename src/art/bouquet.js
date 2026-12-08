// Bouquet drawing: the flower types + a bouquet built from a mix of them.
import { makeCanvas, rect, px, outlineRegion, addTexture } from './canvas.js';

// Each flower type: how one bloom is drawn (3-5 px wide), at (x, y)
export const FLOWER_TYPES = {
  peony: {
    name: 'Peonies',
    draw(ctx, x, y) {
      rect(ctx, x - 2, y - 1, 5, 3, '#ff9ec4');
      rect(ctx, x - 1, y - 2, 3, 5, '#ff9ec4');
      rect(ctx, x - 1, y - 1, 3, 2, '#ffc2dc');
      px(ctx, x, y, '#ff6fa8');
    },
  },
  lily: {
    name: 'Lilies',
    draw(ctx, x, y) {
      rect(ctx, x - 2, y - 2, 1, 2, '#fff8f0');
      rect(ctx, x + 2, y - 2, 1, 2, '#fff8f0');
      rect(ctx, x - 1, y - 1, 3, 3, '#fff8f0');
      px(ctx, x, y - 2, '#fff8f0');
      px(ctx, x, y, '#ffa94d');
      px(ctx, x - 1, y + 1, '#ffd6e8');
    },
  },
  babysbreath: {
    name: "Baby's breath",
    draw(ctx, x, y) {
      [[-2, 0], [0, -2], [2, 0], [0, 1], [-1, -1], [1, -1], [1, 2], [-2, 2]].forEach(([dx, dy]) => px(ctx, x + dx, y + dy, '#ffffff'));
      px(ctx, x, y, '#cfe8c8');
    },
  },
  daisy: {
    name: 'Daisies',
    draw(ctx, x, y) {
      rect(ctx, x - 2, y, 5, 1, '#ffffff');
      rect(ctx, x, y - 2, 1, 5, '#ffffff');
      px(ctx, x - 1, y - 1, '#ffffff');
      px(ctx, x + 1, y + 1, '#ffffff');
      px(ctx, x + 1, y - 1, '#ffffff');
      px(ctx, x - 1, y + 1, '#ffffff');
      px(ctx, x, y, '#ffd23f');
    },
  },
};

export const MAX_FLOWERS = 10;

// spots for up to 10 blooms in a dome shape (centre of a 24x26 icon)
const SLOTS = [[12, 5], [7, 7], [17, 7], [10, 10], [14, 10], [4, 11], [20, 11], [12, 2], [7, 3], [17, 3]];

// mix = { peony: 3, lily: 2, ... }  -> canvas 24x26
export function drawBouquet(mix) {
  const { c, ctx } = makeCanvas(24, 26);
  // order the blooms so types are spread out
  const list = [];
  const left = { ...mix };
  let any = true;
  while (any && list.length < MAX_FLOWERS) {
    any = false;
    Object.keys(FLOWER_TYPES).forEach((k) => {
      if (left[k] > 0 && list.length < MAX_FLOWERS) {
        list.push(k);
        left[k] -= 1;
        any = true;
      }
    });
  }
  // stems
  rect(ctx, 10, 13, 4, 9, '#3c8f4f');
  rect(ctx, 8, 12, 1, 4, '#4fae62');
  rect(ctx, 15, 12, 1, 4, '#4fae62');
  // greenery behind
  [[5, 12], [19, 12], [9, 13], [15, 13]].forEach(([x, y]) => rect(ctx, x - 1, y - 1, 3, 2, '#4fae62'));
  list.forEach((k, i) => FLOWER_TYPES[k].draw(ctx, SLOTS[i][0], SLOTS[i][1]));
  // wrapping paper cone + ribbon
  rect(ctx, 6, 14, 12, 3, '#d6c2ff');
  rect(ctx, 7, 17, 10, 3, '#d6c2ff');
  rect(ctx, 9, 20, 6, 3, '#d6c2ff');
  rect(ctx, 10, 23, 4, 2, '#c4acf5');
  rect(ctx, 8, 15, 1, 4, '#ece2ff');
  rect(ctx, 10, 18, 4, 2, '#ff3d8b');
  px(ctx, 9, 20, '#ff3d8b');
  px(ctx, 14, 20, '#ff3d8b');
  outlineRegion(ctx, 0, 0, 24, 26, '#1a1020');
  return c;
}

// Creates the texture, or redraws it in place if it already exists
// (replacing a texture that is on screen would crash the renderer).
export function makeBouquetTexture(scene, key, mix) {
  const fresh = drawBouquet(mix);
  if (scene.textures.exists(key)) {
    const tex = scene.textures.get(key);
    const canvas = tex.getSourceImage();
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(fresh, 0, 0);
    tex.source[0].update();
    return key;
  }
  addTexture(scene, key, fresh);
  return key;
}

// The player's custom bouquet (saved as a flag) gets its own texture
export function refreshCustomBouquet(scene, mix) {
  makeBouquetTexture(scene, 'item_bouquet_custom', mix || { peony: 3, lily: 2, babysbreath: 2, daisy: 2 });
}

export function describeMix(mix) {
  const parts = Object.entries(mix || {})
    .filter(([, n]) => n > 0)
    .map(([k, n]) => `${n} ${FLOWER_TYPES[k].name.toLowerCase()}`);
  if (parts.length <= 1) return parts.join('');
  return `${parts.slice(0, -1).join(', ')} and ${parts[parts.length - 1]}`;
}
