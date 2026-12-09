import Phaser from 'phaser';
import InteriorScene from './InteriorScene.js';
import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import EventBus from '../systems/EventBus.js';
import { runCutscene } from '../systems/Cutscene.js';
import { paintGround } from '../art/tiles.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH as W } from '../config.js';

// The beach at night (Mission 004). Sand, sea, stars, a blanket, Ishi.
// At the end of the playlist the night sky fades away into a sunrise.
const MAP = {
  width: 320,
  height: 208,
  grid: [
    'XXXXXXXXXXXXXXXXXXXX',
    'XXXXXXXXXXXXXXXXXXXX',
    'XXXXXXXXXXXXXXXXXXXX',
    'XXXXXXXXXXXXXXXXXXXX',
    'WWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWWWWWWW',
    'WWWWWWWWWWWWWWWWWWWW',
    'YYYYYYYYYYYYYYYYYYYY',
    'YYYYYYYYYYYYYYYYYYYY',
    'YYYYYYYYYYYYYYYYYYYY',
    'YYYYYYYYYYYYYYYYYYYY',
    'YYYYYYYYYYYYYYYYYYYY',
    'YYYYYYYYYYYYYYYYYYYY',
  ],
  wallBottom: 124,
  spawns: {
    arrive: { x: 140, y: 170, facing: 'right' },
    door: { x: 160, y: 190, facing: 'up' },
  },
  exit: { x: 120, y: 200, w: 80, h: 8, target: 'City', spawn: 'from_beach' },
  props: [
    { type: 'beach_blanket', x: 160, y: 180, floor: true },
    { type: 'boombox', x: 126, y: 160, collide: [18, 6] },
    { type: 'bonfire', x: 222, y: 168, collide: [18, 8] },
    { type: 'light_pole', x: 104, y: 150 },
    { type: 'light_pole', x: 216, y: 146 },
    { type: 'palm', x: 26, y: 206, collide: [10, 6] },
    { type: 'palm', x: 296, y: 204, collide: [10, 6] },
    { type: 'sandcastle', x: 60, y: 160 },
  ],
  inspect: [
    { x: 60, y: 166, label: 'Admire the sandcastle', talk: [{ speaker: 'thought', text: 'Someone built a castle today. Tonight it is ours.' }] },
  ],
};

export default class BeachNightScene extends InteriorScene {
  constructor() {
    super('BeachNight', { music: 'title', locationName: 'The Beach, 1 AM' });
    this.ambienceAlpha = 0;
  }

  buildWorld() {
    if (!this.textures.exists('ground_beachnight')) paintGround(this, 'ground_beachnight', MAP.grid, { seed: 9, horizon: 64, sunX: 160 });
    this.buildInterior(MAP, 'ground_beachnight');
    // sea above, sand below: water down to y 118, wet sand, and foam rolling in
    this.water = this.add.tileSprite(0, 64, 320, 54, 'water').setOrigin(0).setDepth(-90);
    this.add.rectangle(0, 118, 320, 7, 0xd9b87e, 0.85).setOrigin(0).setDepth(-89);
    this.foam = this.add.rectangle(0, 116, 320, 3, 0xffffff, 0.6).setOrigin(0).setDepth(-88);
    this.tweens.add({ targets: this.foam, y: 120, alpha: 0.25, duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    const done = MissionManager.isCompleted('m004');
    this.nightSky = this.add.image(0, 0, 'night_sky').setOrigin(0).setDepth(-80).setVisible(!done);
    this.night = this.add.rectangle(0, 0, 320, 208, 0x0c0a2a, done ? 0 : 0.42).setOrigin(0).setDepth(3000);

    // warm lights
    this.addGlow(104, 122, 0xffe07a, 0.7, 0.6, true);
    this.addGlow(216, 118, 0xffe07a, 0.7, 0.6, true);
    this.addGlow(222, 156, 0xff7a3d, 1.6, 0.55, true);
    this.addGlow(250, 20, 0xfff4d6, 0.8, 0.25);

    this.gf = this.addNPC({ id: 'girlfriend', x: 174, y: 172, facing: 'left' });
    this.addInteractable({
      x: () => this.gf.x,
      y: () => this.gf.y - 4,
      promptY: () => this.gf.y - 46,
      label: () => `Talk to ${this.gf.name}`,
      action: () => this.talkGirlfriend(),
    });
  }

  create() {
    super.create();
    if (MissionManager.isObjective('listen') && !GameState.getFlag('m4_arrived')) {
      GameState.setFlag('m4_arrived', true);
      this.time.delayedCall(900, () => this.say('m004_beach_arrive'));
    }
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.water) this.water.tilePositionX += delta * 0.004;
  }

  talkGirlfriend() {
    if (this.runTalkHook('girlfriend')) return;
    if (MissionManager.isObjective('listen')) {
      this.talkTo(this.gf, 'm004_player_intro', {
        onEnd: () =>
          this.openPopup('SongPlayer', {
            order: GameState.getFlag('m4_order'),
            onDone: () => this.sunrise(),
          }),
      });
      return;
    }
    this.talkTo(this.gf, [{ speaker: 'girlfriend', mood: 'love', text: 'Same beach, same blanket, next year. Promise?' }]);
  }

  // the night sky melts into morning
  sunrise() {
    const steps = [
      {
        call: (sc, done) => {
          sc.tweens.add({ targets: sc.nightSky, alpha: 0, duration: 4000 });
          sc.tweens.add({ targets: sc.night, alpha: 0, duration: 4000 });
          const ui = sc.ui;
          const clock = text(ui, W / 2, 200, '7:00 AM', 32, '#ffe07a').setOrigin(0.5).setStroke('#ff3d8b', 8).setAlpha(0).setDepth(60);
          ui.tweens.add({ targets: clock, alpha: 1, duration: 1200, delay: 2000, hold: 2200, yoyo: true, onComplete: () => clock.destroy() });
          sc.time.delayedCall(5600, done);
        },
      },
      { say: 'm004_sunrise' },
    ];
    runCutscene(this, steps, () => EventBus.emit('story:event', 'playlist_heard'));
  }
}
