import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import EventBus from '../systems/EventBus.js';
import { TRIPS, TRIP_ORDER } from '../data/trips.js';
import { tripProgress } from './TripScene.js';
import { text, drawPanel } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// Pop-up: where should the taxi go? Five trips + home (Ocean Drive).
export default class TaxiScene extends Phaser.Scene {
  constructor() {
    super('Taxi');
  }

  init(data) {
    this.world = data.world;
    this.cursor = 0;
    this.leaving = false;
  }

  create() {
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.82).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, 40, 24, W - 80, H - 48, { border: 0xffd23f });
    this.add.image(92, 58, 'taxi_parked').setScale(2);
    text(this, 140, 44, 'WHERE TO?', 20, '#ffd23f').setStroke('#1a1020', 6);
    text(this, 140, 76, 'Pick a place. Find everything. Fill the scrapbook.', 8, '#c8b4f0');

    const home = this.world === 'City' ? [] : [{ id: 'home', name: 'Ocean Drive', tagline: 'Home' }];
    this.items = [...TRIP_ORDER.map((id) => ({ id, name: TRIPS[id].name, tagline: TRIPS[id].tagline })), ...home].filter(
      (it) => `Trip_${it.id}` !== this.world,
    );
    this.cards = this.items.map((it, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 72 + col * 278;
      const y = 104 + row * 180;
      const cg = this.add.graphics();
      const thumb = it.id === 'home' ? null : this.add.image(x + 127, y + 48, `bg_${it.id}`).setDisplaySize(238, 48);
      const name = text(this, x + 16, y + 84, it.name.toUpperCase(), 12, '#fff4ea');
      const tag = text(this, x + 16, y + 104, it.tagline, 8, '#9c86b8');
      let status = '';
      if (it.id !== 'home') {
        const p = tripProgress(it.id);
        status = p.done ? 'COMPLETE!' : `${p.found}/${p.total} FOUND   PHOTO ${p.photo ? 'YES' : 'NO'}`;
      }
      const st = text(this, x + 16, y + 132, status, 8, status === 'COMPLETE!' ? '#7cf2a5' : '#ffe07a');
      const zone = this.add.zone(x, y, 254, 160).setOrigin(0).setInteractive({ useHandCursor: true });
      zone.on('pointerover', () => this.move(i));
      zone.on('pointerdown', () => {
        this.move(i);
        this.go();
      });
      if (it.id === 'home') {
        this.add.image(x + 127, y + 46, 'bld_apartment').setScale(0.35);
      }
      return { it, x, y, cg, thumb, name, tag, st };
    });
    text(this, 72, H - 46, 'ARROWS choose   E go   ESC stay here', 8, '#9c86b8');

    const kb = this.input.keyboard;
    const mv = (d) => () => this.move(Phaser.Math.Wrap(this.cursor + d, 0, this.cards.length));
    ['LEFT', 'A'].forEach((k) => kb.on(`keydown-${k}`, mv(-1)));
    ['RIGHT', 'D'].forEach((k) => kb.on(`keydown-${k}`, mv(1)));
    ['UP', 'W'].forEach((k) => kb.on(`keydown-${k}`, mv(-3)));
    ['DOWN', 'S'].forEach((k) => kb.on(`keydown-${k}`, mv(3)));
    ['keydown-E', 'keydown-ENTER', 'keydown-SPACE'].forEach((ev) => kb.on(ev, () => this.go()));
    kb.on('keydown-ESC', () => this.close());
    this.redraw();
    EventBus.emit('story:event', 'taxi_open');
  }

  move(i) {
    if (i !== this.cursor) AudioManager.sfx('select');
    this.cursor = i;
    this.redraw();
  }

  redraw() {
    this.cards.forEach((c, i) => {
      const cur = i === this.cursor;
      c.cg.clear();
      drawPanel(c.cg, c.x, c.y, 254, 160, { fill: cur ? 0x5a2370 : 0x1b1030, border: cur ? 0xffe07a : 0x4a3a60, inner: null, shadow: false });
    });
  }

  close() {
    if (this.leaving) return;
    AudioManager.sfx('select');
    this.scene.resume(this.world);
    this.scene.stop();
  }

  go() {
    if (this.leaving) return;
    this.leaving = true;
    const it = this.items[this.cursor];
    AudioManager.sfx('confirm');
    // a little taxi zooms across the screen
    const car = this.add.image(-60, H / 2, 'taxi_parked').setScale(4);
    const label = text(this, W / 2, H / 2 - 70, it.id === 'home' ? 'BACK HOME...' : `TO ${it.name.toUpperCase()}!`, 20, '#ffd23f')
      .setOrigin(0.5)
      .setStroke('#1a1020', 6);
    this.tweens.add({ targets: label, scale: { from: 0.6, to: 1 }, duration: 300, ease: 'Back.out' });
    this.tweens.add({
      targets: car,
      x: W + 80,
      duration: 1100,
      ease: 'Quad.in',
      onComplete: () => {
        const world = this.scene.get(this.world);
        this.scene.resume(this.world);
        this.scene.stop();
        if (it.id === 'home') world.goTo('City', 'from_taxi');
        else world.goTo(`Trip_${it.id}`, 'arrive');
      },
    });
  }
}
