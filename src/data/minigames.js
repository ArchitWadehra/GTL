// ============================================================
//  MINI-GAMES
//
//  Start one from any location with:   this.startMinigame('demo_rhythm')
//  Winning sends the event  'minigame:complete'  with the id, so a
//  mission objective can wait for it:  { type: 'minigame', id: 'demo_rhythm' }
//
//  TYPES
//  rhythm: arrows fall down 4 lanes, press the matching key on the line.
//    music      track from data/music.js (its bpm sets the speed)
//    beats      song length in beats (when chart is auto)
//    chart      'auto' or a list of [beat, lane]  (lane 0=LEFT 1=DOWN 2=UP 3=RIGHT)
//    density    0..1, how busy the auto chart is
//    pass       accuracy needed to win (0.6 = 60%)
//    lyrics     [{ beat, text }]  shown karaoke-style at the bottom
//    dancers    character ids that bop to the beat on each side
//
//  quiz: answer questions, lose a heart for each wrong answer.
//    lives      hearts
//    questions  { prompt, ask, type: 'choice', choices: [...], answer: index }
//               { prompt, ask, type: 'type', answers: ['accepted', 'spellings'] }
//               hint (optional) shows after a wrong answer or with [H]
// ============================================================

export const MINIGAMES = {
  demo_rhythm: {
    type: 'rhythm',
    title: 'RHYTHM TEST',
    subtitle: 'Demo of the karaoke / dance mini-game',
    music: 'party',
    beats: 64,
    chart: 'auto',
    density: 0.55,
    pass: 0.6,
    dancers: ['jash', 'girlfriend'],
    lyrics: [
      { beat: 4, text: '(your own lyrics go here)' },
      { beat: 20, text: 'la la la, it is 3 AM' },
      { beat: 36, text: 'one more song... just one more' },
      { beat: 52, text: 'oh no, the sun is coming up' },
    ],
  },

  demo_quiz: {
    type: 'quiz',
    title: 'THE DECODER',
    subtitle: 'Demo of the quiz mini-game',
    lives: 3,
    questions: [
      {
        prompt: 'PANDA THAANI',
        ask: 'Decode this. What does she actually want?',
        type: 'type',
        answers: ['thanda paani', 'thanda pani'],
        hint: 'Swap the first letters of the two words.',
      },
      {
        prompt: 'MOTERI',
        ask: 'Pass her the...',
        type: 'choice',
        choices: ['Meteor', 'Remote', 'Motorbike', 'Mortar'],
        answer: 1,
        hint: 'It controls the TV.',
      },
    ],
  },

  // ---- Mission 008: THE GREAT REVERSAL ----
  // Jash invented this language. Ishi tests him on his own words.
  // prompt = the normal word, answer = index of the right choice (from 0).
  great_reversal: {
    type: 'quiz',
    title: 'THE GREAT REVERSAL',
    subtitle: 'You made this language. How do YOU say it?',
    lives: 3,
    questions: [
      {
        prompt: 'THANDA PAANI',
        ask: 'She is thirsty. How does she ask for it?',
        type: 'choice',
        choices: ['Paani thanda', 'Panda thaani', 'Thandi paana', 'Pandu thaanu'],
        answer: 1,
        hint: 'Swap the first letters of the two words.',
      },
      {
        prompt: 'REMOTE',
        ask: 'She wants the TV thing. She says...',
        type: 'choice',
        choices: ['Eromet', 'Motere', 'Moteri', 'Teremo'],
        answer: 2,
        hint: 'Start from the middle. Mo...',
      },
      {
        prompt: 'CHOLE KULCHE',
        ask: 'Breakfast of champions. You call it...',
        type: 'choice',
        choices: ['Kulche chole', 'Khole chuche', 'Chule kolche', 'Elohc ehcluk'],
        answer: 1,
        hint: 'Ch and K swap places.',
      },
      {
        prompt: 'PATA NAHI (I dunno)',
        ask: 'No idea? In your language that is...',
        type: 'choice',
        choices: ['Nahi pata', 'Patani', 'Chapati', 'Tapa hina'],
        answer: 2,
        hint: 'Pata nahi -> patani -> something you eat with dal.',
      },
      {
        prompt: 'OFFICE',
        ask: '"I don\'t want to go to the..."',
        type: 'choice',
        choices: ['Fiso', 'Ecciffo', 'Soffi', 'Offis'],
        answer: 0,
        hint: 'Short. Two syllables. Starts with F.',
      },
      {
        prompt: 'SUSHI',
        ask: 'Your favourite dinner order is...',
        type: 'choice',
        choices: ['Ihsus', 'Shusi', 'Chuchi', 'Sushu'],
        answer: 2,
        hint: 'Not even reversed. Just... cuter.',
      },
      {
        prompt: 'SAHI BAAT HAI',
        ask: 'When you agree with her completely, you say...',
        type: 'choice',
        choices: ['Baat sahi hai', 'Bhai saath hai', 'Hai baat sahi', 'Sahi hai baat'],
        answer: 1,
        hint: 'Sahi baat -> bhai saath.',
      },
    ],
  },

  // ---- Mission 005: TWO PLAYER MODE (the arcade) ----
  // tag: 'arcade' -> each one won counts towards "Play all 5 games"
  arcade_door: {
    type: 'coop',
    tag: 'arcade',
    title: 'IT TAKES TWO DOORS',
    subtitle: 'A co-op puzzle. Neither of you gets out alone.',
    tips: ['Ishi read the instructions: "stand on B so Jash can get out of his room"', 'Ishi: "you hold my door, i hold yours. teamwork."'],
    levels: [
      [
        '################',
        '#J..B....#.....#',
        '#...#....#.....#',
        '#####....A..EE.#',
        '#I.......#.....#',
        '#..b.....#..a..#',
        '#....a...#.....#',
        '################',
      ],
      [
        '################',
        '#J..#......#..I#',
        '#...A......C...#',
        '#.c.#..a...#...#',
        '#...#......#...#',
        '#...#..EE..#...#',
        '#...#......#...#',
        '################',
      ],
    ],
  },
  arcade_hockey: {
    type: 'airhockey',
    tag: 'arcade',
    title: 'AIR HOCKEY',
    subtitle: 'Jash vs Ishi. She has never lost. Ever.',
    goals: 5,
  },
  arcade_claw: {
    type: 'claw',
    tag: 'arcade',
    title: 'THE CLAW',
    subtitle: 'She wants the white bunny. Only the white bunny.',
    tries: 4,
    prize: 'item_bunny',
    lines: {
      miss: ['ISHI: noooo that was SO close', 'ISHI: the claw is weak. not you. the claw.', 'ISHI: one more. ONE more. 🥺', 'ISHI: the claw hates me.'],
      win: 'ISHI: MY BUNNY!!!',
    },
  },
  arcade_racer: {
    type: 'racer',
    tag: 'arcade',
    title: 'OCEAN DRIVE RACER',
    subtitle: 'Race side by side. Someone has to finish.',
    seconds: 40,
    lives: 3,
  },
  arcade_dance: {
    type: 'rhythm',
    tag: 'arcade',
    title: 'DANCE PAD',
    subtitle: 'The one game Ishi is better at. Keep up!',
    music: 'arcade',
    beats: 64,
    chart: 'auto',
    density: 0.5,
    pass: 0.6,
    dancers: ['girlfriend', 'jash'],
    lyrics: [
      { beat: 4, text: 'ishi: follow MY feet' },
      { beat: 20, text: 'ishi: left. no, YOUR left' },
      { beat: 36, text: 'ishi: oooooh okay you are learning' },
      { beat: 52, text: 'ishi: musical queen' },
    ],
  },

  // ---- Mission 006: DANCE LIKE NOBODY'S WATCHING ----
  club_keypad: {
    type: 'keypad',
    title: 'THE ALLEY DOOR',
    subtitle: 'A keypad. Eight digits. Think, Jash.',
    label: 'ENTER THE PASSWORD',
    code: '18122024',
    hints: [
      'A slot opens. "Wrong. It is a date. A very important one."',
      '"Day, month, year. The day it all became official."',
      '"The day you two started dating. 18... come on."',
    ],
    success: 'The door swings open. Music. Lights. Green dress.',
  },
  // The two dances play the real songs (public/songs/saree.mp3, chunnari.mp3).
  // song: bpm + offset (time of the first beat, seconds) were measured from the
  // files; arrows only fall on the beat, between `from` and `to` seconds.
  // If a file is missing, `music` (the built-in tune) plays instead.
  saree_lesson: {
    type: 'rhythm',
    title: 'SAREE KE FALL SA',
    subtitle: 'Jash teaches the hook step. Ishi tries her best.',
    music: 'party',
    song: { file: 'songs/saree.mp3', bpm: 124.0, offset: 1.19, from: 3, to: 115.5 },
    density: 0.4,
    pass: 0.5,
    dancers: ['jash', 'ishi_club'],
    lyrics: [
      { beat: 0, text: 'jash: shoulder, shoulder, then the hand...' },
      { beat: 80, text: 'ishi: like this?? (it was not like this)' },
      { beat: 160, text: 'jash: aapse na ho paaye' },
    ],
  },
  chunnari_dance: {
    type: 'rhythm',
    title: 'CHUNNARI CHUNNARI',
    subtitle: 'Freestyle hook steps. Dance like a chhamiya.',
    music: 'chunnari',
    song: { file: 'songs/chunnari.mp3', bpm: 119.85, offset: 4.545, from: 10, to: 95 },
    density: 0.5,
    pass: 0.55,
    dancers: ['jash', 'ishi_club'],
    lyrics: [
      { beat: 0, text: 'get ready...' },
      { beat: 20, text: 'Chunnari chunnari!' },
      { beat: 60, text: 'hook step! hook step!' },
      { beat: 100, text: 'ishi: okay I GOT this one' },
      { beat: 140, text: 'jash: WOOOOOOH' },
      { beat: 175, text: 'one more spin...' },
    ],
  },

  // ---- Mission 009: THE DEPARTMENT OF TELEPATHY ----
  telepathy_signals: {
    type: 'signals',
    title: 'TEST 1: READ THE SIGNAL',
    subtitle: 'Officer Sharma: "React correctly. Quickly. No talking."',
    seconds: 5,
    lives: 3,
    rounds: [
      {
        signal: 'Ishi is doing the pouty face. Bottom lip out. Silence.',
        mood: 'sad',
        choices: ['Ask what happened. Gently.', 'Show her a reel', 'Say "hmm"', 'Order pizza and hope'],
        answer: 0,
        right: 'Pout = something is wrong. You asked. She told you. Brain cell: shared.',
        wrong: 'The pout means something is wrong, Jash. Ask her.',
      },
      {
        signal: 'Across the office, she does 👉😎👈 at you.',
        mood: 'smug',
        choices: ['👉😎👈 right back', 'Wave politely', 'Email her "?"', 'Pretend to work'],
        answer: 0,
        right: 'Same thought, same time. Like in the office, from day one.',
        wrong: 'She does 👉😎👈, you do 👉😎👈. That is the law.',
      },
      {
        signal: 'You make a pun. She silently sends: 🔩',
        mood: 'smug',
        choices: ['Accept it. That joke was a screw.', 'Explain the pun again', 'Send a hammer back', 'Ask for a refund'],
        answer: 0,
        right: 'A screw for a dumb joke. Officially recorded.',
        wrong: '🔩 means the joke was dumb. Explaining it makes it a bigger screw.',
      },
      {
        signal: '"i\'m hungry." She is looking at the golgappa stall.',
        mood: 'sad',
        choices: ['Golgappe. Now.', 'Suggest a salad', '"You just ate"', 'Start a diet together'],
        answer: 0,
        right: 'Food signal decoded. Haldiram\'s energy.',
        wrong: 'She is hungry. She is looking at golgappe. Come on.',
      },
      {
        signal: '"hmph."',
        mood: 'angry',
        choices: ['Back hug + make chai', 'Reply "k"', 'Go to sleep', 'Send 47 reels back'],
        answer: 0,
        right: 'Back hug, chai, acts of service. The hmph has melted.',
        wrong: 'This one needs a back hug and chai. Every time.',
      },
      {
        signal: 'Out of nowhere: "kuchupuchu 🥺"',
        mood: 'love',
        choices: ['"kuchupuchu 🥺" back', '"who is this"', '"what did I do"', 'Leave on read'],
        answer: 0,
        right: 'Kuchupuchu received, kuchupuchu returned.',
        wrong: 'There is only one correct reply to kuchupuchu.',
      },
    ],
  },
  telepathy_word: {
    type: 'quiz',
    title: 'TEST 3: THE WORD',
    subtitle: 'One word. Both of you. At the same time.',
    lives: 2,
    questions: [
      {
        prompt: '???',
        ask: 'Officer Sharma: "What do you call each other when nobody is listening?"',
        type: 'choice',
        choices: ['Babe', 'Kuchupuchu', 'Partner', 'Mr. and Mrs. Screw'],
        answer: 1,
        hint: 'It started as puchku. The reels did the rest.',
      },
    ],
  },
};

