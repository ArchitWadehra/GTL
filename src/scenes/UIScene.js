import Phaser from 'phaser';
import EventBus from '../systems/EventBus.js';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import { rankFor } from '../data/characters.js';
import DialogueBox from '../ui/DialogueBox.js';
import Phone from '../ui/Phone.js';
import MissionTracker from '../ui/MissionTracker.js';
import StoryOverlays from '../ui/StoryOverlays.js';
import { drawPanel, text } from '../ui/widgets.js';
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
    const busy = this.dialogue.active || this.phone.active || this.cutscene > 0 || this.story.active;
    this.hints.setAlpha(busy ? 0 : 0.75);
    this.tracker.c.setAlpha(this.story.active ? 0 : 1);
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
    this.xpC = this.add.container(GAME_WIDTH - 16, 16).setDepth(50);
    this.xpBg = this.add.graphics();
    this.xpHeart = this.add.image(-266, 26, 'heart_big').setScale(3);
    this.xpText = text(this, -244, 12, '', 16, '#fff4ea');
    this.rankText = text(this, -244, 34, '', 8, '#ff7eb6');
    this.xpC.add([this.xpBg, this.xpHeart, this.xpText, this.rankText]);
    drawPanel(this.xpBg, -290, 0, 290, 54, { alpha: 0.85 });
    this.tweens.add({ targets: this.xpHeart, scale: 3.4, duration: 400, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    this.refreshXP();
  }

  refreshXP() {
    const xp = GameState.state.xp;
    this.xpText.setText(`XP ${xp}`);
    this.rankText.setText(rankFor(xp).title.toUpperCase());
  }

  buildHints() {
    this.hints = text(this, 16, GAME_HEIGHT - 22, 'WASD MOVE   E INTERACT   I ITEMS   ESC PAUSE   M MUTE', 8, '#c8b4f0');
    this.hints.setDepth(20).setShadow(1, 1, '#1a1020', 0, false, true);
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

  toast(msg, icon) {
    AudioManager.sfx('pickup');
    const y = 90 + this.toasts.length * 60;
    const c = this.add.container(GAME_WIDTH + 10, y).setDepth(70);
    const label = text(this, 0, 0, msg, 8, '#fff4ea');
    const w = Math.max(200, label.width + (icon ? 76 : 32));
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
