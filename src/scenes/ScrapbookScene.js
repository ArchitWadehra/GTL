import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import GameState from '../systems/GameState.js';
import { TRIPS, TRIP_ORDER, stickerId, photoId } from '../data/trips.js';
import { memoryById } from '../data/memories.js';
import { createPolaroid } from '../ui/Polaroid.js';
import { text, drawPanel } from '../ui/widgets.js';
import { tripProgress } from './TripScene.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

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
    // an open book
    g.fillStyle(0x000000, 0.35);
    g.fillRect(66, 40, W - 120, H - 80);
    g.fillStyle(0xf7ead8, 1);
    g.fillRect(60, 32, W - 120, H - 80);
    g.fillStyle(0xe8d6bc, 1);
    g.fillRect(W / 2 - 3, 32, 6, H - 80);
    g.lineStyle(3, 0xc98d5e, 1);
    g.strokeRect(60, 32, W - 120, H - 80);
    this.pageLayer = this.add.container(0, 0);
    text(this, W / 2, H - 30, 'LEFT / RIGHT turn the page     B / ESC close', 8, '#c8b4f0').setOrigin(0.5);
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

  drawPage() {
    this.pageLayer.removeAll(true);
    const L = this.pageLayer;
    const id = TRIP_ORDER[this.page];
    const t = TRIPS[id];
    const ink = '#5a3a28';
    L.add(text(this, 90, 52, `${t.name.toUpperCase()}`, 16, '#c2185b'));
    L.add(text(this, 90, 76, t.tagline, 8, ink));
    L.add(text(this, W - 90, 52, `PAGE ${this.page + 1} / ${TRIP_ORDER.length}`, 8, ink).setOrigin(1, 0));

    // left page: the polaroid
    const mem = memoryById(photoId(id));
    if (GameState.hasMemory(photoId(id)) && mem) {
      const p = createPolaroid(this, 260, 260, mem, { width: 260 });
      p.setAngle(-4);
      L.add(p);
    } else {
      const ph = this.add.graphics();
      drawPanel(ph, 135, 130, 250, 250, { fill: 0xeadcc6, border: 0xc9b89c, inner: null, shadow: false });
      L.add(ph);
      L.add(text(this, 260, 240, '?', 32, '#c9b89c').setOrigin(0.5));
      L.add(text(this, 260, 300, 'Photo not taken yet', 8, '#a89878').setOrigin(0.5));
    }

    // right page: stickers
    const p = tripProgress(id);
    L.add(text(this, 520, 100, `SOUVENIRS ${p.found}/${p.total}`, 8, ink));
    t.finds.forEach((f, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 530 + col * 180;
      const y = 150 + row * 100;
      const got = GameState.hasSticker(stickerId(id, f.id));
      const ring = this.add.circle(x + 30, y + 26, 34, got ? 0xffffff : 0xeadcc6).setStrokeStyle(3, got ? 0xff7eb6 : 0xc9b89c);
      const img = this.add.image(x + 30, y + 26, got ? f.icon : 'stk_locked').setScale(3);
      if (got) img.setAngle(((i * 37) % 17) - 8);
      L.add([ring, img]);
      L.add(text(this, x + 30, y + 70, got ? f.name.toUpperCase() : '???', 8, got ? ink : '#a89878', { align: 'center', wordWrap: { width: 160 } }).setOrigin(0.5, 0));
    });
    if (p.done) {
      const stamp = text(this, W - 160, H - 104, 'COMPLETE!', 12, '#c2185b').setOrigin(0.5).setAngle(-12);
      L.add(stamp);
    }
  }

  close() {
    AudioManager.sfx('select');
    this.scene.resume(this.world);
    this.scene.stop();
    if (this.onClose) this.onClose();
  }
}
