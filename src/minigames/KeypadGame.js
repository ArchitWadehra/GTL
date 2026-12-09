import AudioManager from '../systems/AudioManager.js';
import { drawPanel, text } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// A door KEYPAD. ARROWS + E press the buttons (works on a controller),
// or type the digits. Enter the right code to open the door.
//   def.code   e.g. '18122024'
//   def.hints  shown after 1, 2, 3... wrong tries
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'DEL', '0', 'OK'];

export default class KeypadGame {
  static howTo(def) {
    return `ARROWS + E to press the buttons (or type the numbers).\nThe code has ${def.code.length} digits.`;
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
    this.entry = '';
    this.wrong = 0;
    this.sel = 0;
    this.c = s.add.container(0, 0).setDepth(100);
    const g = s.add.graphics();
    drawPanel(g, W / 2 - 170, 60, 340, 420, { border: 0xff9a3d });
    this.c.add(g);
    this.c.add(text(s, W / 2, 84, this.def.label || 'ENTER THE CODE', 8, '#ffb86b').setOrigin(0.5));
    this.display = text(s, W / 2, 118, '', 16, '#7cf2a5').setOrigin(0.5);
    this.hint = text(s, W / 2, 452, '', 8, '#ff7eb6', { align: 'center', wordWrap: { width: 320 } }).setOrigin(0.5);
    this.c.add([this.display, this.hint]);
    this.btns = KEYS.map((k, i) => {
      const x = W / 2 - 90 + (i % 3) * 90;
      const y = 180 + Math.floor(i / 3) * 66;
      const bg = s.add.rectangle(x, y, 74, 52, 0x2a1838).setStrokeStyle(3, 0x5a3d7a);
      const t = text(s, x, y, k, k.length > 1 ? 8 : 16, '#fff4ea').setOrigin(0.5);
      this.c.add([bg, t]);
      return { k, bg, t };
    });
    this.handlers = [
      ['keydown-LEFT', () => this.nav(-1, 0)],
      ['keydown-RIGHT', () => this.nav(1, 0)],
      ['keydown-UP', () => this.nav(0, -1)],
      ['keydown-DOWN', () => this.nav(0, 1)],
      ['keydown-E', () => this.press(KEYS[this.sel])],
      ['keydown-SPACE', () => this.press(KEYS[this.sel])],
      ['keydown-ENTER', () => this.press('OK')],
      ['keydown-BACKSPACE', () => this.press('DEL')],
      ['keydown', (e) => /^[0-9]$/.test(e.key) && this.press(e.key)],
    ];
    this.handlers.forEach(([e, f]) => s.input.keyboard.on(e, f));
    this.refresh();
  }

  nav(dx, dy) {
    const col = (this.sel % 3) + dx;
    const row = Math.floor(this.sel / 3) + dy;
    if (col < 0 || col > 2 || row < 0 || row > 3) return;
    this.sel = row * 3 + col;
    AudioManager.sfx('select');
    this.refresh();
  }

  press(k) {
    if (!this.running) return;
    if (k === 'DEL') this.entry = this.entry.slice(0, -1);
    else if (k === 'OK') return this.check();
    else if (this.entry.length < this.def.code.length) this.entry += k;
    AudioManager.sfx('blip');
    if (this.entry.length === this.def.code.length) this.scene.time.delayedCall(250, () => this.check());
    this.refresh();
  }

  check() {
    if (!this.running || this.entry.length === 0) return;
    if (this.entry === this.def.code) {
      AudioManager.sfx('objective');
      this.display.setColor('#7cf2a5').setText('OPEN');
      this.running = 'closing';
      this.scene.time.delayedCall(700, () => {
        this.running = true;
        this.onEnd(true, { headline: 'ACCESS GRANTED', summary: this.def.success || 'The door clicks open.' });
      });
      return;
    }
    this.wrong += 1;
    AudioManager.sfx('locked');
    this.scene.cameras.main.shake(150, 0.006);
    const hints = this.def.hints || [];
    this.hint.setText(hints[Math.min(this.wrong, hints.length) - 1] || 'Nope.');
    this.entry = '';
    this.refresh();
  }

  refresh() {
    const n = this.def.code.length;
    this.display.setColor('#7cf2a5').setText(Array.from({ length: n }, (_, i) => this.entry[i] || '_').join(' '));
    this.btns.forEach((b, i) => b.bg.setStrokeStyle(3, i === this.sel ? 0xffe07a : 0x5a3d7a).setFillStyle(i === this.sel ? 0x4a2d6a : 0x2a1838));
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.handlers.forEach(([e, f]) => this.scene.input.keyboard.off(e, f));
    this.c.destroy();
  }
}
