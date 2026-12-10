import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import GameState from '../systems/GameState.js';
import { SONGS, PLAYLIST_NAME } from '../data/playlist.js';
import { text, drawPanel, fitText } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// The playlist player at the beach: LEFT/RIGHT switch songs, Ishi
// comments on each one. Once she's heard all of them, ENTER ends the night.
export default class SongPlayerScene extends Phaser.Scene {
  constructor() {
    super('SongPlayer');
  }

  init(data) {
    this.world = data.world;
    this.onDone = data.onDone;
    const order = data.order && data.order.length ? data.order : SONGS.map((s) => s.id);
    this.songs = order.map((id) => SONGS.find((s) => s.id === id)).filter(Boolean);
    this.heard = new Set();
    this.index = -1;
    this.quietUntil = 0;
  }

  get ui() {
    return this.scene.get('UI');
  }

  create() {
    const x0 = W / 2 - 250;
    const g = this.add.graphics();
    drawPanel(g, x0, 16, 500, 150, { fill: 0x1b1030, border: 0x5ce1e6 });
    text(this, x0 + 20, 30, `PLAYLIST: "${PLAYLIST_NAME}"`, 8, '#5ce1e6');
    this.trackNo = text(this, x0 + 480, 30, '', 8, '#9c86b8').setOrigin(1, 0);
    this.tape = this.add.image(x0 + 56, 92, 'cassette').setScale(4);
    this.title = text(this, x0 + 110, 70, '', 16, '#ffe07a').setOrigin(0, 0.5);
    this.artist = text(this, x0 + 110, 90, '', 8, '#c8b4f0');
    this.dots = this.songs.map((_, i) => this.add.circle(x0 + 116 + i * 22, 108, 5, 0x4a3a60).setStrokeStyle(1, 0x1a1020));
    this.hint = text(this, W / 2, 150, '', 8, '#fff4ea').setOrigin(0.5);

    // the seek bar: click or drag to jump around the song (J / L = 10 seconds back / forward)
    this.bar = { x: x0 + 110, y: 128, w: 270 };
    this.barBg = this.add.rectangle(this.bar.x, this.bar.y, this.bar.w, 6, 0x3a2a50).setOrigin(0, 0.5);
    this.barFill = this.add.rectangle(this.bar.x, this.bar.y, 0, 6, 0xff7eb6).setOrigin(0, 0.5);
    this.barKnob = this.add.circle(this.bar.x, this.bar.y, 6, 0xffe07a).setStrokeStyle(2, 0x1a1020);
    this.timeText = text(this, this.bar.x + this.bar.w + 12, this.bar.y, '', 8, '#c8b4f0').setOrigin(0, 0.5);
    const hit = this.add.zone(this.bar.x - 6, this.bar.y - 12, this.bar.w + 12, 24).setOrigin(0).setInteractive({ useHandCursor: true });
    const seekTo = (pointer) => {
      const el = AudioManager.fileEl;
      if (!el || !isFinite(el.duration)) return;
      const f = Phaser.Math.Clamp((pointer.x - this.bar.x) / this.bar.w, 0, 1);
      AudioManager.seekFile(f * el.duration);
    };
    hit.on('pointerdown', (pointer) => {
      this.dragging = true;
      seekTo(pointer);
    });
    this.input.on('pointermove', (pointer) => this.dragging && pointer.isDown && seekTo(pointer));
    this.input.on('pointerup', () => {
      this.dragging = false;
    });

    const prev = text(this, x0 - 10, 90, '<', 24, '#ff7eb6').setOrigin(1, 0.5).setInteractive({ useHandCursor: true });
    const next = text(this, x0 + 510, 90, '>', 24, '#ff7eb6').setOrigin(0, 0.5).setInteractive({ useHandCursor: true });
    prev.on('pointerdown', () => this.step(-1));
    next.on('pointerdown', () => this.step(1));
    this.tapeSpin = this.tweens.add({ targets: this.tape, angle: { from: -4, to: 4 }, duration: 300, yoyo: true, repeat: -1 });

    const kb = this.input.keyboard;
    ['LEFT', 'A'].forEach((k) => kb.on(`keydown-${k}`, () => this.step(-1)));
    ['RIGHT', 'D'].forEach((k) => kb.on(`keydown-${k}`, () => this.step(1)));
    kb.on('keydown-ENTER', () => this.finish());
    kb.on('keydown-J', () => this.skip(-10));
    kb.on('keydown-L', () => this.skip(10));
    this.play(0);
  }

  skip(seconds) {
    const el = AudioManager.fileEl;
    if (el) AudioManager.seekFile(el.currentTime + seconds);
  }

  update() {
    const el = AudioManager.fileEl;
    const ok = el && isFinite(el.duration) && el.duration > 0;
    const f = ok ? el.currentTime / el.duration : 0;
    this.barFill.width = f * this.bar.w;
    this.barKnob.setPosition(this.bar.x + f * this.bar.w, this.bar.y).setVisible(!!ok);
    const mmss = (t) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    this.timeText.setText(ok ? `${mmss(el.currentTime)} / ${mmss(el.duration)}` : '--:-- / --:--');
  }

  busy() {
    const ui = this.ui;
    return (ui && ui.dialogue && ui.dialogue.active) || this.time.now < this.quietUntil;
  }

  step(d) {
    if (this.busy()) return;
    AudioManager.sfx('select');
    this.play(Phaser.Math.Wrap(this.index + d, 0, this.songs.length));
  }

  play(i) {
    this.index = i;
    const s = this.songs[i];
    if (s.file) AudioManager.playFile(s.file, s.tune);
    else AudioManager.playMusic(s.tune);
    this.title.setFontSize(16).setText(s.title.toUpperCase());
    fitText(this.title, 370);
    this.artist.setText(s.artist);
    this.trackNo.setText(`TRACK ${i + 1} / ${this.songs.length}`);
    this.tweens.add({ targets: this.tape, scale: 4.6, duration: 120, yoyo: true });
    const first = !this.heard.has(s.id);
    this.heard.add(s.id);
    this.redraw();
    if (first) {
      this.quietUntil = this.time.now + 700;
      this.time.delayedCall(600, () => {
        const lines = [{ speaker: 'girlfriend', mood: i === this.songs.length - 1 ? 'love' : 'happy', text: s.ishi, happy: 2 }];
        if (s.jash) lines.push({ speaker: 'jash', mood: 'love', text: s.jash });
        this.ui.startDialogue(lines, {
          onEnd: () => {
            this.quietUntil = this.time.now + 250;
            this.redraw();
          },
        });
      });
    }
  }

  redraw() {
    this.dots.forEach((d, i) => {
      const s = this.songs[i];
      d.setFillStyle(i === this.index ? 0xffe07a : this.heard.has(s.id) ? 0xff7eb6 : 0x4a3a60);
      d.setRadius(i === this.index ? 7 : 5);
    });
    const all = this.heard.size === this.songs.length;
    this.hint.setText(all ? 'ALL 7 HEARD!   ENTER  watch the sunrise   (or keep listening)' : '<  LEFT / RIGHT  switch songs  >    J / L  skip 10s');
    this.hint.setColor(all ? '#7cf2a5' : '#fff4ea');
  }

  finish() {
    if (this.busy() || this.heard.size < this.songs.length) return;
    AudioManager.sfx('confirm');
    GameState.setFlag('m4_heard', true);
    this.scene.resume(this.world);
    this.scene.stop();
    if (this.onDone) this.onDone();
  }
}
