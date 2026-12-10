import Phaser from 'phaser';
import { generateAllCharacters } from '../art/characters.js';
import { generateProps } from '../art/props.js';
import { generateBuildings } from '../art/buildings.js';
import { makeWaterTexture } from '../art/tiles.js';
import { makeTitleBackdrop, makeScreenFx } from '../art/title.js';
import MissionManager from '../systems/MissionManager.js';
import StoryDirector from '../systems/StoryDirector.js';
import { MEMORIES, TRIP_PHOTOS } from '../data/memories.js';
import { FONT } from '../config.js';

// Generates every texture once at start-up, then shows the title screen.
export default class BootScene extends Phaser.Scene {
  constructor() {
    super('Boot');
  }

  // Load the real photos listed in data/memories.js (if any).
  preload() {
    [...MEMORIES, ...TRIP_PHOTOS].filter((m) => m.image).forEach((m) => this.load.image(`memphoto_${m.id}`, m.image));
    this.load.on('loaderror', (file) => console.warn(`Could not load ${file.src}. A placeholder will be drawn instead.`));
  }

  create() {
    const t = this.add
      .text(480, 270, 'PAINTING THE SUNSET...', { fontFamily: FONT, fontSize: '16px', color: '#ff7eb6' })
      .setOrigin(0.5);
    // let the loading text render for one frame before the heavy work
    this.time.delayedCall(30, () => {
      generateAllCharacters(this);
      generateProps(this);
      generateBuildings(this);
      makeWaterTexture(this);
      makeTitleBackdrop(this);
      makeScreenFx(this);
      MissionManager.init();
      StoryDirector.init();
      t.destroy();
      // a preview build (VITE_START_SCENE=Credits) opens straight into one scene
      this.scene.start(import.meta.env.VITE_START_SCENE || 'Title');
    });
  }
}
