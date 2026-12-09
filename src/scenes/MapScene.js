import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import MissionManager from '../systems/MissionManager.js';
import { makeCityMapTexture, playerTilePos, buildingForScene } from '../ui/Minimap.js';
import { CITY_W, CITY_H, CITY_BUILDINGS, MAP_SPOTS } from '../data/maps/city.js';
import { text, drawPanel } from '../ui/widgets.js';
import GameState from '../systems/GameState.js';
import { SONGS } from '../data/playlist.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// Full-screen city map (press M).
export default class MapScene extends Phaser.Scene {
  constructor() {
    super('Map');
  }

  init(data) {
    this.worldKey = data.world;
  }

  create() {
    const k = Math.min(11, Math.floor((W - 60) / CITY_W));
    const mw = CITY_W * k;
    const mh = CITY_H * k;
    const x0 = Math.round((W - mw) / 2);
    const y0 = 84;
    this.add.rectangle(0, 0, W, H, 0x120b1c, 0.85).setOrigin(0);
    const g = this.add.graphics();
    drawPanel(g, x0 - 14, 30, mw + 28, mh + 96, { border: 0x5ce1e6 });
    text(this, x0, 46, 'OCEAN DRIVE', 16, '#ffe07a').setStroke('#ff3d8b', 4);
    text(this, x0 + mw, 50, 'M / ESC  close', 8, '#9c86b8').setOrigin(1, 0);
    this.add.image(x0, y0, makeCityMapTexture(this, 'bigmap_city', k)).setOrigin(0);

    // building names
    CITY_BUILDINGS.forEach((b) => {
      const cx = x0 + (b.x + b.w / 2) * k;
      const t = text(this, cx, y0 + 7.4 * k, b.name.toUpperCase(), 8, '#fff4ea', { align: 'center', wordWrap: { width: b.w * k + 10 } });
      t.setOrigin(0.5).setStroke('#1a1020', 4);
    });
    (MAP_SPOTS || []).forEach((sp) => {
      const t = text(this, x0 + sp.x * k, y0 + sp.y * k, sp.label, 8, '#5ce1e6').setOrigin(0.5).setStroke('#1a1020', 4);
      this.add.circle(x0 + sp.x * k, y0 + sp.y * k - 10, 3, 0x5ce1e6);
      return t;
    });

    // Mission 004: the songs you haven't found yet
    if (MissionManager.isObjective('songs')) {
      SONGS.filter((s) => !GameState.getFlag(`m4_${s.id}`)).forEach((s) => {
        const c = this.add.image(x0 + s.x * k, y0 + s.y * k, 'cassette').setScale(1.5);
        this.tweens.add({ targets: c, scale: 2, duration: 500, yoyo: true, repeat: -1 });
      });
      text(this, x0, y0 + mh + 32, 'PINK CASSETTES: SONGS STILL TO FIND', 8, '#ff7eb6');
    }

    // objective
    const obj = MissionManager.currentObjective;
    const m = obj && obj.marker;
    let goal = null;
    if (m && m.scene === 'City') goal = { x: m.x, y: m.y };
    else if (m && m.scene) {
      const b = buildingForScene(m.scene);
      if (b) goal = { x: b.x + b.w / 2, y: 12 };
    }
    if (goal) {
      const mk = this.add.image(x0 + goal.x * k, y0 + goal.y * k, 'marker').setOrigin(0.5, 1).setScale(3);
      this.tweens.add({ targets: mk, y: mk.y - 6, duration: 400, yoyo: true, repeat: -1 });
    }

    // you are here
    const world = this.scene.get(this.worldKey);
    const pos = playerTilePos(world);
    if (pos) {
      const px = x0 + pos.x * k;
      const py = y0 + pos.y * k;
      const ring = this.add.circle(px, py, 10, 0xffe07a, 0.35);
      this.add.circle(px, py, 5, 0xffe07a).setStrokeStyle(2, 0x1a1020);
      this.tweens.add({ targets: ring, scale: 1.8, alpha: 0, duration: 900, repeat: -1 });
    }
    const where = pos ? (pos.inside ? `YOU ARE IN: ${pos.inside.toUpperCase()}` : 'YOU ARE HERE') : 'YOU ARE OUT OF TOWN';
    text(this, x0, y0 + mh + 16, `O ${where}`, 8, '#ffe07a');
    text(this, x0 + mw, y0 + mh + 16, obj ? `PINK ARROW: ${obj.text.toUpperCase()}` : '', 8, '#ff7eb6', { wordWrap: { width: 460 } }).setOrigin(1, 0);

    const close = () => {
      AudioManager.sfx('select');
      this.scene.resume(this.worldKey);
      this.scene.stop();
    };
    ['keydown-M', 'keydown-ESC', 'keydown-E'].forEach((ev) => this.input.keyboard.on(ev, close));
  }
}
