// ============================================================
//  FINALE CONTENT (Mission 010)
//
//  VIDEO: put the video message in  public/finale/
//         and write its file name below (MP4 works everywhere).
//  LETTER: write the anniversary letter below. Blank lines = new paragraph.
// ============================================================

export const FINALE_VIDEO = 'finale/message.mp4';

// What Ishi and Jash watch together on the rooftop, in this order.
// Keep both, or only one: ['video'] or ['letter'].
export const FINALE_WATCH = ['letter']; // the video is skipped for now: add 'video' back to show it

// The words on the very last screen
export const THE_END = { title: 'HAPPY ANNIVERSARY', subtitle: 'to be continued... forever' };

export const LETTERS = {
  anniversary: {
    heading: 'To Jash,',
    body: `(This is where the anniversary letter goes.)

Write it in this file: src/data/finale.js

It can be as long as you like. The letter scrolls with the arrow keys.`,
    signoff: '- Ishi',
  },
};
