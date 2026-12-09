import AudioManager from '../systems/AudioManager.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// CO-OP DOORS: Jash and Ishi are in different rooms. Standing on a plate
// opens the door with the same letter (a -> A, b -> B), but only while
// someone stands on it. Get BOTH of them onto the two E tiles.
// ARROWS move, E switches who you control.
//   def.levels  list of maps (rows of text):
//     #  wall      .  floor     J  Jash start   I  Ishi start
//     a b c  plates      A B C  doors      E  exit
const CELL = 40;

export default class CoopPuzzleGame {
  static howTo() {
    return 'Plates open the doors with the same letter, while someone stands on them.\nARROWS move.  E switches between Jash and Ishi.\nGet both of you onto the green exit.';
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
    this.level = 0;
    this.moves = 0;
    this.c = s.add.container(0, 0).setDepth(100);
    this.handlers = [
      ['keydown-LEFT', () => this.move(-1, 0)],
      ['keydown-RIGHT', () => this.move(1, 0)],
      ['keydown-UP', () => this.move(0, -1)],
      ['keydown-DOWN', () => this.move(0, 1)],
      ['keydown-A', () => this.move(-1, 0)],
      ['keydown-D', () => this.move(1, 0)],
      ['keydown-W', () => this.move(0, -1)],
      ['keydown-S', () => this.move(0, 1)],
      ['keydown-E', () => this.switchChar()],
      ['keydown-SPACE', () => this.switchChar()],
    ];
    this.handlers.forEach(([e, f]) => s.input.keyboard.on(e, f));
    this.load();
  }

  load() {
    const s = this.scene;
    if (this.layer) this.layer.destroy();
    this.layer = s.add.container(0, 0);
    this.c.add(this.layer);
    const rows = this.def.levels[this.level];
    this.rows = rows.map((r) => r.split(''));
    this.h = rows.length;
    this.w = rows[0].length;
    this.x0 = Math.round(W / 2 - (this.w * CELL) / 2);
    this.y0 = 90;
    this.pos = {};
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        const ch = this.rows[y][x];
        if (ch === 'J' || ch === 'I') {
          this.pos[ch === 'J' ? 'jash' : 'ishi'] = { x, y };
          this.rows[y][x] = '.';
        }
      }
    }
    this.grid = s.add.graphics();
    this.layer.add(this.grid);
    this.labels = [];
    this.sprites = {
      jash: s.add.sprite(0, 0, 'char_jash', 0).setOrigin(0.5, 1).setScale(1.6),
      ishi: s.add.sprite(0, 0, 'char_girlfriend', 0).setOrigin(0.5, 1).setScale(1.6),
    };
    this.layer.add([this.sprites.jash, this.sprites.ishi]);
    this.active = 'jash';
    this.title = text(s, W / 2, 40, `LEVEL ${this.level + 1} / ${this.def.levels.length}`, 16, '#ffe07a').setOrigin(0.5);
    this.who = text(s, W / 2, this.y0 + this.h * CELL + 22, '', 8, '#fff4ea').setOrigin(0.5);
    this.tip = text(s, W / 2, this.y0 + this.h * CELL + 44, (this.def.tips || [])[this.level] || '', 8, '#ff7eb6').setOrigin(0.5);
    this.layer.add([this.title, this.who, this.tip]);
    this.draw();
  }

  pressed(letter) {
    return Object.values(this.pos).some((p) => this.rows[p.y][p.x] === letter);
  }

  isOpen(door) {
    return this.pressed(door.toLowerCase());
  }

  blocked(x, y) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return true;
    const ch = this.rows[y][x];
    if (ch === '#') return true;
    if (ch >= 'A' && ch <= 'D') return !this.isOpen(ch);
    return false;
  }

  move(dx, dy) {
    if (!this.running || this.busy) return;
    const p = this.pos[this.active];
    const nx = p.x + dx;
    const ny = p.y + dy;
    const sprite = this.sprites[this.active];
    sprite.setFrame(dx < 0 ? 3 : dx > 0 ? 6 : dy < 0 ? 9 : 0);
    if (this.blocked(nx, ny)) {
      AudioManager.sfx('locked');
      return;
    }
    // a door shuts when you step off its plate: don't trap the other one inside it
    const other = this.pos[this.active === 'jash' ? 'ishi' : 'jash'];
    const leaving = this.rows[p.y][p.x];
    if (leaving >= 'a' && leaving <= 'd' && this.rows[other.y][other.x] === leaving.toUpperCase()) {
      AudioManager.sfx('locked');
      this.tip.setText('Careful! That door would close on them.');
      return;
    }
    p.x = nx;
    p.y = ny;
    this.moves += 1;
    AudioManager.sfx('step');
    this.draw();
    const onExit = (q) => this.rows[q.y][q.x] === 'E';
    if (onExit(this.pos.jash) && onExit(this.pos.ishi)) this.levelDone();
  }

  switchChar() {
    if (!this.running || this.busy) return;
    this.active = this.active === 'jash' ? 'ishi' : 'jash';
    AudioManager.sfx('select');
    this.draw();
  }

  levelDone() {
    this.busy = true;
    AudioManager.sfx('objective');
    this.who.setText('BOTH THROUGH! High five.');
    this.scene.time.delayedCall(900, () => {
      this.busy = false;
      this.level += 1;
      if (this.level >= this.def.levels.length) {
        this.onEnd(true, { headline: 'IT TAKES TWO!', summary: `All doors open. ${this.moves} moves.\nIshi read the instructions. You did the walking.` });
      } else this.load();
    });
  }

  draw() {
    const g = this.grid;
    g.clear();
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        const ch = this.rows[y][x];
        const px = this.x0 + x * CELL;
        const py = this.y0 + y * CELL;
        if (ch === '#') {
          g.fillStyle(0x4a2d6a, 1);
          g.fillRect(px, py, CELL, CELL);
          g.fillStyle(0x5a3d7a, 1);
          g.fillRect(px, py, CELL, 6);
          continue;
        }
        g.fillStyle((x + y) % 2 ? 0x2a1838 : 0x301c40, 1);
        g.fillRect(px, py, CELL, CELL);
        if (ch === 'E') {
          g.fillStyle(0x7cf2a5, 0.85);
          g.fillRect(px + 4, py + 4, CELL - 8, CELL - 8);
        }
        if (ch >= 'a' && ch <= 'd') {
          const on = this.pressed(ch);
          g.fillStyle(on ? 0xffe07a : 0xb89a3a, 1);
          g.fillRect(px + 8, py + 8, CELL - 16, CELL - 16);
          g.lineStyle(2, 0x1a1020, 1);
          g.strokeRect(px + 8, py + 8, CELL - 16, CELL - 16);
        }
        if (ch >= 'A' && ch <= 'D') {
          if (this.isOpen(ch)) {
            g.fillStyle(0x5ce1e6, 0.25);
            g.fillRect(px, py, CELL, CELL);
          } else {
            g.fillStyle(0x5ce1e6, 1);
            for (let i = 4; i < CELL; i += 9) g.fillRect(px + i, py, 4, CELL);
          }
        }
      }
    }
    // letters on plates and doors
    this.labels.forEach((l) => l.destroy());
    this.labels = [];
    for (let y = 0; y < this.h; y++) {
      for (let x = 0; x < this.w; x++) {
        const ch = this.rows[y][x];
        if ((ch >= 'a' && ch <= 'd') || (ch >= 'A' && ch <= 'D')) {
          const l = text(this.scene, this.x0 + x * CELL + CELL / 2, this.y0 + y * CELL + CELL / 2, ch.toUpperCase(), 8, '#1a1020').setOrigin(0.5);
          this.labels.push(l);
          this.layer.add(l);
        }
      }
    }
    Object.entries(this.pos).forEach(([who, p]) => {
      const s = this.sprites[who];
      s.setPosition(this.x0 + p.x * CELL + CELL / 2 + (who === 'ishi' ? 4 : -4), this.y0 + p.y * CELL + CELL - 2);
      s.setDepth(p.y);
      s.setAlpha(who === this.active ? 1 : 0.75);
    });
    this.layer.bringToTop(this.sprites[this.active]);
    this.who.setText(`NOW CONTROLLING: ${this.active === 'jash' ? 'JASH' : 'ISHI'}   (E to switch)`);
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.handlers.forEach(([e, f]) => this.scene.input.keyboard.off(e, f));
    this.c.destroy();
  }
}
