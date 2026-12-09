import Phaser from 'phaser';
import { CHARACTERS } from '../data/characters.js';
import { DIR_ROW } from './Player.js';

// A character in the world. Can stand still, wander inside an area, or patrol a path.
export default class NPC extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, { id, x, y, facing = 'down', wander = null, path = null, speed = 30 }) {
    super(scene, x, y, `char_${id}`, DIR_ROW[facing] * 3);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.id = id;
    this.def = CHARACTERS[id];
    this.name = this.def ? this.def.name : id;
    this.setOrigin(0.5, 1);
    this.body.setSize(10, 6);
    this.body.setOffset(5, 26);
    this.body.setImmovable(true);
    this.facing = facing;
    this.wander = wander;
    this.path = path;
    this.pathIndex = 0;
    this.speed = speed;
    this.target = null;
    this.waitTimer = Phaser.Math.Between(300, 1500);
    this.stuckTimer = 0;
    this.talking = false;
    this.shadow = scene.add.image(x, y, 'shadow').setOrigin(0.5, 0.6);
    this.emote = null;
    this.setDepth(y);
    this.on('destroy', () => {
      this.shadow.destroy();
      if (this.emote) this.emote.destroy();
    });
  }

  face(dir) {
    this.facing = dir;
    this.anims.stop();
    this.setFrame(DIR_ROW[dir] * 3);
  }

  faceTowards(x, y) {
    const dx = x - this.x;
    const dy = y - this.y;
    if (Math.abs(dx) > Math.abs(dy)) this.face(dx < 0 ? 'left' : 'right');
    else this.face(dy < 0 ? 'up' : 'down');
  }

  setEmote(key) {
    if (this.emote) {
      this.emote.destroy();
      this.emote = null;
    }
    if (!key) return;
    this.emote = this.scene.add.image(this.x + 6, this.y - 34, key).setOrigin(0.5, 1);
    this.scene.tweens.add({ targets: this.emote, y: '-=2', duration: 500, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
  }

  pickTarget() {
    if (this.path) {
      const p = this.path[this.pathIndex];
      this.pathIndex = (this.pathIndex + 1) % this.path.length;
      this.target = { x: p[0], y: p[1] };
    } else if (this.wander) {
      const w = this.wander;
      this.target = { x: Phaser.Math.Between(w.x, w.x + w.w), y: Phaser.Math.Between(w.y, w.y + w.h) };
    }
  }

  update(time, delta) {
    const moving = (this.wander || this.path) && !this.talking;
    if (moving) {
      if (!this.target) {
        this.waitTimer -= delta;
        if (this.waitTimer <= 0) this.pickTarget();
        this.setVelocity(0, 0);
      }
      if (this.target) {
        const dx = this.target.x - this.x;
        const dy = this.target.y - this.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 3) {
          this.target = null;
          this.waitTimer = this.path ? 400 : Phaser.Math.Between(1200, 3500);
          this.setVelocity(0, 0);
        } else {
          this.setVelocity((dx / dist) * this.speed, (dy / dist) * this.speed);
          this.facing = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right') : dy < 0 ? 'up' : 'down';
          this.anims.play(`char_${this.id}-walk-${this.facing}`, true);
          // give up on targets we can't reach
          const speedNow = this.body.velocity.length();
          const blocked = this.body.blocked.none === false || speedNow < 1;
          this.stuckTimer = blocked ? this.stuckTimer + delta : 0;
          if (this.stuckTimer > 800) {
            this.target = null;
            this.waitTimer = 500;
            this.stuckTimer = 0;
          }
        }
      }
      if (!this.target && this.anims.isPlaying) this.face(this.facing);
    } else {
      this.setVelocity(0, 0);
      if (this.anims.isPlaying) this.face(this.facing);
    }
    this.setDepth(this.y);
    this.shadow.setPosition(this.x, this.y).setDepth(this.y - 1);
    if (this.emote) {
      this.emote.x = this.x + 6;
      this.emote.setDepth(this.y + 1000);
      if (!this.emote.getData('baseY') || Math.abs(this.emote.getData('baseY') - this.y) > 0.5) {
        this.emote.setData('baseY', this.y);
      }
    }
  }
}
