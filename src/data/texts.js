// ============================================================
//  ISHI'S TEXTS: little messages that pop up while you walk around.
//
//  One arrives every TEXT_EVERY seconds (only while nothing else is
//  happening). The game picks one at random from the groups that match:
//    when: { mood: 'low' | 'high', mission: 'm003', done: 'm004' }
//  Leave `when` empty ({}) for texts that can come any time.
//  Her style: all lowercase, hinglish, emojis.
// ============================================================

export const TEXT_EVERY = 300; // seconds (one text every 5 minutes)

// Simple, everyday texts. Each one is only sent once (until all have been sent).
export const ISHI_TEXTS = [
  { when: {}, texts: ['sent you a reel', 'sent you a reel 😂', 'helo', 'what are u doing', 'did u eat?', 'i\'m hungry', 'call me when ur free', 'okie', 'sent you a song', 'coming home soon?'] },
  { when: { mood: 'low' }, texts: ['hmm', 'ok.'] },
  { when: { mood: 'high' }, texts: ['i love uuuu', 'hihihihihi', 'miss u'] },
  { when: { done: 'm001' }, texts: ['the flowers are so pretty 🌸'] },
  { when: { done: 'm003' }, texts: ['thanks for the food 🥺'] },
  { when: { done: 'm004' }, texts: ['still listening to our playlist 🎶'] },
  { when: { done: 'm005' }, texts: ['bunny says hi 🐰'] },
  { when: { done: 'm007' }, texts: ['looking at our trip photos again'] },
];
