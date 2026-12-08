// ============================================================
//  DIALOGUE: every line in the game lives here.
//
//  A conversation is a list of lines:
//    { speaker: 'girlfriend', mood: 'angry', text: 'Hello.' }
//
//  speaker: a key from characters.js ('jash', 'girlfriend', ...)
//           or 'system' / 'sign' / 'thought' for narration.
//  mood:    neutral | happy | angry | smug | love | nervous | sad
//  text:    what they say. {gf} = girlfriend's name, {player} = Jash.
//
//  Optional extras on a line:
//    choices: [{ text: 'Option', next: 'otherConversation', flag: { name: value } }]
//    event:   'some:event'   (the game reacts to it, e.g. giving items)
// ============================================================

export const DIALOGUE = {
  // ---------------- OPENING ----------------
  intro_thoughts: [
    { speaker: 'thought', text: "'k.' ...Lowercase k. With a full stop." },
    { speaker: 'thought', text: 'This is a level five emergency.' },
    { speaker: 'jash', mood: 'nervous', text: 'Okay. Think, {player}. What fixes everything?' },
    { speaker: 'jash', mood: 'happy', text: 'Flowers. Flowers fix everything.' },
    { speaker: 'jash', mood: 'neutral', text: "There's a flower shop somewhere on Ocean Drive. East, I think? Let's go." },
  ],

  // ---------------- GIRLFRIEND ----------------
  gf_waiting_first: [
    { speaker: 'girlfriend', mood: 'angry', text: 'Oh. You.' },
    { speaker: 'jash', mood: 'nervous', text: 'Hey, babe! You look... radiant. Is that a new...' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Finish that sentence. I dare you.' },
    { speaker: 'jash', mood: 'nervous', text: '...air of mystery?' },
    { speaker: 'girlfriend', mood: 'angry', text: "Funny. I don't see any flowers in your hands, {player}." },
    { speaker: 'jash', mood: 'nervous', text: 'What did I even do?' },
    { speaker: 'girlfriend', mood: 'smug', text: 'You know what you did.' },
    { speaker: 'thought', text: 'He did not know what he did.' },
    { speaker: 'girlfriend', mood: 'neutral', text: 'Petal Pushers. East end of Ocean Drive. Go.' },
    { speaker: 'girlfriend', mood: 'angry', text: "And no gas station roses. I WILL know." },
  ],

  gf_waiting_random: [
    [{ speaker: 'girlfriend', mood: 'smug', text: 'Still no flowers? Bold strategy. Let us see how it plays out.' }],
    [{ speaker: 'girlfriend', mood: 'angry', text: "I'm not mad. I'm just standing here. Menacingly." }],
    [{ speaker: 'girlfriend', mood: 'neutral', text: 'The flower shop is EAST, babe. Walk towards the money you are about to spend.' }],
    [
      { speaker: 'jash', mood: 'happy', text: 'Can I at least get a hint about what I did?' },
      { speaker: 'girlfriend', mood: 'smug', text: 'Sure. Hint: flowers.' },
    ],
    [{ speaker: 'girlfriend', mood: 'angry', text: 'Every second you stand here is a second you are not at the flower shop.' }],
  ],

  gf_has_bouquet_intro: [
    { speaker: 'jash', mood: 'nervous', text: 'So... I got you something.' },
    { speaker: 'girlfriend', mood: 'neutral', text: "Hm. Let's see it, then." },
  ],

  gf_give_roses: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Red roses.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Classic. Predictable. The default apology setting.' },
    { speaker: 'girlfriend', mood: 'love', text: '...I love them. Shut up.' },
    { speaker: 'jash', mood: 'happy', text: "I didn't say anything!" },
    { speaker: 'girlfriend', mood: 'smug', text: "You were THINKING it. Loudly." },
  ],

  gf_give_sunflowers: [
    { speaker: 'girlfriend', mood: 'happy', text: 'SUNFLOWERS?! Wait. You remembered?!' },
    { speaker: 'jash', mood: 'smug', text: 'Obviously. I remember everything about you.' },
    { speaker: 'thought', text: 'He absolutely guessed.' },
    { speaker: 'girlfriend', mood: 'smug', text: "You guessed, didn't you." },
    { speaker: 'girlfriend', mood: 'love', text: "I don't even care. They're perfect." },
  ],

  gf_give_cactus: [
    { speaker: 'girlfriend', mood: 'neutral', text: '...' },
    { speaker: 'girlfriend', mood: 'neutral', text: '...A cactus.' },
    { speaker: 'jash', mood: 'nervous', text: "It's low maintenance! Like y-" },
    { speaker: 'girlfriend', mood: 'angry', text: 'Choose your next word VERY carefully.' },
    { speaker: 'jash', mood: 'nervous', text: "Like our LOVE! Prickly on the outside, but it lasts forever?" },
    { speaker: 'girlfriend', mood: 'smug', text: 'That was the worst save I have ever witnessed.' },
    { speaker: 'girlfriend', mood: 'love', text: "...I'm naming him Kevin. He lives on the windowsill now." },
  ],

  gf_why_upset: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Okay. Real question. Do you actually know why I was upset?' },
    {
      speaker: 'jash',
      mood: 'nervous',
      text: '(Think fast...)',
      choices: [
        { text: 'Because I forgot something?', next: 'gf_why_forgot' },
        { text: 'Because I am a disaster?', next: 'gf_why_disaster' },
        { text: '...You were hungry?', next: 'gf_why_hungry' },
      ],
    },
  ],
  gf_why_forgot: [
    { speaker: 'girlfriend', mood: 'smug', text: 'Warmer. You ALWAYS forget something.' },
    { speaker: 'girlfriend', mood: 'neutral', text: "But no. It's not that simple.", next: 'gf_reveal' },
  ],
  gf_why_disaster: [
    { speaker: 'girlfriend', mood: 'happy', text: "Yes, but that's not new information." },
    { speaker: 'girlfriend', mood: 'neutral', text: "That's not it though.", next: 'gf_reveal' },
  ],
  gf_why_hungry: [
    { speaker: 'girlfriend', mood: 'angry', text: '...' },
    { speaker: 'girlfriend', mood: 'smug', text: "Okay, I'm ALWAYS a little hungry. But no.", next: 'gf_reveal' },
  ],
  gf_reveal: [
    { speaker: 'girlfriend', mood: 'sad', text: "Have you ever noticed how this whole city feels kind of... familiar?" },
    { speaker: 'girlfriend', mood: 'sad', text: "The café. The restaurant. That rooftop." },
    { speaker: 'girlfriend', mood: 'neutral', text: 'Look around sometime, {player}. Really look.' },
    { speaker: 'jash', mood: 'nervous', text: 'That is... weirdly deep for a Tuesday.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Anyway! Mission accomplished, champ. Here. Take this.' },
    { speaker: 'system', text: 'Received: KISS COUPON (x1)', event: 'reward:coupon' },
    { speaker: 'girlfriend', mood: 'smug', text: "Don't get used to it. Tomorrow you're on dinner duty." },
    { speaker: 'girlfriend', mood: 'love', text: 'Now come here, idiot.' },
  ],

  gf_after_random: [
    [{ speaker: 'girlfriend', mood: 'smug', text: 'The flowers are in water. Unlike your excuses.' }],
    [{ speaker: 'girlfriend', mood: 'happy', text: "I'm still happy, by the way. Don't ruin it." }],
    [{ speaker: 'girlfriend', mood: 'love', text: 'You did good today, champ.' }],
    [
      { speaker: 'jash', mood: 'smug', text: 'So... about that coupon.' },
      { speaker: 'girlfriend', mood: 'smug', text: 'Terms and conditions apply.' },
    ],
    [{ speaker: 'girlfriend', mood: 'neutral', text: "Next mission? Oh, you'll know when I'm upset. Your phone will know first." }],
  ],

  // ---------------- SHOPKEEPER ----------------
  shop_greet: [
    { speaker: 'shopkeeper', mood: 'happy', text: 'Welcome to Petal Pushers! Let me guess...' },
    { speaker: 'shopkeeper', mood: 'smug', text: "Phone buzzed. 'URGENT: GIRLFRIEND NOT HAPPY.' Am I right?" },
    { speaker: 'jash', mood: 'nervous', text: 'How did you-' },
    { speaker: 'shopkeeper', mood: 'neutral', text: 'Son, I have been doing this for thirty years. You have the look. Panicked. Sweaty. Slightly sunburnt.' },
    {
      speaker: 'shopkeeper',
      mood: 'happy',
      text: "So! What's it gonna be?",
      choices: [
        { text: 'Red roses (classic)', next: 'shop_pick_roses', flag: { bouquet: 'roses' } },
        { text: 'Sunflowers (bold)', next: 'shop_pick_sunflowers', flag: { bouquet: 'sunflowers' } },
        { text: 'A tiny cactus (risky)', next: 'shop_pick_cactus', flag: { bouquet: 'cactus' } },
      ],
    },
  ],
  shop_pick_roses: [
    { speaker: 'shopkeeper', mood: 'neutral', text: 'Roses. Safe. Respectable. Nobody has ever been dumped over roses.', next: 'shop_after_pick' },
  ],
  shop_pick_sunflowers: [
    { speaker: 'shopkeeper', mood: 'happy', text: 'Sunflowers! Ooh, a man of taste. Or a man of luck.', next: 'shop_after_pick' },
  ],
  shop_pick_cactus: [
    { speaker: 'shopkeeper', mood: 'nervous', text: '...A cactus.' },
    { speaker: 'shopkeeper', mood: 'smug', text: 'You like living dangerously. I respect that. I will put a bow on it.', next: 'shop_after_pick' },
  ],
  shop_after_pick: [
    { speaker: 'shopkeeper', mood: 'neutral', text: 'Funny... you look familiar. Were you in here years ago? Same panicked face?' },
    { speaker: 'jash', mood: 'neutral', text: "Pretty sure it's my first time here." },
    { speaker: 'shopkeeper', mood: 'sad', text: "Hm. This whole street feels like that sometimes. Like I've seen it in somebody's dream." },
    { speaker: 'shopkeeper', mood: 'happy', text: "Anyway! Your bouquet is on the counter. On the house. Love's the only currency I take today." },
  ],
  shop_waiting: [{ speaker: 'shopkeeper', mood: 'smug', text: "Bouquet's right there on the counter, son. It won't walk to her by itself." }],
  shop_go: [{ speaker: 'shopkeeper', mood: 'happy', text: 'Go on, get out of here! She is waiting!' }],
  shop_after_mission: [
    [{ speaker: 'shopkeeper', mood: 'smug', text: 'Back already? What did you do NOW?' }],
    [{ speaker: 'shopkeeper', mood: 'happy', text: 'Word on the street is she named a cactus Kevin. Or was that someone else?' }],
    [{ speaker: 'shopkeeper', mood: 'neutral', text: 'Tip from a professional: the best flowers are the ones you bring for no reason.' }],
  ],

  // ---------------- THINGS & PLACES ----------------
  bouquet_pickup: [{ speaker: 'thought', text: 'Got it. Now get home before she changes the wifi password.' }],

  apt_photos: [
    { speaker: 'thought', text: 'Photos of the two of you. A beach. A rooftop. A very blurry karaoke night.' },
    { speaker: 'thought', text: "Weird... these places look exactly like the ones outside." },
  ],
  apt_tv: [{ speaker: 'thought', text: "Paused on a rom-com she wanted to watch WITH you. It has been paused for three days." }],
  apt_fridge: [{ speaker: 'thought', text: 'Hot sauce, half a lemon, and regret.' }],
  apt_bed: [{ speaker: 'thought', text: 'No time for naps. You are in the dog house, buddy.' }],
  apt_window: [{ speaker: 'thought', text: 'The sunset is doing that thing again. It always seems to be sunset here.' }],
  apt_plant: [{ speaker: 'thought', text: 'A plant named Gerald. Gerald has seen things.' }],
  apt_kevin: [{ speaker: 'thought', text: 'Kevin the cactus, sitting proudly by the stove. Thriving.' }],

  shop_buckets: [{ speaker: 'thought', text: 'Tulips. They are judging you. Silently.' }],
  shop_cooler: [{ speaker: 'thought', text: "A cooler full of orchids. The price tag says 'IF YOU HAVE TO ASK...'" }],
  shop_plants: [{ speaker: 'thought', text: "A succulent with a sticky note: 'ALSO SINGLE.'" }],

  locked_cafe: [
    { speaker: 'sign', text: "SOCIAL CAFE - CLOSED FOR A PRIVATE EVENT." },
    { speaker: 'thought', text: 'This place feels... familiar. (Coming in a future mission.)' },
  ],
  locked_restaurant: [
    { speaker: 'sign', text: "CHILLY'S BAR & GRILL - Kitchen reopening soon!" },
    { speaker: 'thought', text: 'Smells like fajitas and old date nights. (Coming in a future mission.)' },
  ],
  locked_karaoke: [
    { speaker: 'thought', text: 'Through the door you hear someone absolutely destroying a power ballad.' },
    { speaker: 'thought', text: 'Not tonight. (Coming in a future mission.)' },
  ],
  locked_tower: [
    { speaker: 'sign', text: "SKYLINE TOWER - ROOFTOP ACCESS: RESERVED." },
    { speaker: 'thought', text: 'Reserved? For who? (Coming in a future mission.)' },
  ],
  road_closed: [{ speaker: 'sign', text: 'ROAD CLOSED. The rest of the city is still being built.' }],
  sandcastle: [{ speaker: 'thought', text: "Someone wrote '{player} + {gf}' on this sandcastle. ...Who did this?" }],
  mailbox: [{ speaker: 'thought', text: 'A mailbox. Somebody left a love letter half-sticking out. Not yours to read. Yet.' }],
  apt_door_locked: [{ speaker: 'thought', text: 'Not without flowers. You value your life.' }],
};

// Short one-liners for people walking around the city.
export const BARKS = {
  tourist: [
    "Is it ALWAYS sunset here? I've been here all day and it's always sunset.",
    'Excuse me, which way to the beach? ...Oh. Right. The giant ocean.',
    'I came for one week. That was three years ago.',
  ],
  jogger: ["Can't stop! Leg day!", 'Flower shop? Far east end! Keep running!', 'Hydrate or die-drate!'],
  grandma: [
    'You look like a young man in trouble. Flowers. It is always flowers.',
    'In my day we wrote letters. LONG letters. With feelings!',
    'Fifty years married. The secret? Agree, then do what you want.',
  ],
  skater: ['Yo, nice shirt. Very 1986.', 'Girlfriend mad? Classic. Mine too. Probably.', 'Watch out for the cars, man. They never stop.'],
  vendor: ['Coconuts! Fresh coconuts! ...Okay they are a little old.', 'Ocean Drive, my friend. Where love goes to get sunburnt.'],
  sunbather: ["Shh. I'm working on my tan.", 'Somebody wrote names on that sandcastle. Cute.'],
  cat: ['Meow.', 'Mrrrow?', '...meow.'],
};

export const CAT_REPLY = '...Same, buddy. Same.';
