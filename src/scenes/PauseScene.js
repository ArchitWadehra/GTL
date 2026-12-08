import Phaser from 'phaser';
import GameState from '../systems/GameState.js';
import AudioManager from '../systems/AudioManager.js';
import { makeButton, menuNavigation, text, drawPanel } from '../ui/widgets.js';
import { GAME_WIDTH, GAME_HEIGHT } from '../config.js';

export default class PauseScene extends Phaser.Scene {
  constructor() {
    super('Pause');
  }

  init(data) {
    this.world = data.world;
  }

  create() {
    const cx = GAME_WIDTH / 2;
    this.add.rectangle(0, 0, GAME_WIDTH, GAME_HEIGHT, 0x120b1c, 0.7).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, cx - 200, 70, 400, 420, { border: 0x5ce1e6 });
    text(this, cx, 110, 'PAUSED', 32, '#ffe07a').setOrigin(0.5).setStroke('#ff3d8b', 8);
    text(this, cx, 148, 'Take a breath, champ.', 8, '#c8b4f0').setOrigin(0.5);

    const resume = makeButton(this, cx, 200, 'RESUME', () => this.resume());
    const items = makeButton(this, cx, 256, 'ITEMS', () => this.openItems());
    const story = makeButton(this, cx, 312, 'STORY', () => this.openStory());
    this.soundBtn = makeButton(this, cx, 368, this.soundLabel(), () => {
      AudioManager.toggleMute();
      this.soundBtn.label.setText(this.soundLabel());
    });
    const quit = makeButton(this, cx, 424, 'SAVE & QUIT', () => this.quit());
    this.nav = menuNavigation(this, [resume, items, story, this.soundBtn, quit], { onMove: () => AudioManager.sfx('select') });

    this.input.keyboard.on('keydown-ESC', () => this.resume());
    this.input.keyboard.on('keydown-P', () => this.resume());
    text(this, cx, GAME_HEIGHT - 28, 'Your progress saves automatically.', 8, '#9c86b8').setOrigin(0.5);
  }

  soundLabel() {
    return `SOUND: ${GameState.settings.muted ? 'OFF' : 'ON'}`;
  }

  resume() {
    AudioManager.sfx('select');
    this.scene.resume(this.world);
    this.scene.stop();
  }

  openItems() {
    this.scene.launch('Inventory', { world: this.world, from: 'Pause' });
    this.scene.bringToTop('Inventory');
    this.scene.pause();
  }

  openStory() {
    this.scene.launch('Journal', { world: this.world, from: 'Pause' });
    this.scene.bringToTop('Journal');
    this.scene.pause();
  }

  quit() {
    GameState.save();
    AudioManager.stopMusic();
    this.scene.stop(this.world);
    this.scene.stop('UI');
    this.scene.start('Title');
  }
}
