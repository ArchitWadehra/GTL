import Phaser from 'phaser';
import InteriorScene from './InteriorScene.js';
import GameState from '../systems/GameState.js';
import MissionManager from '../systems/MissionManager.js';
import EventBus from '../systems/EventBus.js';
import { ITEMS } from '../data/items.js';
import { DIALOGUE } from '../data/dialogue.js';
import { FLOWERSHOP } from '../data/maps/flowershop.js';
import { refreshCustomBouquet } from '../art/bouquet.js';

export default class FlowerShopScene extends InteriorScene {
  constructor() {
    super('FlowerShop', { music: 'shop', locationName: 'Petal Pushers' });
    this.ambienceAlpha = 0.1;
  }

  buildWorld() {
    this.buildInterior(FLOWERSHOP, 'ground_flowershop');
    const s = FLOWERSHOP.shopkeeper;
    this.shopkeeper = this.addNPC({ id: 'shopkeeper', x: s.x, y: s.y, facing: s.facing });
    this.shopkeeper.body.enable = false; // he's behind the counter
    this.addInteractable({
      x: s.talkPoint.x,
      y: s.talkPoint.y,
      promptY: s.y - 38,
      label: 'Talk to {shop}'.replace('{shop}', this.shopkeeper.name),
      action: () => this.talkShopkeeper(),
    });

    // the bouquet appears on the counter once ordered
    const b = FLOWERSHOP.bouquet;
    this.bouquet = this.add.image(b.x, b.y, 'item_bouquet_roses').setOrigin(0.5, 1).setDepth(200).setVisible(false);
    this.bouquetGlow = this.addGlow(b.x, b.y - 8, 0xfff0a0, 0.6, 0.5);
    this.bouquetGlow.setVisible(false);
    this.addInteractable({
      x: b.talkPoint.x,
      y: b.talkPoint.y,
      promptY: b.y - 26,
      label: 'Take the bouquet',
      enabled: () => this.bouquet.visible,
      action: () => this.collectBouquet(),
    });

    // soft daylight from the shop window
    this.addGlow(160, 40, 0xfff0d0, 3, 0.18);
    this.addGlow(70, 90, 0xffb3d1, 1.6, 0.15);
    this.addGlow(250, 90, 0xffb3d1, 1.6, 0.15);
    this.refreshBouquet();
  }

  bouquetItemId() {
    return `bouquet_${GameState.getFlag('bouquet') || 'peonies'}`;
  }

  refreshBouquet() {
    const show = MissionManager.isObjective('collect_bouquet');
    const id = this.bouquetItemId();
    this.bouquet.setTexture(ITEMS[id].icon).setVisible(show);
    this.bouquetGlow.setVisible(show);
    if (show && !this.bouquetTween) {
      this.bouquetTween = this.tweens.add({ targets: this.bouquet, y: this.bouquet.y - 2, duration: 600, yoyo: true, repeat: -1, ease: 'Sine.inOut' });
    }
  }

  talkShopkeeper() {
    const k = this.shopkeeper;
    if (MissionManager.isObjective('talk_shopkeeper')) {
      let build = false;
      const ready = () => {
        EventBus.emit('npc:talk', 'shopkeeper');
        this.refreshBouquet();
        this.sparkle(this.bouquet.x, this.bouquet.y - 8);
      };
      this.talkTo(k, 'shop_greet', {
        onEvent: (ev) => {
          if (ev === 'shop:buildBouquet') build = true;
        },
        onEnd: () => {
          if (!build) return ready();
          // custom bouquet: open the flower picker, then finish the chat
          this.openBouquetBuilder((mix) => {
            GameState.setFlag('customBouquet', mix);
            refreshCustomBouquet(this, mix);
            this.talkTo(k, 'shop_custom_done', { onEnd: ready });
          });
        },
      });
    } else if (MissionManager.isObjective('collect_bouquet')) {
      this.talkTo(k, 'shop_waiting');
    } else if (MissionManager.isCompleted('m001')) {
      const pool = DIALOGUE.shop_after_mission;
      this.talkTo(k, pool[Phaser.Math.Between(0, pool.length - 1)]);
    } else {
      this.talkTo(k, 'shop_go');
    }
  }

  openBouquetBuilder(onDone) {
    this.openPopup('Bouquet', { onDone });
  }

  collectBouquet() {
    const id = this.bouquetItemId();
    GameState.addItem(id);
    this.bouquet.setVisible(false);
    this.bouquetGlow.setVisible(false);
    this.sparkle(this.player.x, this.player.y - 20);
    // little "item get" pose: bouquet floats above Jash's head
    const held = this.add.image(this.player.x, this.player.y - 34, ITEMS[id].icon).setOrigin(0.5, 1).setDepth(6000);
    this.tweens.add({ targets: held, y: held.y - 8, duration: 500, ease: 'Back.out' });
    this.tweens.add({ targets: held, alpha: 0, delay: 1200, duration: 300, onComplete: () => held.destroy() });
    EventBus.emit('ui:toast', `GOT: ${ITEMS[id].name.toUpperCase()}`, ITEMS[id].icon);
    EventBus.emit('item:collect', id);
    this.time.delayedCall(900, () => this.say('bouquet_pickup'));
  }

  sparkle(x, y) {
    for (let i = 0; i < 10; i++) {
      const s = this.add.image(x, y, 'sparkle').setDepth(7000).setBlendMode(Phaser.BlendModes.ADD);
      const ang = (i / 10) * Math.PI * 2;
      this.tweens.add({
        targets: s,
        x: x + Math.cos(ang) * 18,
        y: y + Math.sin(ang) * 14,
        alpha: 0,
        scale: 0.3,
        duration: 600,
        ease: 'Quad.out',
        onComplete: () => s.destroy(),
      });
    }
  }
}
