// Title screen backdrop and full-screen effects.
import { makeCanvas, rect, px, seeded, addTexture } from './canvas.js';

export function makeTitleBackdrop(scene) {
  const W = 320;
  const H = 180;
  const horizon = 112;
  const { c, ctx } = makeCanvas(W, H);
  const bands = ['#1f1038', '#2a1748', '#3d1d5e', '#5a2370', '#7d2a7e', '#a8327f', '#d4447f', '#f2607a', '#ff8270', '#ffa262', '#ffc35c'];
  for (let y = 0; y < horizon; y++) rect(ctx, 0, y, W, 1, bands[Math.floor((y / horizon) * bands.length)]);
  const r = seeded(42);
  for (let i = 0; i < 60; i++) px(ctx, Math.floor(r() * W), Math.floor(r() * 50), r() < 0.3 ? '#ffffff' : '#c8a8ff');
  // striped sun
  const sr = 46;
  for (let y = -sr; y <= 0; y++) {
    const w = Math.round(Math.sqrt(sr * sr - y * y));
    const stripe = y > -26 && (y + 60) % 6 < 1 + Math.floor((y + 26) / 6);
    if (stripe) continue;
    const col = y < -32 ? '#fff3a8' : y < -18 ? '#ffd76b' : y < -8 ? '#ffb24a' : '#ff8a4a';
    rect(ctx, 160 - w, horizon + y, w * 2, 1, col);
  }
  // skyline
  let x = 0;
  while (x < W) {
    const bw = 8 + Math.floor(r() * 20);
    const nearSun = Math.abs(x + bw / 2 - 160) < 50;
    const bh = (nearSun ? 4 : 8) + Math.floor(r() * (nearSun ? 10 : 30));
    rect(ctx, x, horizon - bh, bw, bh, '#3a1850');
    if (r() < 0.25) rect(ctx, x + Math.floor(bw / 2), horizon - bh - 6, 1, 6, '#3a1850');
    for (let wy = horizon - bh + 3; wy < horizon - 2; wy += 4) {
      for (let wx = x + 2; wx < x + bw - 2; wx += 3) if (r() < 0.2) px(ctx, wx, wy, r() < 0.5 ? '#ffb35c' : '#ff7eb6');
    }
    x += bw + Math.floor(r() * 3);
  }
  // ocean
  for (let y = horizon; y < H; y++) {
    const t = (y - horizon) / (H - horizon);
    rect(ctx, 0, y, W, 1, t < 0.3 ? '#5a2d7a' : t < 0.6 ? '#3d2a6e' : '#2a1d55');
  }
  for (let y = horizon + 2; y < H; y += 3) {
    const w = Math.max(4, 70 - (y - horizon) * 0.6 + Math.floor(r() * 16));
    rect(ctx, 160 - w / 2 + Math.floor(r() * 8 - 4), y, w, 1, y % 2 ? '#ffb24a' : '#ff7eb6');
  }
  for (let i = 0; i < 40; i++) rect(ctx, Math.floor(r() * W), horizon + 4 + Math.floor(r() * 60), 3 + Math.floor(r() * 6), 1, '#7a4a9a');
  addTexture(scene, 'title_bg', c);

  // foreground palm silhouette (reused & flipped)
  const p = makeCanvas(90, 180);
  const pc = p.ctx;
  for (let i = 0; i < 140; i++) {
    const tx = 30 + Math.round(Math.sin(i / 40) * 10 + i / 6);
    rect(pc, tx, 179 - i, 6, 1, '#1a0a26');
  }
  const cx = 30 + Math.round(Math.sin(140 / 40) * 10 + 140 / 6) + 3;
  const cy = 40;
  for (let a = 0; a < 9; a++) {
    const ang = Math.PI * 0.95 + (a / 8) * Math.PI * 1.1;
    for (let t = 0; t < 34; t++) {
      const lx = Math.round(cx + Math.cos(ang) * t);
      const ly = Math.round(cy + Math.sin(ang) * t * 0.6 + (t * t) / 30);
      rect(pc, lx, ly, 3, 2, '#1a0a26');
      if (t % 3 === 0) rect(pc, lx, ly + 2, 1, 3, '#1a0a26');
    }
  }
  addTexture(scene, 'title_palm', p.c);
}

export function makeScreenFx(scene) {
  // sunset colour wash
  const a = makeCanvas(4, 64);
  const g = a.ctx.createLinearGradient(0, 0, 0, 64);
  g.addColorStop(0, '#ff6fa8');
  g.addColorStop(0.5, '#ffa45c');
  g.addColorStop(1, '#6a3d9a');
  a.ctx.fillStyle = g;
  a.ctx.fillRect(0, 0, 4, 64);
  addTexture(scene, 'ambient', a.c);
  // vignette
  const v = makeCanvas(320, 180);
  const rg = v.ctx.createRadialGradient(160, 90, 60, 160, 90, 200);
  rg.addColorStop(0, 'rgba(26,16,32,0)');
  rg.addColorStop(1, 'rgba(26,16,32,0.6)');
  v.ctx.fillStyle = rg;
  v.ctx.fillRect(0, 0, 320, 180);
  addTexture(scene, 'vignette', v.c);
  // scanlines for the title screen
  const s = makeCanvas(4, 4);
  s.ctx.fillStyle = 'rgba(0,0,0,0.18)';
  s.ctx.fillRect(0, 0, 4, 1);
  addTexture(scene, 'scanlines', s.c);
}
