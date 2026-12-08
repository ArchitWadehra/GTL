// Placeholder "photos" for memories that don't have a real picture yet.
import { makeCanvas, rect, px, ellipse, seeded, addTexture } from './canvas.js';
import Phaser from 'phaser';

function hsl(h, s, l) {
  const c = Phaser.Display.Color.HSLToColor(((h % 360) + 360) % 360 / 360, s, l);
  return `rgb(${c.r},${c.g},${c.b})`;
}

export function makeMemoryPlaceholder(scene, key, mem) {
  const W = 160;
  const H = 120;
  const { c, ctx } = makeCanvas(W, H);
  const r = seeded(mem.id.split('').reduce((a, ch) => a + ch.charCodeAt(0), 0));
  const hue = mem.hue != null ? mem.hue : 330;
  const horizon = 70;
  for (let y = 0; y < horizon; y++) rect(ctx, 0, y, W, 1, hsl(hue + y * 0.6, 0.65, 0.25 + (y / horizon) * 0.45));
  ellipse(ctx, 80, horizon, 18, 18, hsl(hue + 40, 0.9, 0.75));
  for (let y = horizon; y < H; y++) rect(ctx, 0, y, W, 1, hsl(hue + 200, 0.45, 0.35 - (y - horizon) * 0.003));
  for (let y = horizon + 2; y < H; y += 3) rect(ctx, 80 - 20 + Math.floor(r() * 10), y, 30 - Math.floor((y - horizon) / 3), 1, hsl(hue + 40, 0.9, 0.7));
  for (let i = 0; i < 18; i++) px(ctx, Math.floor(r() * W), Math.floor(r() * 30), '#ffffff');
  // two silhouettes holding hands
  const sil = '#1a1020';
  const person = (x, long) => {
    ellipse(ctx, x, 82, 4, 4, sil);
    if (long) rect(ctx, x - 5, 80, 3, 12, sil);
    rect(ctx, x - 4, 87, 9, 14, sil);
    rect(ctx, x - 3, 101, 3, 12, sil);
    rect(ctx, x + 1, 101, 3, 12, sil);
  };
  person(70, false);
  person(90, true);
  rect(ctx, 74, 92, 12, 2, sil);
  // heart
  const hx = 77;
  const hy = 66;
  rect(ctx, hx, hy, 2, 1, '#ff3d8b');
  rect(ctx, hx + 3, hy, 2, 1, '#ff3d8b');
  rect(ctx, hx - 1, hy + 1, 7, 2, '#ff3d8b');
  rect(ctx, hx, hy + 3, 5, 1, '#ff3d8b');
  rect(ctx, hx + 1, hy + 4, 3, 1, '#ff3d8b');
  px(ctx, hx + 2, hy + 5, '#ff3d8b');
  addTexture(scene, key, c);
}

// Returns the texture key to draw a memory with (real photo if loaded).
export function memoryTexture(scene, mem) {
  const photo = `memphoto_${mem.id}`;
  if (mem.image && scene.textures.exists(photo)) return photo;
  const key = `memph_${mem.id}`;
  if (!scene.textures.exists(key)) makeMemoryPlaceholder(scene, key, mem);
  return key;
}
