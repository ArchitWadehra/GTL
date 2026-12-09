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
//
//  Voice notes (from the questionnaire):
//    Ishi: calls him "Jash" (or "Kuchupuchu" when being cute). Says helo,
//          okie, oooooh, hmph, hmm, "I'm hungry", hihihihihi.
//    Jash: calls her "Ichi" (or "Kuchupuchu"). Says WOOOOOOH, LETSGOOO, YANS.
//          Forgetful but very smart, late to everything, bites his nails.
// ============================================================

export const DIALOGUE = {
  // ---------------- OPENING ----------------
  intro_thoughts: [
    { speaker: 'thought', text: "'hmph.' ...Lowercase. Full stop. No emoji. No sticker." },
    { speaker: 'thought', text: 'NO STICKER. This is a level five emergency.' },
    { speaker: 'jash', mood: 'nervous', text: 'Okay. Think, Jash. What did I do? ...What did I NOT do?' },
    { speaker: 'thought', text: 'He bites a nail. It does not help.' },
    { speaker: 'jash', mood: 'happy', text: "Doesn't matter. Flowers. I never get the flowers wrong." },
    { speaker: 'jash', mood: 'neutral', text: "There's a flower shop somewhere on Ocean Drive. East, I think? LETSGOOO." },
  ],

  // ---------------- GIRLFRIEND ----------------
  gf_waiting_first: [
    { speaker: 'girlfriend', mood: 'angry', text: 'Oh. Helo. You.' },
    { speaker: 'jash', mood: 'nervous', text: 'Hey, Ichi! You look... radiant. Is that a new...' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Finish that sentence. I dare you.' },
    { speaker: 'jash', mood: 'nervous', text: '...air of mystery?' },
    { speaker: 'girlfriend', mood: 'angry', text: 'Hmph.' },
    { speaker: 'jash', mood: 'nervous', text: 'What did I even do?' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Check your phone, Jash. Check it properly.' },
    { speaker: 'thought', text: 'He checks his phone. 3% battery. He does not check it properly.' },
    { speaker: 'girlfriend', mood: 'neutral', text: "And don't come back empty-handed. Petal Pushers. East on Ocean Drive, right after Skyline Tower." },
  ],

  gf_waiting_random: [
    [{ speaker: 'girlfriend', mood: 'angry', text: 'Hmm.' }],
    [{ speaker: 'girlfriend', mood: 'smug', text: "I'm not mad. I'm just standing here. Menacingly." }],
    [{ speaker: 'girlfriend', mood: 'neutral', text: 'The flower shop is EAST, Jash. You know this. You have been there a hundred times.' }],
    [
      { speaker: 'jash', mood: 'happy', text: 'Can I at least get a hint about what I did?' },
      { speaker: 'girlfriend', mood: 'smug', text: 'Hint: it is on your phone. There are forty-seven of them.' },
    ],
    [{ speaker: 'girlfriend', mood: 'angry', text: 'Every second you stand here is a second you are not at the flower shop.' }],
  ],

  gf_has_bouquet_intro: [
    { speaker: 'jash', mood: 'nervous', text: 'So... I got you something.' },
    { speaker: 'girlfriend', mood: 'neutral', text: "Hmm. Let's see it, then." },
  ],

  gf_give_roses: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Red roses.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Classic. Predictable. The default apology setting.' },
    { speaker: 'girlfriend', mood: 'love', text: '...I love them. Shut up.', happy: 20 },
  ],

  gf_give_sunflowers: [
    { speaker: 'girlfriend', mood: 'happy', text: 'SUNFLOWERS?! Oooooh. Look how happy they are.' },
    { speaker: 'jash', mood: 'smug', text: 'Bright, loud, impossible to ignore. Reminded me of someone.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Careful.' },
    { speaker: 'girlfriend', mood: 'love', text: "Hmph. You never get the flowers wrong. It's actually annoying.", happy: 25 },
  ],

  gf_give_peonies: [
    { speaker: 'girlfriend', mood: 'happy', text: 'PEONIES?! My peonies! They look like little pink clouds!' },
    { speaker: 'jash', mood: 'smug', text: 'Fluffy. Pink. Slightly dramatic. Reminded me of someone.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Careful.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Hihihihihi. Okay, fine. You never get the flowers wrong.', happy: 30 },
  ],

  gf_give_cactus: [
    { speaker: 'girlfriend', mood: 'neutral', text: '...A cactus.' },
    { speaker: 'jash', mood: 'nervous', text: "It's low maintenance! Like y-" },
    { speaker: 'girlfriend', mood: 'angry', text: 'Choose your next word VERY carefully.' },
    { speaker: 'girlfriend', mood: 'love', text: "...I'm naming him Kevin. He lives on the windowsill now.", happy: 10 },
  ],

  gf_why_upset: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Okay. Real question. Do you actually know why I was upset?' },
    {
      speaker: 'jash',
      mood: 'nervous',
      text: '(Think fast...)',
      choices: [
        { text: 'The reels. I did not watch the reels.', next: 'gf_why_reels', happy: 10 },
        { text: 'Because I forgot something?', next: 'gf_why_forgot' },
        { text: "...You're hungry?", next: 'gf_why_hungry' },
      ],
    },
  ],
  gf_why_reels: [
    { speaker: 'girlfriend', mood: 'happy', text: 'OOOOOH. He knows. He actually knows!' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Forty. Seven. Reels. And you opened ZERO. I can see the little ticks, Jash.', next: 'gf_reveal' },
  ],
  gf_why_forgot: [
    { speaker: 'girlfriend', mood: 'smug', text: 'You always forget something. But no.' },
    { speaker: 'girlfriend', mood: 'angry', text: 'I sent you forty-seven reels. FORTY-SEVEN. You opened zero.', next: 'gf_reveal' },
  ],
  gf_why_hungry: [
    { speaker: 'girlfriend', mood: 'angry', text: '...' },
    { speaker: 'girlfriend', mood: 'smug', text: "Okay, I'm hungry. I am ALWAYS hungry. But no." },
    { speaker: 'girlfriend', mood: 'angry', text: 'Forty-seven reels, Jash. Unopened. Each one was about US.', next: 'gf_reveal' },
  ],
  gf_reveal: [
    { speaker: 'jash', mood: 'nervous', text: 'I was... saving them. For a special occasion.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Hmph. The occasion is tonight. All forty-seven. With me. On the couch.' },
    { speaker: 'girlfriend', mood: 'sad', text: 'And... have you ever noticed how this whole city feels kind of familiar?' },
    { speaker: 'girlfriend', mood: 'neutral', text: 'The café. The restaurant. That rooftop. Look around sometime, Jash. Really look.' },
    { speaker: 'jash', mood: 'nervous', text: 'That is... weirdly deep for a Tuesday.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Anyway! Mission accomplished, Kuchupuchu. Here. Take this.' },
    { speaker: 'system', text: 'Received: KISS COUPON (x1)', event: 'reward:coupon' },
    { speaker: 'girlfriend', mood: 'smug', text: "Don't get used to it. Tomorrow you're on dinner duty." },
    { speaker: 'girlfriend', mood: 'love', text: 'Now come here. Back hug. Now.' },
  ],

  gf_after_random: [
    [{ speaker: 'girlfriend', mood: 'smug', text: 'The flowers are in water. Unlike your excuses.' }],
    [{ speaker: 'girlfriend', mood: 'happy', text: "I'm still happy, by the way. Don't ruin it. Hihihihihi." }],
    [{ speaker: 'girlfriend', mood: 'love', text: 'You did good today, Kuchupuchu.' }],
    [
      { speaker: 'jash', mood: 'smug', text: 'So... about that coupon.' },
      { speaker: 'girlfriend', mood: 'smug', text: 'Terms and conditions apply.' },
    ],
    [
      { speaker: 'jash', mood: 'happy', text: 'Chai?' },
      { speaker: 'girlfriend', mood: 'love', text: 'Oooooh. Yes. You know the way to my heart is literally just chai.' },
    ],
    [{ speaker: 'girlfriend', mood: 'neutral', text: 'Reel number twelve is the best one. Watch it again. Go.' }],
  ],

  // ---------------- MISSION 002: CLEAN SWEEP ----------------
  m002_intro: [
    { speaker: 'girlfriend', mood: 'happy', text: 'Okie. Now that I am officially not mad at you...' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Can we talk about THIS?' },
    { speaker: 'jash', mood: 'nervous', text: 'About... what?' },
    { speaker: 'girlfriend', mood: 'angry', text: 'Socks on the couch. Jeans on the floor. A towel. On. The. Bed.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'And dust. So much dust. I wrote my name on the TV, Jash.' },
    { speaker: 'girlfriend', mood: 'neutral', text: 'You said you would clean "this weekend". That was three weekends ago.' },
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
    { speaker: 'girlfriend', mood: 'angry', text: "'Clean' means I can see the floor, Jash.", next: 'm002_intro_end' },
  ],
  m002_intro_end: [
    { speaker: 'girlfriend', mood: 'smug', text: 'Laundry in the hamper. Dust everything. Snack trash in the bin.' },
    { speaker: 'girlfriend', mood: 'smug', text: "I'll be right here. Supervising." },
  ],
  m002_nag_1: [{ speaker: 'girlfriend', mood: 'smug', text: 'I see a sock. I see a sock looking at me.' }],
  m002_nag_2: [{ speaker: 'girlfriend', mood: 'happy', text: 'Acts of service are my love language. Keep going. Hihihihihi.' }],
  m002_nag_3: [{ speaker: 'girlfriend', mood: 'neutral', text: "Supervisor's report: still messy. Do better." }],
  m002_inspect: [
    { speaker: 'jash', mood: 'smug', text: 'Ta-da. Spotless. YANS.' },
    { speaker: 'girlfriend', mood: 'neutral', text: 'Hmm. Let me inspect.' },
    { speaker: 'thought', text: 'She runs a finger along the bookshelf like a hotel inspector.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'No dust. Floor visible. The towel is NOT on the bed.' },
    { speaker: 'girlfriend', mood: 'smug', text: '...Except. What is THIS?' },
    { speaker: 'thought', text: 'She holds up a single sock. From under the couch. Where nobody looks.' },
    { speaker: 'jash', mood: 'nervous', text: 'That sock has been there longer than me. It pays rent.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Okie, okie. I am impressed. Thank you, Kuchupuchu.', happy: 20 },
  ],

  // ---------------- MISSION 003: THE GREAT FOOD HEIST ----------------
  m003_intro: [
    { speaker: 'thought', text: "A sound. Low. Rumbling. It's coming from Ichi's stomach." },
    { speaker: 'girlfriend', mood: 'sad', text: "Jash. I'm hungry. I supervised SO hard. I am starving." },
    { speaker: 'girlfriend', mood: 'smug', text: 'AND. Tonight we are finally watching "{romcom}".' },
    { speaker: 'jash', mood: 'nervous', text: "The one that's been on our list since... forever?" },
    { speaker: 'girlfriend', mood: 'angry', text: 'TWO. YEARS. Two years, Jash.' },
    {
      speaker: 'girlfriend',
      mood: 'happy',
      text: "So. Dinner. Chilly's. You know my order. Go!",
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
  m003_intro_end: [
    { speaker: 'girlfriend', mood: 'smug', text: 'And Jash? Do NOT eat it on the way. I will know. I always know.' },
  ],
  m003_nag: [
    [{ speaker: 'girlfriend', mood: 'sad', text: "I'm hungry. I'm hungry I'm hungry I'm HUNGRY." }],
    [{ speaker: 'girlfriend', mood: 'neutral', text: "Chilly's is on Ocean Drive. The red sign. You have been there a thousand times." }],
    [{ speaker: 'girlfriend', mood: 'smug', text: "I've watched the trailer four times. Hurry." }],
  ],
  m003_chilly_hello: [
    { speaker: 'chilly', mood: 'happy', text: "Welcome to Chilly's! Ah, my favourite couple. Well, half of it." },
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
    { speaker: 'chilly', mood: 'smug', text: "And you finished her leftovers again, didn't you. I can see it in your eyes." },
  ],
  takeout_pickup: [
    { speaker: 'thought', text: 'Warm. Heavy. Smells incredible.' },
    {
      speaker: 'thought',
      text: 'Nobody would notice if a little bit... went missing. Right?',
      choices: [
        { text: 'Eat a few bites right here', next: 'takeout_eat', flag: { m3_ate: true } },
        { text: 'No. Ichi first. Always.', next: 'takeout_noeat', happy: 3 },
      ],
    },
  ],
  takeout_eat: [
    { speaker: 'thought', text: 'Just one bite. Okay, two. Okay, the crispy bits. All of the crispy bits.' },
    { speaker: 'jash', mood: 'smug', text: 'She will never know.' },
    { speaker: 'thought', text: 'She will know.' },
  ],
  takeout_noeat: [{ speaker: 'thought', text: 'Strength. Discipline. Get home before the smell wins.' }],
  m003_home: [
    { speaker: 'girlfriend', mood: 'love', text: 'FOOD! You are back! It smells like heaven in a bag.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Couch. Now. Movie is ready. Phones DOWN.' },
  ],
  m003_caught: [
    { speaker: 'girlfriend', mood: 'neutral', text: '...Wait.' },
    { speaker: 'girlfriend', mood: 'angry', text: 'Why is this box half empty? Why are there NO crispy bits?' },
    { speaker: 'jash', mood: 'nervous', text: 'The... restaurant is going through a crispy bit shortage?' },
    { speaker: 'girlfriend', mood: 'angry', text: 'JASH. You ate it in the street. Like a raccoon.', happy: -12 },
    { speaker: 'girlfriend', mood: 'smug', text: 'Hmph. You are not getting my leftovers tonight. ...Okay you are. But I am sulking.' },
  ],

  // ---------------- MISSION 004: TILL 7 AM ----------------
  // Jash's own idea: Ishi does not ask for it.
  m004_intro: [
    { speaker: 'thought', text: 'Ichi is humming again. The same old songs. Our songs.' },
    { speaker: 'thought', text: 'Kiska Rasta Dekhe. The first song she ever sent me. Mere dost sutta leke aagaye room pe...' },
    { speaker: 'jash', mood: 'happy', text: 'Wait. WOOOOOOH. Idea.' },
    { speaker: 'jash', mood: 'smug', text: 'Seven songs. OUR seven songs. One playlist. Then the beach, at night, until the sun comes up.' },
    { speaker: 'jash', mood: 'nervous', text: "Don't tell her. Act normal. Act... normal." },
    { speaker: 'thought', text: 'Seven songs, hidden all over Ocean Drive. Glowing cassettes. (Press M for the big map.)' },
  ],
  m004_all_found: [{ speaker: 'thought', text: "That's all seven. Now the hard part: the ORDER. A playlist is a story. Our story." }],
  m004_made: [
    { speaker: 'thought', text: 'TILL 7 AM. Seven songs. One very important girl. Time to pick her up.' },
  ],
  m004_nag: [
    [{ speaker: 'girlfriend', mood: 'smug', text: 'Why are you smiling at your phone? Hmm? HMM?' }],
    [{ speaker: 'girlfriend', mood: 'happy', text: 'You are being suspicious. I like it. Hihihihihi.' }],
    [{ speaker: 'girlfriend', mood: 'neutral', text: 'Jash. You were humming Samjho Na. Badly. On purpose?' }],
  ],
  m004_invite: [
    { speaker: 'jash', mood: 'smug', text: 'Ichi. Shoes on. I made you something.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Oooooh. What is it? Is it food?' },
    { speaker: 'jash', mood: 'smug', text: 'Better. The beach. Right now.' },
    { speaker: 'girlfriend', mood: 'nervous', text: 'The BEACH? At NIGHT? Right NOW?' },
    { speaker: 'girlfriend', mood: 'love', text: '...Give me two minutes. Okie, ten. Okie, twenty.' },
  ],
  m004_beach_arrive: [
    { speaker: 'thought', text: 'The sand is still warm. The sea is loud. The city is asleep.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'A blanket? Fairy lights? Who are you and what have you done with my Jash?' },
    { speaker: 'jash', mood: 'smug', text: 'A playlist. Seven songs. I picked every one.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Okay. Press play. I am ready. Sing for me?' },
  ],
  m004_player_intro: [
    { speaker: 'thought', text: 'Seven songs. LEFT and RIGHT to switch. Let her hear every one.' },
  ],
  m004_sunrise: [
    { speaker: 'girlfriend', mood: 'nervous', text: 'Wait. Is that... the SUN?' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Oh well, looks like we did it again.' },
    { speaker: 'jash', mood: 'smug', text: '7 AM. Again. Like every time.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Best playlist ever made. I am keeping it forever.', happy: 10 },
    { speaker: 'girlfriend', mood: 'happy', text: 'Now carry me home. My legs are asleep. All of me is asleep.' },
  ],

  // ---------------- MISSION 005: TWO PLAYER MODE ----------------
  m005_intro: [
    { speaker: 'thought', text: 'An arcade. Player Two Arcade. She is literally calling herself player two.' },
    { speaker: 'jash', mood: 'happy', text: 'LETSGOOO. I am going to destroy every high score in there.' },
  ],
  m005_arrive: [
    { speaker: 'girlfriend', mood: 'happy', text: 'You came! Okay. Five machines. We play ALL of them.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'I will read the instructions. You will do the hard parts. Teamwork.' },
    { speaker: 'jash', mood: 'smug', text: 'And air hockey?' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Air hockey is where I destroy you. Hihihihihi.' },
  ],
  m005_tips: [
    [{ speaker: 'girlfriend', mood: 'neutral', text: 'I read the instructions for the door game: stand on a plate, the door with the same letter opens. Easy.' }],
    [{ speaker: 'girlfriend', mood: 'happy', text: 'The claw machine has a WHITE BUNNY. I need it. I need it more than air.' }],
    [{ speaker: 'girlfriend', mood: 'smug', text: 'Dance pad. Musical challenge. That is MY department.' }],
    [{ speaker: 'girlfriend', mood: 'neutral', text: 'The racing game: just dodge stuff. I will be... somewhere behind you.' }],
    [{ speaker: 'girlfriend', mood: 'smug', text: 'Air hockey. Whenever you are ready to lose.' }],
  ],
  m005_more: [{ speaker: 'girlfriend', mood: 'happy', text: 'Keep going! Every glowing machine. I believe in us.' }],
  m005_done: [
    { speaker: 'jash', mood: 'smug', text: 'Five games. All done. And for player two...' },
    { speaker: 'thought', text: 'He hands over the white bunny.' },
    { speaker: 'girlfriend', mood: 'love', text: 'MY BUNNY! You actually got it! Hihihihihi.', happy: 12 },
    { speaker: 'girlfriend', mood: 'smug', text: 'Okay. You carried. I read the instructions. And I won air hockey. Fair.' },
    { speaker: 'girlfriend', mood: 'love', text: 'It does take two, Kuchupuchu.' },
  ],
  arcade_game_door: [{ speaker: 'girlfriend', mood: 'neutral', text: '"It Takes Two Doors". I have the instructions. You have the legs. Go.' }],
  arcade_game_hockey: [{ speaker: 'girlfriend', mood: 'smug', text: 'Air hockey. First to five. Say goodbye to your dignity.' }],
  arcade_game_claw: [{ speaker: 'girlfriend', mood: 'love', text: 'The white bunny. Bottom row. Please please please.' }],
  arcade_game_racer: [{ speaker: 'girlfriend', mood: 'happy', text: 'Racing! I am pink, you are blue. Do NOT leave me behind.' }],
  arcade_game_dance: [{ speaker: 'girlfriend', mood: 'smug', text: 'Dance pad. Watch and learn, mister.' }],
  arcade_played: [{ speaker: 'thought', text: 'Already beat this one. On to the next glowing machine.' }],

  // ---------------- MISSION 006: DANCE LIKE NOBODY'S WATCHING ----------------
  m006_intro: [
    { speaker: 'thought', text: 'A secret club. Somewhere off Ocean Drive. In an alley, probably. Secret clubs love alleys.' },
    { speaker: 'thought', text: 'That black cat by Social always looks like it knows something...' },
  ],
  m006_door: [
    { speaker: 'thought', text: 'A door. In the alley. With a keypad and a tiny glowing slot.' },
    { speaker: 'sign', text: 'A voice through the slot: "Password."' },
    { speaker: 'jash', mood: 'nervous', text: 'Uh... please?' },
    { speaker: 'sign', text: '"Eight digits. It is a date. The most important one."' },
  ],
  m006_door_open: [{ speaker: 'thought', text: 'The door is open. I can hear the bass from here.' }],
  m006_arrive: [
    { speaker: 'thought', text: 'Neon. Bass. A disco ball. And her. Green dress. Oh no. Oh YES.' },
    { speaker: 'ishi_club', mood: 'smug', text: 'You found it! 18 12 2024. I knew you would remember THAT date.' },
    { speaker: 'jash', mood: 'smug', text: 'I forget every date. Except yours.' },
    { speaker: 'ishi_club', mood: 'love', text: 'Correct answer. Now. Dance floor.' },
  ],
  m006_teach_before: [
    { speaker: 'ishi_club', mood: 'happy', text: 'Teach me the step. The saree ke fall sa one. I can do it this time.' },
    { speaker: 'jash', mood: 'smug', text: 'Shoulder, shoulder, hand, then the little turn. Follow me.' },
  ],
  m006_teach_after: [
    { speaker: 'thought', text: 'She did the shoulder. She did the hand. She turned the wrong way and walked into the DJ booth.' },
    { speaker: 'jash', mood: 'smug', text: 'Aapse na ho paaye.' },
    { speaker: 'ishi_club', mood: 'angry', text: 'HMPH. The floor was slippery.' },
    { speaker: 'ishi_club', mood: 'smug', text: 'Forget hook steps. Freestyle. Chunnari Chunnari. Let us GO.' },
  ],
  m006_dance_before: [{ speaker: 'ishi_club', mood: 'love', text: 'Our song is next. Dance like a chhamiya, Jash.' }],
  m006_dip: [
    { speaker: 'thought', text: 'The last beat drops. He spins her out, pulls her back in... and dips her.' },
    { speaker: 'ishi_club', mood: 'love', text: '...okay. That was smooth.' },
    { speaker: 'jash', mood: 'love', text: 'I know.' },
  ],
  m006_after: [{ speaker: 'ishi_club', mood: 'love', text: 'Same time next week? Same club. Same dip.' }],

  // ---------------- MISSION 009: THE DEPARTMENT OF TELEPATHY ----------------
  m009_intro: [
    { speaker: 'jash', mood: 'nervous', text: 'I did not apply for anything. I think. I forget things. Did I?' },
    { speaker: 'thought', text: 'Skyline Tower. Floor 42. The elevator that is always "out of order".' },
  ],
  m009_ishi: [
    [{ speaker: 'girlfriend', mood: 'nervous', text: 'Jash. This man has not blinked in ten minutes.' }],
    [{ speaker: 'girlfriend', mood: 'smug', text: 'One brain cell. For both of us. Honestly? Accurate.' }],
    [{ speaker: 'girlfriend', mood: 'happy', text: 'We are always thinking the same thing anyway. Watch. 👉😎👈' }],
  ],
  officer_intro: [
    { speaker: 'officer', mood: 'neutral', text: 'Name.' },
    { speaker: 'jash', mood: 'nervous', text: 'Jash. And Ishi. We got a text?' },
    { speaker: 'officer', mood: 'neutral', text: 'Officer Sharma. Department of Telepathy. You applied for one (1) shared brain cell.' },
    { speaker: 'officer', mood: 'smug', text: 'Records show you two already operate on a fraction of one. Each.' },
    { speaker: 'officer', mood: 'neutral', text: 'Three tests. Signals. Screws. The Word. Do not waste my time.' },
  ],
  officer_test1: [{ speaker: 'officer', mood: 'neutral', text: 'Test one. She sends a signal. You react. Correctly. Begin.' }],
  officer_test2: [
    { speaker: 'officer', mood: 'neutral', text: 'Adequate. Test two.' },
    { speaker: 'officer', mood: 'angry', text: 'Five screws are missing from this department. Somebody here has a screw loose. Find them.' },
    { speaker: 'girlfriend', mood: 'smug', text: '🔩 He means you, Jash.' },
  ],
  officer_screws_wait: [{ speaker: 'officer', mood: 'neutral', text: 'Screws. Five. I am counting.' }],
  officer_test3: [
    { speaker: 'officer', mood: 'neutral', text: 'Five screws. Recovered. Test three. Final.' },
    { speaker: 'officer', mood: 'neutral', text: 'One word. You say it together.' },
  ],
  officer_approved: [
    { speaker: 'officer', mood: 'neutral', text: '...' },
    { speaker: 'thought', text: 'He picks up a very large stamp.' },
    { speaker: 'system', text: 'REQUEST FOR SHARED BRAIN CELL #0: APPROVED.' },
    { speaker: 'system', text: 'Reason: the fraction of brain cells these two have only combine to one, and we are short on resources.' },
    { speaker: 'officer', mood: 'smug', text: 'Congratulations. Your brain cell. Please sign here.' },
    { speaker: 'thought', text: 'Two men wheel in a HUGE box with a ribbon on it.' },
    { speaker: 'jash', mood: 'happy', text: 'WOOOOOOH. Is the brain cell in there? It must be massive.' },
    { speaker: 'thought', text: 'He opens it. Inside: packing peanuts. More packing peanuts. And one tiny key.' },
    { speaker: 'jash', mood: 'nervous', text: '...A key? For what?' },
    { speaker: 'officer', mood: 'neutral', text: 'Not my department.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Hihihihihi. You will figure it out. One brain cell, remember.' },
  ],
  officer_after: [{ speaker: 'officer', mood: 'neutral', text: 'You are approved. Please leave. I have other couples.' }],
  screw_lines: [
    [{ speaker: 'jash', mood: 'smug', text: 'Found one. I would tell you a joke about screws, but it is not very riveting.' }, { speaker: 'girlfriend', mood: 'neutral', text: '🔩' }],
    [{ speaker: 'jash', mood: 'smug', text: 'Another one. This office really needs to get screwed together.' }, { speaker: 'girlfriend', mood: 'angry', text: '🔩🔩' }],
    [{ speaker: 'jash', mood: 'happy', text: 'Screw number three. I am on a ROLL. A drill roll.' }, { speaker: 'girlfriend', mood: 'smug', text: 'That does not even make sense. 🔩' }],
    [{ speaker: 'jash', mood: 'smug', text: 'Four. Honestly, I nailed it.' }, { speaker: 'girlfriend', mood: 'angry', text: 'Wrong hardware. 🔩🔩🔩' }],
    [{ speaker: 'jash', mood: 'happy', text: 'Five! The last screw. It was in my pocket the whole time.' }, { speaker: 'girlfriend', mood: 'love', text: 'Of course it was. 🔩 Kuchupuchu.' }],
  ],

  // ---------------- MISSION 007: THE GREAT GETAWAY ----------------
  m007_intro: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Jash. Do you know where all our trip stuff is?' },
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
  m007_intro_yes: [
    { speaker: 'girlfriend', mood: 'love', text: 'LETSGOOO. Wait, that is your word. I am borrowing it.' },
    { speaker: 'thought', text: 'The taxi stand is by the beach. (Press B any time to look at the scrapbook.)' },
  ],
  m007_intro_window: [
    { speaker: 'girlfriend', mood: 'smug', text: 'You can have the window. I get the snacks. ALL the snacks.' },
    { speaker: 'thought', text: 'The taxi stand is by the beach. (Press B any time to look at the scrapbook.)' },
  ],
  m007_nag: [
    [{ speaker: 'girlfriend', mood: 'happy', text: 'Is the scrapbook full yet? I want to see EVERYTHING.' }],
    [{ speaker: 'girlfriend', mood: 'smug', text: 'Did you find the matching shoes yet? I know they are out there.' }],
    [{ speaker: 'girlfriend', mood: 'love', text: 'Say hi to Kallu for me if you go to Lucknow.' }],
  ],
  m007_show: [
    { speaker: 'jash', mood: 'smug', text: 'Five places. Every souvenir. Every photo. One scrapbook.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Give it. GIVE IT. Okie. Okie okie okie.' },
  ],
  m007_after: [
    { speaker: 'girlfriend', mood: 'sad', text: 'I am not crying. The Kallu page just... got me.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Same person. Every trip. Every photo. Lucky me.', happy: 12 },
  ],

  // ---------------- MISSION 008: THE GREAT REVERSAL ----------------
  // Jash made up the language. Ishi became fluent. Jash keeps forgetting his own words.
  m008_intro: [
    { speaker: 'girlfriend', mood: 'neutral', text: 'Jash. Panda thaani laa do na. And pass me the moteri.' },
    { speaker: 'jash', mood: 'nervous', text: 'The... what? Panda? Is that a new kind of panda?' },
    { speaker: 'girlfriend', mood: 'angry', text: 'Excuse me?! YOU made this language. YOU. Back in the fiso days.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'And now I speak it better than you. Hmph.' },
    { speaker: 'jash', mood: 'nervous', text: 'In my defence, I invent a LOT of things.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Okie. Lesson time. Your own language. Come here.' },
  ],
  m008_lesson: [
    { speaker: 'girlfriend', mood: 'smug', text: 'I say a word. You tell me how YOU would say it. The Jash way.' },
    { speaker: 'girlfriend', mood: 'happy', text: 'Three wrong answers and you start again. Ready?' },
  ],
  m008_passed: [
    { speaker: 'girlfriend', mood: 'love', text: 'He remembers! Fluent in your own language. Very rare skill.', happy: 8 },
    { speaker: 'jash', mood: 'smug', text: 'Bhai saath hai.' },
    { speaker: 'girlfriend', mood: 'smug', text: 'Bhai saath hai. Now. Panda thaani. Chop chop.' },
  ],
  m008_waiting: [{ speaker: 'girlfriend', mood: 'sad', text: 'Panda... thaani... I am drying up like a raisin...' }],
  m008_fridge: [
    { speaker: 'thought', text: 'One bottle of panda thaani. Ice cold. As requested.' },
  ],
  m008_give: [
    { speaker: 'jash', mood: 'smug', text: 'One panda thaani, madam. And here is your moteri.' },
    { speaker: 'girlfriend', mood: 'love', text: 'Hihihihihi. Thank you. Now order chuchi for dinner and nobody gets hurt.', happy: 10 },
    { speaker: 'jash', mood: 'happy', text: 'Bhai saath hai.' },
  ],

  // ---------------- MISSION 010: THE REASON BEHIND IT ALL ----------------
  m010_key: [
    { speaker: 'thought', text: 'The tiny key from the giant box. I still do not know what it opens.' },
    { speaker: 'thought', text: 'Wait. There is a tag on it: POST BOX. Ocean Drive. West end.' },
  ],
  m010_postbox_locked: [{ speaker: 'thought', text: 'The post box is locked. I need a key.' }],
  m010_postbox: [
    { speaker: 'thought', text: 'The key fits. Inside: one folded note in her handwriting.' },
    { speaker: 'thought', text: '"Meet me at Social. Wear something black ;)"' },
    { speaker: 'jash', mood: 'nervous', text: 'Social Cafe. Where it all started.' },
    { speaker: 'thought', text: 'Black shirt. Black pants. Like the first time. For once, I am not late.' },
  ],
  m010_meet: [
    { speaker: 'thought', text: 'She is standing by the railing. Black satin dress. The whole city lit up behind her.' },
    { speaker: 'ishi_rooftop', mood: 'love', text: 'Hey, you made it.' },
    { speaker: 'jash', mood: 'nervous', text: 'You wore the dress. THE dress.' },
    { speaker: 'ishi_rooftop', mood: 'happy', text: 'And you wore black. Like that night. We sang so loud the whole cafe stared.' },
    { speaker: 'ishi_rooftop', mood: 'love', text: 'The flowers, the food, the songs, the trips... Every place in this city was us.' },
    { speaker: 'ishi_rooftop', mood: 'smug', text: 'Look.' },
  ],
  m010_watch: [
    { speaker: 'ishi_rooftop', mood: 'nervous', text: 'And... I wrote you something. Read it with me?' },
    { speaker: 'jash', mood: 'love', text: 'Always.' },
  ],
  m010_end: [
    { speaker: 'ishi_rooftop', mood: 'love', text: 'Happy anniversary, Kuchupuchu.', happy: 100 },
    { speaker: 'jash', mood: 'love', text: 'Happy anniversary, Ichi.' },
    { speaker: 'thought', text: 'Two years. Somewhere downstairs, a screen is still playing songs with the lyrics on.' },
  ],
  m010_kiss: [
    { speaker: 'thought', text: 'He leans in and kisses her on the cheek.' },
    { speaker: 'ishi_rooftop', mood: 'love', text: 'Hihihihihi.' },
  ],
  m010_fireworks: [{ speaker: 'jash', mood: 'happy', text: 'WOOOOOOH. Fireworks?! Did you plan this?' }, { speaker: 'ishi_rooftop', mood: 'smug', text: 'Maybe. Hihihihihi.' }],
  m010_party: [
    { speaker: 'ishi_rooftop', mood: 'smug', text: 'One more thing. Turn around.' },
    { speaker: 'thought', text: 'Wait. Is that... everyone?' },
    { speaker: 'ishi_rooftop', mood: 'happy', text: 'You threw me a surprise party on our first date. My turn. Go say hi!' },
  ],
  // ---------------- THE FRIENDS (rooftop party after the finale) ----------------
  friend_mehek: [{ speaker: 'mehek', mood: 'happy', text: "Congratulations! I can't believe you finally cleaned your room." }],
  friend_archit: [{ speaker: 'archit', mood: 'smug', text: "This was all Claude's Plan." }],
  friend_adarsh: [{ speaker: 'adarsh', mood: 'happy', text: 'YAYYYYYYYYYYYYYY' }],
  friend_mardav: [{ speaker: 'mardav', mood: 'sad', text: 'FULL yaar. Lost again.' }, { speaker: 'mardav', mood: 'happy', text: '2 years! Happy for you man.' }],
  friend_karni: [{ speaker: 'karni', mood: 'smug', text: 'So when is the party?' }, { speaker: 'thought', text: 'He is wearing sunglasses. At night.' }],
  friend_ayush: [{ speaker: 'thought', text: 'Ayush is staring at his cards. He did not hear a single word.' }, { speaker: 'ayush', mood: 'nervous', text: 'Not now bro. Big hand.' }],
  friend_ankur: [{ speaker: 'ankur', mood: 'smug', text: 'Shh. He is bluffing.' }, { speaker: 'thought', text: 'Ankur does not look up from the table either.' }],
  friend_nikhil: [{ speaker: 'nikhil', mood: 'happy', text: 'Congratulations, you two! Two years!' }, { speaker: 'thought', text: '*clap clap clap*' }],
  friend_suvarchala: [{ speaker: 'suvarchala', mood: 'happy', text: 'Congratulations! So so happy for you guys.' }, { speaker: 'thought', text: '*clap clap clap*' }],
  friend_aish: [{ speaker: 'aish', mood: 'happy', text: 'A toast! To Jash and Ishi. Happy anniversary!' }, { speaker: 'thought', text: 'Clink.' }],
  rooftop_after: [{ speaker: 'ishi_rooftop', mood: 'love', text: 'Stay a little longer? The view is better with you in it.' }],

  // ---------------- SHOPKEEPER ----------------
  shop_greet: [
    { speaker: 'shopkeeper', mood: 'happy', text: 'Welcome to Petal Pushers! Let me guess...' },
    { speaker: 'shopkeeper', mood: 'smug', text: "Phone buzzed. 'URGENT: GIRLFRIEND NOT HAPPY.' Am I right?" },
    { speaker: 'jash', mood: 'nervous', text: 'How did you-' },
    { speaker: 'shopkeeper', mood: 'neutral', text: 'Son, you come in here every time. Panicked. Slightly late. Biting your nails.' },
    { speaker: 'shopkeeper', mood: 'smug', text: 'And every time you pick the right ones. Annoying, honestly. Bad for business.' },
    {
      speaker: 'shopkeeper',
      mood: 'happy',
      text: "So! What's it gonna be?",
      choices: [
        { text: 'Peonies (her favourite)', next: 'shop_pick_peonies', flag: { bouquet: 'peonies' } },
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
    { speaker: 'shopkeeper', mood: 'happy', text: 'Look at that. You made that. With your own two slightly-bitten hands.', next: 'shop_after_pick' },
  ],
  shop_pick_roses: [
    { speaker: 'shopkeeper', mood: 'neutral', text: 'Roses. Safe. Respectable. Nobody has ever been dumped over roses.', next: 'shop_after_pick' },
  ],
  shop_pick_sunflowers: [
    { speaker: 'shopkeeper', mood: 'happy', text: 'Sunflowers! Ooh, a man of taste.', next: 'shop_after_pick' },
  ],
  shop_pick_cactus: [
    { speaker: 'shopkeeper', mood: 'nervous', text: '...A cactus.' },
    { speaker: 'shopkeeper', mood: 'smug', text: 'You like living dangerously. I respect that. I will put a bow on it.', next: 'shop_after_pick' },
  ],
  shop_after_pick: [
    { speaker: 'shopkeeper', mood: 'neutral', text: 'Funny... this whole street feels like that sometimes. Like I have seen it in somebody\'s dream.' },
    { speaker: 'shopkeeper', mood: 'happy', text: "Anyway! Your bouquet is on the counter. On the house. Love's the only currency I take today." },
  ],
  shop_waiting: [{ speaker: 'shopkeeper', mood: 'smug', text: "Bouquet's right there on the counter, son. It won't walk to her by itself." }],
  shop_go: [{ speaker: 'shopkeeper', mood: 'happy', text: 'Go on, get out of here! She is waiting!' }],
  shop_after_mission: [
    [{ speaker: 'shopkeeper', mood: 'smug', text: 'Back already? What did you do NOW?' }],
    [{ speaker: 'shopkeeper', mood: 'happy', text: 'Peonies are her favourite. But you knew that. You always know.' }],
    [{ speaker: 'shopkeeper', mood: 'neutral', text: 'Tip from a professional: the best flowers are the ones you bring for no reason.' }],
  ],

  // ---------------- THINGS & PLACES ----------------
  bouquet_pickup: [{ speaker: 'thought', text: 'Got it. Now get home before she changes the wifi password.' }],

  apt_photos: [
    { speaker: 'thought', text: 'Photos of the two of us. Lucknow. The concert. A very blurry singing night.' },
    { speaker: 'thought', text: "Weird... these places look exactly like the ones outside." },
  ],
  apt_tv: [
    { speaker: 'thought', text: 'The Notebook. Paused at 00:04. It has been paused at 00:04 for two years.' },
  ],
  apt_fridge: [{ speaker: 'thought', text: "Hot sauce, half a lemon, and Ichi's leftovers. ...Mine now." }],
  apt_bed: [{ speaker: 'thought', text: 'No time for naps. Also no time to talk till 5 AM. ...Okay, maybe till 5 AM.' }],
  apt_window: [{ speaker: 'thought', text: 'The sunset is doing that thing again. It always seems to be sunset here.' }],
  apt_plant: [{ speaker: 'thought', text: 'A plant named Gerald. Gerald has heard every song we have ever sung. Badly.' }],
  apt_kevin: [{ speaker: 'thought', text: 'Kevin the cactus, sitting proudly by the stove. Thriving.' }],

  shop_buckets: [{ speaker: 'thought', text: 'Tulips. They are judging you. Silently.' }],
  shop_cooler: [{ speaker: 'thought', text: "A cooler full of orchids. Like the ones in Sikkim. The price tag says 'IF YOU HAVE TO ASK...'" }],
  shop_plants: [{ speaker: 'thought', text: "A succulent with a sticky note: 'ALSO SINGLE.'" }],

  locked_cafe: [
    { speaker: 'sign', text: 'SOCIAL CAFE - CLOSED FOR A PRIVATE EVENT.' },
    { speaker: 'thought', text: 'Social. Our first date. Banarasi patialas, crispy corn, and singing so loud everyone stared. (It opens in the final mission.)' },
  ],
  locked_restaurant: [
    { speaker: 'sign', text: "CHILLY'S - Sushi! Pizza! Biryani! Everything! Opening for dinner soon." },
    { speaker: 'thought', text: "Smells amazing. I'll come back when I'm on a food mission." },
  ],
  locked_karaoke: [
    { speaker: 'sign', text: 'PLAYER TWO ARCADE - "Single players: please come back with a friend."' },
    { speaker: 'thought', text: 'I need my player two. (Opens in a future mission.)' },
  ],
  locked_tower: [
    { speaker: 'sign', text: 'SKYLINE TOWER - ROOFTOP ACCESS: RESERVED.' },
    { speaker: 'thought', text: 'Reserved? For who? (Coming in a future mission.)' },
  ],
  road_closed: [{ speaker: 'sign', text: 'ROAD CLOSED. The rest of the city is still being built.' }],
  sandcastle: [{ speaker: 'thought', text: "Someone wrote 'JASH + ICHI' on this sandcastle. And drew a screw next to it. ...Who did this?" }],
  mailbox: [{ speaker: 'thought', text: 'A mailbox. Somebody left a love letter half-sticking out. Not yours to read. Yet.' }],
  hyryder: [
    { speaker: 'thought', text: 'The Hyryder. Black. Shiny. Parked slightly crooked, as always.' },
    { speaker: 'thought', text: 'The aux cable has belonged to Ichi since day one. I do not make the rules.' },
  ],
  messi_jersey: [
    { speaker: 'thought', text: 'Wait. Sky blue and white. Number 10.' },
    { speaker: 'jash', mood: 'happy', text: 'MY MESSI JERSEY! I looked for this for MONTHS. WOOOOOOH!' },
    { speaker: 'jash', mood: 'nervous', text: 'Why is it behind a crate in an alley? ...Do not answer that.' },
  ],
  locked_essel: [
    { speaker: 'sign', text: 'ESSEL TOWERS - Residents only.' },
    { speaker: 'thought', text: 'My old place. So many memories in there.' },
    { speaker: 'thought', text: 'December 2024. A blood test turned into golgappe at Haldiram\'s. Then It Takes Two on my couch.' },
    { speaker: 'thought', text: 'Then we talked till 5 AM. Then 6. Then 7. Then 8. Every night.' },
    { speaker: 'thought', text: 'And she got ready for our first date right here. Black satin dress. I forgot how to speak.' },
  ],
  locked_office: [
    { speaker: 'sign', text: 'THE OFFICE - Badge required.' },
    { speaker: 'system', text: 'BEEP. Access denied. Reason: office nhi jaana.' },
    { speaker: 'thought', text: 'The fiso. Where she joined my team on 6 August 2024. Office frenemies at first sight.' },
    { speaker: 'thought', text: 'She did the 👉😎👈 thing across the desk and that was it. Same brain cell, from day one.' },
  ],
  apt_door_locked: [{ speaker: 'thought', text: 'Not without flowers. You value your life.' }],
};

// Short one-liners for people walking around the city.
export const BARKS = {
  tourist: [
    "Is it ALWAYS sunset here? I've been here all day and it's always sunset.",
    'Excuse me, which way to the beach? ...Oh. Right. The giant ocean.',
    'I came for one week. That was two years ago.',
  ],
  jogger: ["Can't stop! Leg day!", 'Flower shop? East, right after the big tower! Keep running!', 'You again? Late for something again?'],
  grandma: [
    'You look like a young man in trouble. Flowers. It is always flowers.',
    'Stop biting your nails, beta. Your hands will fall off.',
    'Make her chai. Fifty years married, chai fixes everything.',
  ],
  skater: ['Yo, nice linen shirt.', 'Girlfriend mad? Classic. Mine too. Probably.', 'Watch out for the cars, man. They never stop.'],
  vendor: ['Golgappe! Fresh golgappe! ...Okay, coconuts. But imagine golgappe.', 'Ocean Drive, my friend. Where love goes to get sunburnt.'],
  sunbather: ["Shh. I'm working on my tan.", 'Somebody wrote names on that sandcastle. Cute.'],
  cat: ['Meow.', 'Mrrrow?', '...meow.'],
};

export const CAT_REPLY = '...Same, buddy. Same.';
