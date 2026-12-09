import Phaser from 'phaser';
import BaseWorldScene from './BaseWorldScene.js';
import Car from '../entities/Car.js';
import AudioManager from '../systems/AudioManager.js';
import MissionManager from '../systems/MissionManager.js';
import { paintGround } from '../art/tiles.js';
import { BUILDING_STYLES } from '../art/buildings.js';
import { BARKS } from '../data/dialogue.js';
import { CITY_ANIMALS } from '../data/animals.js';
import GameState from '../systems/GameState.js';
import EventBus from '../systems/EventBus.js';
import { TILE } from '../config.js';
import {
  CITY_W, CITY_H, CITY_BUILDINGS, CITY_PROPS, CITY_NPCS, CITY_CARS, CITY_SPAWNS, CITY_ZONES, CITY_JERSEY, CITY_JETSKI,
  CROSS_STREET, buildCityGrid, alleyFences,
} from '../data/maps/city.js';

export default class CityScene extends BaseWorldScene {
  constructor() {
    super('City', { music: 'city', locationName: 'Ocean Drive', units: 'tiles' });
  }

  buildWorld() {
    this.worldW = CITY_W * TILE;
    this.worldH = CITY_H * TILE;
    this.spawns = CITY_SPAWNS;

    // ground
    if (!this.textures.exists('ground_city')) {
      paintGround(this, 'ground_city', buildCityGrid(), { seed: 3, horizon: 64, sunX: (CROSS_STREET.x + 2) * TILE });
    }
    this.add.image(0, 0, 'ground_city').setOrigin(0).setDepth(-100);

    // animated ocean
    const waterY = 29.5 * TILE;
    this.water = this.add.tileSprite(0, waterY + 8, this.worldW, this.worldH - waterY, 'water').setOrigin(0).setDepth(-90);
    this.reflection = this.add
      .tileSprite((CROSS_STREET.x + 2) * TILE - 16, waterY + 10, 32, this.worldH - waterY, 'water_reflection')
      .setOrigin(0)
      .setDepth(-89)
      .setAlpha(0.7);
    this.foam = this.add.rectangle(0, waterY + 6, this.worldW, 3, 0xffffff, 0.6).setOrigin(0).setDepth(-88);
    this.tweens.add({ targets: this.foam, y: waterY + 9, alpha: 0.3, duration: 1800, yoyo: true, repeat: -1, ease: 'Sine.inOut' });

    // collisions for the edges of the walkable area
    this.addBlocker(0, 0, this.worldW, 5 * TILE - 2); // back fences / sky
    this.addBlocker(CROSS_STREET.x * TILE, 0, CROSS_STREET.w * TILE, 7 * TILE); // road works
    this.addBlocker(0, 29.9 * TILE, this.worldW, this.worldH); // the ocean

    // buildings
    const meta = this.registry.get('buildingMeta');
    CITY_BUILDINGS.forEach((b) => {
      const top = (12 - b.h) * TILE;
      const x = b.x * TILE;
      const style = BUILDING_STYLES[b.style];
      this.add.image(x, top, `bld_${b.style}`).setOrigin(0).setDepth(12 * TILE - 1);
      this.addBlocker(x, top, b.w * TILE, b.h * TILE - 2);
      const m = meta[b.style];
      // neon glow on the sign + warm light spill from the door
      this.addGlow(x + m.signX, top + m.signY, Phaser.Display.Color.HexStringToColor(style.sign.glow).color, (m.signW / 64) * 1.3, 0.35, true);
      this.addGlow(x + m.doorX, 12 * TILE + 2, 0xffc46b, 0.8, 0.35);
      // door
      const doorX = x + m.doorX;
      this.addInteractable({
        x: doorX,
        y: 12 * TILE + 4,
        range: 18,
        promptY: 12 * TILE - 28,
        label: () => (this.doorOpen(b) ? `Enter ${b.name}` : `${b.name}`),
        action: () => this.useDoor(b),
      });
    });

    // decorations
    const props = [...CITY_PROPS, ...alleyFences()];
    props.forEach((p) => {
      const conf = { ...p, x: p.x * TILE, y: p.y * TILE };
      if (p.talk) {
        const labels = { sandcastle: 'Look at the sandcastle', mailbox: 'Peek in the mailbox', hyryder: 'Look at the Hyryder' };
        conf.label = labels[p.type] || 'Read the sign';
      }
      this.addProp(conf);
      if (p.light) this.addGlow(p.x * TILE, p.y * TILE - 40, 0xffd98a, 0.9, 0.45);
    });

    // people
    CITY_NPCS.forEach((n) => {
      const npc = this.addNPC({
        id: n.id,
        x: n.x * TILE,
        y: n.y * TILE,
        facing: n.facing || 'down',
        speed: n.speed || 28,
        wander: n.wander ? { x: n.wander.x * TILE, y: n.wander.y * TILE, w: n.wander.w * TILE, h: n.wander.h * TILE } : null,
        path: n.path ? n.path.map(([x, y]) => [x * TILE, y * TILE]) : null,
      });
      npc.barkIndex = 0;
      this.addInteractable({
        x: () => npc.x,
        y: () => npc.y - 4,
        promptY: () => npc.y - 40,
        label: `Talk to ${npc.name}`,
        action: () => this.bark(npc),
      });
    });

    // animals to pet (data/animals.js)
    this.animals = CITY_ANIMALS.map((a) => {
      const spr = this.add.sprite(a.x * TILE, a.y * TILE, a.sprite, 0).setOrigin(0.5, 1).setDepth(a.y * TILE);
      this.time.addEvent({ delay: 700 + Math.random() * 600, loop: true, callback: () => spr.setFrame(spr.frame.name === 0 ? 1 : 0) });
      this.addBlocker(spr.x - 5, spr.y - 4, 10, 4);
      this.addInteractable({ x: spr.x, y: spr.y, label: a.kind ? `Pet ${a.name} (${a.kind})` : `Pet the ${a.name.toLowerCase()}`, action: () => this.petAnimal(a, spr) });
      return spr;
    });

    this.buildJetski();

    // the Messi jersey, hidden in an alley
    if (!GameState.hasItem('messi_jersey')) {
      const box = this.add.image(CITY_JERSEY.x * TILE, CITY_JERSEY.y * TILE, 'jersey_box').setOrigin(0.5, 1).setDepth(CITY_JERSEY.y * TILE);
      const it = this.addInteractable({
        x: box.x,
        y: box.y + 2,
        label: 'What is that?',
        enabled: () => box.visible,
        action: () => {
          box.setVisible(false);
          GameState.addItem('messi_jersey');
          AudioManager.sfx('pickup');
          EventBus.emit('ui:toast', 'FOUND: THE MESSI JERSEY', 'item_jersey');
          this.say('messi_jersey');
        },
      });
      it.priority = 1;
    }

    // traffic
    this.cars = CITY_CARS.map(
      (c) =>
        new Car(this, {
          x: c.x * TILE,
          y: c.lane * TILE,
          dir: c.dir,
          speed: c.speed,
          variant: c.variant,
          minX: -40,
          maxX: this.worldW + 40,
        }),
    );
    this.cars.forEach((car) => car.on('honk', () => this.carHonk(car)));

    // zones
    CITY_ZONES.forEach((z) => this.addZone({ id: z.id, x: z.x * TILE, y: z.y * TILE, w: z.w * TILE, h: z.h * TILE }));

    // seagulls drifting over the ocean, purely decorative
    this.gulls = [];
    for (let i = 0; i < 3; i++) {
      const gull = this.add.text(Phaser.Math.Between(0, this.worldW), Phaser.Math.Between(31, 34) * TILE, 'v', {
        fontFamily: 'monospace',
        fontSize: '8px',
        color: '#ffffff',
      });
      gull.setDepth(-80).setData('speed', Phaser.Math.FloatBetween(6, 12));
      this.gulls.push(gull);
    }
  }

  createPlayer() {
    super.createPlayer();
    this.cars && this.cars.forEach((car) => this.physics.add.collider(this.player, car));
  }

  // A door opens if it leads somewhere and (if it has opensWith) that mission has started
  doorOpen(b) {
    if (!b.target) return false;
    return !b.opensWith || MissionManager.isReached(b.opensWith);
  }

  useDoor(b) {
    if (this.doorOpen(b)) {
      this.goTo(b.target, 'door');
      return;
    }
    AudioManager.sfx('locked');
    this.say(b.locked);
  }

  petAnimal(a, spr) {
    AudioManager.sfx(a.sound);
    this.tweens.add({ targets: spr, y: spr.y - 3, duration: 90, yoyo: true, repeat: 1 });
    const h = this.add.image(spr.x, spr.y - 14, 'heart').setDepth(7000);
    this.tweens.add({ targets: h, y: h.y - 16, alpha: 0, duration: 900, onComplete: () => h.destroy() });
    const mood = GameState.state.happiness;
    const active = MissionManager.current && MissionManager.current.id;
    const group = a.lines.find(({ when }) => {
      if (when.mission && when.mission !== active) return false;
      if (when.done && !MissionManager.isCompleted(when.done)) return false;
      if (when.mood === 'low' && mood >= 40) return false;
      if (when.mood === 'high' && mood < 70) return false;
      return true;
    });
    const key = `pet_${a.id}`;
    this.petCount = this.petCount || {};
    const n = this.petCount[key] || 0;
    this.petCount[key] = n + 1;
    // the animal's own lines show its name on the tag
    const lines = group.say[n % group.say.length].map((l) => (l.speaker === 'sign' ? { ...l, speaker: 'animal', name: a.name } : l));
    this.say(lines);
  }

  bark(npc) {
    const lines = BARKS[npc.id] || ['...'];
    const line = lines[npc.barkIndex % lines.length];
    npc.barkIndex++;
    const mood = npc.id === 'grandma' || npc.id === 'tourist' ? 'neutral' : 'happy';
    this.talkTo(npc, [{ speaker: npc.id, mood, text: line }]);
  }

  carHonk(car) {
    if (this.ui.isBusy()) return;
    const t = this.add
      .text(car.x, car.y - 30, 'HONK!', { fontFamily: '"Press Start 2P"', fontSize: '8px', color: '#ffe07a' })
      .setOrigin(0.5)
      .setDepth(6000)
      .setStroke('#1a1020', 3)
      .setResolution(3);
    this.tweens.add({ targets: t, y: t.y - 12, alpha: 0, duration: 900, onComplete: () => t.destroy() });
  }

  // ------------------------------------------------ the jetski
  buildJetski() {
    const dock = { x: CITY_JETSKI.x * TILE, y: CITY_JETSKI.y * TILE };
    this.jetDock = dock;
    this.riding = false;
    this.jetski = this.add.image(dock.x, dock.y, 'jetski').setOrigin(0.5, 1).setDepth(dock.y);
    this.jetRider = this.add.image(0, 0, 'char_jash', 6).setOrigin(0.5, 0).setCrop(0, 0, 20, 21).setVisible(false);
    this.tweens.add({ targets: this.jetski, angle: { from: -2, to: 2 }, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    this.wakeAt = 0;
    this.addInteractable({
      x: () => (this.riding ? this.player.x : dock.x),
      y: () => (this.riding ? this.player.y : dock.y - 10),
      range: 24,
      priority: 5,
      promptY: () => (this.riding ? this.player.y - 34 : dock.y - 30),
      label: () => (this.riding ? 'Back to the beach' : 'Ride the jetski'),
      action: () => (this.riding ? this.leaveJetski() : this.rideJetski()),
    });
  }

  savedPosition() {
    if (this.riding) return { x: this.jetDock.x, y: 29.2 * TILE, facing: 'up' };
    return super.savedPosition();
  }

  rideJetski() {
    const p = this.player;
    this.jetBusy = true;
    this.ui.cutscene++;
    this.cameras.main.fadeOut(250, 18, 11, 28);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.riding = true;
      p.riding = true;
      p.setCarry(null);
      p.setVisible(false);
      p.shadow.setVisible(false);
      this.blockCollider.active = false;
      p.setPosition(this.jetDock.x, this.jetDock.y + 20);
      p.facing = 'right';
      this.jetRider.setVisible(true);
      AudioManager.sfx('confirm');
      this.cameras.main.fadeIn(250, 18, 11, 28);
      this.ui.cutscene--;
      this.jetBusy = false;
      if (!GameState.getFlag('jetski_tip')) {
        GameState.setFlag('jetski_tip', true);
        this.say('jetski_ride');
      }
    });
  }

  leaveJetski() {
    this.jetBusy = true;
    this.ui.cutscene++;
    this.cameras.main.fadeOut(250, 18, 11, 28);
    this.cameras.main.once('camerafadeoutcomplete', () => {
      this.parkJetski();
      this.cameras.main.fadeIn(250, 18, 11, 28);
      this.ui.cutscene--;
      this.jetBusy = false;
    });
  }

  // put Jash back on the sand and the jetski back at its spot
  parkJetski() {
    const p = this.player;
    this.riding = false;
    p.riding = false;
    p.setVisible(true);
    p.shadow.setVisible(true);
    this.blockCollider.active = true;
    p.setVelocity(0, 0);
    p.setPosition(this.jetDock.x, 29.2 * TILE);
    p.face('up');
    this.jetRider.setVisible(false);
    this.jetski.setPosition(this.jetDock.x, this.jetDock.y).setFlipX(false).setDepth(this.jetDock.y);
    this.refreshCarry();
  }

  updateJetski(time) {
    if (!this.riding) return;
    // a story moment started (a mission cutscene): hop off straight away
    if (this.ui && this.ui.cutscene > 0 && !this.jetBusy) {
      this.parkJetski();
      return;
    }
    const p = this.player;
    // keep him on the water
    const top = 30.7 * TILE;
    const bottom = this.worldH - 2;
    p.x = Phaser.Math.Clamp(p.x, 18, this.worldW - 18);
    p.y = Phaser.Math.Clamp(p.y, top, bottom);
    const left = p.facing === 'left';
    const moving = Math.abs(p.body.velocity.x) + Math.abs(p.body.velocity.y) > 1;
    const bob = Math.sin(time / 160) * (moving ? 1 : 0.6);
    this.jetski.setPosition(Math.round(p.x), Math.round(p.y + bob)).setFlipX(left).setDepth(p.y + 1);
    this.jetRider
      .setFrame(left ? 3 : 6)
      .setCrop(0, 0, 20, 21)
      .setPosition(Math.round(p.x + (left ? 3 : -3)), Math.round(p.y + bob - 31))
      .setDepth(p.y);
    if (moving && time > this.wakeAt) {
      this.wakeAt = time + 70;
      const w = this.add.ellipse(p.x + (left ? 15 : -15), p.y - 2, 6, 3, 0xffffff, 0.8).setDepth(p.y - 1);
      this.tweens.add({ targets: w, scaleX: 3, scaleY: 2, alpha: 0, duration: 700, onComplete: () => w.destroy() });
    }
  }

  updateWorld(time, delta) {
    this.updateJetski(time);
    const obstacles = [this.player, ...this.cars];
    this.cars.forEach((c) => c.update(time, delta, obstacles));
    this.water.tilePositionX += delta * 0.006;
    this.water.tilePositionY = Math.sin(time / 1400) * 2;
    this.reflection.tilePositionY -= delta * 0.004;
    this.gulls.forEach((g) => {
      g.x += (g.getData('speed') * delta) / 1000;
      g.y += Math.sin(time / 300 + g.x) * 0.05;
      if (g.x > this.worldW + 10) g.x = -10;
    });
  }
}
