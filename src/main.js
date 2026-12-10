import Phaser from 'phaser';
import ClipPlayer from './systems/ClipPlayer.js';
import { CREDITS_PICTURES } from './data/credits.js';
import '@fontsource/press-start-2p';
import '@fontsource/caveat/700.css';
import { GAME_WIDTH, GAME_HEIGHT } from './config.js';
import BootScene from './scenes/BootScene.js';
import TitleScene from './scenes/TitleScene.js';
import CityScene from './scenes/CityScene.js';
import ApartmentScene from './scenes/ApartmentScene.js';
import FlowerShopScene from './scenes/FlowerShopScene.js';
import UIScene from './scenes/UIScene.js';
import PauseScene from './scenes/PauseScene.js';
import ControlsScene from './scenes/ControlsScene.js';
import InventoryScene from './scenes/InventoryScene.js';
import MissionCompleteScene from './scenes/MissionCompleteScene.js';
import JournalScene from './scenes/JournalScene.js';
import DevScene from './scenes/DevScene.js';
import MapScene from './scenes/MapScene.js';
import BouquetScene from './scenes/BouquetScene.js';
import FoodMenuScene from './scenes/FoodMenuScene.js';
import PlaylistScene from './scenes/PlaylistScene.js';
import SongPlayerScene from './scenes/SongPlayerScene.js';
import BeachNightScene from './scenes/BeachNightScene.js';
import TripScene from './scenes/TripScene.js';
import TaxiScene from './scenes/TaxiScene.js';
import ScrapbookScene from './scenes/ScrapbookScene.js';
import RooftopScene from './scenes/RooftopScene.js';
import CreditsScene from './scenes/CreditsScene.js';
import { TRIP_ORDER } from './data/trips.js';
import LocationScene from './scenes/LocationScene.js';
import MinigameScene from './minigames/MinigameScene.js';
import { LOCATIONS } from './data/locations.js';
import GameState from './systems/GameState.js';
import MissionManager from './systems/MissionManager.js';
import EventBus from './systems/EventBus.js';
import Gamepad from './systems/Gamepad.js';

const config = {
  type: Phaser.AUTO,
  parent: 'game',
  width: GAME_WIDTH,
  height: GAME_HEIGHT,
  backgroundColor: '#120b1c',
  pixelArt: true,
  roundPixels: true,
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  physics: {
    default: 'arcade',
    arcade: { gravity: { x: 0, y: 0 }, debug: false },
  },
  scene: [
    BootScene,
    TitleScene,
    CityScene,
    ApartmentScene,
    FlowerShopScene,
    ...Object.values(LOCATIONS).map((def) => new LocationScene(def)),
    UIScene,
    PauseScene,
    ControlsScene,
    InventoryScene,
    MissionCompleteScene,
    JournalScene,
    MinigameScene,
    DevScene,
    MapScene,
    BouquetScene,
    FoodMenuScene,
    PlaylistScene,
    SongPlayerScene,
    BeachNightScene,
    ...TRIP_ORDER.map((id) => new TripScene(id)),
    TaxiScene,
    ScrapbookScene,
    CreditsScene,
    RooftopScene,
  ],
};

// Wait for the pixel font so text renders crisply from the first frame.
async function start() {
  try {
    await Promise.race([
      Promise.all([
        document.fonts.load('16px "Press Start 2P"'),
        document.fonts.load('8px "Press Start 2P"'),
        document.fonts.load('700 24px Caveat'),
      ]),
      new Promise((r) => setTimeout(r, 3000)),
    ]);
  } catch (e) {
    /* font failed - fallback monospace is fine */
  }
  document.getElementById('loading')?.remove();
  const game = new Phaser.Game(config);
  Gamepad.start();
  // unlock the credits video player on the first click / key (see ClipPlayer.js)
  ClipPlayer.install((CREDITS_PICTURES.find((p) => p.video) || {}).video || '');
  // handy for debugging in the browser console (and for automated tests)
  window.__GTL = { game, GameState, MissionManager, EventBus, ClipPlayer };
}
start();
