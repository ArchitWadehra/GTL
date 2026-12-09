import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// CLAW MACHINE: the claw slides left and right on its own.
// Press E (or DOWN / SPACE) to drop it. Land right over the prize to grab it.
//   def.tries   how many goes you get (default 3)
//   def.prize   texture of the prize you want (e.g. 'item_bunny')
//   def.lines   { miss: [...], win: '...' } little comments from Ishi
const BOX = { x: W / 2 - 260, y: 110, w: 520, h: 300 };
const FLOOR = BOX.y + BOX.h - 30;
const WINDOW = 11; // how close (px) the claw must be to grab

export default class ClawGame {
  static howTo(def) {
    return `The claw slides by itself.\nPress E (or DOWN) to drop it right above the prize.\n${def.tries || 3} tries.`;
  }

  constructor(scene, def, onEnd) {
    this.scene = scene;
    this.def = def;
    this.onEnd = onEnd;
    this.running = false;
  }

  start() {
    const s = this.scene;
    this.running = true;
    this.tries = this.def.tries || 3;
    this.c = s.add.container(0, 0).setDepth(100);
    const g = s.add.graphics();
    g.fillStyle(0xff3d8b, 1);
    g.fillRect(BOX.x - 16, BOX.y - 40, BOX.w + 32, BOX.h + 90);
    g.fillStyle(0x2a1838, 1);
    g.fillRect(BOX.x, BOX.y, BOX.w, BOX.h);
    g.fillStyle(0x5ce1e6, 0.12);
    g.fillRect(BOX.x, BOX.y, BOX.w, BOX.h);
    g.fillStyle(0xffffff, 0.08);
    g.fillRect(BOX.x + 20, BOX.y + 10, 30, BOX.h - 20);
    g.fillStyle(0xc0c4d0, 1);
    g.fillRect(BOX.x, BOX.y + 8, BOX.w, 6); // rail
    g.fillStyle(0x4a2d6a, 1);
    g.fillRect(BOX.x, FLOOR + 10, BOX.w, BOX.h - (FLOOR + 10 - BOX.y));
    this.c.add(g);
    this.c.add(text(s, W / 2, BOX.y - 28, 'BUNNY CATCHER 3000', 16, '#ffe07a').setOrigin(0.5).setStroke('#1a1020', 6));

    // a pile of plushies; the prize is one of them
    this.toys = [];
    const others = ['plush_frog', 'plush_bear', 'plush_duck', 'plush_frog', 'plush_bear'];
    others.forEach((key, i) => {
      const t = s.add.image(0, FLOOR, key).setOrigin(0.5, 1).setScale(3);
      this.toys.push(t);
      this.c.add(t);
      t.slot = i;
    });
    this.prize = s.add.image(0, FLOOR, this.def.prize || 'item_bunny').setOrigin(0.5, 1).setScale(3);
    this.c.add(this.prize);
    this.shuffle();

    // the claw
    this.cable = s.add.rectangle(0, BOX.y + 14, 2, 10, 0xc0c4d0).setOrigin(0.5, 0);
    this.claw = s.add.image(BOX.x + 40, BOX.y + 24, 'claw').setOrigin(0.5, 0).setScale(3);
    this.c.add([this.cable, this.claw]);
    this.dir = 1;
    this.speed = 210;
    this.state = 'slide';

    this.info = text(s, W / 2, BOX.y + BOX.h + 30, '', 8, '#fff4ea').setOrigin(0.5);
    this.say = text(s, W / 2, BOX.y + BOX.h + 50, '', 8, '#ff7eb6').setOrigin(0.5);
    this.c.add([this.info, this.say]);
    this.refreshInfo();

    this.keys = ['keydown-E', 'keydown-SPACE', 'keydown-DOWN', 'keydown-ENTER'];
    this.drop = () => this.dropClaw();
    this.keys.forEach((k) => s.input.keyboard.on(k, this.drop));
    this.update = this.update.bind(this);
    s.events.on('update', this.update);
  }

  shuffle() {
    const slots = [];
    for (let i = 0; i < 6; i++) slots.push(BOX.x + 60 + i * 80 + Phaser.Math.Between(-12, 12));
    Phaser.Utils.Array.Shuffle(slots);
    this.prize.x = slots[0];
    this.toys.forEach((t, i) => (t.x = slots[i + 1]));
  }

  refreshInfo() {
    this.info.setText(`TRIES LEFT: ${this.tries}`);
  }

  dropClaw() {
    if (!this.running || this.state !== 'slide') return;
    this.state = 'drop';
    AudioManager.sfx('select');
    const s = this.scene;
    const hit = Math.abs(this.claw.x - this.prize.x) <= WINDOW;
    const depth = FLOOR - 60 - this.claw.y;
    s.tweens.add({
      targets: this.claw,
      y: this.claw.y + depth,
      duration: 700,
      ease: 'Sine.in',
      onComplete: () => {
        AudioManager.sfx(hit ? 'pickup' : 'locked');
        if (hit) this.prize.setData('held', true);
        s.tweens.add({
          targets: this.claw,
          y: BOX.y + 24,
          duration: 800,
          ease: 'Sine.out',
          onComplete: () => this.afterGrab(hit),
        });
      },
    });
  }

  afterGrab(hit) {
    if (!this.running) return;
    if (hit) {
      this.say.setText(this.def.lines && this.def.lines.win ? this.def.lines.win : 'GOT IT!');
      this.scene.time.delayedCall(900, () => this.onEnd(true, { summary: 'One white bunny. Rescued.\nTries used: ' + ((this.def.tries || 3) - this.tries + 1) }));
      this.state = 'done';
      return;
    }
    this.tries -= 1;
    const miss = (this.def.lines && this.def.lines.miss) || ['So close!'];
    this.say.setText(miss[(this.def.tries || 3) - this.tries - 1] || miss[miss.length - 1]);
    this.refreshInfo();
    if (this.tries <= 0) {
      this.state = 'done';
      this.scene.time.delayedCall(900, () => this.onEnd(false, { summary: 'The claw is rigged. Everyone knows the claw is rigged.' }));
      return;
    }
    this.shuffle();
    this.speed += 40;
    this.state = 'slide';
  }

  update(time, delta) {
    if (!this.running) return;
    if (this.state === 'slide') {
      this.claw.x += this.dir * this.speed * (delta / 1000);
      if (this.claw.x > BOX.x + BOX.w - 30) this.dir = -1;
      if (this.claw.x < BOX.x + 30) this.dir = 1;
    }
    if (this.prize.getData('held')) {
      this.prize.x = this.claw.x;
      this.prize.y = this.claw.y + 60;
    }
    this.cable.x = this.claw.x;
    this.cable.height = this.claw.y - (BOX.y + 14) + 2;
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.scene.events.off('update', this.update);
    this.keys.forEach((k) => this.scene.input.keyboard.off(k, this.drop));
    this.c.destroy();
  }
}
