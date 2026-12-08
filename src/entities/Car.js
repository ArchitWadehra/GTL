import Phaser from 'phaser';
import AudioManager from '../systems/AudioManager.js';

// A car cruising along a lane. Stops (and honks) if someone is in the way.
export default class Car extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, { x, y, dir, speed, variant, minX, maxX }) {
    super(scene, x, y, `car_${variant}`);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setOrigin(0.5, 0.9);
    this.body.setSize(42, 10);
    this.body.setOffset(3, 16);
    this.body.setImmovable(true);
    this.dir = dir;
    this.cruise = speed;
    this.speed = speed;
    this.minX = minX;
    this.maxX = maxX;
    this.lastHonk = 0;
    this.setFlipX(dir < 0);
    this.shadow = scene.add.ellipse(x, y, 46, 8, 0x1a1020, 0.25);
    this.on('destroy', () => this.shadow.destroy());
  }

  update(time, delta, obstacles) {
    // is anything just ahead of us in this lane?
    let blocked = false;
    let blockedByPlayer = false;
    for (const o of obstacles) {
      if (o === this) continue;
      const ahead = (o.x - this.x) * this.dir;
      if (ahead > 0 && ahead < 44 && Math.abs(o.y - this.y) < 13) {
        blocked = true;
        if (o.isPlayer) blockedByPlayer = true;
      }
    }
    const targetSpeed = blocked ? 0 : this.cruise;
    this.speed = Phaser.Math.Linear(this.speed, targetSpeed, blocked ? 0.25 : 0.03);
    if (this.speed < 2 && blocked) this.speed = 0;
    this.setVelocityX(this.speed * this.dir);
    this.setVelocityY(0);

    if (blockedByPlayer && time - this.lastHonk > 4000) {
      this.lastHonk = time;
      AudioManager.sfx('honk');
      this.emit('honk', this);
    }
    if (this.dir > 0 && this.x > this.maxX) this.x = this.minX;
    if (this.dir < 0 && this.x < this.minX) this.x = this.maxX;
    this.setDepth(this.y);
    this.shadow.setPosition(this.x, this.y - 2).setDepth(this.y - 1);
  }
}
