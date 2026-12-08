# How the game is put together

A plain-English map for adding missions, places and mini-games later.

## The big picture

```
data/            WHAT happens (story, missions, dialogue, places). Edit freely.
systems/         HOW it happens (saving, missions, cutscenes, music).
missions/        Extra things a mission puts into places (people, items...).
scenes/          The places you walk around, plus menus.
minigames/       Rhythm game, quiz game.
ui/              Dialogue box, phone, tracker, polaroids, story overlays.
art/             Pixel art drawn by code (no image files needed).
```

## How a mission flows

1. **StoryDirector** notices the next mission is `status: 'ready'`.
2. It plays the **act title card** (if this is the first mission of an act)
   and the mission's `intro` (phone messages, dialogue...).
3. **MissionManager** starts the mission. The tracker shows the objectives.
4. Gameplay sends small **events** (entered a place, talked to someone, picked
   something up, won a mini-game). Matching events tick objectives off.
5. Last objective done → MISSION COMPLETE screen → XP → new **memory** polaroid.
6. StoryDirector looks at the next mission. If it's `'planned'`, the tracker
   says "NEXT: MISSION 00X, Coming soon...", and you free-roam.

## Add a mission (step by step)

1. **Data:** in `src/data/missions.js`, fill in the mission's `intro`,
   `objectives` and `reward`, then change `status` to `'ready'`.
2. **Dialogue:** add conversations to `src/data/dialogue.js`.
3. **Script:** in `src/missions/m00X.js`, add what the mission needs inside
   places (see `_template.js`). Example for Mission 002:

   ```js
   setupScene(scene) {
     if (scene.scene.key !== 'Apartment' || !MissionManager.isActive('m002')) return;
     scene.addCarryable({ id: 'sock1', item: 'laundry', x: 60, y: 150 });
     scene.addDropZone({ x: 40, y: 80, accepts: 'laundry', label: 'Put in hamper' });
   }
   ```
   with the objective `{ type: 'deliver', tag: 'laundry', count: 5 }`.
4. **Memory:** give it a caption (and maybe a real photo) in `src/data/memories.js`.

### Objective triggers

| type | sent when... | example |
| --- | --- | --- |
| `scene` | you enter a place | `{ type: 'scene', id: 'FlowerShop' }` |
| `talk` | a conversation reports it | `{ type: 'talk', id: 'shopkeeper' }` |
| `collect` | you pick up an item | `{ type: 'collect', tag: 'food', count: 7 }` |
| `deliver` | you drop a carried thing | `{ type: 'deliver', tag: 'laundry', count: 5 }` |
| `zone` | you walk into an area | `{ type: 'zone', id: 'flowershop_front' }` |
| `minigame` | you win a mini-game | `{ type: 'minigame', id: 'karaoke_till7' }` |
| `event` | any custom moment | `{ type: 'event', id: 'm009:screws_found' }` |

`count` = how many different matching things are needed (shows "3/7").

### Cutscene steps (intros, endings, the finale)

`{ say }`, `{ phone }`, `{ wait }`, `{ actCard }`, `{ memory }`, `{ montage }`,
`{ letter }`, `{ video }`, `{ fadeOut }`, `{ fadeIn }`, `{ pan }`, `{ follow }`,
`{ move }`, `{ face }`, `{ emote }`, `{ music }`, `{ sfx }`, `{ flag }`,
`{ emit }`, `{ call }`. Full list with examples at the top of `src/systems/Cutscene.js`.

## Add a place

**Simple place (no code):** copy `TowerLobby` in `src/data/locations.js`, give
it a new key, then on Ocean Drive (`src/data/maps/city.js`) set the building's
`target` to that key and add a `from_<name>` spawn. Add `opensWith: 'm00X'` to
keep the door locked until that mission.

**Place with special behaviour:** copy `FlowerShopScene.js` and add it to `main.js`.

## Add a mini-game

Add an entry to `src/data/minigames.js` (`type: 'rhythm'` or `'quiz'`; every
option is explained at the top of that file). Start it with
`scene.startMinigame('your_id')`. Winning sends a `minigame` event.

## Your own photos, video and letter

| What | Where |
| --- | --- |
| Photos | put files in `public/memories/`, then set `image:` in `src/data/memories.js` |
| Video message | `public/finale/message.mp4` (name set in `src/data/finale.js`) |
| Anniversary letter | `src/data/finale.js` |

## Developer menu (F2)

While running `npm run dev` (or with `#dev` at the end of the web address),
press **F2** in the game to: jump to any mission, visit any place, play the
mini-game demos, preview the story moments (act card, memory, montage, letter,
video), try carrying, unlock all memories or reset the save.

## Saving

Everything lives in `GameState.state` and saves to the browser automatically.
Old saves are upgraded by `migrate()` in `src/systems/GameState.js`.
