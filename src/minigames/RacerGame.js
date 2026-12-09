import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';
import { text } from '../ui/widgets.js';
import { GAME_WIDTH as W, GAME_HEIGHT as H } from '../config.js';

// RACING: drive up a 4-lane road, LEFT / RIGHT to change lanes,
// dodge cones and banana peels, survive until the finish line.
// Ishi races in the next lane. She crashes. A lot. You carry.
//   def.seconds  how long until the finish (default 40)
//   def.lives    crashes allowed (default 3)
const LANES = 4;
const LANE_W = 70;
const ROAD_X = W / 2 - (LANES * LANE_W) / 2;
const CAR_Y = H - 110;

export default class RacerGame {
  static howTo(def) {
    return `LEFT / RIGHT change lanes. Dodge everything.\nReach the finish in ${def.seconds || 40} seconds.\n${def.lives || 3} crashes and you are out.`;
  }

  constructor(scene, def, onEnd) {
    this.scene = scene;
    this.def = def;
    this.onEnd = onEnd;
    this.running = false;
  }

  start() {
    const s = this.scene;
    this.running = true;
    this.time = 0;
    this.total = (this.def.seconds || 40) * 1000;
    this.lives = this.def.lives || 3;
    this.lane = 1;
    this.herLane = 2;
    this.speed = 260;
    this.spawnIn = 600;
    this.hitCool = 0;
    this.obstacles = [];
    this.c = s.add.container(0, 0).setDepth(100);
    const g = s.add.graphics();
    g.fillStyle(0x3fa04f, 1);
    g.fillRect(0, 0, W, H);
    g.fillStyle(0x3a3448, 1);
    g.fillRect(ROAD_X - 10, 0, LANES * LANE_W + 20, H);
    g.fillStyle(0xfff4ea, 1);
    g.fillRect(ROAD_X - 10, 0, 4, H);
    g.fillRect(ROAD_X + LANES * LANE_W + 6, 0, 4, H);
    this.c.add(g);
    this.dashes = s.add.graphics();
    this.c.add(this.dashes);
    this.dashOffset = 0;
    this.car = s.add.image(this.laneX(this.lane), CAR_Y, 'race_car_blue').setScale(3);
    this.herCar = s.add.image(this.laneX(this.herLane), CAR_Y - 80, 'race_car_pink').setScale(3);
    this.c.add([this.car, this.herCar]);
    this.hud = text(s, 24, 20, '', 16, '#ffe07a');
    this.talk = text(s, W - 24, 20, '', 8, '#ff7eb6', { align: 'right' }).setOrigin(1, 0);
    this.bar = s.add.rectangle(ROAD_X + LANES * LANE_W + 40, H - 40, 10, 0, 0xff3d8b).setOrigin(0.5, 1);
    this.c.add([this.hud, this.talk, this.bar, s.add.rectangle(ROAD_X + LANES * LANE_W + 40, 40, 10, H - 80).setStrokeStyle(2, 0xfff4ea).setOrigin(0.5, 0)]);
    this.handlers = [
      ['keydown-LEFT', () => this.steer(-1)],
      ['keydown-A', () => this.steer(-1)],
      ['keydown-RIGHT', () => this.steer(1)],
      ['keydown-D', () => this.steer(1)],
    ];
    this.handlers.forEach(([e, f]) => s.input.keyboard.on(e, f));
    this.update = this.update.bind(this);
    s.events.on('update', this.update);
    this.refresh();
  }

  laneX(i) {
    return ROAD_X + i * LANE_W + LANE_W / 2;
  }

  steer(d) {
    if (!this.running) return;
    this.lane = Phaser.Math.Clamp(this.lane + d, 0, LANES - 1);
    this.scene.tweens.add({ targets: this.car, x: this.laneX(this.lane), duration: 110 });
    AudioManager.sfx('blip');
  }

  refresh() {
    this.hud.setText(`CRASHES LEFT: ${Math.max(0, this.lives)}`);
  }

  spawn() {
    const s = this.scene;
    const lane = Phaser.Math.Between(0, LANES - 1);
    const key = Math.random() < 0.6 ? 'race_cone' : 'race_banana';
    const o = s.add.image(this.laneX(lane), -20, key).setScale(3);
    o.lane = lane;
    this.c.add(o);
    this.obstacles.push(o);
    // sometimes a second one, but always leave a gap
    if (Math.random() < 0.35 + this.time / this.total / 2) {
      let l2 = Phaser.Math.Between(0, LANES - 1);
      if (l2 === lane) l2 = (lane + 2) % LANES;
      const o2 = s.add.image(this.laneX(l2), -60, 'race_cone').setScale(3);
      o2.lane = l2;
      this.c.add(o2);
      this.obstacles.push(o2);
    }
  }

  update(time, delta) {
    if (!this.running) return;
    const dt = Math.min(delta, 40);
    this.time += dt;
    this.speed = 260 + (this.time / this.total) * 260;
    // road dashes
    this.dashOffset = (this.dashOffset + this.speed * (dt / 1000)) % 40;
    this.dashes.clear();
    this.dashes.fillStyle(0xffe07a, 0.8);
    for (let i = 1; i < LANES; i++) for (let y = -40 + this.dashOffset; y < H; y += 40) this.dashes.fillRect(ROAD_X + i * LANE_W - 2, y, 4, 20);
    // obstacles
    this.spawnIn -= dt;
    if (this.spawnIn <= 0 && this.time < this.total - 1500) {
      this.spawn();
      this.spawnIn = Math.max(380, 900 - (this.time / this.total) * 500);
    }
    this.hitCool -= dt;
    this.obstacles = this.obstacles.filter((o) => {
      o.y += this.speed * (dt / 1000);
      if (o.y > H + 40) {
        o.destroy();
        return false;
      }
      if (this.hitCool <= 0 && o.lane === this.lane && Math.abs(o.y - CAR_Y) < 28) {
        this.crash(o);
        return false;
      }
      return true;
    });
    // Ishi drifts between lanes and sometimes spins out
    if (Math.random() < 0.004) {
      this.herLane = Phaser.Math.Clamp(this.herLane + (Math.random() < 0.5 ? -1 : 1), 0, LANES - 1);
      this.scene.tweens.add({ targets: this.herCar, x: this.laneX(this.herLane), duration: 200 });
    }
    if (Math.random() < 0.002) {
      this.scene.tweens.add({ targets: this.herCar, angle: 360, duration: 500, onComplete: () => this.herCar.setAngle(0) });
      const lines = ['WHO PUT A CONE THERE', 'hmph. i quit. jk. carry me', 'jash help', 'the steering is broken'];
      this.talk.setText(`ISHI: ${lines[Phaser.Math.Between(0, lines.length - 1)]}`);
    }
    this.bar.height = (H - 80) * Math.min(1, this.time / this.total);
    if (this.time >= this.total) {
      this.onEnd(true, { headline: 'FINISH LINE!', summary: `You made it with ${this.lives} crash${this.lives === 1 ? '' : 'es'} to spare.\nIshi finished too. Eventually. Because you waited.` });
    }
  }

  crash(o) {
    o.destroy();
    this.lives -= 1;
    this.hitCool = 700;
    AudioManager.sfx('locked');
    this.scene.cameras.main.shake(180, 0.008);
    this.scene.tweens.add({ targets: this.car, alpha: 0.3, duration: 100, yoyo: true, repeat: 3 });
    this.refresh();
    if (this.lives <= 0) this.onEnd(false, { summary: 'Too many crashes. Ishi: "see? it IS hard. hmph."' });
  }

  stop() {
    if (!this.running) return;
    this.running = false;
    this.scene.events.off('update', this.update);
    this.handlers.forEach(([e, f]) => this.scene.input.keyboard.off(e, f));
    this.c.destroy();
  }
}
