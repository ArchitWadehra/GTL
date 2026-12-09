import Phaser from 'phaser';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import { makeButton, menuNavigation, text, drawPanel } from '../ui/widgets.js';
import { GAME_WIDTH, GAME_HEIGHT } from '../config.js';

export default class TitleScene extends Phaser.Scene {
  constructor() {
    super('Title');
  }

  create() {
    const W = GAME_WIDTH;
    const H = GAME_HEIGHT;
    this.add.image(0, 0, 'title_bg').setOrigin(0).setScale(3);
    const palmL = this.add.image(-30, H, 'title_palm').setOrigin(0, 1).setScale(3);
    const palmR = this.add.image(W + 30, H, 'title_palm').setOrigin(0, 1).setScale(3).setFlipX(true);
    palmR.setOrigin(1, 1);
    this.tweens.add({ targets: [palmL, palmR], angle: 1.2, duration: 2600, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    this.add.tileSprite(0, 0, W, H, 'scanlines').setOrigin(0).setAlpha(0.6);

    // floating hearts
    for (let i = 0; i < 12; i++) {
      const h = this.add.image(Phaser.Math.Between(40, W - 40), H + 20, 'heart').setScale(2).setAlpha(0.7);
      this.tweens.add({
        targets: h,
        y: -20,
        x: h.x + Phaser.Math.Between(-60, 60),
        duration: Phaser.Math.Between(7000, 12000),
        delay: i * 900,
        repeat: -1,
      });
    }

    // logo
    const logo = this.add.container(W / 2, 128);
    const top = text(this, 0, -46, 'GRAND THEFT', 40, '#ffffff').setOrigin(0.5);
    top.setStroke('#2a1040', 10).setShadow(5, 5, '#ff3d8b', 0, true, true);
    const love = text(this, 0, 22, 'LOVE', 80, '#ffffff').setOrigin(0.5);
    const grad = love.context.createLinearGradient(0, 0, 0, love.height);
    grad.addColorStop(0, '#fff3a8');
    grad.addColorStop(0.45, '#ff9e6b');
    grad.addColorStop(1, '#ff3d8b');
    love.setFill(grad);
    love.setStroke('#2a1040', 14).setShadow(6, 6, '#5ce1e6', 0, true, true);
    const sub = text(this, 0, 92, 'THE GIRLFRIEND MISSIONS', 16, '#5ce1e6').setOrigin(0.5);
    sub.setStroke('#2a1040', 6);
    const lh = this.add.image(-190, 22, 'heart_big').setScale(5);
    const rh = this.add.image(190, 22, 'heart_big').setScale(5);
    logo.add([top, love, sub, lh, rh]);
    this.tweens.add({ targets: logo, y: 134, duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    this.tweens.add({ targets: [lh, rh], scale: 5.8, duration: 450, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    logo.setScale(0.2).setAlpha(0);
    this.tweens.add({ targets: logo, scale: 1, alpha: 1, duration: 700, ease: 'Back.out' });

    // buttons
    const hasSave = GameState.hasSave() && GameState.load() && this.hasProgress();
    this.contBtn = makeButton(this, W / 2, 330, 'CONTINUE', () => this.continueGame());
    this.newBtn = makeButton(this, W / 2, 392, 'NEW GAME', () => this.newGame());
    this.ctrlBtn = makeButton(this, W / 2, 454, 'CONTROLS', () => {
      this.scene.launch('Controls', { from: 'Title' });
      this.scene.bringToTop('Controls');
      this.scene.pause();
    });
    this.contBtn.setEnabled(!!hasSave);
    this.nav = menuNavigation(this, [this.contBtn, this.newBtn, this.ctrlBtn], {
      onMove: () => {
        this.ensureAudio();
        AudioManager.sfx('select');
      },
    });

    text(this, W / 2, 496, 'MOUSE or ARROWS + ENTER', 8, '#ffd1e6').setOrigin(0.5).setAlpha(0.8);
    text(this, W / 2, H - 24, 'An original story. Made with love.  v0.1', 8, '#c8b4f0').setOrigin(0.5).setAlpha(0.7);
    this.soundHint = text(this, 16, 16, 'Click or press a key for sound', 8, '#fff4ea').setAlpha(0.6);

    this.input.once('pointerdown', () => this.ensureAudio());
    this.input.keyboard.once('keydown', () => this.ensureAudio());
    this.cameras.main.fadeIn(600, 18, 11, 28);
    this.confirmBox = null;
    window.__GTL.scene = this;
  }

  // a save is worth continuing once the first mission has started
  hasProgress() {
    const m = GameState.state.mission;
    return m.active || m.completed.length > 0 || !!GameState.getFlag('introDone');
  }

  ensureAudio() {
    AudioManager.init();
    if (AudioManager.ctx && AudioManager.ctx.state === 'suspended') AudioManager.ctx.resume();
    AudioManager.playMusic('title');
    if (this.soundHint) {
      this.soundHint.destroy();
      this.soundHint = null;
    }
  }

  newGame() {
    this.ensureAudio();
    if (GameState.hasSave() && this.hasProgress() && !this.confirmBox) {
      this.askOverwrite();
      return;
    }
    if (this.confirmBox) return;
    AudioManager.sfx('confirm');
    GameState.newGame();
    this.startWorld('City', { spawn: 'start' });
  }

  askOverwrite() {
    AudioManager.sfx('select');
    this.nav.destroy();
    const c = this.add.container(0, 0).setDepth(100);
    const dim = this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x120b1c, 0.75).setOrigin(0).setInteractive();
    const g = this.add.graphics();
    drawPanel(g, GAME_WIDTH / 2 - 260, 180, 520, 200, { border: 0xffe07a });
    const t1 = text(this, GAME_WIDTH / 2, 220, 'START OVER?', 24, '#ffe07a').setOrigin(0.5);
    const t2 = text(this, GAME_WIDTH / 2, 262, 'Your saved progress will be lost.', 8, '#fff4ea').setOrigin(0.5);
    c.add([dim, g, t1, t2]);
    const yes = makeButton(this, GAME_WIDTH / 2 - 120, 330, 'YES', () => {
      nav.destroy();
      c.destroy();
      GameState.deleteSave();
      AudioManager.sfx('confirm');
      GameState.newGame();
      this.startWorld('City', { spawn: 'start' });
    }, { width: 200 });
    const no = makeButton(this, GAME_WIDTH / 2 + 120, 330, 'NO', () => {
      AudioManager.sfx('select');
      nav.destroy();
      c.destroy();
      this.confirmBox = null;
      this.scene.restart();
    }, { width: 200 });
    c.add([yes, no]);
    const nav = menuNavigation(this, [no, yes]);
    this.confirmBox = c;
  }

  continueGame() {
    this.ensureAudio();
    if (!GameState.load()) return;
    AudioManager.sfx('confirm');
    const loc = GameState.state.location || { scene: 'City' };
    const data = loc.x != null ? { x: loc.x, y: loc.y, facing: loc.facing } : { spawn: loc.spawn || 'start' };
    this.startWorld(loc.scene || 'City', data);
  }

  startWorld(key, data) {
    this.nav.destroy();
    this.cameras.main.fadeOut(400, 18, 11, 28);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      AudioManager.stopMusic();
      this.scene.launch('UI');
      this.scene.start(key, data);
    });
  }
}
