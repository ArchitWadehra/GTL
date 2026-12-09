import Phaser from 'phaser';
import { memoryTexture } from '../art/memories.js';
import { HAND_FONT } from '../config.js';
import { fillNames } from './widgets.js';

// A polaroid photo with a handwritten caption. Returns a Container.
export function createPolaroid(scene, x, y, mem, { width = 360, caption = true } = {}) {
  const pw = width;
  const ph = Math.round(width * 0.75);
  const pad = Math.round(width * 0.05);
  const bottom = caption ? Math.round(width * 0.26) : pad;
  const W = pw + pad * 2;
  const H = ph + pad + bottom;
  const c = scene.add.container(x, y);
  const g = scene.add.graphics();
  g.fillStyle(0x000000, 0.35);
  g.fillRect(-W / 2 + 6, -H / 2 + 8, W, H);
  g.fillStyle(0xfffaf0, 1);
  g.fillRect(-W / 2, -H / 2, W, H);
  g.fillStyle(0x1a1020, 1);
  g.fillRect(-W / 2 + pad, -H / 2 + pad, pw, ph);
  c.add(g);
  const key = memoryTexture(scene, mem);
  const tex = scene.textures.get(key);
  if (key.startsWith('memphoto_')) tex.setFilter(Phaser.Textures.FilterMode.LINEAR);
  const img = scene.add.image(0, -H / 2 + pad + ph / 2, key);
  if (key.startsWith('memphoto_')) {
    // real photos fill the frame, cropped to fit. mem.focus: 0 = keep the top, 1 = keep the bottom
    const f = mem.focus != null ? mem.focus : 0.3;
    const scale = Math.max(pw / img.width, ph / img.height);
    const cw = pw / scale;
    const ch = ph / scale;
    img.setCrop((img.width - cw) / 2, (img.height - ch) * f, cw, ch);
    img.setScale(scale);
    img.setPosition(img.x - (img.width / 2 - cw / 2 - (img.width - cw) / 2) * scale, img.y - ((img.height - ch) * f + ch / 2 - img.height / 2) * scale);
  } else {
    img.setScale(Math.min(pw / img.width, ph / img.height));
  }
  c.add(img);
  if (caption) {
    const title = scene.add
      .text(0, H / 2 - bottom / 2 - width * 0.04, fillNames(mem.title), {
        fontFamily: HAND_FONT,
        fontSize: `${Math.round(width * 0.1)}px`,
        color: '#2a1840',
      })
      .setOrigin(0.5);
    const sub = scene.add
      .text(0, H / 2 - bottom / 2 + width * 0.065, fillNames(mem.caption || ''), {
        fontFamily: HAND_FONT,
        fontSize: `${Math.round(width * 0.06)}px`,
        color: '#7a4a8a',
        align: 'center',
        wordWrap: { width: pw },
      })
      .setOrigin(0.5);
    c.add([title, sub]);
  }
  c.setSize(W, H);
  return c;
}
