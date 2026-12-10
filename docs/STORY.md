# The Story: Grand Theft Love

This is the **canonical storyline**. The game is a gift **for Jash to play**;
the letter and video at the end are **from Ishi to Jash**.
✅ = built and tested. "Planned" missions are skipped by the game until they are built.

The arc: **comedy → shared experiences → inside jokes → heartfelt.**
Ishi is in every mission. Each mission ends with a **memory** (a polaroid) for
the scrapbook, and the city slowly reveals that every place in it is part of
your relationship.

| Act | Missions | Feeling |
| --- | --- | --- |
| **Act 1: The Boyfriend Survival Guide** | 001-003 | Funny, chaotic, everyday life |
| **Act 2: Things We Do Together** | 004-006 | Shared interests and experiences |
| **Act 3: The Language Nobody Else Understands** | 007-009 | Inside jokes, private universe |
| **Final Mission: The Reason Behind It All** | 010 | Heartfelt |

Each act starts with a full-screen title card (already built).

---

## Act 1: The Boyfriend Survival Guide

### Mission 001: The First Delivery ✅
Find the flower shop and choose a bouquet: peonies, sunflowers, or a **custom
bouquet** (up to 10 flowers from peonies, lilies, baby's breath and daisies).
The custom bouquet makes Ishi the happiest. Memory: *The First Delivery*.

### Mission 002: Operation: Clean Sweep ✅
The apartment is a disaster zone. Laundry into the hamper, dust the furniture
with the duster, trash into the bin, then show Ishi. Memory: *Clean Sweep*.

### Mission 003: The Great Food Heist ✅
Go to Chilly's, order up to 5 dishes from the menu (sushi, pizza, biryani,
tacos, chole bhature, dal paranthe, donuts, cake, ice cream), take the bag
home and eat with Ishi on the floor while watching *the much-pending rom-com*.
Memory: *The Food Heist*.

## Act 2: Things We Do Together

### Mission 004: Till 7 AM ✅
Find 7 cassettes (songs) hidden around Ocean Drive (the map shows them), put
them in order to make the playlist, go to the beach at night with Ishi, and
switch songs while she comments on each one, until the sun comes up at 7 AM.
**Waiting for:** the song audio files (optional).

### Mission 005: Two Player Mode ✅
The **Player Two Arcade** on Ocean Drive. Five machines, all played together:
a co-op door puzzle (Ishi reads the instructions, you switch between the two
of them), a racer, air hockey (Ishi always wins), the claw machine (the white
bunny) and a dance pad. Win all five, then give Ishi the bunny.

### Mission 006: Dance Like Nobody's Watching ✅
A hidden door in the alley next to Social Cafe. The keypad wants a date:
**18122024**. Inside the secret club, teach Ishi the *saree ke fall sa* hook
step (she fails, "aapse na ho paaye"), then dance to *Chunnari Chunnari* and
finish with a spin. Put `public/songs/chunnari.mp3` in for the real song.

## Act 3: The Language Nobody Else Understands

### Mission 007: The Great Getaway ✅
Take the taxi on Ocean Drive to **Lucknow, Ahmedabad, Rishikesh, Sikkim and
Thailand**. In each place, find the souvenirs (they become **stickers**) and
take the **polaroid**. Show Ishi the finished scrapbook (B opens it any time).
**Waiting for:** the 5 real trip photos.

### Mission 008: The Great Reversal ✅
Ishi teaches her reversed language: a quiz where you pick the reversed version
of each word (*thanda paani* → *panda thaani*, *remote* → *moteri*). Then bring
her panda thaani from the fridge.

### Mission 009: The Department of Telepathy ✅
Floor 42 of Skyline Tower (the left elevator in the lobby). The very strict
**Officer Sharma** runs three tests: read Ishi's signals (pouty face, hungry,
👉😎👈...), find the five missing screws 🔩 (with a bad pun for each), and say
*the word* (Kuchupuchu). Request for shared brain cell #0: approved. The prize
is a huge box with one tiny key: **the post box key**.

## Final Mission 010: The Reason Behind It All ✅
After the Department of Telepathy, Jash gets **a key**. It opens the post box on
Ocean Drive: inside is a pen drive and a note. The note sends him to **Social
Cafe**, the place of their first date. Up the stairs is the rooftop bar, the
**Skyline Bar**, where Ishi is waiting in a black dress. They watch every
memory, then the **letter** together (the video is switched off for now). A kiss
on the cheek, fireworks, *HAPPY ANNIVERSARY*, and then a surprise: the friends
are all on the rooftop (Mehek and Archit, Adarsh jumping, the poker table with
Mardav, Karni, Ayush and Ankur, Nikhil and Suvarchala clapping, Aish with
champagne). Free roam after that; talk to everyone.
**Waiting for:** the letter text.

---

## Where things are on Ocean Drive

| Place | Missions |
| --- | --- |
| Flamingo Apartments | 001, 002 |
| Petal Pushers | 001 |
| Social Cafe → rooftop Skyline Bar | 010 (the first date, and the ending) |
| Chilly's | 003 |
| Cassettes around the city, then the beach at night | 004 |
| Player Two Arcade (purple building) | 005 |
| Alley next to Social Cafe → secret club | 006 |
| Taxi stand → 5 trip places | 007 |
| Apartment | 008 |
| Skyline Tower lobby → Department of Telepathy | 009 |
| Post box on Ocean Drive | 010 |

**The end:** after the rooftop party, talk to Ishi and pick "End the game"
to roll the credits (text in `src/data/credits.js`). Pictures go on the
left: add your own pixel art as `public/credits/01.png` etc. and list it in
`CREDITS_PICTURES`; without one, the memory photo is pixelated instead.
Credits music: `public/songs/credits.mp3` (the title tune plays if missing).

Just for fun (no mission): the **jetski** at the water's edge on the west
beach. Press E to ride it around the sea, E again to go back to the beach.

The "ROAD CLOSED" side street can open in a later act to reveal a new district.
