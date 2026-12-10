import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import ClipPlayer from '../systems/ClipPlayer.js';
import { CREDITS, CREDITS_PICTURES, CREDITS_MUSIC } from '../data/credits.js';
import { memoryById } from '../data/memories.js';
import { memoryTexture } from '../art/memories.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// The end credits: Ishi's pixel-art clips on the left (a bit more than half the screen),
// the credits scrolling up (centred) on the right.
// Hold E / SPACE / ENTER to speed up. ESC goes back to the title.

const PIC = { x: 0, y: 0, w: 560, h: 540, px: 4 }; // picture area; px = size of one "pixel"
const PANEL_X = PIC.w;
const COL_X = PANEL_X + (W - PANEL_X) / 2; // centre of the credits column
const COL_W = W - PANEL_X - 28;
const SECONDS_PER_PICTURE = 9;

export default class CreditsScene extends Phaser.Scene {
  constructor() {
    super('Credits');
  }

  preload() {
    // a missing clip or picture is fine: that slot falls back to a pixelated memory photo
    // (the clips are not loaded here: they stream through ClipPlayer, one at a time)
    this.load.on('loaderror', () => {});
    CREDITS_PICTURES.forEach((p, i) => {
      if (!p.video && p.image && !this.textures.exists(`credits_${i}`)) this.load.image(`credits_${i}`, p.image);
    });
  }

  create() {
    this.cameras.main.setBackgroundColor('#0b0712');
    // the scene object is reused when the credits are watched again: start clean
    this.leaving = false;
    this.fastKeys = null;
    this.becomes = null;
    // opened directly (the preview link): browsers only allow sound after a click, so wait for one
    if (!AudioManager.ctx) {
      text(this, W / 2, H / 2, 'CLICK OR PRESS ANY KEY TO ROLL THE CREDITS', 8, '#ffe07a').setOrigin(0.5);
      const go = () => {
        AudioManager.init();
        this.scene.restart();
      };
      this.input.once('pointerdown', go);
      this.input.keyboard.once('keydown', go);
      return;
    }
    if (CREDITS_MUSIC) AudioManager.playFile(CREDITS_MUSIC, 'credits');
    else AudioManager.playMusic('credits', { restart: true });

    // ---- left: the pictures
    // clips are drawn into two canvases taking turns, so one can fade out (frozen on its
    // last frame) while the next fades in
    this.clipBufs = [0, 1].map((k) => {
      const key = `credits_clipbuf${k}`;
      if (!this.textures.exists(key)) this.textures.createCanvas(key, PIC.w, PIC.h);
      const img = this.add.image(PIC.x + PIC.w / 2, PIC.y + PIC.h / 2, key).setAlpha(0);
      return { key, img, tex: this.textures.get(key) };
    });
    this.bufTurn = 0;
    this.liveBuf = null;
    this.currentObj = null;
    this.pics = CREDITS_PICTURES.map((p, i) => this.makePicture(p, i)).filter(Boolean);
    // the slow zoom must not spill into the credits column
    const maskShape = this.make.graphics({ add: false }).fillRect(PIC.x, PIC.y, PIC.w, PIC.h);
    this.picMask = maskShape.createGeometryMask();
    this.pics.forEach((pic) => !pic.isClip && pic.setMask(this.picMask));
    this.clipBufs.forEach((b) => b.img.setMask(this.picMask));
    this.events.once('shutdown', () => ClipPlayer.stop());
    this.picIndex = -1;

    // ---- right: the credits column
    this.add.rectangle(PANEL_X, 0, W - PANEL_X, H, 0x140c22).setOrigin(0);
    this.add.rectangle(PANEL_X, 0, 2, H, 0xff3d8b, 0.5).setOrigin(0);
    this.roll = this.add.container(0, 0);
    let y = 0;
    const add = (t, after = 8) => {
      t.setPosition(COL_X, y).setOrigin(0.5, 0);
      this.roll.add(t);
      y += t.height + after;
      return t;
    };
    const wrap = { align: 'center', wordWrap: { width: COL_W } };
    CREDITS.forEach((c) => {
      if (c.gap) y += 16 * c.gap;
      else if (c.title) {
        const t = add(text(this, 0, 0, c.title, 16, '#ffe07a', wrap).setStroke('#ff3d8b', 5), 10);
        if (c.becomes) this.becomes = { t, to: c.becomes };
      }
      else if (c.sub) add(text(this, 0, 0, c.sub, 8, '#c8b4f0', wrap));
      else if (c.heading) add(text(this, 0, 0, c.heading, 8, '#ff7eb6', wrap), 14);
      else if (c.role) {
        add(text(this, 0, 0, c.role, 8, '#ff9ccb', wrap), 6);
        add(text(this, 0, 0, c.name, 12, '#fff4ea', wrap), 18);
      } else if (c.line) add(text(this, 0, 0, c.line, 8, '#fff4ea', wrap), 10);
    });
    this.lastItem = this.roll.list[this.roll.list.length - 1];
    // scroll until the last line ("THE END") sits in the middle of the screen
    this.startY = H + 10;
    this.endY = H / 2 - (this.lastItem.y + this.lastItem.height / 2);
    this.roll.y = this.startY;
    this.duration = Math.max(this.pics.length * SECONDS_PER_PICTURE, 90) * 1000;
    this.speed = (this.startY - this.endY) / this.duration; // px per ms
    this.elapsed = 0;
    this.finished = false;

    // black curtain to fade in from
    const curtain = this.add.rectangle(0, 0, W, H, 0x000000).setOrigin(0).setDepth(100);
    this.tweens.add({ targets: curtain, alpha: 0, duration: 1500, onComplete: () => curtain.destroy() });

    this.hint = text(this, PIC.x + PIC.w / 2, PIC.h - 14, '', 8, '#fff4ea').setOrigin(0.5).setDepth(50).setStroke('#120b1c', 4).setAlpha(0.8);
    const kb = this.input.keyboard;
    this.fastKeys = ['E', 'SPACE', 'ENTER'].map((k) => kb.addKey(k));
    kb.on('keydown-ESC', () => this.leave());
    ['keydown-E', 'keydown-SPACE', 'keydown-ENTER'].forEach((ev) => kb.on(ev, () => this.finished && this.leave()));
    this.showPicture(0);
  }

  // one picture: your own pixel art if given, otherwise the memory photo pixelated here
  makePicture(p, i) {
    // a clip (already cut to the picture area, 560x540): it loops while it is on screen
    if (p.video) return { isClip: true, src: p.video, fallback: p.memory };
    if (p.image && this.textures.exists(`credits_${i}`)) {
      const img = this.add.image(PIC.x + PIC.w / 2, PIC.y + PIC.h / 2, `credits_${i}`);
      img.setScale(Math.max(PIC.w / img.width, PIC.h / img.height)); // fill the whole area
      return img.setAlpha(0);
    }
    return this.makeMemoryPicture(p.memory);
  }

  // a memory photo, pixelated here (used when a slot has no clip or picture, or its clip is missing)
  makeMemoryPicture(id) {
    const mem = id && memoryById(id);
    if (!mem) return null;
    const key = `credits_px_${mem.id}`;
    if (!this.textures.exists(key)) {
      const src = this.textures.get(memoryTexture(this, mem)).getSourceImage();
      const cw = PIC.w / PIC.px;
      const ch = PIC.h / PIC.px;
      const tex = this.textures.createCanvas(key, cw, ch);
      const ctx = tex.getContext();
      // cover-crop like the polaroids, then shrink: every pixel becomes a 4x4 block on screen
      const s = Math.max(cw / src.width, ch / src.height);
      const sw = cw / s;
      const sh = ch / s;
      const f = mem.focus != null ? mem.focus : 0.35;
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.filter = 'saturate(1.35) contrast(1.15) brightness(1.06)';
      ctx.drawImage(src, (src.width - sw) / 2, (src.height - sh) * f, sw, sh, 0, 0, cw, ch);
      ctx.filter = 'none';
      // fewer colours: a warm, flatter pixel-art palette
      const d = ctx.getImageData(0, 0, cw, ch);
      const step = 20;
      for (let k = 0; k < d.data.length; k += 4) {
        d.data[k] = Math.min(255, Math.round((d.data[k] * 1.04 + 6) / step) * step);
        d.data[k + 1] = Math.round(d.data[k + 1] / step) * step;
        d.data[k + 2] = Math.round((d.data[k + 2] * 0.93 + 10) / step) * step;
      }
      ctx.putImageData(d, 0, 0);
      tex.refresh();
      tex.setFilter(Phaser.Textures.FilterMode.NEAREST);
    }
    return this.add.image(PIC.x + PIC.w / 2, PIC.y + PIC.h / 2, key).setScale(PIC.px).setAlpha(0);
  }

  showPicture(i) {
    if (!this.pics.length || i === this.picIndex || i >= this.pics.length) return;
    const slot = this.pics[i];
    this.picIndex = i;
    // the old picture fades out (a clip stays frozen on its last frame while it does)
    const old = this.currentObj;
    if (old) {
      this.tweens.killTweensOf(old);
      this.tweens.add({ targets: old, alpha: 0, duration: 1400 });
    }
    this.liveBuf = null;
    if (slot.isClip) {
      this.startClip(i, slot);
      return;
    }
    ClipPlayer.stop();
    this.fadeInStill(slot);
  }

  startClip(i, slot) {
    const buf = this.clipBufs[this.bufTurn];
    this.bufTurn ^= 1;
    this.tweens.killTweensOf(buf.img);
    buf.img.setAlpha(0).setDepth(1);
    this.clipBufs[this.bufTurn].img.setDepth(0);
    buf.tex.getContext().clearRect(0, 0, PIC.w, PIC.h);
    buf.tex.refresh();
    this.liveBuf = buf;
    this.liveShown = false;
    this.lastFrameTime = -1;
    this.currentObj = buf.img;
    ClipPlayer.play(slot.src, () => this.clipFailed(i, slot));
    // warm up the next clip so it starts at once
    const next = this.pics[i + 1];
    if (next && next.isClip && window.fetch) fetch(next.src).catch(() => {});
  }

  // the clip file is missing or broken: show the pixelated memory photo instead
  clipFailed(i, slot) {
    if (this.picIndex !== i || !this.liveBuf) return;
    this.liveBuf = null;
    ClipPlayer.stop();
    if (!slot.still) {
      slot.still = this.makeMemoryPicture(slot.fallback);
      if (slot.still) slot.still.setMask(this.picMask);
    }
    if (slot.still) this.fadeInStill(slot.still);
  }

  fadeInStill(pic) {
    this.currentObj = pic;
    const base = pic.baseScale || (pic.baseScale = pic.scale);
    pic.setScale(base).setDepth(1);
    this.tweens.add({ targets: pic, alpha: 1, duration: 1400 });
    // a slow drift so a still picture never sits completely still
    this.tweens.add({ targets: pic, scale: base * 1.04, duration: SECONDS_PER_PICTURE * 1000 + 1400, ease: 'Sine.inOut' });
    this.time.delayedCall(SECONDS_PER_PICTURE * 1000 + 1500, () => pic.setScale(base));
  }

  // copy the playing clip's newest frame into its canvas; fade it in once the first frame is there
  drawClip() {
    const buf = this.liveBuf;
    if (!buf || !ClipPlayer.ready) return;
    const el = ClipPlayer.element;
    if (el.currentTime === this.lastFrameTime) return;
    this.lastFrameTime = el.currentTime;
    buf.tex.getContext().drawImage(el, 0, 0, PIC.w, PIC.h);
    buf.tex.refresh();
    if (!this.liveShown) {
      this.liveShown = true;
      this.tweens.add({ targets: buf.img, alpha: 1, duration: 1400 });
    }
  }

  update(time, delta) {
    if (!this.fastKeys) return;
    this.drawClip();
    if (this.finished) return;
    const fast = this.fastKeys.some((k) => k.isDown);
    this.elapsed += delta * (fast ? 5 : 1);
    this.roll.y = Math.max(this.endY, this.startY - this.speed * this.elapsed);
    this.hint.setText(fast ? '>> >>' : 'hold E to speed up   ESC to leave');
    const n = this.pics.length;
    if (n) this.showPicture(Math.min(n - 1, Math.floor((this.elapsed / this.duration) * n)));
    if (this.roll.y <= this.endY) {
      this.finished = true;
      this.hint.setText('');
      const wait = this.becomes ? 1800 + 2600 : 2000;
      if (this.becomes) this.time.delayedCall(1800, () => this.changeLastWord());
      this.time.delayedCall(wait, () => {
        this.hint.setText('[E] back to the title').setColor('#fff4ea');
        this.tweens.add({ targets: this.hint, alpha: 0.4, duration: 700, yoyo: true, repeat: -1 });
      });
    }
  }

  // "THE END" -> "THE START": the first words stay, the last word fades into the new one
  changeLastWord() {
    const { t, to } = this.becomes;
    const from = t.text;
    const cut = from.lastIndexOf(' ') + 1;
    const keep = from.slice(0, cut); // "THE "
    if (!cut || !to.startsWith(keep)) {
      this.tweens.add({ targets: t, alpha: 0, duration: 1200, yoyo: true, onYoyo: () => t.setText(to) });
      return;
    }
    const style = (str, a = 1) => text(this, 0, 0, str, 16, '#ffe07a').setStroke('#ff3d8b', 5).setOrigin(0, 0).setAlpha(a);
    const y = this.roll.y + t.y;
    const head = style(keep);
    const oldWord = style(from.slice(cut));
    const newWord = style(to.slice(cut), 0);
    // lay them out exactly where the original line was
    const x0 = COL_X - t.width / 2;
    head.setPosition(x0, y);
    oldWord.setPosition(x0 + head.width, y);
    newWord.setPosition(x0 + head.width, y);
    t.setVisible(false);
    // the line gets longer: slide it so it stays centred while the word changes
    const shift = -(newWord.width - oldWord.width) / 2;
    const ease = 'Sine.inOut';
    this.tweens.add({ targets: [head, oldWord, newWord], x: `+=${shift}`, duration: 2200, ease });
    this.tweens.add({ targets: oldWord, alpha: 0, duration: 1600, ease });
    this.tweens.add({ targets: newWord, alpha: 1, duration: 1600, delay: 600, ease });
    AudioManager.sfx('heart');
  }

  leave() {
    if (this.leaving) return;
    this.leaving = true;
    this.cameras.main.fadeOut(900, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      ClipPlayer.stop();
      AudioManager.stopMusic();
      this.scene.start('Title');
    });
  }
}
