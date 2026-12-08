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
//    choices: [{ text: 'Option', next: 'otherConversation', flag: { name: value }, happy: 10 }]
//    event:   'some:event'   (the game reacts to it, e.g. giving items)
//    happy:   10 or -5      (changes Ishi's happiness bar)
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
    { speaker: 'girlfriend', mood: 'smug', text: "You were THINKING it. Loudly.", happy: 20 },
  ],

  gf_give_sunflowers: [
    { speaker: 'girlfriend', mood: 'happy', text: 'SUNFLOWERS?! Wait. You remembered?!' },
    { speaker: 'jash', mood: 'smug', text: 'Obviously. I remember everything about you.' },
    { speaker: 'thought', text: 'He absolutely guessed.' },
    { speaker: 'girlfriend', mood: 'smug', text: "You guessed, didn't you." },
    { speaker: 'girlfriend', mood: 'love', text: "I don't even care. They're perfect.", happy: 25 },
  ],

  gf_give_peonies: [
    { speaker: 'girlfriend', mood: 'happy', text: 'Peonies?! They look like little pink clouds!' },
    { speaker: 'jash', mood: 'smug', text: 'Fluffy. Pink. Slightly dramatic. Reminded me of someone.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Careful.' },
    { speaker: 'girlfriend', mood: 'love', text: '...Okay, fine. They are gorgeous.', happy: 25 },
  ],

  gf_give_cactus: [
    { speaker: 'girlfriend', mood: 'neutral', text: '...' },
    { speaker: 'girlfriend', mood: 'neutral', text: '...A cactus.' },
    { speaker: 'jash', mood: 'nervous', text: "It's low maintenance! Like y-" },
    { speaker: 'girlfriend', mood: 'angry', text: 'Choose your next word VERY carefully.' },
    { speaker: 'jash', mood: 'nervous', text: "Like our LOVE! Prickly on the outside, but it lasts forever?" },
    { speaker: 'girlfriend', mood: 'smug', text: 'That was the worst save I have ever witnessed.' },
    { speaker: 'girlfriend', mood: 'love', text: "...I'm naming him Kevin. He lives on the windowsill now.", happy: 10 },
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

  // ---------------- MISSION 002: CLEAN SWEEP ----------------
  m002_intro: [
    { speaker: 'girlfriend', mood: 'happy', text: 'Okay. Now that I am officially not mad at you...' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Can we talk about THIS?' },
    { speaker: 'jash', mood: 'nervous', text: 'About... what?' },
    { speaker: 'girlfriend', mood: 'angry', text: 'Socks on the couch. Jeans on the floor. A towel. On. The. Bed.' },
    { speaker: 'girlfriend', mood: 'smug', text: "And dust. So much dust. I wrote my name on the TV, babe." },
    { speaker: 'girlfriend', mood: 'neutral', text: 'You promised you would clean "this weekend". That was three weekends ago.' },
    {
      speaker: 'jash',
      mood: 'nervous',
      text: 'Right. Yes. Cleaning. I love cleaning.',
      choices: [
        { text: 'On it. Right now.', next: 'm002_intro_yes', happy: 5 },
        { text: 'Define "clean"...', next: 'm002_intro_define', happy: -5 },
      ],
    },
  ],
  m002_intro_yes: [
    { speaker: 'girlfriend', mood: 'happy', text: 'Wow. No arguing? Who are you?', next: 'm002_intro_end' },
  ],
  m002_intro_define: [
    { speaker: 'girlfriend', mood: 'angry', text: "'Clean' means I can see the floor, {player}.", next: 'm002_intro_end' },
  ],
  m002_intro_end: [
    { speaker: 'girlfriend', mood: 'smug', text: 'Laundry in the hamper. Dust everything. Snack trash in the bin.' },
    { speaker: 'girlfriend', mood: 'smug', text: "I'll be right here. Supervising." },
  ],
  m002_nag_1: [{ speaker: 'girlfriend', mood: 'smug', text: 'I see a sock. I see a sock looking at me.' }],
  m002_nag_2: [{ speaker: 'girlfriend', mood: 'happy', text: 'You look very attractive holding laundry. Keep going.' }],
  m002_nag_3: [{ speaker: 'girlfriend', mood: 'neutral', text: "Supervisor's report: still messy. Do better." }],
  m002_inspect: [
    { speaker: 'jash', mood: 'smug', text: 'Ta-da. Spotless. Hire me.' },
    { speaker: 'girlfriend', mood: 'neutral', text: 'Hmm. Let me inspect.' },
    { speaker: 'thought', text: 'She runs a finger along the bookshelf like a hotel inspector.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'No dust. Floor visible. The towel is NOT on the bed.' },
    { speaker: 'girlfriend', mood: 'smug', text: '...Except. What is THIS?' },
    { speaker: 'thought', text: 'She holds up a single sock. From under the couch. Where nobody looks.' },
    { speaker: 'jash', mood: 'nervous', text: 'That sock has been there longer than me. It pays rent.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Okay, okay. I am impressed. Thank you, babe.', happy: 20 },
  ],

  // ---------------- MISSION 003: THE GREAT FOOD HEIST ----------------
  m003_intro: [
    { speaker: 'thought', text: "A sound. Low. Rumbling. It's coming from Ishi's stomach." },
    { speaker: 'girlfriend', mood: 'sad', text: 'Babe. I cleaned... I mean, I SUPERVISED so hard. I am starving.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'AND. Tonight we are finally watching "{romcom}".' },
    { speaker: 'jash', mood: 'nervous', text: "The one that's been on our list for... eight months?" },
    { speaker: 'girlfriend', mood: 'angry', text: 'NINE. Months.' },
    {
      speaker: 'girlfriend',
      mood: 'happy',
      text: "So. Dinner. Chilly's has literally everything. Go!",
      choices: [
        { text: "On my way. Don't start the movie.", next: 'm003_intro_yes', happy: 5 },
        { text: 'Can we watch something with explosions?', next: 'm003_intro_no', happy: -5 },
      ],
    },
  ],
  m003_intro_yes: [{ speaker: 'girlfriend', mood: 'love', text: 'Hero. My hero. My food hero.', next: 'm003_intro_end' }],
  m003_intro_no: [
    { speaker: 'girlfriend', mood: 'angry', text: 'There IS an explosion. Of feelings.' },
    { speaker: 'jash', mood: 'nervous', text: "...Chilly's it is.", next: 'm003_intro_end' },
  ],
  m003_intro_end: [{ speaker: 'girlfriend', mood: 'smug', text: 'Surprise me. But not with anything weird.' }],
  m003_nag: [
    [{ speaker: 'girlfriend', mood: 'sad', text: 'Food. Food food food. FOOD.' }],
    [{ speaker: 'girlfriend', mood: 'neutral', text: "Chilly's is on Ocean Drive. Follow the smell of happiness." }],
    [{ speaker: 'girlfriend', mood: 'smug', text: "I've watched the trailer four times. Hurry." }],
  ],
  m003_chilly_hello: [
    { speaker: 'chilly', mood: 'happy', text: "Welcome to Chilly's! You've got the look of a man on a mission." },
    { speaker: 'jash', mood: 'smug', text: 'Dinner. Movie night. High stakes.' },
    { speaker: 'chilly', mood: 'smug', text: 'Say no more. Here is the menu. Take your time. Not too much time.' },
  ],
  m003_chilly_done: [
    { speaker: 'thought', text: 'Pans flip. Something sizzles. Chilly is cooking with his whole heart.' },
    { speaker: 'chilly', mood: 'happy', text: '*DING!* One bag of happiness. It is on the counter. Go, go, it is getting cold!' },
  ],
  m003_chilly_wait: [{ speaker: 'chilly', mood: 'happy', text: 'Your bag is on the counter, my friend. Run!' }],
  m003_chilly_after: [
    { speaker: 'chilly', mood: 'smug', text: 'Back again? She liked it, huh. They always do.' },
  ],
  takeout_pickup: [{ speaker: 'thought', text: 'Warm. Heavy. Smells incredible. Must get home before I eat it myself.' }],
  m003_home: [
    { speaker: 'girlfriend', mood: 'love', text: 'FOOD! You are back! And it smells like heaven in a bag.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Couch. Now. Movie is ready. Phones DOWN.' },
  ],

  // ---------------- MISSION 004: TILL 7 AM ----------------
  m004_intro: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Babe. Our playlist. It is SO old.' },
    { speaker: 'girlfriend', mood: 'sad', text: 'I have heard every song four hundred times. I know when you breathe in the chorus.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Make me a new one? Seven songs. The PERFECT seven.' },
    {
      speaker: 'girlfriend',
      mood: 'love',
      text: 'And then take me somewhere with it. Somewhere with stars.',
      choices: [
        { text: 'Seven songs. Somewhere with stars. Deal.', next: 'm004_intro_yes', happy: 5 },
        { text: 'Can one of them be my song?', next: 'm004_intro_mine', happy: 0 },
      ],
    },
  ],
  m004_intro_yes: [{ speaker: 'girlfriend', mood: 'love', text: 'This is why I keep you around.', next: 'm004_intro_end' }],
  m004_intro_mine: [
    { speaker: 'girlfriend', mood: 'smug', text: 'You do not have a song. You have a hum.' },
    { speaker: 'jash', mood: 'nervous', text: 'It is a GOOD hum.', next: 'm004_intro_end' },
  ],
  m004_intro_end: [
    { speaker: 'thought', text: 'Seven songs, hidden all over Ocean Drive. Glowing cassettes. (Press M for the big map.)' },
  ],
  m004_all_found: [{ speaker: 'thought', text: "That's all seven. Now the hard part: the ORDER. A playlist is a story." }],
  m004_made: [
    { speaker: 'thought', text: 'TILL 7 AM. Seven songs. One very important girl. Time to pick her up.' },
  ],
  m004_nag: [
    [{ speaker: 'girlfriend', mood: 'happy', text: 'Is it ready? Is it? Can I peek? No? Okay.' }],
    [{ speaker: 'girlfriend', mood: 'smug', text: 'If there is no song from the car ride, we are breaking up. Kidding. Mostly.' }],
  ],
  m004_invite: [
    { speaker: 'jash', mood: 'smug', text: 'Playlist: done. Stars: outside. Shoes: on?' },
    { speaker: 'girlfriend', mood: 'nervous', text: 'The BEACH? At NIGHT? Right NOW?' },
    { speaker: 'girlfriend', mood: 'love', text: '...Give me two minutes. Okay, ten. Okay, twenty.' },
  ],
  m004_beach_arrive: [
    { speaker: 'thought', text: 'The sand is still warm. The sea is loud. The city is asleep.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'A blanket? Fairy lights? Who are you and what have you done with my boyfriend?' },
    { speaker: 'girlfriend', mood: 'love', text: 'Okay. Press play. I am ready.' },
  ],
  m004_player_intro: [
    { speaker: 'thought', text: 'Seven songs. LEFT and RIGHT to switch. Let her hear every one.' },
  ],
  m004_sunrise: [
    { speaker: 'girlfriend', mood: 'nervous', text: 'Wait. Is that... the SUN?' },
    { speaker: 'jash', mood: 'smug', text: 'It is 7 AM. We did it. Again.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Best playlist ever made. Do not tell anyone, but I am keeping it forever.', happy: 10 },
    { speaker: 'girlfriend', mood: 'happy', text: 'Now carry me home. My legs are asleep. All of me is asleep.' },
  ],

  // ---------------- MISSION 007: THE GREAT GETAWAY ----------------
  m007_intro: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Babe. Do you know where all our trip stuff is?' },
    { speaker: 'girlfriend', mood: 'sad', text: 'The photos. The souvenirs. The wristband. I looked EVERYWHERE.' },
    { speaker: 'jash', mood: 'smug', text: 'Then we go back. To every single place. And we make a scrapbook.' },
    {
      speaker: 'girlfriend',
      mood: 'love',
      text: 'All of them? Lucknow, Ahmedabad, Rishikesh, Sikkim... THAILAND?',
      choices: [
        { text: 'All of them. Pack a bag.', next: 'm007_intro_yes', happy: 5 },
        { text: 'Okay but I sit by the window.', next: 'm007_intro_window', happy: 2 },
      ],
    },
  ],
  m007_intro_yes: [{ speaker: 'girlfriend', mood: 'love', text: 'Best. Boyfriend. Ever. The taxi is by the beach. GO GO GO.' }],
  m007_intro_window: [
    { speaker: 'girlfriend', mood: 'smug', text: 'You can have the window. I get the snacks. ALL the snacks.' },
    { speaker: 'thought', text: 'The taxi stand is by the beach. (Press B any time to look at the scrapbook.)' },
  ],
  m007_nag: [
    [{ speaker: 'girlfriend', mood: 'happy', text: 'Is the scrapbook full yet? I want to see EVERYTHING.' }],
    [{ speaker: 'girlfriend', mood: 'smug', text: 'Did you find the matching shoes yet? I know they are out there.' }],
  ],
  m007_show: [
    { speaker: 'jash', mood: 'smug', text: 'Five places. Every souvenir. Every photo. One scrapbook.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Give it. GIVE IT. Okay. Okay okay okay.' },
  ],
  m007_after: [
    { speaker: 'girlfriend', mood: 'sad', text: 'I am not crying. The puppy page just... got me.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Same person. Every trip. Every photo. Lucky me.', happy: 12 },
  ],

  // ---------------- MISSION 008: THE GREAT REVERSAL ----------------
  m008_intro: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Babe. Can you pass me the moteri?' },
    { speaker: 'jash', mood: 'nervous', text: 'The... what?' },
    { speaker: 'girlfriend', mood: 'smug', text: 'The MOTERI. And get me some panda thaani while you are up.' },
    { speaker: 'jash', mood: 'nervous', text: 'Is that... a new kind of panda?' },
    { speaker: 'girlfriend', mood: 'angry', text: 'After ALL this time you still do not speak my language?!' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Okay. Lesson time. Come here.' },
  ],
  m008_lesson: [
    { speaker: 'girlfriend', mood: 'smug', text: 'I say a word. You tell me how I would REALLY say it.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Three wrong answers and you have to start again. Ready?' },
  ],
  m008_passed: [
    { speaker: 'girlfriend', mood: 'love', text: 'You passed! You are now fluent in Ishi. Very rare skill.', happy: 8 },
    { speaker: 'girlfriend', mood: 'smug', text: 'Now. Panda thaani. Chop chop.' },
  ],
  m008_waiting: [{ speaker: 'girlfriend', mood: 'sad', text: 'Panda... thaani... I am drying up like a raisin...' }],
  m008_fridge: [
    { speaker: 'thought', text: 'One bottle of panda thaani. Ice cold. As requested.' },
  ],
  m008_give: [
    { speaker: 'jash', mood: 'smug', text: 'One panda thaani, madam. And here is your moteri.' },
    { speaker: 'girlfriend', mood: 'love', text: 'He speaks my language! Finally! My work here is done.', happy: 10 },
    { speaker: 'girlfriend', mood: 'happy', text: 'Toodbye gwo. I mean. Goodbye two. I mean... never mind. Come sit.' },
  ],

  // ---------------- MISSION 010: THE REASON BEHIND IT ALL ----------------
  m010_key: [
    { speaker: 'thought', text: 'An envelope from the Department of Telepathy. Inside: one small brass key.' },
    { speaker: 'thought', text: 'A tag on it says: POST BOX. Ocean Drive. West end.' },
  ],
  m010_postbox_locked: [{ speaker: 'thought', text: 'The post box is locked. I need a key.' }],
  m010_postbox: [
    { speaker: 'thought', text: 'The key fits. Inside: a tiny heart-shaped pen drive. And a note in her handwriting.' },
    { speaker: 'thought', text: '"Social Cafe. The rooftop. Tonight. Bring this. Wear something nice. -I"' },
    { speaker: 'jash', mood: 'nervous', text: 'Social Cafe. Where it all started.' },
  ],
  m010_meet: [
    { speaker: 'thought', text: 'She is standing by the railing. Long black dress. The whole city lit up behind her.' },
    { speaker: 'ishi_rooftop', mood: 'love', text: 'You found the note.' },
    { speaker: 'jash', mood: 'nervous', text: 'You look... I forgot every word I know. Again. Same as the first date.' },
    { speaker: 'ishi_rooftop', mood: 'happy', text: 'Downstairs. Table 4. You knocked over the sugar.' },
    { speaker: 'ishi_rooftop', mood: 'love', text: 'The flowers, the food, the songs, the trips... Every place in this city was us.' },
    { speaker: 'ishi_rooftop', mood: 'smug', text: 'Look.' },
  ],
  m010_watch: [
    { speaker: 'ishi_rooftop', mood: 'nervous', text: 'And... I made you something. The pen drive. Watch it with me?' },
    { speaker: 'jash', mood: 'love', text: 'Always.' },
  ],
  m010_end: [
    { speaker: 'ishi_rooftop', mood: 'love', text: 'Happy anniversary, Jash.', happy: 100 },
    { speaker: 'jash', mood: 'love', text: 'Happy anniversary, Ishi.' },
    { speaker: 'thought', text: 'The city glows. Somewhere below, table 4 is empty. Up here, it is just us.' },
  ],
  rooftop_after: [{ speaker: 'ishi_rooftop', mood: 'love', text: 'Stay a little longer? The view is better with you in it.' }],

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
        { text: 'Peonies (soft and fluffy)', next: 'shop_pick_peonies', flag: { bouquet: 'peonies' } },
        { text: 'Sunflowers (bright and bold)', next: 'shop_pick_sunflowers', flag: { bouquet: 'sunflowers' } },
        { text: 'A custom bouquet (build it myself)', next: 'shop_pick_custom', flag: { bouquet: 'custom' } },
      ],
    },
  ],
  shop_pick_peonies: [
    { speaker: 'shopkeeper', mood: 'happy', text: 'Peonies! Soft, fluffy, impossible to stay mad at. Good call.', next: 'shop_after_pick' },
  ],
  shop_pick_custom: [
    { speaker: 'shopkeeper', mood: 'love', text: 'A custom job! Now THAT is how you say sorry.' },
    { speaker: 'shopkeeper', mood: 'happy', text: 'Peonies, lilies, baby\'s breath, daisies. Up to ten. Go wild.', event: 'shop:buildBouquet' },
  ],
  shop_custom_done: [
    { speaker: 'shopkeeper', mood: 'happy', text: 'Look at that. You made that. With your own two panicking hands.', next: 'shop_after_pick' },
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
    { speaker: 'thought', text: 'Social Cafe. Our first date was right here. Table 4. (It opens in the final mission.)' },
  ],
  locked_restaurant: [
    { speaker: 'sign', text: "CHILLY'S - Sushi! Pizza! Biryani! Everything! Opening for dinner soon." },
    { speaker: 'thought', text: "Smells amazing. I'll come back when I'm on a food mission." },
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
