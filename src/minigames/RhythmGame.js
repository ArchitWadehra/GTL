import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { MUSIC } from '../data/music.js';
import { text, fillNames } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H, HAND_FONT } from '../config.js';

const LANES = 4;
const LANE_W = 72;
const HIT_Y = 430;
const TRAVEL = 1.5; // seconds a note takes to fall to the line
const PERFECT = 0.07;
const GOOD = 0.14;
const COLORS = [0xff7eb6, 0x5ce1e6, 0x7cf2a5, 0xffe07a];
const ANGLES = [90, 0, 180, -90]; // arrow texture points DOWN
const KEYS = [
  ['LEFT', 'A'],
  ['DOWN', 'S'],
  ['UP', 'W'],
  ['RIGHT', 'D'],
];

// A simple seeded random so an auto chart is the same every time
function rng(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function autoChart(def) {
  const r = rng(def.title.length * 97 + def.beats);
  const out = [];
  let last = -1;
  const density = def.density != null ? def.density : 0.5;
  for (let half = 8; half < def.beats * 2 - 4; half++) {
    const onBeat = half % 2 === 0;
    if (r() > (onBeat ? density + 0.25 : density - 0.25)) continue;
    let lane = Math.floor(r() * LANES);
    if (lane === last && r() < 0.6) lane = (lane + 1 + Math.floor(r() * 3)) % LANES;
    last = lane;
    out.push([half / 2, lane]);
  }
  return out;
}

// A chart for a real song: arrows only on the beat (never in between), so it stays easy.
function songChart(def) {
  const { bpm, offset, from, to } = def.song;
  const spb = 60 / bpm;
  const r = rng(Math.round(bpm * 100) + def.title.length);
  const density = def.density != null ? def.density : 0.5;
  const out = [];
  let last = -1;
  let run = 0;
  for (let k = Math.ceil((from - offset) / spb); offset + k * spb <= to; k++) {
    // a rest after three arrows in a row, so there is always a breather
    if (run >= 3 || r() > density + (k % 2 === 0 ? 0.15 : -0.15)) {
      run = 0;
      continue;
    }
    let lane = Math.floor(r() * LANES);
    if (lane === last && r() < 0.7) lane = (lane + 1 + Math.floor(r() * 3)) % LANES;
    last = lane;
    run++;
    out.push([(offset + k * spb) / spb, lane]);
  }
  return out;
}

export default class RhythmGame {
  static howTo() {
    return 'Arrows fall down four lanes.\nPress LEFT DOWN UP RIGHT (or A S W D)\nwhen they reach the line.';
  }

  constructor(scene, def, onEnd) {
    this.scene = scene;
    this.def = def;
    this.onEnd = onEnd;
    this.running = false;
    this.bpm = def.song ? def.song.bpm : (MUSIC[def.music] && MUSIC[def.music].bpm) || 100;
    this.spb = 60 / this.bpm;
    this.good = def.song ? GOOD + 0.03 : GOOD; // real songs: a little more forgiving
    const chart = Array.isArray(def.chart) ? def.chart : def.song ? songChart(def) : autoChart(def);
    this.notes = chart.map(([beat, lane]) => ({ t: beat * this.spb, lane, hit: false, missed: false, img: null }));
    this.notes.sort((a, b) => a.t - b.t);
    this.endTime = (this.notes.length ? this.notes[this.notes.length - 1].t : 4) + 1.5;
    this.stats = { perfect: 0, good: 0, miss: 0, combo: 0, best: 0, score: 0 };
  }

  start() {
    const s = this.scene;
    this.running = true;
    this.c = s.add.container(0, 0).setDepth(100);
    this.x0 = W / 2 - (LANES * LANE_W) / 2;
    makeArrowTexture(s);

    // lanes + targets
    const g = s.add.graphics();
    g.fillStyle(0x1b1030, 0.85);
    g.fillRect(this.x0 - 6, 0, LANES * LANE_W + 12, H);
    for (let i = 0; i <= LANES; i++) {
      g.fillStyle(0x4a2d6a, 1);
      g.fillRect(this.x0 + i * LANE_W - 1, 0, 2, H);
    }
    g.fillStyle(0xffffff, 0.15);
    g.fillRect(this.x0, HIT_Y - 2, LANES * LANE_W, 4);
    this.c.add(g);
    this.targets = [];
    for (let i = 0; i < LANES; i++) {
      const t = s.add.image(this.laneX(i), HIT_Y, 'mg_arrow').setAngle(ANGLES[i]).setScale(2.4).setTint(COLORS[i]).setAlpha(0.35);
      this.targets.push(t);
      this.c.add(t);
    }

    // dancers bop on each side
    this.dancers = (this.def.dancers || []).map((id, i) => {
      const left = i % 2 === 0;
      const x = left ? this.x0 - 170 : this.x0 + LANES * LANE_W + 170;
      const spr = s.add.sprite(x, 360, `char_${id}`, 0).setOrigin(0.5, 1).setScale(6);
      this.c.add(spr);
      return spr;
    });

    // HUD
    this.scoreText = text(s, 24, 20, 'SCORE 0', 16, '#ffe07a');
    this.comboText = text(s, 24, 50, '', 8, '#5ce1e6');
    this.judge = text(s, W / 2, HIT_Y - 80, '', 16, '#fff4ea').setOrigin(0.5).setStroke('#1a1020', 6);
    this.lyric = s.add
      .text(W / 2, H - 50, '', { fontFamily: HAND_FONT, fontSize: '34px', color: '#fff4ea' })
      .setOrigin(0.5)
      .setStroke('#1a1020', 6);
    this.progress = s.add.rectangle(0, H - 4, 0, 4, 0xff3d8b).setOrigin(0, 0);
    this.c.add([this.scoreText, this.comboText, this.judge, this.lyric, this.progress]);

    // keys
    this.keyHandlers = [];
    KEYS.forEach((names, lane) =>
      names.forEach((n) => {
        const fn = () => this.press(lane);
        s.input.keyboard.on(`keydown-${n}`, fn);
        this.keyHandlers.push([`keydown-${n}`, fn]);
      }),
    );

    // clock: follow the music if audio is running, otherwise the game clock
    if (this.def.song) AudioManager.playFile(this.def.song.file, this.def.music, { loop: false, restart: true });
    else AudioManager.playMusic(this.def.music, { restart: true });
    this.startMs = s.time.now + 150;
    this.update = this.update.bind(this);
    s.events.on('update', this.update);
  }

  laneX(i) {
    return this.x0 + i * LANE_W + LANE_W / 2;
  }

  now() {
    if (this.def.song) {
      // follow the song file; between its (coarse) time updates, count on smoothly
      const ft = AudioManager.fileTime();
      const p = performance.now() / 1000;
      if (ft != null) {
        if (ft !== this.lastFt) {
          this.lastFt = ft;
          this.base = ft - p;
        }
        return p + this.base;
      }
      if (this.base != null) return p + this.base; // song ended: keep counting
    }
    const t = this.def.song ? null : AudioManager.songTime();
    return t != null ? t : (this.scene.time.now - this.startMs) / 1000;
  }

  update() {
    if (!this.running) return;
    const s = this.scene;
    const t = this.now();
    for (const n of this.notes) {
      if (n.hit || n.missed) continue;
      const dt = n.t - t;
      if (dt > TRAVEL + 0.1) break;
      if (!n.img) {
        n.img = s.add.image(this.laneX(n.lane), -20, 'mg_arrow').setAngle(ANGLES[n.lane]).setScale(2.4).setTint(COLORS[n.lane]);
        this.c.add(n.img);
      }
      n.img.y = HIT_Y - (dt / TRAVEL) * (HIT_Y + 20);
      if (dt < -this.good) {
        n.missed = true;
        this.judgeHit('MISS', '#ff7eb6');
        this.stats.miss += 1;
        this.stats.combo = 0;
        const img = n.img;
        s.tweens.add({ targets: img, alpha: 0, duration: 200, onComplete: () => img.destroy() });
      }
    }
    // bop on the beat
    const phase = (t / this.spb) % 1;
    const bop = phase < 0.2 ? 1 : 0;
    this.dancers.forEach((d, i) => {
      d.y = 360 - bop * 10;
      d.setFrame((Math.floor(t / this.spb) + i) % 2 === 0 ? 0 : 1);
    });
    this.targets.forEach((tg) => tg.setScale(2.4 + bop * 0.2));
    // lyrics
    const beat = t / this.spb;
    const line = (this.def.lyrics || []).filter((l) => l.beat <= beat).pop();
    this.lyric.setText(line ? fillNames(line.text) : '');
    this.progress.width = Phaser.Math.Clamp(t / this.endTime, 0, 1) * W;
    if (t > this.endTime) this.finish();
  }

  press(lane) {
    if (!this.running) return;
    const t = this.now();
    const tg = this.targets[lane];
    tg.setAlpha(1);
    this.scene.time.delayedCall(90, () => tg.active && tg.setAlpha(0.35));
    let best = null;
    for (const n of this.notes) {
      if (n.hit || n.missed || n.lane !== lane) continue;
      if (Math.abs(n.t - t) <= this.good && (!best || Math.abs(n.t - t) < Math.abs(best.t - t))) best = n;
      if (n.t - t > this.good) break;
    }
    if (!best) return;
    best.hit = true;
    const perfect = Math.abs(best.t - t) <= PERFECT;
    this.stats[perfect ? 'perfect' : 'good'] += 1;
    this.stats.combo += 1;
    this.stats.best = Math.max(this.stats.best, this.stats.combo);
    this.stats.score += (perfect ? 100 : 50) + Math.min(this.stats.combo, 50) * 2;
    this.judgeHit(perfect ? 'PERFECT!' : 'GOOD', perfect ? '#7cf2a5' : '#5ce1e6');
    AudioManager.sfx('blip');
    if (best.img) {
      const img = best.img;
      this.scene.tweens.add({ targets: img, scale: 4, alpha: 0, duration: 180, onComplete: () => img.destroy() });
    }
    this.scoreText.setText(`SCORE ${this.stats.score}`);
  }

  judgeHit(label, color) {
    this.judge.setText(label).setColor(color).setScale(1.3).setAlpha(1);
    this.scene.tweens.killTweensOf(this.judge);
    this.scene.tweens.add({ targets: this.judge, scale: 1, duration: 120 });
    this.scene.tweens.add({ targets: this.judge, alpha: 0, delay: 400, duration: 300 });
    this.comboText.setText(this.stats.combo > 2 ? `COMBO x${this.stats.combo}` : '');
  }

  accuracy() {
    const total = this.notes.length || 1;
    return (this.stats.perfect + this.stats.good * 0.6) / total;
  }

  finish() {
    const acc = this.accuracy();
    const won = acc >= (this.def.pass != null ? this.def.pass : 0.6);
    const st = this.stats;
    const summary = `ACCURACY ${Math.round(acc * 100)}%   (need ${Math.round((this.def.pass || 0.6) * 100)}%)\n\nPERFECT ${st.perfect}   GOOD ${st.good}   MISS ${st.miss}\nBEST COMBO ${st.best}   SCORE ${st.score}`;
    this.onEnd(won, { ...st, accuracy: acc, summary });
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.scene.events.off('update', this.update);
    if (this.def.song) AudioManager.stopMusic();
    this.keyHandlers.forEach(([ev, fn]) => this.scene.input.keyboard.off(ev, fn));
    this.c.destroy();
  }
}

function makeArrowTexture(scene) {
  if (scene.textures.exists('mg_arrow')) return;
  const g = scene.make.graphics({ x: 0, y: 0, add: false });
  // a chunky down-pointing arrow, white so it can be tinted
  g.fillStyle(0x1a1020, 1);
  g.fillRect(6, 0, 12, 14);
  g.fillTriangle(0, 10, 24, 10, 12, 24);
  g.fillStyle(0xffffff, 1);
  g.fillRect(8, 2, 8, 11);
  g.fillTriangle(4, 12, 20, 12, 12, 21);
  g.generateTexture('mg_arrow', 24, 24);
  g.destroy();
}
