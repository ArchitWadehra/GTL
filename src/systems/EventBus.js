import Phaser from 'phaser';

// One shared event channel so scenes and systems can talk without
// knowing about each other. Example: EventBus.emit('npc:talk', 'shopkeeper')
const EventBus = new Phaser.Events.EventEmitter();
export default EventBus;
