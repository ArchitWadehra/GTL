// Original chiptune/synthwave loops, generated live by the AudioManager.
// Notes are MIDI numbers (60 = middle C). Each chord lasts one bar (4 beats).
// Add a new track here and call AudioManager.playMusic('yourTrack').
export const MUSIC = {
  title: {
    bpm: 72,
    chords: [
      [62, 66, 69, 73], // Dmaj7
      [59, 62, 66, 69], // Bm7
      [55, 59, 62, 66], // Gmaj7
      [57, 61, 64, 66], // A6
    ],
    pad: 0.07,
    arp: { volume: 0.035, wave: 'triangle', pattern: [0, 2, 1, 3, 2, 1, 3, 2], steps: 8 },
    bass: { volume: 0.06, pattern: [1, 0, 0, 0, 0, 0, 1, 0] },
    drums: null,
  },
  city: {
    bpm: 98,
    chords: [
      [57, 60, 64, 67], // Am7
      [53, 57, 60, 64], // Fmaj7
      [60, 64, 67, 71], // Cmaj7
      [55, 59, 62, 65], // G7
    ],
    pad: 0.045,
    arp: { volume: 0.03, wave: 'square', pattern: [0, 1, 2, 3, 2, 1, 0, 2, 1, 2, 3, 2, 1, 3, 2, 1], steps: 16 },
    bass: { volume: 0.09, pattern: [1, 0, 1, 1, 0, 1, 1, 0] },
    lead: {
      volume: 0.035,
      // one bar = 8 eighth notes per chord; null = rest
      notes: [
        [76, null, 74, 72, null, 69, null, null],
        [72, null, 69, null, 72, 74, null, null],
        [76, null, 79, null, 76, 74, 72, null],
        [74, null, null, 71, null, 67, null, null],
      ],
    },
    drums: { kick: [1, 0, 0, 0, 1, 0, 0, 0], snare: [0, 0, 1, 0, 0, 0, 1, 0], hat: [1, 1, 1, 1, 1, 1, 1, 1], volume: 0.6 },
  },
  home: {
    bpm: 78,
    chords: [
      [60, 64, 67, 71], // Cmaj7
      [57, 60, 64, 67], // Am7
      [62, 65, 69, 72], // Dm7
      [55, 59, 62, 65], // G7
    ],
    pad: 0.05,
    arp: { volume: 0.03, wave: 'sine', pattern: [0, 2, 3, 1], steps: 4 },
    bass: { volume: 0.07, pattern: [1, 0, 0, 1, 0, 0, 1, 0] },
    drums: { kick: [1, 0, 0, 0, 0, 0, 1, 0], snare: [0, 0, 1, 0, 0, 0, 1, 0], hat: [0, 1, 0, 1, 0, 1, 0, 1], volume: 0.35 },
  },
  shop: {
    bpm: 108,
    chords: [
      [65, 69, 72, 76], // Fmaj7
      [67, 71, 74, 76], // G6
      [64, 67, 71, 74], // Em7
      [57, 60, 64, 67], // Am7
    ],
    pad: 0.035,
    arp: { volume: 0.03, wave: 'triangle', pattern: [0, 2, 1, 3], steps: 8 },
    bass: { volume: 0.07, pattern: [1, 0, 1, 0, 1, 0, 1, 1] },
    drums: { kick: [1, 0, 0, 0, 1, 0, 0, 0], snare: [0, 0, 1, 0, 0, 0, 1, 0], hat: [0, 1, 0, 1, 0, 1, 0, 1], volume: 0.4 },
  },
  // upbeat loop for rhythm mini-games (karaoke / dance)
  party: {
    bpm: 112,
    chords: [
      [57, 60, 64, 67], // Am7
      [62, 65, 69, 72], // Dm7
      [55, 59, 62, 65], // G7
      [60, 64, 67, 71], // Cmaj7
    ],
    pad: 0.03,
    arp: { volume: 0.03, wave: 'square', pattern: [0, 2, 1, 3, 2, 3, 1, 2], steps: 8 },
    bass: { volume: 0.1, pattern: [1, 0, 1, 0, 1, 0, 1, 1] },
    lead: {
      volume: 0.03,
      notes: [
        [76, null, 76, 74, null, 72, null, 69],
        [74, null, 72, null, 69, null, 72, null],
        [71, null, 74, null, 77, 76, 74, null],
        [72, null, null, 76, null, 79, null, null],
      ],
    },
    drums: { kick: [1, 0, 0, 0, 1, 0, 0, 0], snare: [0, 0, 1, 0, 0, 0, 1, 0], hat: [1, 1, 1, 1, 1, 1, 1, 1], volume: 0.7 },
  },
};
