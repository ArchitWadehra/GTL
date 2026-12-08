import AudioManager from '../systems/AudioManager.js';
import { drawPanel, text, makeButton, menuNavigation, fillNames } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// Tidy an answer so "Thanda  Paani!" matches "thanda paani"
export function normalise(str) {
  return String(str)
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export default class QuizGame {
  static howTo(def) {
    return `${def.questions.length} questions, ${def.lives || 3} hearts.\nPick an answer (ARROWS + E) or type it (ENTER).\nStuck? Press [TAB] for a hint.`;
  }

  constructor(scene, def, onEnd) {
    this.scene = scene;
    this.def = def;
    this.onEnd = onEnd;
    this.running = false;
  }

  start() {
    this.running = true;
    this.index = 0;
    this.lives = this.def.lives || 3;
    this.correct = 0;
    this.c = this.scene.add.container(0, 0).setDepth(100);
    this.hearts = this.scene.add.container(W - 24, 28);
    this.c.add(this.hearts);
    this.drawHearts();
    this.counter = text(this.scene, 24, 20, '', 8, '#9c86b8');
    this.c.add(this.counter);
    this.onKey = (e) => this.typeKey(e);
    this.scene.input.keyboard.on('keydown', this.onKey);
    this.show();
  }

  drawHearts() {
    this.hearts.removeAll(true);
    for (let i = 0; i < (this.def.lives || 3); i++) {
      const h = this.scene.add.image(-i * 34, 0, 'heart_big').setScale(2.5).setAlpha(i < this.lives ? 1 : 0.2);
      this.hearts.add(h);
    }
  }

  clearQuestion() {
    if (this.nav) this.nav.destroy();
    this.nav = null;
    if (this.blink) this.blink.remove();
    this.blink = null;
    this.field = null;
    if (this.q) this.q.destroy();
    this.q = this.scene.add.container(0, 0);
    this.c.add(this.q);
    return this.q;
  }

  show() {
    const s = this.scene;
    const qd = this.def.questions[this.index];
    this.qd = qd;
    this.typed = '';
    this.locked = false;
    const Q = this.clearQuestion();
    this.counter.setText(`QUESTION ${this.index + 1} / ${this.def.questions.length}`);
    const g = s.add.graphics();
    drawPanel(g, W / 2 - 330, 70, 660, 150, { border: 0xffe07a });
    const prompt = text(s, W / 2, 128, fillNames(qd.prompt), 32, '#ffe07a').setOrigin(0.5).setStroke('#ff3d8b', 8);
    if (prompt.width > 620) prompt.setFontSize(24);
    const ask = text(s, W / 2, 186, fillNames(qd.ask || ''), 8, '#c8b4f0').setOrigin(0.5);
    this.hintText = text(s, W / 2, 238, '', 8, '#7cf2a5').setOrigin(0.5);
    Q.add([g, prompt, ask, this.hintText]);
    if (qd.type === 'choice') {
      const btns = qd.choices.map((ch, i) =>
        makeButton(s, W / 2, 290 + i * 54, fillNames(ch), () => this.answer(i === qd.answer), { width: 420 }),
      );
      Q.add(btns);
      this.nav = menuNavigation(s, btns);
    } else {
      const fg = s.add.graphics();
      drawPanel(fg, W / 2 - 260, 300, 520, 60, { fill: 0x2a1840, border: 0x5ce1e6, inner: null });
      this.field = text(s, W / 2, 330, '_', 16, '#fff4ea').setOrigin(0.5);
      const help = text(s, W / 2, 390, 'Type your answer, then press ENTER', 8, '#9c86b8').setOrigin(0.5);
      Q.add([fg, this.field, help]);
      this.blink = s.time.addEvent({ delay: 400, loop: true, callback: () => this.drawField() });
    }
    Q.setAlpha(0);
    s.tweens.add({ targets: Q, alpha: 1, duration: 250 });
  }

  drawField(flip = true) {
    if (!this.field || !this.field.active) return;
    this.cursorOn = flip ? !this.cursorOn : true;
    this.field.setText(`${this.typed.toUpperCase()}${this.cursorOn ? '_' : ' '}`);
  }

  typeKey(e) {
    if (!this.running || this.locked) return;
    if (e.key === 'Tab') {
      if (e.preventDefault) e.preventDefault();
      this.showHint();
      return;
    }
    if (this.qd.type !== 'type') return;
    if (e.key === 'Enter') {
      if (!this.typed.trim()) return;
      const ok = (this.qd.answers || []).some((a) => normalise(a) === normalise(this.typed));
      this.answer(ok);
      return;
    }
    if (e.key === 'Backspace') this.typed = this.typed.slice(0, -1);
    else if (e.key.length === 1 && /[a-zA-Z0-9 '\-]/.test(e.key) && this.typed.length < 24) this.typed += e.key;
    else return;
    AudioManager.sfx('blip');
    this.drawField(false);
  }

  showHint() {
    if (this.qd.hint) this.hintText.setText(`HINT: ${fillNames(this.qd.hint)}`);
  }

  answer(ok) {
    if (this.locked) return;
    this.locked = true;
    const s = this.scene;
    if (this.nav) this.nav.destroy();
    this.nav = null;
    if (ok) {
      this.correct += 1;
      AudioManager.sfx('objective');
      this.flash('CORRECT!', '#7cf2a5');
      s.time.delayedCall(900, () => this.next());
    } else {
      this.lives -= 1;
      this.drawHearts();
      AudioManager.sfx('buzz');
      s.cameras.main.shake(200, 0.006);
      this.flash('NOPE!', '#ff7eb6');
      if (this.lives <= 0) {
        s.time.delayedCall(900, () => this.finish(false));
        return;
      }
      this.showHint();
      // same question again
      s.time.delayedCall(1100, () => {
        if (!this.running) return;
        if (this.qd.type === 'choice') this.show();
        else {
          this.typed = '';
          this.drawField(false);
          this.locked = false;
        }
      });
    }
  }

  flash(label, color) {
    const t = text(this.scene, W / 2, 262, label, 24, color).setOrigin(0.5).setStroke('#1a1020', 6);
    this.c.add(t);
    this.scene.tweens.add({ targets: t, y: 250, alpha: 0, delay: 500, duration: 400, onComplete: () => t.destroy() });
  }

  next() {
    if (!this.running) return;
    this.index += 1;
    if (this.index >= this.def.questions.length) this.finish(true);
    else this.show();
  }

  finish(won) {
    const total = this.def.questions.length;
    this.onEnd(won, { correct: this.correct, total, summary: `${this.correct} / ${total} decoded\nHearts left: ${Math.max(0, this.lives)}` });
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    if (this.nav) this.nav.destroy();
    if (this.blink) this.blink.remove();
    this.scene.input.keyboard.off('keydown', this.onKey);
    this.c.destroy();
  }
}
