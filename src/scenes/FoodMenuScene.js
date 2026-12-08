import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { FOODS, MENU_ORDER, MAX_ORDER } from '../data/food.js';
import { text, drawPanel, makeButton } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// Pop-up menu at Chilly's: tick the dishes you want (up to MAX_ORDER).
export default class FoodMenuScene extends Phaser.Scene {
  constructor() {
    super('FoodMenu');
  }

  init(data) {
    this.onDone = data.onDone;
    this.world = data.world;
    this.picked = [];
    this.cursor = 0;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.8).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, 40, 24, W - 80, H - 48, { border: 0xff6b5c });
    text(this, 72, 46, "CHILLY'S MENU", 20, '#ffe07a').setStroke('#e0483a', 6);
    text(this, 72, 78, `Pick what goes in the bag (up to ${MAX_ORDER}).`, 8, '#c8b4f0');

    const CW = 168;
    const CH = 96;
    this.cards = MENU_ORDER.map((id, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 72 + col * (CW + 12);
      const y = 112 + row * (CH + 12) + (row === 2 ? 22 : 0);
      const cg = this.add.graphics();
      const icon = this.add.image(x + CW / 2, y + 40, `food_${id}`).setScale(3);
      const name = text(this, x + CW / 2, y + 78, FOODS[id].name.toUpperCase(), 8, '#fff4ea').setOrigin(0.5);
      const tick = this.add.image(x + CW - 18, y + 18, 'heart').setScale(2).setVisible(false);
      const zone = this.add.zone(x, y, CW, CH).setOrigin(0).setInteractive({ useHandCursor: true });
      zone.on('pointerover', () => this.move(i));
      zone.on('pointerdown', () => {
        this.move(i);
        this.toggle();
      });
      return { id, x, y, w: CW, h: CH, cg, icon, name, tick };
    });
    text(this, 72, 102, 'MAINS', 8, '#ff9ccb').setOrigin(0, 1);
    text(this, 72, 112 + 2 * (CH + 12) + 20, 'DESSERTS', 8, '#ff9ccb').setOrigin(0, 1);

    // the bag
    const bx = 640;
    const bg = this.add.graphics();
    drawPanel(bg, bx, 104, 280, 300, { fill: 0x2a1840, border: 0x5ce1e6, inner: null, shadow: false });
    this.add.image(bx + 30, 132, 'item_takeout').setScale(2);
    text(this, bx + 54, 126, 'YOUR BAG', 12, '#5ce1e6');
    this.countText = text(this, bx + 260, 128, '', 8, '#ffe07a').setOrigin(1, 0);
    this.bagIcons = [];
    this.bagNames = [];
    for (let i = 0; i < MAX_ORDER; i++) {
      this.bagIcons.push(this.add.image(bx + 34, 182 + i * 44, '__DEFAULT').setScale(2).setVisible(false));
      this.bagNames.push(text(this, bx + 64, 178 + i * 44, '', 8, '#fff4ea'));
    }

    this.orderBtn = makeButton(this, bx + 140, 452, 'ORDER', () => this.finish(), { width: 280 });
    text(this, 72, H - 50, 'ARROWS move   E pick / unpick   ENTER order', 8, '#9c86b8');

    const kb = this.input.keyboard;
    const mv = (dx, dy) => () => {
      let c = this.cursor % 3;
      let r = Math.floor(this.cursor / 3);
      c = Phaser.Math.Wrap(c + dx, 0, 3);
      r = Phaser.Math.Wrap(r + dy, 0, 3);
      this.move(r * 3 + c);
    };
    ['LEFT', 'A'].forEach((k) => kb.on(`keydown-${k}`, mv(-1, 0)));
    ['RIGHT', 'D'].forEach((k) => kb.on(`keydown-${k}`, mv(1, 0)));
    ['UP', 'W'].forEach((k) => kb.on(`keydown-${k}`, mv(0, -1)));
    ['DOWN', 'S'].forEach((k) => kb.on(`keydown-${k}`, mv(0, 1)));
    ['keydown-E', 'keydown-SPACE'].forEach((ev) => kb.on(ev, () => this.toggle()));
    kb.on('keydown-ENTER', () => this.finish());
    this.redraw();
  }

  move(i) {
    if (i !== this.cursor) AudioManager.sfx('select');
    this.cursor = i;
    this.redraw();
  }

  toggle() {
    const id = this.cards[this.cursor].id;
    const at = this.picked.indexOf(id);
    if (at >= 0) {
      this.picked.splice(at, 1);
      AudioManager.sfx('blip');
    } else if (this.picked.length >= MAX_ORDER) {
      AudioManager.sfx('locked');
      this.cameras.main.shake(120, 0.004);
      return;
    } else {
      this.picked.push(id);
      AudioManager.sfx('pickup');
      const c = this.cards[this.cursor];
      this.tweens.add({ targets: c.icon, scale: 3.6, duration: 90, yoyo: true });
    }
    this.redraw();
  }

  redraw() {
    this.cards.forEach((c, i) => {
      const on = this.picked.includes(c.id);
      const cur = i === this.cursor;
      c.cg.clear();
      drawPanel(c.cg, c.x, c.y, c.w, c.h, {
        fill: on ? 0x3a5a3a : cur ? 0x5a2370 : 0x1b1030,
        border: cur ? 0xffe07a : on ? 0x7cf2a5 : 0x4a3a60,
        inner: null,
        shadow: false,
      });
      c.tick.setVisible(on);
    });
    this.bagIcons.forEach((img, i) => {
      const id = this.picked[i];
      img.setVisible(!!id);
      if (id) img.setTexture(`food_${id}`);
      this.bagNames[i].setText(id ? FOODS[id].name.toUpperCase() : i === this.picked.length ? '...' : '');
    });
    this.countText.setText(`${this.picked.length} / ${MAX_ORDER}`);
    this.orderBtn.setEnabled(this.picked.length > 0);
  }

  finish() {
    if (!this.picked.length) {
      AudioManager.sfx('locked');
      return;
    }
    AudioManager.sfx('confirm');
    const order = [...this.picked];
    this.scene.resume(this.world);
    this.scene.stop();
    if (this.onDone) this.onDone(order);
  }
}
