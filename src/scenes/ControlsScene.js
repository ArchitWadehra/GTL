import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { makeButton, menuNavigation, text, drawPanel } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// The controls list: keyboard on the left, PS5 controller on the right.
// Opened from the pause menu and the title screen.
const ROWS = [
  ['Move / choose', 'WASD or ARROWS', 'Left stick / D-pad'],
  ['Talk / interact / OK', 'E  (or SPACE)', 'Cross'],
  ['Back / pause', 'ESC  (or P)', 'Circle / Options'],
  ['Backpack', 'I  (or TAB)', 'Triangle'],
  ['Map', 'M', 'Square'],
  ['Scrapbook', 'B', 'Create'],
  ['Hide mission list', 'H', 'L1'],
  ['Save / order / done', 'ENTER', 'R1 / R2'],
  ['Undo (playlist)', 'X', 'L2'],
  ['Skip 10s (beach songs)', 'J / L  (or drag)', '-'],
  ['Sound on / off', 'N', '-'],
];

export default class ControlsScene extends Phaser.Scene {
  constructor() {
    super('Controls');
  }

  init(data) {
    this.from = data.from;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.85).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, 60, 30, W - 120, H - 60, { border: 0x5ce1e6 });
    text(this, W / 2, 64, 'CONTROLS', 24, '#ffe07a').setOrigin(0.5).setStroke('#ff3d8b', 6);
    const cols = [110, 440, 680];
    text(this, cols[1], 104, 'KEYBOARD', 8, '#5ce1e6');
    text(this, cols[2], 104, 'PS5 CONTROLLER', 8, '#ff7eb6');
    ROWS.forEach(([what, key, pad], i) => {
      const y = 132 + i * 29;
      if (i % 2 === 0) this.add.rectangle(84, y - 8, W - 168, 26, 0xffffff, 0.04).setOrigin(0);
      text(this, cols[0], y, what, 8, '#fff4ea');
      text(this, cols[1], y, key, 8, '#ffe07a');
      text(this, cols[2], y, pad, 8, '#ffe07a');
    });
    const back = makeButton(this, W / 2, H - 70, 'BACK', () => this.close(), { width: 200 });
    this.nav = menuNavigation(this, [back]);
    this.input.keyboard.on('keydown-ESC', () => this.close());
  }

  close() {
    if (this.closed) return;
    this.closed = true;
    AudioManager.sfx('select');
    if (this.from) this.scene.resume(this.from);
    this.scene.stop();
  }
}
