import BaseWorldScene from './BaseWorldScene.js';
import { paintGround } from '../art/tiles.js';

// Shared setup for indoor locations built from a map file in src/data/maps.
export default class InteriorScene extends BaseWorldScene {
  buildInterior(map, groundKey) {
    this.map = map;
    this.worldW = map.width;
    this.worldH = map.height;
    this.spawns = map.spawns;
    if (!this.textures.exists(groundKey)) paintGround(this, groundKey, map.grid, { seed: 5 });
    this.add.image(0, 0, groundKey).setOrigin(0).setDepth(-100);
    this.cameras.main.setBackgroundColor('#120b1c');
    this.addBlocker(0, 0, map.width, map.wallBottom);
    map.props.forEach((p) => this.addProp(p));
    map.inspect.forEach((i) => this.addInteractable({ x: i.x, y: i.y, label: i.label, action: () => this.say(i.talk) }));
    this.addExit(map.exit);
    this.addInteractable({
      x: map.exit.x + map.exit.w / 2,
      y: map.exit.y - 4,
      range: 16,
      label: 'Leave',
      action: () => this.goTo(map.exit.target, map.exit.spawn),
    });
  }
}
