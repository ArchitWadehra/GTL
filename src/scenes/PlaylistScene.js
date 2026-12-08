import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { SONGS, PLAYLIST_NAME } from '../data/playlist.js';
import { text, drawPanel, makeButton } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// Pop-up: put the 7 songs you found in order. A playlist is a story.
export default class PlaylistScene extends Phaser.Scene {
  constructor() {
    super('Playlist');
  }

  init(data) {
    this.onDone = data.onDone;
    this.world = data.world;
    this.order = [];
    this.cursor = 0;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.82).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, 40, 24, W - 80, H - 48, { border: 0x5ce1e6 });
    text(this, 72, 44, 'MAKE THE PLAYLIST', 20, '#ffe07a').setStroke('#ff3d8b', 6);
    text(this, 72, 76, 'Pick the songs in the order you want them to play.', 8, '#c8b4f0');

    // left: the songs you found
    text(this, 72, 100, 'SONGS YOU FOUND', 8, '#ff9ccb');
    this.rows = SONGS.map((s, i) => {
      const y = 112 + i * 46;
      const rg = this.add.graphics();
      const icon = this.add.image(96, y + 20, 'cassette').setScale(2);
      const t = text(this, 124, y + 9, s.title.toUpperCase(), 8, '#fff4ea');
      const a = text(this, 124, y + 25, s.artist, 8, '#9c86b8');
      const num = text(this, 410, y + 20, '', 12, '#7cf2a5').setOrigin(0.5);
      const zone = this.add.zone(72, y, 360, 42).setOrigin(0).setInteractive({ useHandCursor: true });
      zone.on('pointerover', () => this.move(i));
      zone.on('pointerdown', () => {
        this.move(i);
        this.pick();
      });
      return { id: s.id, y, rg, icon, t, a, num };
    });

    // right: the playlist
    const px = 470;
    const pg = this.add.graphics();
    drawPanel(pg, px, 100, 450, 330, { fill: 0x2a1840, border: 0xff7eb6, inner: null, shadow: false });
    text(this, px + 20, 116, `PLAYLIST: "${PLAYLIST_NAME}"`, 12, '#ff7eb6');
    this.slots = SONGS.map((_, i) => text(this, px + 24, 150 + i * 38, '', 8, '#fff4ea'));

    this.undoBtn = makeButton(this, px + 90, 462, 'UNDO', () => this.undo(), { width: 160 });
    this.doneBtn = makeButton(this, px + 320, 462, 'SAVE', () => this.finish(), { width: 240 });
    text(this, 72, H - 46, 'UP/DOWN choose   E add   X undo   ENTER save', 8, '#9c86b8');

    const kb = this.input.keyboard;
    ['UP', 'W'].forEach((k) => kb.on(`keydown-${k}`, () => this.move(Phaser.Math.Wrap(this.cursor - 1, 0, SONGS.length))));
    ['DOWN', 'S'].forEach((k) => kb.on(`keydown-${k}`, () => this.move(Phaser.Math.Wrap(this.cursor + 1, 0, SONGS.length))));
    ['keydown-E', 'keydown-SPACE'].forEach((ev) => kb.on(ev, () => this.pick()));
    ['keydown-X', 'keydown-BACKSPACE'].forEach((ev) => kb.on(ev, () => this.undo()));
    kb.on('keydown-ENTER', () => this.finish());
    this.redraw();
  }

  move(i) {
    if (i !== this.cursor) AudioManager.sfx('select');
    this.cursor = i;
    this.redraw();
  }

  pick() {
    const id = this.rows[this.cursor].id;
    if (this.order.includes(id)) {
      AudioManager.sfx('locked');
      return;
    }
    this.order.push(id);
    AudioManager.sfx('pickup');
    // jump to the next song that isn't in the playlist yet
    const next = this.rows.findIndex((r) => !this.order.includes(r.id));
    if (next >= 0) this.cursor = next;
    this.redraw();
  }

  undo() {
    if (!this.order.length) return;
    this.order.pop();
    AudioManager.sfx('blip');
    this.redraw();
  }

  redraw() {
    this.rows.forEach((r, i) => {
      const at = this.order.indexOf(r.id);
      const cur = i === this.cursor;
      r.rg.clear();
      drawPanel(r.rg, 72, r.y, 360, 42, {
        fill: at >= 0 ? 0x2a3a3a : cur ? 0x5a2370 : 0x1b1030,
        border: cur ? 0xffe07a : 0x4a3a60,
        inner: null,
        shadow: false,
      });
      r.num.setText(at >= 0 ? `#${at + 1}` : '');
      r.icon.setAlpha(at >= 0 ? 0.4 : 1);
    });
    this.slots.forEach((s, i) => {
      const id = this.order[i];
      const song = id && SONGS.find((x) => x.id === id);
      s.setText(`${i + 1}. ${song ? song.title.toUpperCase() : i === this.order.length ? '< pick a song >' : '...'}`);
      s.setColor(song ? '#fff4ea' : '#6a5a80');
    });
    this.doneBtn.setEnabled(this.order.length === SONGS.length);
    this.undoBtn.setEnabled(this.order.length > 0);
  }

  finish() {
    if (this.order.length !== SONGS.length) {
      AudioManager.sfx('locked');
      return;
    }
    AudioManager.sfx('confirm');
    const order = [...this.order];
    this.scene.resume(this.world);
    this.scene.stop();
    if (this.onDone) this.onDone(order);
  }
}
