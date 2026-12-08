import Phaser from 'phaser';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import { ITEMS, MEMORY_SLOTS } from '../data/items.js';
import { text, drawPanel } from '../ui/widgets.js';
import { GAME_WIDTH, GAME_HEIGHT } from '../config.js';

const COLS = 4;

export default class InventoryScene extends Phaser.Scene {
  constructor() {
    super('Inventory');
  }

  init(data) {
    this.world = data.world;
    this.from = data.from || null;
  }

  create() {
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x120b1c, 0.75).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, 60, 40, GAME_WIDTH - 120, GAME_HEIGHT - 80, { border: 0xff7eb6 });
    text(this, 92, 66, 'BACKPACK', 24, '#ffe07a').setStroke('#ff3d8b', 6);
    text(this, GAME_WIDTH - 92, 74, `XP ${GameState.state.xp}`, 16, '#5ce1e6').setOrigin(1, 0);

    this.ids = GameState.state.inventory.filter((id) => ITEMS[id]);
    this.slots = [];
    this.index = 0;
    const startX = 92;
    const startY = 120;
    for (let i = 0; i < 8; i++) {
      const x = startX + (i % COLS) * 96;
      const y = startY + Math.floor(i / COLS) * 96;
      const sg = this.add.graphics();
      const id = this.ids[i];
      const slot = { x, y, g: sg, id };
      if (id) {
        slot.icon = this.add.image(x + 40, y + 40, ITEMS[id].icon).setScale(4);
        const zone = this.add.zone(x, y, 80, 80).setOrigin(0).setInteractive({ useHandCursor: true });
        zone.on('pointerover', () => this.select(i));
      }
      this.slots.push(slot);
    }

    // detail panel
    const dg = this.add.graphics();
    drawPanel(dg, 500, 120, 360, 176, { fill: 0x2a1840, border: 0x5ce1e6, inner: null, shadow: false });
    this.detailName = text(this, 520, 140, '', 16, '#ffe07a');
    this.detailDesc = text(this, 520, 176, '', 8, '#fff4ea', { wordWrap: { width: 320, useAdvancedWrap: true }, lineSpacing: 8 });

    // memories (future collectible photos)
    text(this, 92, 330, 'MEMORIES', 16, '#ff7eb6');
    text(this, 240, 334, 'Photographs found around the city will appear here.', 8, '#9c86b8');
    for (let i = 0; i < MEMORY_SLOTS; i++) {
      const x = 92 + i * 96;
      const mg = this.add.graphics();
      mg.fillStyle(0xfff4ea, 0.12);
      mg.fillRect(x, 366, 80, 96);
      mg.lineStyle(2, 0x4a3a60, 1);
      mg.strokeRect(x, 366, 80, 96);
      mg.fillStyle(0x1a1020, 0.6);
      mg.fillRect(x + 8, 374, 64, 60);
      text(this, x + 40, 404, '?', 24, '#4a3a60').setOrigin(0.5);
    }
    text(this, GAME_WIDTH / 2, GAME_HEIGHT - 58, 'ARROWS select     ESC / I close', 8, '#c8b4f0').setOrigin(0.5);

    const kb = this.input.keyboard;
    kb.on('keydown-ESC', () => this.close());
    kb.on('keydown-I', () => this.close());
    kb.on('keydown-TAB', () => this.close());
    kb.on('keydown-LEFT', () => this.move(-1));
    kb.on('keydown-A', () => this.move(-1));
    kb.on('keydown-RIGHT', () => this.move(1));
    kb.on('keydown-D', () => this.move(1));
    kb.on('keydown-UP', () => this.move(-COLS));
    kb.on('keydown-W', () => this.move(-COLS));
    kb.on('keydown-DOWN', () => this.move(COLS));
    kb.on('keydown-S', () => this.move(COLS));
    this.select(0);
  }

  move(d) {
    const n = this.ids.length;
    if (!n) return;
    const i = Phaser.Math.Clamp(this.index + d, 0, n - 1);
    if (i !== this.index) {
      AudioManager.sfx('select');
      this.select(i);
    }
  }

  select(i) {
    this.index = i;
    this.slots.forEach((s, j) => {
      s.g.clear();
      const sel = j === i && s.id;
      drawPanel(s.g, s.x, s.y, 80, 80, {
        fill: sel ? 0x5a2370 : 0x1b1030,
        border: sel ? 0xffe07a : s.id ? 0xff7eb6 : 0x3a2a50,
        inner: null,
        shadow: false,
      });
    });
    const id = this.ids[i];
    if (id) {
      this.detailName.setText(ITEMS[id].name.toUpperCase());
      this.detailDesc.setText(ITEMS[id].description);
    } else {
      this.detailName.setText('EMPTY');
      this.detailDesc.setText('Nothing here yet.');
    }
  }

  close() {
    AudioManager.sfx('select');
    if (this.from) {
      this.scene.resume(this.from);
    } else {
      this.scene.resume(this.world);
    }
    this.scene.stop();
  }
}
