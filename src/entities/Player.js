import Phaser from 'phaser';
import { PLAYER_SPEED } from '../config.js';
import AudioManager from '../systems/AudioManager.js';

const DIR_ROW = { down: 0, left: 1, right: 2, up: 3 };

// Jash: the player character. 8-directional movement, 4-direction facing.
export default class Player extends Phaser.Physics.Arcade.Sprite {
  constructor(scene, x, y, facing = 'down') {
    super(scene, x, y, 'char_jash', DIR_ROW[facing] * 3);
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.setOrigin(0.5, 1);
    this.body.setSize(10, 6);
    this.body.setOffset(5, 26);
    this.setCollideWorldBounds(true);
    this.facing = facing;
    this.frozen = false;
    this.stepTimer = 0;
    this.shadow = scene.add.image(x, y, 'shadow').setOrigin(0.5, 0.6);

    const kb = scene.input.keyboard;
    this.keys = kb.addKeys({
      w: Phaser.Input.Keyboard.KeyCodes.W,
      a: Phaser.Input.Keyboard.KeyCodes.A,
      s: Phaser.Input.Keyboard.KeyCodes.S,
      d: Phaser.Input.Keyboard.KeyCodes.D,
      up: Phaser.Input.Keyboard.KeyCodes.UP,
      down: Phaser.Input.Keyboard.KeyCodes.DOWN,
      left: Phaser.Input.Keyboard.KeyCodes.LEFT,
      right: Phaser.Input.Keyboard.KeyCodes.RIGHT,
    });
    this.carryImg = null;
    this.on('destroy', () => {
      this.shadow.destroy();
      if (this.carryImg) this.carryImg.destroy();
    });
  }

  // Show something held above Jash's head (null = empty hands)
  setCarry(texture) {
    if (this.carryImg) this.carryImg.destroy();
    this.carryImg = texture ? this.scene.add.image(this.x, this.y - 30, texture).setOrigin(0.5, 1) : null;
  }

  readInput() {
    const k = this.keys;
    let x = 0;
    let y = 0;
    if (k.a.isDown || k.left.isDown) x -= 1;
    if (k.d.isDown || k.right.isDown) x += 1;
    if (k.w.isDown || k.up.isDown) y -= 1;
    if (k.s.isDown || k.down.isDown) y += 1;
    return { x, y };
  }

  face(dir) {
    this.facing = dir;
    this.anims.stop();
    this.setFrame(DIR_ROW[dir] * 3);
  }

  update(time, delta) {
    let { x, y } = this.frozen ? { x: 0, y: 0 } : this.readInput();
    if (this.riding) {
      // on the jetski: faster, no walking animation (CityScene draws the jetski)
      const len = Math.hypot(x, y) || 1;
      this.setVelocity((x / len) * PLAYER_SPEED * 2.2, (y / len) * PLAYER_SPEED * 2.2);
      if (x) this.facing = x < 0 ? 'left' : 'right';
      this.setDepth(this.y);
      return;
    }
    if (x !== 0 || y !== 0) {
      const len = Math.hypot(x, y);
      this.setVelocity((x / len) * PLAYER_SPEED, (y / len) * PLAYER_SPEED);
      // Pick a facing. On diagonals keep the current facing if it still matches.
      const h = x < 0 ? 'left' : x > 0 ? 'right' : null;
      const v = y < 0 ? 'up' : y > 0 ? 'down' : null;
      if (h && v) {
        if (this.facing !== h && this.facing !== v) this.facing = h;
      } else {
        this.facing = h || v;
      }
      this.anims.play(`char_jash-walk-${this.facing}`, true);
      this.stepTimer -= delta;
      if (this.stepTimer <= 0) {
        AudioManager.sfx('step');
        this.stepTimer = 300;
      }
    } else {
      this.setVelocity(0, 0);
      if (this.anims.isPlaying) this.anims.stop();
      this.setFrame(DIR_ROW[this.facing] * 3);
      this.stepTimer = 0;
    }
    this.setDepth(this.y);
    this.shadow.setPosition(this.x, this.y).setDepth(this.y - 1);
    if (this.carryImg) {
      const bob = this.anims.isPlaying ? Math.sin(time / 90) * 0.8 : 0;
      this.carryImg.setPosition(this.x, this.y - 30 + bob).setDepth(this.y + 1);
    }
  }

  // A point just in front of the player (used for interaction checks)
  get lookPoint() {
    const d = 6;
    const off = { up: [0, -d], down: [0, d], left: [-d, 0], right: [d, 0] }[this.facing];
    return { x: this.x + off[0], y: this.y - 3 + off[1] };
  }
}

export { DIR_ROW };
