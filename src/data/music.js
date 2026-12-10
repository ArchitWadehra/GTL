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
  // the end credits: the title tune, slowed down and softened (romantic version)
  credits: {
    bpm: 58,
    chords: [
      [62, 66, 69, 73], // Dmaj7
      [59, 62, 66, 69], // Bm7
      [55, 59, 62, 66], // Gmaj7
      [57, 61, 64, 66], // A6
      [62, 66, 69, 73], // Dmaj7
      [54, 57, 61, 64], // F#m7
      [55, 59, 62, 66], // Gmaj7
      [57, 61, 64, 67], // A7
    ],
    pad: 0.06,
    padWave: 'triangle',
    padAttack: 1.2,
    padFilter: 700,
    arp: { volume: 0.022, wave: 'sine', pattern: [0, 2, 1, 3, 2, 1, 3, 2], steps: 8 },
    bass: { volume: 0.045, pattern: [1, 0, 0, 0, 0, 0, 0, 0] },
    lead: {
      volume: 0.032,
      wave: 'sine',
      length: 3.2,
      attack: 0.12,
      release: 0.5,
      filter: 1800,
      notes: [
        [78, null, null, 76, null, 74, null, null],
        [74, null, null, 73, null, 71, null, null],
        [71, null, 74, null, 78, null, null, null],
        [76, null, null, null, 73, null, null, null],
        [78, null, null, 81, null, 78, null, null],
        [76, null, null, 73, null, 69, null, null],
        [71, null, 74, null, 79, null, 78, null],
        [76, null, null, null, null, null, null, null],
      ],
    },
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
  // Mission 005: the arcade (bright, bleepy)
  arcade: {
    bpm: 132,
    chords: [
      [60, 64, 67, 72], // C
      [57, 60, 64, 69], // Am
      [53, 57, 60, 65], // F
      [55, 59, 62, 67], // G
    ],
    pad: 0.02,
    arp: { volume: 0.035, wave: 'square', pattern: [0, 1, 2, 3, 2, 1, 0, 3], steps: 8 },
    bass: { volume: 0.09, pattern: [1, 0, 1, 0, 1, 0, 1, 0] },
    lead: {
      volume: 0.03,
      notes: [
        [79, 76, 79, 84, null, 79, 76, null],
        [76, 72, 76, 81, null, 76, 72, null],
        [77, 72, 77, 81, 84, 81, 77, null],
        [79, null, 74, null, 79, 83, 86, null],
      ],
    },
    drums: { kick: [1, 0, 0, 1, 1, 0, 0, 0], snare: [0, 0, 1, 0, 0, 0, 1, 0], hat: [1, 1, 1, 1, 1, 1, 1, 1], volume: 0.6 },
  },
  // Mission 006: the club. An original desi-dance loop for the dance-off
  // (the real "Chunnari Chunnari" can play from public/songs/chunnari.mp3 in the club)
  chunnari: {
    bpm: 120,
    chords: [
      [62, 65, 69, 74], // Dm
      [60, 64, 67, 72], // C
      [58, 62, 65, 70], // Bb
      [60, 64, 67, 72], // C
    ],
    pad: 0.025,
    arp: { volume: 0.035, wave: 'sawtooth', pattern: [0, 2, 1, 2, 0, 3, 1, 2], steps: 8 },
    bass: { volume: 0.11, pattern: [1, 0, 0, 1, 1, 0, 1, 0] },
    lead: {
      volume: 0.035,
      notes: [
        [74, 74, 76, 77, 76, 74, 72, null],
        [72, 72, 74, 76, 74, 72, 69, null],
        [70, 72, 74, 77, 76, 74, 72, 70],
        [72, null, 76, null, 79, 77, 76, null],
      ],
    },
    drums: { kick: [1, 0, 1, 0, 1, 0, 1, 1], snare: [0, 0, 1, 0, 0, 1, 1, 0], hat: [1, 1, 1, 1, 1, 1, 1, 1], volume: 0.8 },
  },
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

  // ---- Mission 004: seven stand-in "songs" for the playlist (see data/playlist.js) ----
  song1: song(90, [[60, 64, 67, 71], [57, 60, 64, 67], [53, 57, 60, 64], [55, 59, 62, 67]], 'triangle',
    [[72, null, 76, null, 79, null, 76, null], [72, null, 69, null, 72, null, null, null], [69, null, 72, null, 76, 74, 72, null], [71, null, 74, null, null, null, null, null]]),
  song2: song(118, [[57, 60, 64, 69], [53, 57, 60, 65], [60, 64, 67, 72], [55, 59, 62, 67]], 'square',
    [[81, 79, 76, null, 76, 79, 81, null], [77, null, 76, 74, null, 72, null, null], [76, 76, 79, null, 84, null, 79, null], [79, null, 77, 76, 74, null, null, null]]),
  song3: song(126, [[62, 66, 69, 74], [57, 61, 64, 69], [59, 62, 66, 71], [55, 59, 62, 67]], 'square',
    [[74, null, 74, 76, 78, null, 76, null], [73, null, 69, null, 71, 73, null, null], [71, null, 74, null, 78, 76, 74, null], [74, null, null, null, 71, null, 69, null]]),
  song4: song(68, [[64, 67, 71, 74], [60, 64, 67, 71], [62, 65, 69, 72], [59, 62, 67, 71]], 'sine',
    [[76, null, null, 74, null, 71, null, null], [72, null, null, 71, 72, null, null, null], [74, null, 77, null, 76, null, 74, null], [71, null, null, null, null, null, null, null]]),
  song5: song(132, [[60, 63, 67, 70], [58, 62, 65, 68], [56, 60, 63, 67], [55, 58, 62, 65]], 'sawtooth',
    [[72, 72, null, 75, null, 72, 70, null], [70, null, 68, null, 70, 72, null, null], [75, null, 74, 72, null, 70, 68, null], [67, null, 70, null, 74, null, null, null]]),
  song6: song(96, [[65, 69, 72, 76], [64, 67, 71, 74], [62, 65, 69, 72], [60, 64, 67, 71]], 'triangle',
    [[77, null, 76, null, 77, 79, null, null], [76, null, 74, null, 72, null, 71, null], [74, null, 77, null, 81, null, 79, 77], [76, null, null, 72, null, null, null, null]]),
  song7: song(84, [[61, 65, 68, 72], [58, 61, 65, 68], [63, 66, 70, 73], [56, 60, 63, 66]], 'sine',
    [[80, null, 77, null, 73, null, 77, null], [77, null, null, 75, 73, null, null, null], [75, null, 78, null, 82, null, 80, null], [80, null, null, null, 77, null, null, null]]),
};

// Builds a stand-in song loop: tempo, 4 chords, arp sound, 4 bars of melody.
function song(bpm, chords, wave, notes) {
  const fast = bpm >= 110;
  return {
    bpm,
    chords,
    pad: 0.04,
    arp: { volume: 0.025, wave, pattern: fast ? [0, 2, 1, 3, 2, 1, 3, 2] : [0, 1, 2, 3], steps: fast ? 8 : 4 },
    bass: { volume: 0.08, pattern: fast ? [1, 0, 1, 0, 1, 0, 1, 1] : [1, 0, 0, 0, 1, 0, 0, 0] },
    lead: { volume: 0.03, notes },
    drums: {
      kick: [1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 1, 0, 0, 0, 1, 0],
      hat: fast ? [1, 1, 1, 1, 1, 1, 1, 1] : [0, 1, 0, 1, 0, 1, 0, 1],
      volume: fast ? 0.6 : 0.35,
    },
  };
}
