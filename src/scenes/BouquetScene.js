import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { FLOWER_TYPES, MAX_FLOWERS, makeBouquetTexture } from '../art/bouquet.js';
import { text, drawPanel, makeButton } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// Pop-up for building a custom bouquet, flower by flower (max 10).
export default class BouquetScene extends Phaser.Scene {
  constructor() {
    super('Bouquet');
  }

  init(data) {
    this.onDone = data.onDone;
    this.world = data.world;
    this.mix = { peony: 0, lily: 0, babysbreath: 0, daisy: 0 };
    this.row = 0;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.8).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, 60, 40, W - 120, H - 80, { border: 0xff7eb6 });
    text(this, 92, 66, 'BUILD A BOUQUET', 24, '#ffe07a').setStroke('#ff3d8b', 6);
    text(this, 92, 102, `Pick up to ${MAX_FLOWERS} flowers. Make it yours.`, 8, '#c8b4f0');

    // preview
    const pg = this.add.graphics();
    drawPanel(pg, 92, 130, 290, 290, { fill: 0x2a1840, border: 0x5ce1e6, inner: null, shadow: false });
    this.preview = this.add.image(237, 280, '__DEFAULT').setScale(9);
    this.total = text(this, 237, 400, '', 8, '#fff4ea').setOrigin(0.5);

    // rows
    this.rows = Object.entries(FLOWER_TYPES).map(([id, f], i) => {
      const y = 150 + i * 64;
      const rg = this.add.graphics();
      makeBouquetTexture(this, `flower_icon_${id}`, { [id]: 3 });
      const icon = this.add.image(452, y + 22, `flower_icon_${id}`).setScale(2);
      const name = text(this, 490, y + 10, f.name.toUpperCase(), 8, '#fff4ea');
      const minus = text(this, 700, y + 16, '-', 16, '#ff7eb6').setOrigin(0.5).setInteractive({ useHandCursor: true });
      const count = text(this, 748, y + 16, '0', 16, '#ffe07a').setOrigin(0.5);
      const plus = text(this, 796, y + 16, '+', 16, '#7cf2a5').setOrigin(0.5).setInteractive({ useHandCursor: true });
      minus.on('pointerdown', () => this.change(id, -1, i));
      plus.on('pointerdown', () => this.change(id, 1, i));
      const zone = this.add.zone(420, y, 420, 56).setOrigin(0).setInteractive();
      zone.on('pointerover', () => this.select(i));
      return { id, y, rg, icon, name, count };
    });
    this.done = makeButton(this, W - 230, 440, 'DONE', () => this.finish(), { width: 220 });
    this.clearBtn = makeButton(this, 515, 440, 'CLEAR', () => this.clear(), { width: 150 });
    text(this, W / 2, H - 58, 'UP/DOWN flower   LEFT/RIGHT remove/add   E done', 8, '#9c86b8').setOrigin(0.5);

    const kb = this.input.keyboard;
    kb.on('keydown-UP', () => this.select(Phaser.Math.Wrap(this.row - 1, 0, this.rows.length)));
    kb.on('keydown-W', () => this.select(Phaser.Math.Wrap(this.row - 1, 0, this.rows.length)));
    kb.on('keydown-DOWN', () => this.select(Phaser.Math.Wrap(this.row + 1, 0, this.rows.length)));
    kb.on('keydown-S', () => this.select(Phaser.Math.Wrap(this.row + 1, 0, this.rows.length)));
    kb.on('keydown-LEFT', () => this.change(this.rows[this.row].id, -1));
    kb.on('keydown-A', () => this.change(this.rows[this.row].id, -1));
    kb.on('keydown-RIGHT', () => this.change(this.rows[this.row].id, 1));
    kb.on('keydown-D', () => this.change(this.rows[this.row].id, 1));
    ['keydown-E', 'keydown-ENTER', 'keydown-SPACE'].forEach((ev) => kb.on(ev, () => this.finish()));
    this.select(0);
    this.redraw();
  }

  count() {
    return Object.values(this.mix).reduce((a, b) => a + b, 0);
  }

  select(i) {
    if (i !== this.row) AudioManager.sfx('select');
    this.row = i;
    this.rows.forEach((r, j) => {
      r.rg.clear();
      drawPanel(r.rg, 420, r.y, 420, 50, {
        fill: j === i ? 0x5a2370 : 0x1b1030,
        border: j === i ? 0xffe07a : 0x4a3a60,
        inner: null,
        shadow: false,
      });
    });
  }

  change(id, d, row) {
    if (row != null) this.select(row);
    const n = this.count();
    if (d > 0 && n >= MAX_FLOWERS) {
      AudioManager.sfx('locked');
      this.cameras.main.shake(120, 0.004);
      return;
    }
    if (d < 0 && this.mix[id] === 0) return;
    this.mix[id] += d;
    AudioManager.sfx(d > 0 ? 'pickup' : 'blip');
    this.redraw();
    this.tweens.add({ targets: this.preview, scale: 9.6, duration: 80, yoyo: true });
  }

  clear() {
    Object.keys(this.mix).forEach((k) => (this.mix[k] = 0));
    AudioManager.sfx('select');
    this.redraw();
  }

  redraw() {
    makeBouquetTexture(this, 'bouquet_preview', this.mix);
    this.preview.setTexture('bouquet_preview');
    this.rows.forEach((r) => r.count.setText(String(this.mix[r.id])));
    const n = this.count();
    this.total.setText(n ? `${n} / ${MAX_FLOWERS} FLOWERS` : 'ADD SOME FLOWERS!');
    this.done.setEnabled(n > 0);
  }

  finish() {
    if (!this.count()) {
      AudioManager.sfx('locked');
      return;
    }
    AudioManager.sfx('confirm');
    const mix = { ...this.mix };
    this.scene.resume(this.world);
    this.scene.stop();
    if (this.onDone) this.onDone(mix);
  }
}
