import Phaser from 'phaser';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { MINIGAMES } from '../data/minigames.js';
import { drawPanel, text, makeButton, menuNavigation, fillNames } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';
import RhythmGame from './RhythmGame.js';
import QuizGame from './QuizGame.js';
import ClawGame from './ClawGame.js';
import AirHockeyGame from './AirHockeyGame.js';
import RacerGame from './RacerGame.js';
import CoopPuzzleGame from './CoopPuzzleGame.js';
import KeypadGame from './KeypadGame.js';
import SignalGame from './SignalGame.js';

const TYPES = {
  rhythm: RhythmGame,
  quiz: QuizGame,
  claw: ClawGame,
  airhockey: AirHockeyGame,
  racer: RacerGame,
  coop: CoopPuzzleGame,
  keypad: KeypadGame,
  signals: SignalGame,
};

// Runs any mini-game from data/minigames.js on top of the paused world:
//   intro card -> play -> result (retry / continue)
export default class MinigameScene extends Phaser.Scene {
  constructor() {
    super('Minigame');
  }

  init(data) {
    this.id = data.id;
    this.def = MINIGAMES[data.id];
    this.onDone = data.onDone || null;
    // this scene object is reused for every mini-game, so reset its state
    this.closing = false;
    this.result = null;
    this.nav = null;
    this.game_ = null;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.94).setOrigin(0);
    this.add.tileSprite(0, 0, W, H, 'scanlines').setOrigin(0).setAlpha(0.35).setDepth(500);
    if (!this.def) {
      console.warn('Unknown mini-game', this.id);
      this.finishScene(false);
      return;
    }
    this.layer = null;
    this.game_ = null;
    this.input.keyboard.on('keydown-ESC', () => {
      if (this.game_ && this.game_.running) this.end(false, { quit: true });
    });
    this.showIntro();
  }

  clearLayer() {
    if (this.layer) this.layer.destroy();
    this.layer = this.add.container(0, 0).setDepth(400);
    return this.layer;
  }

  showIntro() {
    const L = this.clearLayer();
    const d = this.def;
    const g = this.add.graphics();
    drawPanel(g, W / 2 - 300, 120, 600, 290, { border: 0x5ce1e6 });
    const title = text(this, W / 2, 170, fillNames(d.title), 32, '#ffe07a').setOrigin(0.5).setStroke('#ff3d8b', 8);
    const sub = text(this, W / 2, 214, fillNames(d.subtitle || ''), 8, '#c8b4f0').setOrigin(0.5);
    const how = text(this, W / 2, 262, TYPES[d.type].howTo(d), 8, '#fff4ea', { align: 'center', lineSpacing: 10 }).setOrigin(0.5, 0);
    const go = text(this, W / 2, 378, '[E] START      [ESC] LATER', 8, '#7cf2a5').setOrigin(0.5);
    this.tweens.add({ targets: go, alpha: 0.4, duration: 500, yoyo: true, repeat: -1 });
    L.add([g, title, sub, how, go]);
    const kb = this.input.keyboard;
    const start = () => {
      kb.off('keydown-E', start);
      kb.off('keydown-SPACE', start);
      kb.off('keydown-ENTER', start);
      kb.off('keydown-ESC', later);
      AudioManager.sfx('confirm');
      this.play();
    };
    const later = () => {
      kb.off('keydown-E', start);
      kb.off('keydown-SPACE', start);
      kb.off('keydown-ENTER', start);
      kb.off('keydown-ESC', later);
      this.finishScene(false);
    };
    kb.on('keydown-E', start);
    kb.on('keydown-SPACE', start);
    kb.on('keydown-ENTER', start);
    kb.once('keydown-ESC', later);
  }

  play() {
    this.clearLayer();
    const Type = TYPES[this.def.type];
    this.game_ = new Type(this, this.def, (won, stats) => this.end(won, stats));
    this.game_.start();
  }

  end(won, stats = {}) {
    if (!this.game_ || !this.game_.running) return;
    this.game_.stop();
    this.result = { won, stats };
    if (stats.quit) {
      this.finishScene(false);
      return;
    }
    AudioManager.sfx(won ? 'fanfare' : 'locked');
    const L = this.clearLayer();
    L.add(this.add.rectangle(0, 0, W, H, 0x120b1c, 0.6).setOrigin(0));
    const g = this.add.graphics();
    drawPanel(g, W / 2 - 260, 140, 520, 260, { border: won ? 0x7cf2a5 : 0xff7eb6 });
    const head = text(this, W / 2, 190, stats.headline || (won ? 'NAILED IT!' : 'SO CLOSE...'), 32, won ? '#7cf2a5' : '#ff7eb6').setOrigin(0.5);
    head.setStroke('#1a1020', 8);
    const line = text(this, W / 2, 240, stats.summary || '', 8, '#fff4ea', { align: 'center', lineSpacing: 10 }).setOrigin(0.5, 0);
    L.add([g, head, line]);
    const buttons = [];
    if (!won) buttons.push(makeButton(this, W / 2 - 120, 350, 'RETRY', () => this.retry(), { width: 200 }));
    buttons.push(makeButton(this, won ? W / 2 : W / 2 + 120, 350, won ? 'CONTINUE' : 'LATER', () => this.finishScene(won), { width: 200 }));
    L.add(buttons);
    this.nav = menuNavigation(this, buttons);
  }

  retry() {
    if (this.nav) this.nav.destroy();
    this.nav = null;
    AudioManager.sfx('confirm');
    this.play();
  }

  finishScene(won) {
    if (this.closing) return;
    this.closing = true;
    if (this.nav) this.nav.destroy();
    if (this.game_) this.game_.stop();
    const stats = this.result ? this.result.stats : {};
    if (won) EventBus.emit('minigame:complete', this.id, { ...stats, tag: this.def.tag });
    const cb = this.onDone;
    this.scene.stop();
    if (cb) cb(won, stats);
  }
}
