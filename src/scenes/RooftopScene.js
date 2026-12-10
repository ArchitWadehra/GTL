import Phaser from 'phaser';
import InteriorScene from './InteriorScene.js';
import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { runCutscene } from '../systems/Cutscene.js';
import { paintGround } from '../art/tiles.js';
import { FINALE_VIDEO, FINALE_WATCH, THE_END } from '../data/finale.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';
import { FRIENDS, PARTY_PROPS, startFireworks } from './rooftopParty.js';

// The Skyline Bar: the rooftop of Social Cafe. Where the game ends.
const MAP = {
  width: 320,
  height: 208,
  grid: [
    '....................',
    '....................',
    '....................',
    '....................',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
    'wwwwwwwwwwwwwwwwwwww',
  ],
  wallBottom: 78,
  spawns: { stairs: { x: 290, y: 184, facing: 'up' } },
  exit: { x: 270, y: 200, w: 40, h: 8, target: 'SocialCafe', spawn: 'from_roof' },
  props: [
    { type: 'rail', x: 32, y: 82, collide: [64, 4] },
    { type: 'rail', x: 96, y: 82, collide: [64, 4] },
    { type: 'rail', x: 160, y: 82, collide: [64, 4] },
    { type: 'rail', x: 224, y: 82, collide: [64, 4] },
    { type: 'rail', x: 288, y: 82, collide: [64, 4] },
    { type: 'skyline_bar', x: 56, y: 150, collide: [80, 12] },
    { type: 'sign_skyline', x: 56, y: 116 },
    { type: 'table_for_two', x: 160, y: 150, collide: [26, 8] },
    { type: 'lounge_sofa', x: 240, y: 152, collide: [52, 10] },
    { type: 'light_pole', x: 12, y: 112 },
    { type: 'light_pole', x: 308, y: 112 },
    { type: 'light_pole', x: 120, y: 200 },
    { type: 'potted_palm', x: 110, y: 112, collide: [10, 6] },
    { type: 'potted_palm', x: 300, y: 152, collide: [10, 6] },
    { type: 'plant_big', x: 20, y: 200, collide: [12, 8] },
  ],
  inspect: [],
};

export default class RooftopScene extends InteriorScene {
  constructor() {
    super('Rooftop', { music: 'title', locationName: 'The Skyline Bar' });
    this.ambienceAlpha = 0;
  }

  buildWorld() {
    if (!this.textures.exists('ground_rooftop')) paintGround(this, 'ground_rooftop', MAP.grid, { seed: 12 });
    this.buildInterior(MAP, 'ground_rooftop');
    this.add.image(0, 0, 'bg_skyline').setOrigin(0).setDepth(-80);
    this.add.rectangle(0, 64, 320, 144, 0x0c0a2a, 0.3).setOrigin(0).setDepth(3000);
    // fairy lights + candle + neon
    [12, 308, 120].forEach((x, i) => this.addGlow(x, i === 2 ? 172 : 84, 0xffe07a, 0.7, 0.6, true));
    this.addGlow(160, 128, 0xffb347, 0.7, 0.6, true);
    this.addGlow(56, 108, 0xff3d8b, 1.4, 0.35);
    // string lights across the rooftop
    for (let x = 16; x < 308; x += 12) {
      const y = 92 + Math.round(Math.sin(((x - 12) / 296) * Math.PI) * 10);
      const b = this.add.circle(x, y, 1.2, x % 24 ? 0xffe07a : 0xff7eb6).setDepth(2900);
      this.tweens.add({ targets: b, alpha: 0.5, duration: 600 + (x % 5) * 140, yoyo: true, repeat: -1 });
    }

    // Ishi, in the black dress, looking at the city
    this.gf = this.addNPC({ id: 'ishi_rooftop', x: 200, y: 100, facing: 'up' });
    this.addInteractable({
      x: () => this.gf.x,
      y: () => this.gf.y - 4,
      promptY: () => this.gf.y - 46,
      label: () => `Talk to ${this.gf.name}`,
      action: () => this.talkIshi(),
    });

    // after the finale, the friends are here (and the fireworks never stop)
    if (GameState.getFlag('finale_seen')) {
      this.addParty(false);
      startFireworks(this, 1600);
    }
  }

  // The rooftop party. fadeIn = they appear one by one (end of the finale)
  addParty(fadeIn) {
    if (this.party) return;
    this.party = [];
    PARTY_PROPS.forEach((p) => {
      const img = this.addProp(p);
      this.party.push(img);
    });
    FRIENDS.forEach((f, i) => {
      const npc = this.addNPC({ id: f.id, x: f.x, y: f.y, facing: f.facing });
      this.people[f.id] = npc;
      this.party.push(npc);
      this.addInteractable({
        x: () => npc.x,
        y: () => npc.y - 4,
        promptY: () => npc.y - 40,
        priority: 2,
        label: `Talk to ${npc.name}`,
        action: () => this.talkTo(npc, `friend_${f.id}`, { onEnd: () => npc.face(f.facing) }),
      });
      if (f.jump) this.tweens.add({ targets: npc, y: npc.y - 7, duration: 260, yoyo: true, repeat: -1, repeatDelay: 220, ease: 'Quad.out' });
      if (f.clap) this.tweens.add({ targets: npc, scaleX: npc.scaleX * 0.92, duration: 120, yoyo: true, repeat: -1, repeatDelay: 380 + i * 30 });
      if (f.glass) {
        const glass = this.add.image(npc.x + 7, npc.y - 14, 'champagne').setDepth(npc.y + 1);
        this.party.push(glass);
        this.tweens.add({ targets: glass, y: glass.y - 4, angle: -15, duration: 700, yoyo: true, repeat: -1, repeatDelay: 900, ease: 'Sine.inOut' });
      }
      if (fadeIn) {
        npc.setAlpha(0);
        this.tweens.add({ targets: npc, alpha: 1, duration: 500, delay: 200 + i * 160 });
      }
    });
    if (fadeIn) this.party.filter((o) => !FRIENDS.some((f) => f.id === o.id)).forEach((o) => {
      o.setAlpha(0);
      this.tweens.add({ targets: o, alpha: 1, duration: 500 });
    });
  }

  talkIshi() {
    if (MissionManager.isObjective('meet')) return this.finale();
    this.talkTo(this.gf, 'rooftop_after', {
      onEnd: () => {
        if (!GameState.getFlag('roll_credits')) return;
        GameState.setFlag('roll_credits', false);
        this.rollCredits();
      },
    });
  }

  // "End the game": fade out and roll the credits (the save stays at the party)
  rollCredits() {
    this.transitioning = true;
    GameState.save();
    this.cameras.main.fadeOut(1200, 0, 0, 0);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      AudioManager.stopMusic();
      this.scene.stop('UI');
      this.scene.start('Credits');
    });
  }

  onMissionCompleteClosed() {
    if (GameState.getFlag('finale_seen')) EventBus.emit('ui:toast', 'TALK TO ISHI WHEN YOU ARE READY TO END THE GAME', 'heart');
  }

  finale() {
    const gf = this.gf;
    const p = this.player;
    const watch = FINALE_WATCH.flatMap((w) => (w === 'video' ? [{ video: FINALE_VIDEO }] : w === 'letter' ? [{ letter: 'anniversary' }] : []));
    const standTogether = (sc, done) => {
      p.body.enable = false;
      p.setPosition(gf.x - 18, gf.y);
      p.face('right');
      gf.face('left');
      sc.cameras.main.stopFollow();
      sc.cameras.main.pan(gf.x - 9, 110, 900, 'Sine.easeInOut');
      sc.time.delayedCall(950, done);
    };
    const lookAtCity = (sc, done) => {
      p.face('up');
      gf.face('up');
      done();
    };
    const theEnd = (sc, done) => this.theEnd(done);
    const steps = [
      { fadeOut: 500 },
      { call: standTogether },
      { fadeIn: 500 },
      { say: 'm010_meet' },
      { call: lookAtCity },
      { montage: 'unlocked' },
      { call: (sc, done) => { p.face('right'); gf.face('left'); done(); } },
      { say: 'm010_watch' },
      ...watch,
      { say: 'm010_end' },
      // a kiss on the cheek
      {
        call: (sc, done) => {
          sc.tweens.add({ targets: p, x: gf.x - 11, duration: 400, ease: 'Sine.inOut' });
          sc.time.delayedCall(450, () => {
            AudioManager.sfx('kiss');
            const e = sc.add.image(gf.x, gf.y - 34, 'emote_heart').setDepth(7000);
            sc.tweens.add({ targets: e, y: e.y - 6, alpha: 0, delay: 900, duration: 600, onComplete: () => e.destroy() });
            this.hearts();
            sc.time.delayedCall(600, done);
          });
        },
      },
      { say: 'm010_kiss' },
      // fireworks over the city
      {
        call: (sc, done) => {
          p.face('up');
          gf.face('up');
          sc.cameras.main.pan(gf.x - 9, 70, 1200, 'Sine.easeInOut');
          this.fireworks = startFireworks(sc, 700);
          sc.time.delayedCall(3600, done);
        },
      },
      { say: 'm010_fireworks' },
      { call: theEnd },
      // then the party
      {
        call: (sc, done) => {
          if (this.fireworks) this.fireworks.delay = 1600;
          sc.cameras.main.pan(160, 130, 900, 'Sine.easeInOut');
          p.face('down');
          gf.face('down');
          this.addParty(true);
          sc.time.delayedCall(2200, done);
        },
      },
      { say: 'm010_party' },
      { call: (sc, done) => { p.x = gf.x - 18; p.body.enable = true; sc.cameras.main.startFollow(p, true, 0.12, 0.12); done(); } },
    ];
    runCutscene(this, steps, () => {
      GameState.setFlag('finale_seen', true);
      EventBus.emit('npc:talk', 'ishi_finale');
    });
  }

  hearts() {
    AudioManager.sfx('heart');
    for (let i = 0; i < 24; i++) {
      const h = this.add.image(this.gf.x - 9, this.gf.y - 24, 'heart').setDepth(7000);
      this.tweens.add({
        targets: h,
        x: this.gf.x - 9 + Phaser.Math.Between(-60, 60),
        y: this.gf.y - Phaser.Math.Between(40, 90),
        alpha: 0,
        duration: Phaser.Math.Between(900, 1600),
        delay: i * 50,
        onComplete: () => h.destroy(),
      });
    }
  }

  // the last screen
  theEnd(done) {
    const ui = this.ui;
    const layer = ui.add.container(0, 0).setDepth(200);
    const bg = ui.add.rectangle(0, 0, W, H, 0x120b1c, 0).setOrigin(0);
    const t1 = text(ui, W / 2, H / 2 - 30, THE_END.title, 32, '#ffe07a').setOrigin(0.5).setStroke('#ff3d8b', 8).setAlpha(0);
    const t2 = text(ui, W / 2, H / 2 + 30, THE_END.subtitle, 12, '#c8b4f0').setOrigin(0.5).setAlpha(0);
    const t3 = text(ui, W / 2, H - 40, '[E] continue', 8, '#9c86b8').setOrigin(0.5).setAlpha(0);
    layer.add([bg, t1, t2, t3]);
    ui.tweens.add({ targets: bg, fillAlpha: 0.9, duration: 1200 });
    ui.tweens.add({ targets: t1, alpha: 1, duration: 1200, delay: 800 });
    ui.tweens.add({ targets: t2, alpha: 1, duration: 1200, delay: 1800 });
    ui.tweens.add({ targets: t3, alpha: 1, duration: 600, delay: 3200 });
    const kb = ui.input.keyboard;
    ui.time.delayedCall(3200, () => {
      const close = () => {
        kb.off('keydown-E', close);
        kb.off('keydown-ENTER', close);
        kb.off('keydown-SPACE', close);
        ui.tweens.add({ targets: layer, alpha: 0, duration: 600, onComplete: () => { layer.destroy(); done(); } });
      };
      kb.on('keydown-E', close);
      kb.on('keydown-ENTER', close);
      kb.on('keydown-SPACE', close);
    });
  }
}
