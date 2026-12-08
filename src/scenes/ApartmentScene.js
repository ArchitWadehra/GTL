import Phaser from 'phaser';
import InteriorScene from './InteriorScene.js';
import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { DIALOGUE } from '../data/dialogue.js';
import { ITEMS } from '../data/items.js';
import { APARTMENT } from '../data/maps/apartment.js';
import { describeMix } from '../art/bouquet.js';

export default class ApartmentScene extends InteriorScene {
  constructor() {
    super('Apartment', { music: 'home', locationName: 'Home Sweet Home' });
    this.ambienceAlpha = 0.14;
  }

  buildWorld() {
    this.buildInterior(APARTMENT, 'ground_apartment');
    const g = APARTMENT.girlfriend;
    this.gf = this.addNPC({ id: 'girlfriend', x: g.x, y: g.y, facing: g.facing });
    this.addInteractable({
      x: () => this.gf.x,
      y: () => this.gf.y - 4,
      promptY: () => this.gf.y - 46,
      label: () => `Talk to ${this.gf.name}`,
      action: () => this.talkGirlfriend(),
    });
    // warm lamps
    this.addGlow(62, 46, 0xffd98a, 1.2, 0.4);
    this.addGlow(88, 30, 0xff9e6b, 1.4, 0.25);
    this.addGlow(140, 50, 0xff7eb6, 1.0, 0.2, true); // TV glow
    this.decorate();
    this.updateMood();
  }

  // After the mission, the gift shows up in the apartment.
  decorate() {
    if (this.giftSprite) this.giftSprite.destroy();
    const done = MissionManager.isCompleted('m001');
    if (!done) return;
    const type = GameState.getFlag('bouquet') || 'peonies';
    if (!ITEMS[`bouquet_${type}`]) return;
    if (type === 'cactus') {
      this.giftSprite = this.add.image(245, 32, 'kevin').setOrigin(0.5, 1).setDepth(61);
      this.addInteractable({ x: 245, y: 70, label: 'Look at Kevin', action: () => this.say('apt_kevin') });
    } else {
      this.giftSprite = this.add.image(254, 104, ITEMS[`bouquet_${type}`].icon).setOrigin(0.5, 1).setDepth(123);
    }
  }

  // Ishi reacts to exactly what went into the custom bouquet
  customBouquetLines() {
    const mix = GameState.getFlag('customBouquet') || {};
    const n = Object.values(mix).reduce((a, b) => a + b, 0);
    const lines = [
      { speaker: 'girlfriend', mood: 'neutral', text: "Wait. This isn't one of the shop ones..." },
      { speaker: 'jash', mood: 'smug', text: 'I built it. Flower by flower.' },
      { speaker: 'girlfriend', mood: 'happy', text: `${describeMix(mix)}... You picked every single one?` },
    ];
    if (mix.babysbreath) lines.push({ speaker: 'girlfriend', mood: 'love', text: "Baby's breath. Of course you remembered the tiny ones." });
    if (n === 10) lines.push({ speaker: 'jash', mood: 'nervous', text: 'The limit was ten. I would have picked more.' });
    else if (n <= 2) lines.push({ speaker: 'jash', mood: 'nervous', text: 'Minimalist. It is a whole aesthetic.' });
    lines.push({ speaker: 'girlfriend', mood: 'love', text: "Okay. I officially can't be mad at you anymore.", happy: 100 });
    return lines;
  }

  updateMood() {
    if (this.moodOverride) return this.gf.setEmote(this.moodOverride);
    if (MissionManager.isCompleted('m001')) this.gf.setEmote('emote_heart');
    else if (GameState.hasItemTag('bouquet')) this.gf.setEmote('emote_exclaim');
    else this.gf.setEmote('emote_angry');
  }

  talkGirlfriend() {
    const gf = this.gf;
    if (this.runTalkHook('girlfriend')) return; // a mission script handled it
    if (MissionManager.isObjective('give_bouquet') && GameState.hasItemTag('bouquet')) {
      const type = GameState.getFlag('bouquet') || 'peonies';
      gf.setEmote(null);
      const give = type === 'custom' ? this.customBouquetLines() : [`gf_give_${type}`];
      this.talkTo(gf, ['gf_has_bouquet_intro', ...give, 'gf_why_upset'], {
        onEvent: (ev) => {
          if (ev === 'reward:coupon') {
            GameState.addItem('kiss_coupon');
            EventBus.emit('ui:toast', 'GOT: KISS COUPON', 'item_coupon');
          }
        },
        onEnd: () => {
          GameState.removeItemsWithTag('bouquet');
          this.heartBurst();
          EventBus.emit('npc:talk', 'girlfriend_bouquet');
        },
      });
      return;
    }
    if (MissionManager.isCompleted('m001')) {
      const pool = DIALOGUE.gf_after_random;
      this.talkTo(gf, pool[Phaser.Math.Between(0, pool.length - 1)]);
      return;
    }
    if (!GameState.getFlag('gfMetFirst')) {
      GameState.setFlag('gfMetFirst', true);
      this.talkTo(gf, 'gf_waiting_first');
      return;
    }
    const pool = DIALOGUE.gf_waiting_random;
    const i = (GameState.getFlag('gfNag') || 0) % pool.length;
    GameState.setFlag('gfNag', i + 1);
    this.talkTo(gf, pool[i]);
  }

  heartBurst() {
    AudioManager.sfx('heart');
    for (let i = 0; i < 14; i++) {
      const h = this.add.image(this.gf.x, this.gf.y - 20, 'heart').setDepth(7000);
      this.tweens.add({
        targets: h,
        x: this.gf.x + Phaser.Math.Between(-30, 30),
        y: this.gf.y - Phaser.Math.Between(30, 60),
        alpha: 0,
        duration: Phaser.Math.Between(700, 1300),
        delay: i * 40,
        ease: 'Quad.out',
        onComplete: () => h.destroy(),
      });
    }
  }

  onMissionCompleteClosed() {
    this.decorate();
    this.updateMood();
  }
}
