import Phaser from 'phaser';
import BaseWorldScene from './BaseWorldScene.js';
import Car from '../entities/Car.js';
import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import AudioManager from '../systems/AudioManager.js';
import { paintGround } from '../art/tiles.js';
import { BUILDING_STYLES } from '../art/buildings.js';
import { BARKS, CAT_REPLY } from '../data/dialogue.js';
import { CHARACTERS } from '../data/characters.js';
import { TILE } from '../config.js';
import {
  CITY_W, CITY_H, CITY_BUILDINGS, CITY_PROPS, CITY_NPCS, CITY_CARS, CITY_SPAWNS, CITY_ZONES, CITY_CAT,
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
        label: b.target ? `Enter ${b.name}` : `${b.name}`,
        action: () => this.useDoor(b),
      });
    });

    // decorations
    const props = [...CITY_PROPS, ...alleyFences()];
    props.forEach((p) => {
      const conf = { ...p, x: p.x * TILE, y: p.y * TILE };
      if (p.talk) conf.label = p.type === 'sandcastle' ? 'Look at the sandcastle' : p.type === 'mailbox' ? 'Peek in the mailbox' : 'Read the sign';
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
        promptY: () => npc.y - 32,
        label: `Talk to ${npc.name}`,
        action: () => this.bark(npc),
      });
    });

    // the alley cat
    this.cat = this.add.sprite(CITY_CAT.x * TILE, CITY_CAT.y * TILE, 'cat', 0).setOrigin(0.5, 1).setDepth(CITY_CAT.y * TILE);
    this.time.addEvent({ delay: 900, loop: true, callback: () => this.cat.setFrame(this.cat.frame.name === 0 ? 1 : 0) });
    this.addBlocker(this.cat.x - 5, this.cat.y - 4, 10, 4);
    this.catLine = 0;
    this.addInteractable({
      x: this.cat.x,
      y: this.cat.y,
      label: 'Pet the cat',
      action: () => {
        AudioManager.sfx('meow');
        const line = BARKS.cat[this.catLine++ % BARKS.cat.length];
        this.say([
          { speaker: 'sign', text: line },
          { speaker: 'jash', mood: 'nervous', text: CAT_REPLY },
        ]);
      },
    });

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

  onEnter() {
    const introDone = GameState.getFlag('introDone');
    if (!introDone) this.time.delayedCall(700, () => this.playIntro());
  }

  playIntro() {
    this.ui.showPhone(
      [
        { from: 'RELATIONSHIP HQ', text: 'URGENT: GIRLFRIEND NOT HAPPY.', urgent: true },
        { from: 'RELATIONSHIP HQ', text: 'You have 24 hours to fix this. Good luck, champ.' },
        { from: `${CHARACTERS.girlfriend.name} <3`, text: 'k.' },
      ],
      () => {
        this.say('intro_thoughts', {
          onEnd: () => {
            GameState.setFlag('introDone', true);
            MissionManager.start('m001');
          },
        });
      },
    );
  }

  useDoor(b) {
    if (b.target === 'Apartment') {
      this.goTo('Apartment', 'door');
      return;
    }
    if (b.target) {
      this.goTo(b.target, 'door');
      return;
    }
    AudioManager.sfx('locked');
    this.say(b.locked);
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

  updateWorld(time, delta) {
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
