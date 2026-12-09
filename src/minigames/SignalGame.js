import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { drawPanel, text, makeButton, menuNavigation, fillNames } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// READ THE SIGNAL: Ishi sends a signal, you have a few seconds to pick
// the right reaction. Not a quiz: a reflex test for one shared brain cell.
//   def.seconds  time per signal (default 5)
//   def.lives    wrong / too slow answers allowed
//   def.rounds   [{ signal, mood, choices: [...], answer, right, wrong }]
export default class SignalGame {
  static howTo(def) {
    return `Ishi sends a signal. React the right way, FAST.\n${def.seconds || 5} seconds each.  ARROWS + E to pick.\n${def.lives || 3} mistakes allowed.`;
  }

  constructor(scene, def, onEnd) {
    this.scene = scene;
    this.def = def;
    this.onEnd = onEnd;
    this.running = false;
  }

  start() {
    this.running = true;
    this.i = 0;
    this.lives = this.def.lives || 3;
    this.score = 0;
    this.c = this.scene.add.container(0, 0).setDepth(100);
    this.update = this.update.bind(this);
    this.scene.events.on('update', this.update);
    this.show();
  }

  clear() {
    if (this.nav) this.nav.destroy();
    this.nav = null;
    if (this.q) this.q.destroy();
    this.q = this.scene.add.container(0, 0);
    this.c.add(this.q);
    return this.q;
  }

  show() {
    const s = this.scene;
    const r = this.def.rounds[this.i];
    const L = this.clear();
    const g = s.add.graphics();
    drawPanel(g, W / 2 - 330, 40, 660, 170, { border: 0xff7eb6 });
    L.add(g);
    const moods = ['neutral', 'happy', 'angry', 'smug', 'love', 'nervous', 'sad'];
    L.add(s.add.image(W / 2 - 260, 124, 'portrait_girlfriend', Math.max(0, moods.indexOf(r.mood || 'neutral'))).setScale(2));
    L.add(text(s, W / 2 - 190, 66, `SIGNAL ${this.i + 1} / ${this.def.rounds.length}`, 8, '#9c86b8'));
    L.add(text(s, W / 2 - 190, 92, fillNames(r.signal), 16, '#fff4ea', { wordWrap: { width: 480 }, lineSpacing: 8 }));
    this.hearts = text(s, W / 2 + 310, 60, `LIVES ${this.lives}`, 8, '#ff3d8b').setOrigin(1, 0);
    L.add(this.hearts);
    this.timerBg = s.add.rectangle(W / 2 - 330, 220, 660, 8, 0x3a2a50).setOrigin(0, 0);
    this.timer = s.add.rectangle(W / 2 - 330, 220, 660, 8, 0xffe07a).setOrigin(0, 0);
    L.add([this.timerBg, this.timer]);
    const order = Phaser.Utils.Array.Shuffle(r.choices.map((c, i) => i));
    const buttons = order.map((ci, k) =>
      makeButton(s, W / 2, 268 + k * 54, r.choices[ci], () => this.pick(ci), { width: 560, size: 8 }),
    );
    L.add(buttons);
    this.nav = menuNavigation(s, buttons);
    this.timeLeft = (this.def.seconds || 5) * 1000;
    this.waiting = true;
  }

  update(time, delta) {
    if (!this.running || !this.waiting) return;
    this.timeLeft -= delta;
    this.timer.width = Math.max(0, (this.timeLeft / ((this.def.seconds || 5) * 1000)) * 660);
    if (this.timeLeft <= 0) this.pick(-1);
  }

  pick(ci) {
    if (!this.waiting) return;
    this.waiting = false;
    const r = this.def.rounds[this.i];
    const right = ci === r.answer;
    if (right) this.score += 1;
    else this.lives -= 1;
    AudioManager.sfx(right ? 'confirm' : 'locked');
    const L = this.clear();
    const g = this.scene.add.graphics();
    drawPanel(g, W / 2 - 330, 150, 660, 200, { border: right ? 0x7cf2a5 : 0xff7eb6 });
    L.add(g);
    L.add(text(this.scene, W / 2, 190, right ? 'SAME BRAIN CELL!' : ci === -1 ? 'TOO SLOW!' : 'WRONG SIGNAL!', 16, right ? '#7cf2a5' : '#ff7eb6').setOrigin(0.5));
    L.add(text(this.scene, W / 2, 236, fillNames(right ? r.right : r.wrong || r.right), 8, '#fff4ea', { align: 'center', wordWrap: { width: 600 }, lineSpacing: 8 }).setOrigin(0.5, 0));
    this.scene.time.delayedCall(right ? 1500 : 2100, () => {
      if (!this.running) return;
      if (this.lives <= 0) return this.onEnd(false, { summary: 'Too many crossed wires.\nOfficer Sharma: "Application on hold. Try again."' });
      this.i += 1;
      if (this.i >= this.def.rounds.length) return this.onEnd(true, { headline: 'IN SYNC!', summary: `${this.score} / ${this.def.rounds.length} signals read correctly.\nOfficer Sharma nods. Very slightly.` });
      this.show();
    });
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.waiting = false;
    this.scene.events.off('update', this.update);
    if (this.nav) this.nav.destroy();
    this.c.destroy();
  }
}
