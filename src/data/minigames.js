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
  // Ishi says things backwards. Pick the "Ishi version" of each word.
  // The first two are real. The rest are SAMPLES: replace them with
  // your own reversed words (prompt = normal word, answer = index of
  // the right choice, counting from 0).
  great_reversal: {
    type: 'quiz',
    title: 'THE GREAT REVERSAL',
    subtitle: 'How would Ishi say it?',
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
        prompt: 'GOOD NIGHT',
        ask: '(sample) Bedtime. She says...',
        type: 'choice',
        choices: ['Nood gight', 'Doog thgin', 'Night good', 'Good nite'],
        answer: 0,
        hint: 'Swap the first letters again.',
      },
      {
        prompt: 'HOT CHOCOLATE',
        ask: '(sample) Winter drink. She says...',
        type: 'choice',
        choices: ['Chocolate hot', 'Hot chocolat', 'Chot hocolate', 'Tho cholocate'],
        answer: 2,
        hint: 'H and Ch trade places.',
      },
      {
        prompt: 'MOVIE TIME',
        ask: '(sample) Couch o\'clock. She says...',
        type: 'choice',
        choices: ['Tovie mime', 'Time movie', 'Eivom emit', 'Moovie tiime'],
        answer: 0,
        hint: 'M and T swap.',
      },
      {
        prompt: 'BED SHEET',
        ask: '(sample) Laundry day. She says...',
        type: 'choice',
        choices: ['Sheet bed', 'Shed beet', 'Deb teehs', 'Bet sheed'],
        answer: 1,
        hint: 'B and Sh swap.',
      },
    ],
  },
};
