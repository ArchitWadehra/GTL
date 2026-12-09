// ============================================================
//  ISHI'S TEXTS: little messages that pop up while you walk around.
//
//  One arrives every TEXT_EVERY seconds (only while nothing else is
//  happening). The game picks one at random from the groups that match:
//    when: { mood: 'low' | 'high', mission: 'm003', done: 'm004' }
//  Leave `when` empty ({}) for texts that can come any time.
//  Her style: all lowercase, hinglish, emojis.
// ============================================================

export const TEXT_EVERY = 150; // seconds

export const ISHI_TEXTS = [
  { when: {}, texts: ['helo', 'i\'m hungry', 'oooooh what are u doing', 'kuchupuchu 🥺', 'okie bye. jk come back', 'did u eat??', 'hihihihihi', 'chai banao na 🥺', 'send pic. now.'] },
  { when: { mood: 'low' }, texts: ['hmph.', 'hmm', 'k.', 'not talking to u', '47 reels jash. 47.'] },
  { when: { mood: 'high' }, texts: ['i love uuuu', 'hihihihihi 🥰', 'u r the best kuchupuchu', 'back hug when u come home ok'] },
  { when: { mission: 'm003' }, texts: ['i\'m hungry i\'m hungry i\'m hungry', 'don\'t eat it on the way. i will know', 'the notebook is loaded 📺'] },
  { when: { mission: 'm004' }, texts: ['why are u being suspicious', 'u were humming samjho na. what is going on', 'oooooh a surprise??'] },
  { when: { mission: 'm007' }, texts: ['pack my snacks', 'window seat is mine btw', 'did u find kallu'] },
  { when: { mission: 'm008' }, texts: ['panda thaani 🥺', 'bhai saath hai', 'office nhi jaana. fiso nhi jaana.'] },
  { when: { done: 'm004' }, texts: ['still listening to till 7 am 🎶', 'oh well, looks like we did it again'] },
  { when: { done: 'm008' }, texts: ['chuchi tonight?', 'khole chuche for breakfast tmrw', 'chapati. i mean patani. i mean idk'] },
];
