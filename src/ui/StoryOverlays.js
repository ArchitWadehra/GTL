import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import GameState from '../systems/GameState.js';
import { ACTS } from '../data/story.js';
import { MEMORIES, TRIP_PHOTOS, memoryById } from '../data/memories.js';
import { LETTERS } from '../data/finale.js';
import { createPolaroid } from './Polaroid.js';
import { text, fillNames } from './widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H, HAND_FONT } from '../config.js';

// Full-screen story moments: act title cards, memory reveals, the photo
// montage, the anniversary letter and the video message.
export default class StoryOverlays {
  constructor(scene) {
    this.scene = scene;
    this.active = false;
    this.handler = null;
    const kb = scene.input.keyboard;
    const route = (key) => () => this.active && this.handler && this.handler(key);
    ['E', 'SPACE', 'ENTER'].forEach((k) => kb.on(`keydown-${k}`, route('next')));
    kb.on('keydown-ESC', route('skip'));
    ['UP', 'W'].forEach((k) => kb.on(`keydown-${k}`, route('up')));
    ['DOWN', 'S'].forEach((k) => kb.on(`keydown-${k}`, route('down')));
  }

  begin(handler) {
    this.active = true;
    this.handler = handler;
    this.openedAt = this.scene.time.now;
    this.layer = this.scene.add.container(0, 0).setDepth(200);
    this.scene.hidePrompt();
    return this.layer;
  }

  end(done) {
    const layer = this.layer;
    this.handler = null;
    this.scene.tweens.add({
      targets: layer,
      alpha: 0,
      duration: 300,
      onComplete: () => {
        layer.destroy();
        this.active = false;
        this.closedAt = this.scene.time.now;
        if (done) done();
      },
    });
  }

  ready(ms = 500) {
    return this.scene.time.now - this.openedAt > ms;
  }

  // ---------------------------------------------------------------- ACT CARD
  actCard(actId, done) {
    const act = ACTS.find((a) => a.id === actId);
    if (!act) return done();
    const s = this.scene;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      this.end(done);
    };
    const L = this.begin((k) => (k === 'next' || k === 'skip') && this.ready(900) && finish());
    const bg = s.add.rectangle(0, 0, W, H, 0x0c0714, 1).setOrigin(0);
    const line = s.add.rectangle(W / 2, H / 2 + 6, 520, 3, 0xff3d8b).setOrigin(0.5).setScale(0, 1);
    const label = text(s, W / 2, H / 2 - 70, act.label, 16, '#5ce1e6').setOrigin(0.5).setAlpha(0);
    const title = text(s, W / 2, H / 2 - 26, act.title, 32, '#ffe07a').setOrigin(0.5).setAlpha(0);
    title.setStroke('#ff3d8b', 8).setShadow(4, 4, '#000000', 0, true, true);
    if (title.width > W - 60) title.setFontSize(24);
    const theme = text(s, W / 2, H / 2 + 40, act.theme, 8, '#c8b4f0').setOrigin(0.5).setAlpha(0);
    L.add([bg, line, label, title, theme]);
    AudioManager.sfx('notify');
    s.tweens.add({ targets: label, alpha: 1, duration: 500 });
    s.tweens.add({ targets: title, alpha: 1, y: H / 2 - 30, duration: 700, delay: 300 });
    s.tweens.add({ targets: line, scaleX: 1, duration: 700, delay: 600, ease: 'Quad.out' });
    s.tweens.add({ targets: theme, alpha: 1, duration: 600, delay: 1000 });
    s.time.delayedCall(3800, finish);
  }

  // ---------------------------------------------------------------- MEMORY REVEAL
  memoryCard(id, done) {
    const mem = memoryById(id);
    if (!mem) return done();
    const s = this.scene;
    const L = this.begin((k) => (k === 'next' || k === 'skip') && this.ready(700) && this.end(done));
    L.add(s.add.rectangle(0, 0, W, H, 0x120b1c, 0.82).setOrigin(0));
    const head = text(s, W / 2, 44, 'NEW MEMORY UNLOCKED', 16, '#ffe07a').setOrigin(0.5);
    head.setStroke('#ff3d8b', 6);
    const p = createPolaroid(s, W / 2, H / 2 + 10, mem, { width: 340 });
    p.setAngle(-14).setScale(0.3).setAlpha(0);
    const hint = text(s, W / 2, H - 26, 'Added to your scrapbook (I)     [E] CONTINUE', 8, '#c8b4f0').setOrigin(0.5).setAlpha(0);
    L.add([head, p, hint]);
    AudioManager.sfx('heart');
    s.tweens.add({ targets: p, angle: -3, scale: 1, alpha: 1, duration: 650, ease: 'Back.out' });
    s.tweens.add({ targets: hint, alpha: 1, delay: 800, duration: 400 });
    for (let i = 0; i < 10; i++) {
      const h = s.add.image(W / 2, H / 2, 'heart').setScale(3);
      L.add(h);
      const a = (i / 10) * Math.PI * 2;
      s.tweens.add({ targets: h, x: W / 2 + Math.cos(a) * 300, y: H / 2 + Math.sin(a) * 200, alpha: 0, duration: 1100, ease: 'Quad.out' });
    }
  }

  // ---------------------------------------------------------------- MONTAGE
  // ids: array of memory ids, 'unlocked' (what the player found) or 'all'
  montage(ids, done) {
    let list;
    if (ids === 'all') list = [...MEMORIES, ...TRIP_PHOTOS];
    else if (ids === 'unlocked') list = [...MEMORIES, ...TRIP_PHOTOS].filter((m) => GameState.hasMemory(m.id));
    else list = ids.map(memoryById).filter(Boolean);
    if (!list.length) return done();
    const s = this.scene;
    let i = -1;
    let current = null;
    let timer = null;
    const L = this.begin((k) => {
      if (!this.ready(400)) return;
      if (k === 'skip') return stop();
      if (k === 'next') show();
    });
    L.add(s.add.rectangle(0, 0, W, H, 0x0c0714, 0.94).setOrigin(0));
    const counter = text(s, W - 20, H - 22, '', 8, '#9c86b8').setOrigin(1, 0.5);
    const hint = text(s, 20, H - 22, '[E] NEXT   [ESC] SKIP', 8, '#9c86b8').setOrigin(0, 0.5);
    L.add([counter, hint]);
    const stop = () => {
      if (timer) timer.remove();
      this.end(done);
    };
    const show = () => {
      if (timer) timer.remove();
      i += 1;
      if (i >= list.length) return stop();
      if (current) {
        const old = current;
        s.tweens.add({ targets: old, alpha: 0, x: old.x - 120, angle: old.angle - 8, duration: 500, onComplete: () => old.destroy() });
      }
      const p = createPolaroid(s, W / 2 + 120, H / 2 - 6, list[i], { width: 380 });
      p.setAlpha(0).setAngle(Phaser.Math.Between(-6, 6));
      L.add(p);
      s.tweens.add({ targets: p, alpha: 1, x: W / 2, duration: 700, ease: 'Quad.out' });
      s.tweens.add({ targets: p, scale: 1.05, duration: 4200 });
      current = p;
      counter.setText(`${i + 1} / ${list.length}`);
      timer = s.time.delayedCall(4200, show);
    };
    show();
  }

  // ---------------------------------------------------------------- LETTER
  letter(id, done) {
    const letter = LETTERS[id];
    if (!letter) return done();
    const s = this.scene;
    const pw = 640;
    const ph = 440;
    const x0 = (W - pw) / 2;
    const y0 = (H - ph) / 2 - 6;
    const L = this.begin((k) => {
      if (k === 'up') scroll(-40);
      else if (k === 'down') scroll(40);
      else if ((k === 'next' || k === 'skip') && this.ready(800)) this.end(done);
    });
    L.add(s.add.rectangle(0, 0, W, H, 0x120b1c, 0.85).setOrigin(0));
    const g = s.add.graphics();
    g.fillStyle(0x000000, 0.35);
    g.fillRect(x0 + 8, y0 + 10, pw, ph);
    g.fillStyle(0xfff6e6, 1);
    g.fillRect(x0, y0, pw, ph);
    g.fillStyle(0xffd6e8, 1);
    g.fillRect(x0, y0, pw, 10);
    g.lineStyle(1, 0xf0d8c8, 1);
    for (let y = y0 + 70; y < y0 + ph - 20; y += 34) g.lineBetween(x0 + 30, y, x0 + pw - 30, y);
    L.add(g);
    const style = { fontFamily: HAND_FONT, color: '#2a1840', wordWrap: { width: pw - 90 } };
    const body = s.add.text(x0 + 45, y0 + 30, '', { ...style, fontSize: '28px', lineSpacing: 6 });
    body.setText([fillNames(letter.heading), '', fillNames(letter.body), '', fillNames(letter.signoff)].join('\n'));
    const mask = s.make.graphics({ x: 0, y: 0, add: false });
    mask.fillRect(x0, y0 + 16, pw, ph - 32);
    body.setMask(mask.createGeometryMask());
    L.add(body);
    const maxScroll = Math.max(0, body.height - (ph - 50));
    const baseY = body.y;
    let off = 0;
    const scroll = (d) => {
      off = Phaser.Math.Clamp(off + d, 0, maxScroll);
      body.y = baseY - off;
    };
    const hint = text(s, W / 2, H - 16, maxScroll > 0 ? 'UP/DOWN scroll     [E] CLOSE' : '[E] CLOSE', 8, '#c8b4f0').setOrigin(0.5);
    L.add(hint);
    L.setAlpha(0);
    s.tweens.add({ targets: L, alpha: 1, duration: 500 });
  }

  // ---------------------------------------------------------------- VIDEO
  video(src, done) {
    const s = this.scene;
    const canvas = s.game.canvas;
    const wrap = document.createElement('div');
    const place = () => {
      const r = canvas.getBoundingClientRect();
      Object.assign(wrap.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
    };
    Object.assign(wrap.style, {
      position: 'fixed',
      zIndex: 20,
      background: 'rgba(12,7,20,0.96)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '14px',
      fontFamily: '"Press Start 2P", monospace',
      color: '#ffe07a',
      fontSize: '12px',
    });
    place();
    const title = document.createElement('div');
    title.textContent = 'INCOMING VIDEO MESSAGE';
    const video = document.createElement('video');
    video.src = src;
    video.controls = true;
    video.playsInline = true;
    Object.assign(video.style, { maxWidth: '82%', maxHeight: '70%', border: '4px solid #ff7eb6', background: '#000' });
    const missing = document.createElement('div');
    missing.textContent = 'The video message goes here: put message.mp4 in public/finale/';
    Object.assign(missing.style, { display: 'none', color: '#c8b4f0', fontSize: '10px', maxWidth: '70%', textAlign: 'center', lineHeight: '1.8' });
    const btn = document.createElement('button');
    btn.textContent = 'CONTINUE  [ESC]';
    Object.assign(btn.style, {
      font: 'inherit',
      fontSize: '10px',
      padding: '10px 16px',
      background: '#ff3d8b',
      color: '#fff',
      border: '3px solid #ffe07a',
      cursor: 'pointer',
    });
    wrap.append(title, video, missing, btn);
    document.body.appendChild(wrap);
    window.addEventListener('resize', place);
    const track = AudioManager.trackId;
    AudioManager.stopMusic();
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      video.pause();
      wrap.remove();
      window.removeEventListener('resize', place);
      if (track) AudioManager.playMusic(track);
      this.active = false;
      this.closedAt = s.time.now;
      done();
    };
    video.addEventListener('ended', close);
    let isMissing = false;
    video.addEventListener('error', () => {
      isMissing = true;
      video.style.display = 'none';
      missing.style.display = 'block';
      btn.textContent = 'CONTINUE  [E]';
    });
    btn.addEventListener('click', close);
    this.active = true;
    this.openedAt = s.time.now;
    this.handler = (k) => (k === 'skip' || (isMissing && k === 'next' && this.ready(700))) && close();
    video.play().catch(() => {});
  }
}
