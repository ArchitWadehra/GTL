import Phaser from 'phaser';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import MissionManager, { MISSIONS, MISSION_ORDER } from '../systems/MissionManager.js';
import { runCutscene } from '../systems/Cutscene.js';
import { MEMORIES } from '../data/memories.js';
import { MINIGAMES } from '../data/minigames.js';
import { LOCATIONS } from '../data/locations.js';
import { FINALE_VIDEO } from '../data/finale.js';
import { text, drawPanel } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// Developer menu (F2). Jump around the story and try every system
// without playing through. Only available in dev mode or with #dev.
export default class DevScene extends Phaser.Scene {
  constructor() {
    super('Dev');
  }

  init(data) {
    this.worldKey = data.world;
  }

  create() {
    this.world = this.scene.get(this.worldKey);
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.8).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, W / 2 - 300, 30, 600, H - 60, { border: 0x7cf2a5 });
    this.title = text(this, W / 2, 56, '', 16, '#7cf2a5').setOrigin(0.5);
    text(this, W / 2, H - 50, 'UP/DOWN choose   E select   ESC back', 8, '#9c86b8').setOrigin(0.5);
    this.rows = [];
    this.page('main');
    const kb = this.input.keyboard;
    kb.on('keydown-UP', () => this.move(-1));
    kb.on('keydown-W', () => this.move(-1));
    kb.on('keydown-DOWN', () => this.move(1));
    kb.on('keydown-S', () => this.move(1));
    ['keydown-E', 'keydown-ENTER', 'keydown-SPACE'].forEach((ev) => kb.on(ev, () => this.items[this.index].run()));
    kb.on('keydown-ESC', () => (this.current === 'main' ? this.close() : this.page('main')));
    kb.on('keydown-F2', () => this.close());
  }

  pages() {
    return {
      main: {
        title: 'DEVELOPER MENU',
        items: [
          { label: 'Jump to mission  >', run: () => this.page('missions') },
          { label: 'Visit location  >', run: () => this.page('places') },
          { label: 'Play a mini-game  >', run: () => this.page('games') },
          { label: 'Story moments demo (act card, memory, montage, letter, video)', run: () => this.storyDemo() },
          { label: 'Carry demo (laundry + hamper next to you)', run: () => this.carryDemo() },
          { label: 'Unlock all memories', run: () => this.unlockMemories() },
          { label: 'Reset save (new game)', run: () => this.resetSave() },
          { label: 'Close', run: () => this.close() },
        ],
      },
      missions: {
        title: 'JUMP TO MISSION',
        items: MISSION_ORDER.map((id) => {
          const m = MISSIONS[id];
          return { label: `${m.number} ${m.title}${m.status === 'ready' ? '' : '  (planned)'}`, run: () => this.jump(id) };
        }),
      },
      places: {
        title: 'VISIT LOCATION',
        items: [
          { label: 'Ocean Drive (City)', run: () => this.visit('City', 'start') },
          { label: 'Apartment', run: () => this.visit('Apartment', 'door') },
          { label: 'Petal Pushers', run: () => this.visit('FlowerShop', 'door') },
          ...Object.values(LOCATIONS).map((l) => ({ label: l.name, run: () => this.visit(l.key, 'door') })),
        ],
      },
      games: {
        title: 'MINI-GAMES',
        items: Object.entries(MINIGAMES).map(([id, d]) => ({ label: `${d.title}  (${id})`, run: () => this.minigame(id) })),
      },
    };
  }

  page(name) {
    this.current = name;
    const p = this.pages()[name];
    this.items = p.items;
    this.title.setText(p.title);
    this.rows.forEach((r) => r.destroy());
    this.rows = this.items.map((it, i) => text(this, W / 2 - 270, 96 + i * 28, it.label, 8, '#fff4ea'));
    this.index = 0;
    this.highlight();
  }

  move(d) {
    this.index = Phaser.Math.Wrap(this.index + d, 0, this.items.length);
    AudioManager.sfx('select');
    this.highlight();
  }

  highlight() {
    this.rows.forEach((r, i) => {
      r.setColor(i === this.index ? '#ffe07a' : '#fff4ea');
      r.setText(`${i === this.index ? '> ' : '  '}${this.items[i].label}`);
    });
  }

  // close the menu and hand control back to the world
  backToWorld(fn) {
    this.scene.resume(this.worldKey);
    this.scene.stop();
    if (fn) fn(this.world);
  }

  close() {
    AudioManager.sfx('select');
    this.backToWorld();
  }

  jump(id) {
    MissionManager.jumpTo(id);
    GameState.state.carrying = null;
    GameState.save();
    this.backToWorld((w) => w.goTo('City', 'start'));
  }

  visit(key, spawn) {
    this.backToWorld((w) => w.goTo(key, spawn));
  }

  minigame(id) {
    this.backToWorld((w) =>
      w.startMinigame(id, (won) => EventBus.emit('ui:toast', won ? 'MINI-GAME WON' : 'MINI-GAME CLOSED')),
    );
  }

  storyDemo() {
    this.backToWorld((w) =>
      runCutscene(w, [
        { actCard: 'act2' },
        { memory: 'mem_m001' },
        { montage: 'all' },
        { letter: 'anniversary' },
        { video: FINALE_VIDEO },
      ]),
    );
  }

  carryDemo() {
    this.backToWorld((w) => {
      const p = w.player;
      const stamp = Date.now();
      w.addCarryable({ id: `dev_laundry_${stamp}`, item: 'laundry', x: p.x + 26, y: p.y });
      w.addProp({ type: 'hamper', x: p.x - 30, y: p.y, collide: [14, 6] });
      w.addDropZone({
        x: p.x - 30,
        y: p.y + 4,
        accepts: 'laundry',
        label: 'Put laundry in the hamper',
        onDrop: () => EventBus.emit('ui:toast', 'LAUNDRY DELIVERED', 'item_laundry'),
      });
    });
  }

  unlockMemories() {
    MEMORIES.forEach((m) => GameState.unlockMemory(m.id));
    GameState.save();
    this.backToWorld(() => EventBus.emit('ui:toast', 'ALL MEMORIES UNLOCKED'));
  }

  resetSave() {
    GameState.newGame();
    this.backToWorld((w) => {
      EventBus.emit('mission:updated');
      w.goTo('City', 'start');
    });
  }
}
