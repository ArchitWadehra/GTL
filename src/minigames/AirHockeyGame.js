import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// AIR HOCKEY against Ishi. ARROWS move your paddle (bottom half).
// First to def.goals wins. Ishi is VERY good at this.
// The mission counts it either way: if she wins, she gloats; if you win, she rage-quits.
const T = { x: W / 2 - 160, y: 60, w: 320, h: 420 };
const GOAL_W = 110;
const PR = 18; // paddle radius
const BR = 10; // puck radius

export default class AirHockeyGame {
  static howTo(def) {
    return `ARROWS move your paddle. Hit the puck into the top goal.\nFirst to ${def.goals || 5}.\n(Fair warning: Ishi has never lost at this.)`;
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
    this.goals = this.def.goals || 5;
    this.score = { me: 0, her: 0 };
    this.c = s.add.container(0, 0).setDepth(100);
    const g = s.add.graphics();
    g.fillStyle(0x1a1020, 1);
    g.fillRoundedRect(T.x - 14, T.y - 14, T.w + 28, T.h + 28, 18);
    g.fillStyle(0xeaf6ff, 1);
    g.fillRoundedRect(T.x, T.y, T.w, T.h, 12);
    g.lineStyle(3, 0xff7eb6, 0.6);
    g.lineBetween(T.x, T.y + T.h / 2, T.x + T.w, T.y + T.h / 2);
    g.strokeCircle(W / 2, T.y + T.h / 2, 46);
    g.lineStyle(3, 0x5ce1e6, 0.6);
    g.strokeCircle(W / 2, T.y, 60);
    g.strokeCircle(W / 2, T.y + T.h, 60);
    g.fillStyle(0x1a1020, 1);
    g.fillRect(W / 2 - GOAL_W / 2, T.y - 8, GOAL_W, 8);
    g.fillRect(W / 2 - GOAL_W / 2, T.y + T.h, GOAL_W, 8);
    this.c.add(g);
    this.her = s.add.circle(W / 2, T.y + 70, PR, 0xff3d8b).setStrokeStyle(4, 0x1a1020);
    this.me = s.add.circle(W / 2, T.y + T.h - 70, PR, 0x3a7ec8).setStrokeStyle(4, 0x1a1020);
    this.puck = s.add.circle(W / 2, T.y + T.h / 2, BR, 0x1a1020);
    this.c.add([this.her, this.me, this.puck]);
    this.c.add(s.add.image(T.x - 110, T.y + 90, 'char_girlfriend', 0).setScale(5));
    this.c.add(s.add.image(T.x + T.w + 110, T.y + T.h - 90, 'char_jash', 9).setScale(5));
    this.scoreText = text(s, T.x - 110, T.y + 240, '', 16, '#ffe07a').setOrigin(0.5);
    this.talk = text(s, W / 2, T.y + T.h + 34, '', 8, '#ff7eb6').setOrigin(0.5);
    this.c.add([this.scoreText, this.talk]);
    this.keys = s.input.keyboard.createCursorKeys();
    this.wasd = s.input.keyboard.addKeys('W,A,S,D');
    this.reset(1);
    this.refresh();
    this.update = this.update.bind(this);
    s.events.on('update', this.update);
  }

  refresh() {
    this.scoreText.setText(`ISHI ${this.score.her}\n\nJASH ${this.score.me}`);
  }

  reset(towards) {
    this.puck.setPosition(W / 2 + Phaser.Math.Between(-40, 40), T.y + T.h / 2);
    this.v = { x: Phaser.Math.Between(-60, 60), y: 140 * towards };
    this.pause = 600;
  }

  movePaddle(p, dx, dy, minY, maxY) {
    p.prevX = p.x;
    p.prevY = p.y;
    p.x = Phaser.Math.Clamp(p.x + dx, T.x + PR, T.x + T.w - PR);
    p.y = Phaser.Math.Clamp(p.y + dy, minY, maxY);
  }

  hitPaddle(p, dt) {
    const dx = this.puck.x - p.x;
    const dy = this.puck.y - p.y;
    const dist = Math.hypot(dx, dy);
    if (dist >= PR + BR || dist === 0) return;
    const nx = dx / dist;
    const ny = dy / dist;
    // push the puck out, bounce it, add the paddle's own speed
    this.puck.x = p.x + nx * (PR + BR + 1);
    this.puck.y = p.y + ny * (PR + BR + 1);
    const pvx = (p.x - (p.prevX ?? p.x)) / dt;
    const pvy = (p.y - (p.prevY ?? p.y)) / dt;
    const dot = this.v.x * nx + this.v.y * ny;
    this.v.x = this.v.x - 2 * dot * nx + pvx * 0.6 + nx * 120;
    this.v.y = this.v.y - 2 * dot * ny + pvy * 0.6 + ny * 120;
    const sp = Math.hypot(this.v.x, this.v.y);
    const max = 620;
    if (sp > max) {
      this.v.x *= max / sp;
      this.v.y *= max / sp;
    }
    AudioManager.sfx('blip');
  }

  goal(mine) {
    if (mine) this.score.me += 1;
    else this.score.her += 1;
    AudioManager.sfx(mine ? 'objective' : 'locked');
    const herLines = ['hihihihihi', 'too easy', 'oooooh are u even trying', 'kuchupuchu... no.', 'GAME.'];
    const myLines = ['HOW. that was a fluke.', 'hmph.', 'okay okay focus', 'i am letting you win'];
    this.talk.setText(mine ? myLines[(this.score.me - 1) % myLines.length] : herLines[(this.score.her - 1) % herLines.length]);
    this.refresh();
    if (this.score.her >= this.goals) {
      this.onEnd(true, { headline: 'ISHI WINS!', summary: `ISHI ${this.score.her} - ${this.score.me} JASH\n\nShe has still never lost at air hockey.` });
      return;
    }
    if (this.score.me >= this.goals) {
      this.onEnd(true, { headline: 'SHE RAGE-QUIT!', summary: `JASH ${this.score.me} - ${this.score.her} ISHI\n\n"this table is broken. rematch. NOW."` });
      return;
    }
    this.reset(mine ? -1 : 1);
  }

  update(time, delta) {
    if (!this.running) return;
    const dt = Math.min(delta, 34) / 1000;
    // you
    const k = this.keys;
    const sp = 360 * dt;
    const mx = (k.left.isDown || this.wasd.A.isDown ? -1 : 0) + (k.right.isDown || this.wasd.D.isDown ? 1 : 0);
    const my = (k.up.isDown || this.wasd.W.isDown ? -1 : 0) + (k.down.isDown || this.wasd.S.isDown ? 1 : 0);
    this.movePaddle(this.me, mx * sp, my * sp, T.y + T.h / 2 + PR, T.y + T.h - PR);
    // Ishi: guards her goal, attacks when the puck is on her side
    const her = this.her;
    const onHerSide = this.puck.y < T.y + T.h / 2;
    const tx = onHerSide ? this.puck.x : W / 2 + (this.puck.x - W / 2) * 0.5;
    const ty = onHerSide && this.v.y < 80 ? this.puck.y - 8 : T.y + 50;
    const hs = 300 * dt;
    this.movePaddle(her, Phaser.Math.Clamp(tx - her.x, -hs, hs), Phaser.Math.Clamp(ty - her.y, -hs, hs), T.y + PR, T.y + T.h / 2 - PR);

    if (this.pause > 0) {
      this.pause -= delta;
      return;
    }
    // the puck
    const p = this.puck;
    p.x += this.v.x * dt;
    p.y += this.v.y * dt;
    this.v.x *= 0.998;
    this.v.y *= 0.998;
    if (p.x < T.x + BR) { p.x = T.x + BR; this.v.x = Math.abs(this.v.x); }
    if (p.x > T.x + T.w - BR) { p.x = T.x + T.w - BR; this.v.x = -Math.abs(this.v.x); }
    const inGoal = Math.abs(p.x - W / 2) < GOAL_W / 2 - BR;
    if (p.y < T.y + BR) {
      if (inGoal) return this.goal(true);
      p.y = T.y + BR;
      this.v.y = Math.abs(this.v.y);
    }
    if (p.y > T.y + T.h - BR) {
      if (inGoal) return this.goal(false);
      p.y = T.y + T.h - BR;
      this.v.y = -Math.abs(this.v.y);
    }
    this.hitPaddle(this.me, dt);
    this.hitPaddle(her, dt);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.scene.events.off('update', this.update);
    this.scene.input.keyboard.removeKey('W');
    this.scene.input.keyboard.removeKey('A');
    this.scene.input.keyboard.removeKey('S');
    this.scene.input.keyboard.removeKey('D');
    this.c.destroy();
  }
}
