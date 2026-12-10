import { buttonIcon } from '../ui/buttonIcons.js';
import Gamepad from '../systems/Gamepad.js';
import Phaser from 'phaser';
import EventBus from '../systems/EventBus.js';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import { rankFor } from '../data/characters.js';
import DialogueBox from '../ui/DialogueBox.js';
import Phone from '../ui/Phone.js';
import MissionTracker from '../ui/MissionTracker.js';
import StoryOverlays from '../ui/StoryOverlays.js';
import Minimap from '../ui/Minimap.js';
import MissionManager from '../systems/MissionManager.js';
import { drawPanel, text, fitText, fillNames } from '../ui/widgets.js';
import { ISHI_TEXTS, TEXT_EVERY } from '../data/texts.js';
import { GAME_WIDTH, GAME_HEIGHT } from '../config.js';

// Heads-up display that sits on top of whichever world scene is running.
export default class UIScene extends Phaser.Scene {
  constructor() {
    super('UI');
  }

  create() {
    this.ready = false;
    this.worldKey = null;
    this.pendingComplete = null;
    this.cutscene = 0; // > 0 while a cutscene is playing (player can't move)

    this.tracker = new MissionTracker(this);
    this.buildXP();
    this.buildHappiness();
    this.minimap = new Minimap(this);
    this.buildPrompt();
    this.buildHints();
    this.edgeArrow = this.add.image(0, 0, 'marker').setScale(3).setDepth(40).setVisible(false);
    this.dialogue = new DialogueBox(this);
    this.phone = new Phone(this);
    this.toasts = [];
    this.story = new StoryOverlays(this);

    // listen to game events (and clean up when this scene stops)
    const on = (ev, fn) => {
      EventBus.on(ev, fn, this);
      this.events.once('shutdown', () => EventBus.off(ev, fn, this));
    };
    on('mission:updated', () => {
      this.tracker.refresh();
      this.refreshXP();
    });
    on('mission:started', (m) => this.missionBanner(m));
    on('mission:objectiveComplete', () => {
      AudioManager.sfx('objective');
      this.objectiveFlash();
    });
    on('mission:complete', (m) => {
      this.pendingComplete = m;
      this.time.delayedCall(450, () => this.launchComplete());
    });
    on('ui:toast', (msg, icon) => this.toast(msg, icon));
    on('happiness:change', (v, d) => this.refreshHappiness(d));

    on('gamepad:changed', () => this.refreshHints());
    // H (or L1 on a controller): hide / show the mission list
    this.trackerHidden = localStorage.getItem('gtl-hide-tracker') === '1';
    this.input.keyboard.on('keydown-H', () => {
      this.trackerHidden = !this.trackerHidden;
      localStorage.setItem('gtl-hide-tracker', this.trackerHidden ? '1' : '0');
      this.toast(this.trackerHidden ? 'MISSION LIST HIDDEN  (H / L1 TO SHOW)' : 'MISSION LIST SHOWN');
    });

    this.ready = true;
    this.events.emit('ready');
  }

  setWorld(key) {
    this.worldKey = key;
  }

  isBusy() {
    if (!this.ready) return true;
    const now = this.time.now;
    if (this.dialogue.active || this.phone.active) return true;
    if (this.cutscene > 0 || this.story.active) return true;
    if (this.story.closedAt && now - this.story.closedAt < 200) return true;
    if (this.dialogue.closedAt && now - this.dialogue.closedAt < 200) return true;
    if (this.phone.closedAt && now - this.phone.closedAt < 200) return true;
    if (this.pendingComplete) return true;
    return false;
  }

  update(time, delta) {
    this.dialogue.update(delta);
    this.tickTexts(delta);
    const busy = this.dialogue.active || this.phone.active || this.cutscene > 0 || this.story.active;
    this.hints.setAlpha(busy ? 0 : 0.75);
    const world = this.worldKey ? this.scene.get(this.worldKey) : null;
    this.minimap.update(world, MissionManager.currentObjective);
    // HUD panels turn see-through while Jash is walking underneath them
    const under = this.hudUnderPlayer(world, time);
    const a = (k) => (under[k] ? 0.25 : 1);
    this.tracker.c.setAlpha(this.story.active || this.trackerHidden || this.scene.isActive('SongPlayer') ? 0 : a('tracker'));
    this.minimap.c.setAlpha(this.story.active || this.dialogue.active ? 0 : a('minimap'));
    this.happyC.setAlpha(this.story.active ? 0 : a('stats'));
    this.xpC.setAlpha(a('stats'));
  }

  // which HUD panels Jash is standing behind (screen rectangles refreshed twice a second)
  hudUnderPlayer(world, time) {
    const out = {};
    const p = world && world.player;
    const cam = world && world.cameras && world.cameras.main;
    if (!p || !cam || !p.active) return out;
    if (!this.hudRects || time - this.hudRectsAt > 500) {
      this.hudRectsAt = time;
      const xb = this.xpC.getBounds();
      const hb = this.happyC.getBounds();
      this.hudRects = {
        stats: new Phaser.Geom.Rectangle(Math.min(xb.x, hb.x), xb.y, Math.max(xb.width, hb.width), hb.bottom - xb.y),
        tracker: this.tracker.c.getBounds(),
        minimap: this.minimap.c.getBounds(),
      };
    }
    const sx = (p.x - cam.worldView.x) * cam.zoom;
    const top = (p.y - 24 - cam.worldView.y) * cam.zoom;
    const bottom = (p.y - cam.worldView.y) * cam.zoom;
    const body = new Phaser.Geom.Rectangle(sx - 20, top, 40, bottom - top);
    for (const [k, r] of Object.entries(this.hudRects)) {
      if (Phaser.Geom.Intersects.RectangleToRectangle(body, r)) out[k] = true;
    }
    return out;
  }

  // ------------------------------------------------ dialogue / phone
  startDialogue(conv, opts) {
    this.hidePrompt();
    this.dialogue.start(conv, opts);
  }

  showPhone(messages, onDone) {
    this.hidePrompt();
    this.phone.show(messages, onDone);
  }

  // ------------------------------------------------ interaction prompt
  buildPrompt() {
    this.prompt = this.add.container(0, 0).setDepth(30).setVisible(false);
    this.promptBg = this.add.graphics();
    this.promptKey = text(this, 0, 0, 'E', 8, '#1a1020');
    this.promptText = text(this, 0, 0, '', 8, '#fff4ea');
    this.prompt.add([this.promptBg, this.promptKey, this.promptText]);
    this.promptLabel = null;
    this.tweens.add({ targets: this.prompt, y: '-=0', duration: 1 });
  }

  showPrompt(label, sx, sy) {
    const keyLabel = Gamepad.connected ? 'X' : 'E';
    if (this.promptKey.text !== keyLabel) { this.promptKey.setText(keyLabel); this.promptLabel = null; }
    if (this.promptLabel !== label) {
      this.promptLabel = label;
      this.promptText.setText(label);
      const w = this.promptText.width + 46;
      this.promptW = w;
      this.promptBg.clear();
      drawPanel(this.promptBg, -w / 2, -14, w, 28, { fill: 0x1b1030, border: 0x5ce1e6, inner: null });
      this.promptBg.fillStyle(0xffe07a, 1);
      this.promptBg.fillRect(-w / 2 + 8, -8, 16, 16);
      this.promptKey.setPosition(-w / 2 + 12, -4);
      this.promptText.setPosition(-w / 2 + 32, -4);
    }
    const w = this.promptW;
    const x = Phaser.Math.Clamp(sx, w / 2 + 8, GAME_WIDTH - w / 2 - 8);
    const y = Phaser.Math.Clamp(sy, 24, GAME_HEIGHT - 24);
    const bob = Math.sin(this.time.now / 180) * 2;
    this.prompt.setPosition(Math.round(x), Math.round(y + bob)).setVisible(true);
  }

  hidePrompt() {
    this.prompt.setVisible(false);
  }

  // ------------------------------------------------ off-screen objective arrow
  setEdgeMarker(sx, sy) {
    if (sx === null) {
      this.edgeArrow.setVisible(false);
      return;
    }
    const m = 40;
    const inside = sx > m && sx < GAME_WIDTH - m && sy > m && sy < GAME_HEIGHT - m;
    if (inside) {
      this.edgeArrow.setVisible(false);
      return;
    }
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;
    const ang = Math.atan2(sy - cy, sx - cx);
    const x = Phaser.Math.Clamp(sx, m, GAME_WIDTH - m);
    const y = Phaser.Math.Clamp(sy, m, GAME_HEIGHT - m);
    // marker texture points down, so rotate from "down"
    this.edgeArrow.setPosition(x, y).setRotation(ang - Math.PI / 2).setVisible(true);
    this.edgeArrow.setAlpha(0.6 + Math.sin(this.time.now / 150) * 0.4);
  }

  // ------------------------------------------------ XP + hints
  buildXP() {
    this.xpC = this.add.container(GAME_WIDTH - 12, 12).setDepth(50);
    this.xpBg = this.add.graphics();
    this.xpHeart = this.add.image(-200, 19, 'heart_big').setScale(2);
    this.xpText = text(this, -182, 7, '', 12, '#fff4ea');
    this.rankText = text(this, -182, 25, '', 8, '#ff7eb6');
    this.xpC.add([this.xpBg, this.xpHeart, this.xpText, this.rankText]);
    drawPanel(this.xpBg, -220, 0, 220, 40, { alpha: 0.85 });
    this.tweens.add({ targets: this.xpHeart, scale: 2.3, duration: 400, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    this.refreshXP();
  }

  refreshXP() {
    const xp = GameState.state.xp;
    this.xpText.setText(`XP ${xp}`);
    this.rankText.setFontSize(8).setText(rankFor(xp).title.toUpperCase());
    fitText(this.rankText, 172, [8, 7, 6]);
  }

  // Ishi's happiness: a heart bar under the XP panel
  buildHappiness() {
    this.happyC = this.add.container(GAME_WIDTH - 12, 56).setDepth(50);
    const g = this.add.graphics();
    drawPanel(g, -220, 0, 220, 30, { alpha: 0.85, border: 0xff7eb6 });
    this.happyIcon = this.add.image(-203, 15, 'portrait_girlfriend', 1).setScale(0.42);
    this.happyLabel = text(this, -186, 5, 'ISHI', 8, '#ff7eb6');
    this.happyMood = text(this, -10, 5, '', 8, '#fff4ea').setOrigin(1, 0);
    this.happyBarBg = this.add.rectangle(-186, 20, 174, 6, 0x2a1840).setOrigin(0, 0.5);
    this.happyBar = this.add.rectangle(-186, 20, 0, 6, 0xff3d8b).setOrigin(0, 0.5);
    this.happyC.add([g, this.happyIcon, this.happyLabel, this.happyMood, this.happyBarBg, this.happyBar]);
    this.refreshHappiness(0, true);
  }

  refreshHappiness(delta = 0, instant = false) {
    const v = GameState.state.happiness;
    const moods = [
      [85, 'IN LOVE', 0xff3d8b, 4],
      [65, 'HAPPY', 0xff7eb6, 1],
      [40, 'OKAY', 0xffb36b, 0],
      [20, 'HMM...', 0xff8a5c, 5],
      [0, 'UPSET', 0xe8434b, 6],
    ];
    const [, label, color, face] = moods.find(([min]) => v >= min);
    this.happyMood.setText(label);
    this.happyIcon.setFrame(face);
    this.happyBar.setFillStyle(color);
    const w = (174 * v) / 100;
    if (instant) this.happyBar.width = w;
    else this.tweens.add({ targets: this.happyBar, width: w, duration: 500, ease: 'Quad.out' });
    if (!delta) return;
    AudioManager.sfx(delta > 0 ? 'heart' : 'locked');
    const t = text(this, GAME_WIDTH - 40, 94, `${delta > 0 ? '+' : ''}${delta} HAPPINESS`, 8, delta > 0 ? '#ff7eb6' : '#ff8a5c').setOrigin(1, 0);
    t.setStroke('#1a1020', 4).setDepth(60);
    this.tweens.add({ targets: t, y: 76, alpha: 0, delay: 700, duration: 700, onComplete: () => t.destroy() });
    this.tweens.add({ targets: this.happyIcon, scale: 0.55, duration: 150, yoyo: true });
  }

  buildHints() {
    this.hints = this.add.container(262, GAME_HEIGHT - 22).setDepth(20);
    this.refreshHints();
  }

  // The controls bar. With a controller connected every action shows its key and its
  // PS button side by side, e.g.  E/(cross) TALK   B/(create) BOOK.
  refreshHints() {
    const bar = this.hints;
    bar.removeAll(true);
    bar.setScale(1);
    // start just right of the minimap so nothing hides underneath it
    const left = this.minimap ? Math.round(this.minimap.c.getBounds().right) + 12 : 262;
    bar.x = left;
    const pad = Gamepad.connected;
    const items = [
      ['WASD', 'stick', 'MOVE'],
      ['E', 'cross', 'TALK'],
      ['I', 'triangle', 'ITEMS'],
      ['M', 'square', 'MAP'],
      ['B', 'create', 'BOOK'],
      ['H', 'L1', 'LIST'],
      ['ESC', 'options', 'PAUSE'],
    ];
    let x = 0;
    const put = (obj, gap = 0) => {
      obj.setPosition(x, obj.type === 'Image' ? 4 : 0);
      if (obj.type === 'Text') obj.setShadow(1, 1, '#1a1020', 0, false, true);
      bar.add(obj);
      x += obj.displayWidth + gap;
    };
    items.forEach(([key, btn, label]) => {
      put(text(this, 0, 0, key, 8, '#fff4ea'));
      if (pad) {
        put(text(this, 0, 0, '/', 8, '#9c86b8'), 2);
        if (btn === 'L1') put(text(this, 0, 0, 'L1', 8, '#ffe07a'));
        else put(this.add.image(0, 0, buttonIcon(this, btn)).setOrigin(0, 0.5));
      }
      put(text(this, 0, 0, ` ${label}`, 8, '#c8b4f0'), 12);
    });
    // squeeze to fit if needed
    const room = GAME_WIDTH - left - 12;
    if (x - 12 > room) bar.setScale(room / (x - 12));
  }

  // ------------------------------------------------ banners & toasts
  showLocation(name) {
    if (this.locationText) this.locationText.destroy();
    const t = text(this, GAME_WIDTH - 24, GAME_HEIGHT - 70, name.toUpperCase(), 24, '#ffe07a').setOrigin(1, 0.5);
    t.setStroke('#ff3d8b', 6).setShadow(3, 3, '#1a1020', 0, true, true).setDepth(25).setAlpha(0);
    this.locationText = t;
    this.tweens.add({ targets: t, alpha: 1, x: GAME_WIDTH - 32, duration: 400 });
    this.tweens.add({ targets: t, alpha: 0, delay: 2600, duration: 600, onComplete: () => t.destroy() });
  }

  missionBanner(m) {
    AudioManager.sfx('notify');
    const c = this.add.container(GAME_WIDTH / 2, 200).setDepth(90);
    const g = this.add.graphics();
    g.fillStyle(0x1a1020, 0.8);
    g.fillRect(-GAME_WIDTH / 2, -54, GAME_WIDTH, 108);
    g.fillStyle(0xff3d8b, 1);
    g.fillRect(-GAME_WIDTH / 2, -54, GAME_WIDTH, 3);
    g.fillRect(-GAME_WIDTH / 2, 51, GAME_WIDTH, 3);
    const a = text(this, 0, -30, `MISSION ${m.number}`, 16, '#5ce1e6').setOrigin(0.5);
    const b = text(this, 0, 12, m.title, 32, '#ffe07a').setOrigin(0.5);
    b.setStroke('#ff3d8b', 8).setShadow(4, 4, '#1a1020', 0, true, true);
    c.add([g, a, b]);
    c.setAlpha(0).setScale(1, 0.2);
    this.tweens.add({ targets: c, alpha: 1, scaleY: 1, duration: 300, ease: 'Back.out' });
    this.tweens.add({ targets: c, alpha: 0, delay: 2800, duration: 500, onComplete: () => c.destroy() });
  }

  objectiveFlash() {
    // wait a moment so the tracker has redrawn with the new objective
    this.time.delayedCall(60, () => this.objectiveFlashNow());
  }

  objectiveFlashNow() {
    const bounds = this.tracker.c.getBounds();
    const t = text(this, 16, bounds.bottom + 12, 'OBJECTIVE COMPLETE!', 16, '#7cf2a5').setDepth(60);
    t.setStroke('#1a1020', 6).setAlpha(0);
    this.tweens.add({ targets: t, alpha: 1, x: 24, duration: 200 });
    this.tweens.add({ targets: t, alpha: 0, delay: 1600, duration: 500, onComplete: () => t.destroy() });
  }

  // A text from Ishi that slides in and goes away by itself
  textToast(msg) {
    AudioManager.sfx('notify');
    const c = this.add.container(GAME_WIDTH + 10, 150).setDepth(71);
    const head = text(this, 0, 0, `${fillNames('{gf}').toUpperCase()} <3`, 8, '#ff7eb6');
    const label = text(this, 0, 0, msg, 8, '#fff4ea', { wordWrap: { width: 300, useAdvancedWrap: true } });
    const w = Math.max(200, Math.min(380, label.width + 76));
    const h = 40 + label.height;
    const g = this.add.graphics();
    drawPanel(g, -w, 0, w, h, { border: 0xff7eb6 });
    head.setPosition(-w + 60, 12);
    label.setPosition(-w + 60, 28);
    c.add([g, head, label, this.add.image(-w + 30, h / 2, 'icon_phone').setScale(2)]);
    this.tweens.add({ targets: c, x: GAME_WIDTH - 16, duration: 300, ease: 'Back.out' });
    this.tweens.add({ targets: c, x: GAME_WIDTH + w + 20, delay: 4500, duration: 300, onComplete: () => c.destroy() });
  }

  // every TEXT_EVERY seconds of free walking around, Ishi texts you
  tickTexts(delta) {
    if (!this.worldKey || this.isBusy() || this.scene.isActive('MissionComplete')) return;
    this.textClock = (this.textClock || 0) + delta;
    if (this.textClock < TEXT_EVERY * 1000) return;
    this.textClock = 0;
    const mood = GameState.state.happiness;
    const active = MissionManager.current && MissionManager.current.id;
    const pool = ISHI_TEXTS.filter(({ when }) => {
      if (when.mission && when.mission !== active) return false;
      if (when.done && !MissionManager.isCompleted(when.done)) return false;
      if (when.mood === 'low' && mood >= 40) return false;
      if (when.mood === 'high' && mood < 70) return false;
      return true;
    }).flatMap((g) => g.texts);
    // never repeat a text until every possible one has been sent
    let sent = GameState.getFlag('texts_sent') || [];
    let fresh = pool.filter((t) => !sent.includes(t));
    if (!fresh.length) {
      sent = [];
      fresh = pool;
    }
    if (!fresh.length) return;
    const msg = fresh[Math.floor(Math.random() * fresh.length)];
    GameState.setFlag('texts_sent', [...sent, msg]);
    this.textToast(msg);
  }

  toast(msg, icon) {
    AudioManager.sfx('pickup');
    const y = 90 + this.toasts.length * 60;
    const c = this.add.container(GAME_WIDTH + 10, y).setDepth(70);
    const label = text(this, 0, 0, msg, 8, '#fff4ea', { wordWrap: { width: 380, useAdvancedWrap: true } });
    const w = Math.max(200, Math.min(440, label.width + (icon ? 76 : 32)));
    const g = this.add.graphics();
    drawPanel(g, -w, 0, w, 48, { border: 0xffe07a });
    label.setPosition(-w + (icon ? 60 : 16), 20);
    c.add([g, label]);
    if (icon) c.add(this.add.image(-w + 30, 24, icon).setScale(2));
    this.toasts.push(c);
    this.tweens.add({ targets: c, x: GAME_WIDTH - 16, duration: 300, ease: 'Back.out' });
    this.tweens.add({
      targets: c,
      x: GAME_WIDTH + w + 20,
      delay: 2800,
      duration: 300,
      onComplete: () => {
        this.toasts = this.toasts.filter((t) => t !== c);
        c.destroy();
      },
    });
  }

  launchComplete() {
    const m = this.pendingComplete;
    if (!m) return;
    if (this.dialogue.active) {
      this.time.delayedCall(300, () => this.launchComplete());
      return;
    }
    this.hidePrompt();
    if (this.worldKey) this.scene.pause(this.worldKey);
    this.scene.launch('MissionComplete', { mission: m, world: this.worldKey });
    this.scene.bringToTop('MissionComplete');
  }

  completeClosed() {
    this.pendingComplete = null;
    if (this.worldKey) this.scene.resume(this.worldKey);
    this.tracker.refresh();
    this.refreshXP();
    EventBus.emit('mission:completeClosed');
  }
}
