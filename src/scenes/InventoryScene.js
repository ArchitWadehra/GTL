import Phaser from 'phaser';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import { ITEMS } from '../data/items.js';
import { MEMORIES } from '../data/memories.js';
import { memoryTexture } from '../art/memories.js';
import { createPolaroid } from '../ui/Polaroid.js';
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
    this.memIndex = -1;
    this.viewer = null;
    this.slots = [];
    this.index = 0;
    const startX = 92;
    const startY = 112;
    for (let i = 0; i < 8; i++) {
      const x = startX + (i % COLS) * 96;
      const y = startY + Math.floor(i / COLS) * 92;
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

    // memories: the scrapbook polaroids
    const got = MEMORIES.filter((m) => GameState.hasMemory(m.id)).length;
    text(this, 92, 322, 'MEMORIES', 16, '#ff7eb6');
    text(this, 240, 326, `${got} / ${MEMORIES.length} found.  Finish missions to fill the scrapbook.`, 8, '#9c86b8');
    this.memSlots = MEMORIES.map((mem, i) => {
      const x = 92 + i * 78;
      const y = 352;
      const unlocked = GameState.hasMemory(mem.id);
      const mg = this.add.graphics();
      const slot = { x, y, g: mg, mem, unlocked };
      if (unlocked) {
        const img = this.add.image(x + 35, y + 32, memoryTexture(this, mem));
        img.setScale(Math.min(58 / img.width, 46 / img.height));
        slot.img = img;
      } else {
        text(this, x + 35, y + 34, '?', 24, '#4a3a60').setOrigin(0.5);
      }
      const zone = this.add.zone(x, y, 70, 84).setOrigin(0).setInteractive({ useHandCursor: true });
      zone.on('pointerover', () => this.selectMemory(i));
      zone.on('pointerdown', () => this.openMemory());
      return slot;
    });
    this.drawMemories(-1);
    text(this, GAME_WIDTH / 2, GAME_HEIGHT - 58, 'ARROWS select    E view memory    ESC / I close', 8, '#c8b4f0').setOrigin(0.5);

    const kb = this.input.keyboard;
    kb.on('keydown-ESC', () => (this.viewer ? this.closeMemory() : this.close()));
    kb.on('keydown-I', () => this.close());
    kb.on('keydown-TAB', () => this.close());
    kb.on('keydown-E', () => (this.viewer ? this.closeMemory() : this.openMemory()));
    kb.on('keydown-ENTER', () => (this.viewer ? this.closeMemory() : this.openMemory()));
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
    if (this.viewer) return;
    // memory row: left/right walk along, up goes back to the items
    if (this.memIndex >= 0) {
      if (d === -COLS) {
        if (this.ids.length) this.select(Math.min(this.ids.length - 1, COLS + (this.memIndex % COLS)));
        return;
      }
      if (d === COLS) return;
      const j = Phaser.Math.Clamp(this.memIndex + d, 0, this.memSlots.length - 1);
      if (j !== this.memIndex) {
        AudioManager.sfx('select');
        this.selectMemory(j);
      }
      return;
    }
    const n = this.ids.length;
    if (d === COLS && (this.index + COLS >= Math.max(n, 1) || !n)) {
      AudioManager.sfx('select');
      this.selectMemory(Math.min(this.index % COLS, this.memSlots.length - 1));
      return;
    }
    if (!n) return;
    const i = Phaser.Math.Clamp(this.index + d, 0, n - 1);
    if (i !== this.index) {
      AudioManager.sfx('select');
      this.select(i);
    }
  }

  drawMemories(sel) {
    this.memSlots.forEach((s, j) => {
      s.g.clear();
      const on = j === sel;
      s.g.fillStyle(0x000000, 0.35);
      s.g.fillRect(s.x + 3, s.y + 4, 70, 84);
      s.g.fillStyle(s.unlocked ? 0xfffaf0 : 0x2a1840, 1);
      s.g.fillRect(s.x, s.y, 70, 84);
      s.g.fillStyle(0x1a1020, s.unlocked ? 1 : 0.6);
      s.g.fillRect(s.x + 6, s.y + 8, 58, 48);
      s.g.lineStyle(2, on ? 0xffe07a : s.unlocked ? 0xff7eb6 : 0x3a2a50, 1);
      s.g.strokeRect(s.x - 1, s.y - 1, 72, 86);
    });
  }

  selectMemory(j) {
    this.memIndex = j;
    this.select(-1);
    this.drawMemories(j);
    const s = this.memSlots[j];
    if (s.unlocked) {
      this.detailName.setText(s.mem.title.toUpperCase());
      this.detailDesc.setText(`${s.mem.caption}${s.mem.date ? `\n\n${s.mem.date}` : ''}\n\n[E] look closer`);
    } else {
      this.detailName.setText('???');
      this.detailDesc.setText('A memory you have not found yet.');
    }
  }

  openMemory() {
    if (this.memIndex < 0 || this.viewer) return;
    const s = this.memSlots[this.memIndex];
    if (!s.unlocked) return;
    AudioManager.sfx('heart');
    const c = this.add.container(0, 0).setDepth(100);
    c.add(this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x120b1c, 0.88).setOrigin(0));
    const p = createPolaroid(this, GAME_WIDTH / 2, GAME_HEIGHT / 2 - 8, s.mem, { width: 360 }).setAngle(-2);
    c.add(p);
    c.add(text(this, GAME_WIDTH / 2, GAME_HEIGHT - 18, '[E] / [ESC] back', 8, '#c8b4f0').setOrigin(0.5));
    p.setScale(0.6);
    this.tweens.add({ targets: p, scale: 1, duration: 300, ease: 'Back.out' });
    this.viewer = c;
  }

  closeMemory() {
    AudioManager.sfx('select');
    this.viewer.destroy();
    this.viewer = null;
  }

  select(i) {
    if (i >= 0 && this.memSlots) {
      this.memIndex = -1;
      this.drawMemories(-1);
    }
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
