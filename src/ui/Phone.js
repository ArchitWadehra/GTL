import AudioManager from '../systems/AudioManager.js';
import { drawPanel, text, fillNames } from './widgets.js';

const PW = 260;
const PH = 420;

// The phone that slides up to deliver bad news.
export default class Phone {
  constructor(scene) {
    this.scene = scene;
    this.active = false;
    this.baseX = 960 - PW - 40;
    this.baseY = 540 - PH - 40;
    this.c = scene.add.container(this.baseX, 600).setDepth(120).setVisible(false);
    const g = scene.add.graphics();
    // body
    g.fillStyle(0x000000, 0.35);
    g.fillRoundedRect(8, 10, PW, PH, 26);
    g.fillStyle(0x2a2440, 1);
    g.fillRoundedRect(0, 0, PW, PH, 26);
    g.lineStyle(4, 0xff7eb6, 1);
    g.strokeRoundedRect(0, 0, PW, PH, 26);
    // screen gradient bands
    const bands = [0x3d1d5e, 0x5a2370, 0x7d2a7e, 0xa8327f, 0xd4447f, 0xf2607a];
    bands.forEach((col, i) => {
      g.fillStyle(col, 1);
      g.fillRect(14, 40 + i * 55, PW - 28, 56);
    });
    g.fillStyle(0x1a1020, 1);
    g.fillRoundedRect(PW / 2 - 36, 14, 72, 14, 7);
    g.fillStyle(0x9c86b8, 1);
    g.fillRoundedRect(PW / 2 - 40, PH - 28, 80, 8, 4);
    this.c.add(g);
    this.clock = text(scene, PW / 2, 60, '7:42', 32, '#fff4ea').setOrigin(0.5, 0);
    this.date = text(scene, PW / 2, 102, 'SUNSET, OCEAN DRIVE', 8, '#ffd1e6').setOrigin(0.5, 0);
    this.battery = text(scene, PW - 30, 42, '3%', 8, '#ff3d3d').setOrigin(1, 0);
    this.c.add([this.clock, this.date, this.battery]);
    this.cards = scene.add.container(0, 0);
    this.c.add(this.cards);
    this.hint = text(scene, PW / 2, PH - 58, '[E] PUT PHONE AWAY', 8, '#ffe07a').setOrigin(0.5).setVisible(false);
    this.c.add(this.hint);
    scene.tweens.add({ targets: this.hint, alpha: 0.3, duration: 500, yoyo: true, repeat: -1 });

    const kb = scene.input.keyboard;
    const close = () => this.tryClose();
    ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'].forEach((ev) => kb.on(ev, close));
  }

  show(messages, onDone) {
    this.active = true;
    this.ready = false;
    this.onDone = onDone;
    this.cards.removeAll(true);
    this.c.setVisible(true).setY(600).setAngle(-4);
    AudioManager.sfx('buzz');
    this.scene.tweens.add({ targets: this.c, y: this.baseY, angle: 0, duration: 500, ease: 'Back.out' });
    this.scene.tweens.add({ targets: this.c, x: this.baseX + 3, duration: 50, yoyo: true, repeat: 5, delay: 100 });
    let y = 128;
    messages.forEach((m, i) => {
      this.scene.time.delayedCall(700 + i * 1100, () => {
        if (!this.active) return;
        const h = this.addCard(m, y);
        y += h + 10;
        AudioManager.sfx(m.urgent ? 'buzz' : 'notify');
        if (i === messages.length - 1) {
          this.scene.time.delayedCall(500, () => {
            this.ready = true;
            this.hint.setVisible(true);
          });
        }
      });
    });
  }

  addCard(m, y) {
    const card = this.scene.add.container(PW / 2, y);
    const g = this.scene.add.graphics();
    const w = PW - 40;
    const body = text(this.scene, -w / 2 + 12, 26, fillNames(m.text), 8, m.urgent ? '#ffffff' : '#2a1840', {
      wordWrap: { width: w - 24, useAdvancedWrap: true },
    });
    const h = Math.max(56, body.height + 38);
    g.fillStyle(m.urgent ? 0xe8234b : 0xfff4ea, 0.97);
    g.fillRoundedRect(-w / 2, 0, w, h, 10);
    if (m.urgent) {
      g.lineStyle(2, 0xffe07a, 1);
      g.strokeRoundedRect(-w / 2, 0, w, h, 10);
    }
    const from = text(this.scene, -w / 2 + 12, 10, fillNames(m.from), 8, m.urgent ? '#ffe07a' : '#ff3d8b');
    card.add([g, from, body]);
    card.setScale(0.6).setAlpha(0);
    this.scene.tweens.add({ targets: card, scale: 1, alpha: 1, duration: 250, ease: 'Back.out' });
    if (m.urgent) this.scene.tweens.add({ targets: card, x: PW / 2 + 4, duration: 60, yoyo: true, repeat: 3 });
    this.cards.add(card);
    return h;
  }

  tryClose() {
    if (!this.active || !this.ready) return;
    this.active = false;
    AudioManager.sfx('select');
    this.hint.setVisible(false);
    this.closedAt = this.scene.time.now;
    this.scene.tweens.add({
      targets: this.c,
      y: 600,
      duration: 350,
      ease: 'Back.in',
      onComplete: () => {
        this.c.setVisible(false);
        const cb = this.onDone;
        this.onDone = null;
        if (cb) cb();
      },
    });
  }
}
