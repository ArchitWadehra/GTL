import Phaser from 'phaser';
import InteriorScene from './InteriorScene.js';
import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import EventBus from '../systems/EventBus.js';
import AudioManager from '../systems/AudioManager.js';
import { paintGround } from '../art/tiles.js';
import { TRIPS, stickerId, photoId } from '../data/trips.js';
import { TRIP_MAPS } from '../data/maps/trips.js';

// Progress in one trip place: how many souvenirs + the photo
export function tripProgress(id) {
  const t = TRIPS[id];
  const found = t.finds.filter((f) => GameState.hasSticker(stickerId(id, f.id))).length;
  const photo = GameState.hasMemory(photoId(id));
  return { found, total: t.finds.length, photo, done: found === t.finds.length && photo };
}

// One place you can travel to by taxi (Mission 007). Built from
// data/trips.js (story, souvenirs) and data/maps/trips.js (layout).
export default class TripScene extends InteriorScene {
  constructor(tripId) {
    const t = TRIPS[tripId];
    super(`Trip_${tripId}`, { music: t.music || 'city', locationName: t.name });
    this.tripId = tripId;
    this.trip = t;
    this.ambienceAlpha = 0.06;
  }

  buildWorld() {
    const id = this.tripId;
    const t = this.trip;
    const m = TRIP_MAPS[id];
    const map = {
      width: 320,
      height: 208,
      grid: m.grid,
      wallBottom: m.wallBottom,
      spawns: { arrive: { x: m.taxi.x, y: m.taxi.y - 10, facing: 'down' } },
      exit: { x: -100, y: -100, w: 1, h: 1, target: 'City', spawn: 'from_taxi' }, // you leave by taxi
      props: m.props,
      inspect: [],
    };
    const key = `ground_trip_${id}`;
    if (!this.textures.exists(key)) paintGround(this, key, m.grid, { seed: 21 });
    this.buildInterior(map, key);
    this.add.image(0, 0, `bg_${id}`).setOrigin(0).setDepth(-80);
    (m.blockers || []).forEach(([x, y, w, h]) => this.addBlocker(x, y, w, h));
    if (m.river) {
      this.river = this.add.tileSprite(0, m.river.y, 320, m.river.h, 'water').setOrigin(0).setDepth(-85).setAlpha(0.9);
    }
    if (t.snow) this.makeSnow();

    // the taxi home (or anywhere else)
    this.addInteractable({
      x: m.taxi.x,
      y: m.taxi.y,
      label: m.taxi.label || 'Call the taxi',
      action: () => this.openPopup('Taxi', {}),
    });

    // Ishi came along
    this.gf = this.addNPC({ id: 'girlfriend', x: t.ishiAt.x, y: t.ishiAt.y, facing: 'down' });
    this.addInteractable({
      x: () => this.gf.x,
      y: () => this.gf.y - 4,
      promptY: () => this.gf.y - 46,
      label: () => `Talk to ${this.gf.name}`,
      action: () => this.talkGirlfriend(),
    });

    // souvenirs
    t.finds.forEach((f) => {
      if (GameState.hasSticker(stickerId(id, f.id))) return;
      const img = this.add.image(f.x, f.y, f.world || f.icon).setOrigin(0.5, 1).setDepth(f.y + 30);
      const glow = this.addGlow(f.x, f.y - 6, 0xfff0a0, 0.5, 0.5);
      this.tweens.add({ targets: img, y: f.y - 2, duration: 650, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
      this.addInteractable({
        x: f.x,
        y: f.y + 6,
        priority: 1,
        label: f.label,
        enabled: () => img.active,
        action: () => {
          img.destroy();
          glow.destroy();
          this.findSouvenir(f);
        },
      });
    });

    // the polaroid spot
    if (!GameState.hasMemory(photoId(id))) {
      const p = t.photo;
      const cam = this.add.image(p.x, p.y, 'sparkle').setDepth(p.y + 30).setScale(1.5);
      this.tweens.add({ targets: cam, angle: 360, duration: 3000, repeat: -1 });
      this.addInteractable({
        x: p.x,
        y: p.y + 6,
        priority: 1,
        label: p.label,
        enabled: () => cam.active,
        action: () => {
          cam.destroy();
          this.takePhoto();
        },
      });
    }
  }

  create() {
    super.create();
    const id = this.tripId;
    if (!GameState.getFlag(`trip_arrived_${id}`)) {
      GameState.setFlag(`trip_arrived_${id}`, true);
      this.time.delayedCall(900, () => this.talkTo(this.gf, this.trip.arrive));
    }
  }

  update(time, delta) {
    super.update(time, delta);
    if (this.river) this.river.tilePositionX -= delta * 0.02;
  }

  makeSnow() {
    for (let i = 0; i < 40; i++) {
      const f = this.add.rectangle(Phaser.Math.Between(0, 320), Phaser.Math.Between(-40, 208), 1, 1, 0xffffff, 0.9).setDepth(7500);
      this.tweens.add({
        targets: f,
        y: f.y + 240,
        x: f.x + Phaser.Math.Between(-20, 20),
        duration: Phaser.Math.Between(4000, 8000),
        repeat: -1,
        onRepeat: () => {
          f.y = -10;
          f.x = Phaser.Math.Between(0, 320);
        },
      });
    }
  }

  findSouvenir(f) {
    const id = this.tripId;
    GameState.addSticker(stickerId(id, f.id));
    AudioManager.sfx('pickup');
    EventBus.emit('ui:toast', `STICKER: ${f.name.toUpperCase()}`, f.icon);
    this.time.delayedCall(500, () => this.say(f.lines, { onEnd: () => this.checkDone() }));
  }

  takePhoto() {
    const id = this.tripId;
    AudioManager.sfx('confirm');
    this.cameras.main.flash(250, 255, 255, 255);
    this.gf.faceTowards(this.player.x, this.player.y);
    GameState.unlockMemory(photoId(id));
    this.time.delayedCall(500, () => this.ui.story.memoryCard(photoId(id), () => this.checkDone()));
  }

  checkDone() {
    const id = this.tripId;
    const p = tripProgress(id);
    if (!p.done || GameState.getFlag(`trip_done_${id}`)) return;
    GameState.setFlag(`trip_done_${id}`, true);
    EventBus.emit('story:event', `trip_${id}`, { tag: 'trip' });
    this.time.delayedCall(400, () =>
      this.talkTo(this.gf, [
        { speaker: 'girlfriend', mood: 'love', text: `That's everything from ${this.trip.name}! Scrapbook page: complete.`, happy: 4 },
        { speaker: 'thought', text: 'Back to the taxi. (Press B to look at the scrapbook.)' },
      ]),
    );
  }

  talkGirlfriend() {
    if (this.runTalkHook('girlfriend')) return;
    const p = tripProgress(this.tripId);
    if (p.done) {
      this.talkTo(this.gf, [{ speaker: 'girlfriend', mood: 'happy', text: 'We got everything here. Where next? The taxi is waiting.' }]);
      return;
    }
    const left = p.total - p.found;
    const lines = [];
    if (left) lines.push({ speaker: 'girlfriend', mood: 'smug', text: `${left} more thing${left > 1 ? 's' : ''} to find here. Look for the sparkles!` });
    if (!p.photo) lines.push({ speaker: 'girlfriend', mood: 'love', text: 'And we NEED a photo. Find the sparkly spot!' });
    this.talkTo(this.gf, lines);
  }
}
