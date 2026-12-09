import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import GameState from '../systems/GameState.js';
import { TRIPS, TRIP_ORDER, stickerId, photoId } from '../data/trips.js';
import { memoryById } from '../data/memories.js';
import { createPolaroid } from '../ui/Polaroid.js';
import { text, drawPanel } from '../ui/widgets.js';
import { tripProgress } from './TripScene.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H, HAND_FONT } from '../config.js';

// The travel scrapbook (press B): one page per trip, with the polaroid
// and a sticker for every souvenir you found there.
export default class ScrapbookScene extends Phaser.Scene {
  constructor() {
    super('Scrapbook');
  }

  init(data) {
    this.world = data.world;
    this.onClose = data.onClose;
    this.page = data.page || 0;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.88).setOrigin(0);
    const g = this.add.graphics();
    const x0 = 70;
    const y0 = 30;
    const pw = W - 140;
    const ph = H - 76;
    // a journal page: shadow, paper, ruled lines, margin, spiral rings
    g.fillStyle(0x000000, 0.35);
    g.fillRect(x0 + 8, y0 + 10, pw, ph);
    g.fillStyle(0xfbf3e4, 1);
    g.fillRect(x0, y0, pw, ph);
    g.fillStyle(0xd8e4ef, 1);
    for (let y = y0 + 58; y < y0 + ph - 8; y += 24) g.fillRect(x0 + 10, y, pw - 20, 2);
    g.fillStyle(0xf2b8c6, 1);
    g.fillRect(x0 + 52, y0, 2, ph);
    g.lineStyle(3, 0xe0cdb0, 1);
    g.strokeRect(x0, y0, pw, ph);
    for (let x = x0 + 40; x < x0 + pw - 20; x += 36) {
      g.fillStyle(0x2a1a30, 1);
      g.fillCircle(x, y0 + 12, 5);
      g.fillStyle(0xb8bcc8, 1);
      g.fillRect(x - 2, y0 - 10, 4, 20);
    }
    this.pageLayer = this.add.container(0, 0);
    text(this, W / 2, H - 22, 'LEFT / RIGHT turn the page     B / ESC close', 8, '#c8b4f0').setOrigin(0.5);
    const kb = this.input.keyboard;
    ['LEFT', 'A'].forEach((k) => kb.on(`keydown-${k}`, () => this.turn(-1)));
    ['RIGHT', 'D'].forEach((k) => kb.on(`keydown-${k}`, () => this.turn(1)));
    ['keydown-B', 'keydown-ESC', 'keydown-E'].forEach((ev) => kb.on(ev, () => this.close()));
    this.drawPage();
  }

  turn(d) {
    const next = Phaser.Math.Clamp(this.page + d, 0, TRIP_ORDER.length - 1);
    if (next === this.page) return;
    this.page = next;
    AudioManager.sfx('select');
    this.drawPage();
  }

  hand(x, y, str, size, color, opts = {}) {
    return this.add.text(x, y, str, { fontFamily: HAND_FONT, fontSize: `${size}px`, color, ...opts });
  }

  // washi tape across a corner
  tape(L, x, y, angle, color) {
    const t = this.add.rectangle(x, y, 70, 20, color, 0.75).setAngle(angle);
    const stripes = this.add.graphics({ x, y }).setAngle(angle);
    stripes.fillStyle(0xffffff, 0.35);
    for (let i = -30; i < 35; i += 12) stripes.fillRect(i, -10, 4, 20);
    L.add([t, stripes]);
  }

  // tiny hand-drawn doodles: hearts and stars
  doodle(L, x, y, kind, color) {
    const g = this.add.graphics({ x, y });
    g.fillStyle(color, 1);
    if (kind === 'heart') {
      g.fillCircle(-4, -2, 5);
      g.fillCircle(4, -2, 5);
      g.fillTriangle(-9, 0, 9, 0, 0, 10);
    } else {
      g.fillTriangle(0, -10, -3, -2, 3, -2);
      g.fillTriangle(0, 10, -3, 2, 3, 2);
      g.fillTriangle(-10, 0, -2, -3, -2, 3);
      g.fillTriangle(10, 0, 2, -3, 2, 3);
      g.fillRect(-3, -3, 6, 6);
    }
    L.add(g);
  }

  drawPage() {
    this.pageLayer.removeAll(true);
    const L = this.pageLayer;
    const id = TRIP_ORDER[this.page];
    const t = TRIPS[id];
    const ink = '#4a3a5a';
    const [place, date] = t.tagline.split(/\s+-\s+/);
    L.add(this.hand(140, 44, t.name, 46, '#c2185b').setStroke('#fbf3e4', 2));
    L.add(this.hand(144, 98, `${place || ''}${date ? `  ·  ${date}` : ''}`, 22, ink));
    L.add(this.hand(W - 100, 50, `${this.page + 1} / ${TRIP_ORDER.length}`, 22, '#9a8aa8').setOrigin(1, 0));

    // the photo in the middle
    const cx = W / 2;
    const cy = 282;
    const mem = memoryById(photoId(id));
    const angle = [-3, 2.5, -2, 3, -1.5][this.page % 5];
    if (GameState.hasMemory(photoId(id)) && mem) {
      const p = createPolaroid(this, cx, cy, mem, { width: 250 });
      p.setAngle(angle);
      L.add(p);
    } else {
      const ph = this.add.graphics();
      ph.fillStyle(0xeadcc6, 1);
      ph.fillRect(cx - 140, cy - 130, 280, 270);
      ph.lineStyle(2, 0xc9b89c, 1);
      ph.strokeRect(cx - 140, cy - 130, 280, 270);
      L.add(ph);
      L.add(this.hand(cx, cy - 20, '?', 64, '#c9b89c').setOrigin(0.5));
      L.add(this.hand(cx, cy + 50, 'photo not taken yet', 24, '#a89878').setOrigin(0.5));
    }
    this.tape(L, cx - 128, cy + 128, 32, 0xff9ec4);
    this.tape(L, cx + 128, cy - 150, 32, 0x9fd8e8);

    // stickers around the photo
    const spots = [
      [200, 172], [760, 172], [200, 296], [760, 296], [200, 412], [760, 412],
    ];
    const p = tripProgress(id);
    t.finds.forEach((f, i) => {
      const [x, y] = spots[i % spots.length];
      const got = GameState.hasSticker(stickerId(id, f.id));
      const tilt = ((i * 37 + this.page * 11) % 21) - 10;
      const img = this.add.image(x, y, got ? f.icon.replace('stk_', 'stkd_') : 'stkd_empty').setScale(1.8).setAngle(got ? tilt : 0);
      L.add(img);
      L.add(
        this.hand(x, y + 42, got ? f.name.toLowerCase() : '???', 20, got ? ink : '#b8a888', { align: 'center', wordWrap: { width: 170 } })
          .setOrigin(0.5, 0)
          .setAngle(got ? tilt / 3 : 0),
      );
    });
    L.add(this.hand(cx, 438, `souvenirs found: ${p.found} / ${p.total}`, 22, ink).setOrigin(0.5, 0));

    // doodles
    const doodles = [[118, 200, 'heart', 0xff7eb6], [W - 118, 140, 'star', 0xffd23f], [124, 420, 'star', 0x9fd8e8], [W - 128, 400, 'heart', 0xff9ec4]];
    doodles.forEach(([x, y, k, c]) => this.doodle(L, x, y, k, c));

    if (p.done) {
      const st = this.add.container(cx + 200, 446).setAngle(-14);
      const ring = this.add.circle(0, 0, 42).setStrokeStyle(4, 0xc2185b, 0.85);
      const ring2 = this.add.circle(0, 0, 35).setStrokeStyle(2, 0xc2185b, 0.85);
      const word = text(this, 0, 0, 'DONE!', 12, '#c2185b').setOrigin(0.5);
      st.add([ring, ring2, word]);
      L.add(st);
    }
  }

  close() {
    AudioManager.sfx('select');
    this.scene.resume(this.world);
    this.scene.stop();
    if (this.onClose) this.onClose();
  }
}
