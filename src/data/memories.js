// ============================================================
//  MEMORIES: the scrapbook.
//
//  Each memory is a polaroid in the backpack. It unlocks when a
//  mission's reward lists it, or when found in the world.
//
//  ADDING YOUR OWN PHOTO:
//    1. Put the photo in the folder  public/memories/
//       (JPG or PNG, landscape works best, e.g. 1200x900)
//    2. Write its file name in `image`, e.g. image: 'memories/first-date.jpg'
//  With no image, a pixel-art placeholder is drawn instead.
//
//  hue: colour of the placeholder art (0-360)
// ============================================================

export const MEMORIES = [
  { id: 'mem_m001', title: 'The First Delivery', caption: 'Flowers fix everything. Mostly.', date: '', image: null, hue: 330 },
  { id: 'mem_m002', title: 'Clean Sweep', caption: 'The floor exists. We have proof.', date: '', image: null, hue: 190 },
  { id: 'mem_m003', title: 'The Food Heist', caption: 'Nine months on the list. Worth every bite.', date: '', image: null, hue: 30 },
  { id: 'mem_m004', title: 'Till 7 AM', caption: 'Seven songs. One blanket. The sun came up anyway.', date: '', image: null, hue: 280 },
  { id: 'mem_m005', title: 'Two Player Mode', caption: '(caption coming soon)', date: '', image: null, hue: 140 },
  { id: 'mem_m006', title: 'Nobody Was Watching', caption: '(caption coming soon)', date: '', image: null, hue: 310 },
  { id: 'mem_m007', title: 'The Great Getaway', caption: 'Five places. One scrapbook. Same person every time.', date: '', image: null, hue: 200 },
  { id: 'mem_m008', title: 'Panda Thaani', caption: 'Fluent in Ishi. Certified. Moteri in hand.', date: '', image: null, hue: 170 },
  { id: 'mem_m009', title: 'One Shared Brain Cell', caption: '(caption coming soon)', date: '', image: null, hue: 50 },
  { id: 'mem_m010', title: 'The Reason Behind It All', caption: 'Back where it started. Higher up this time.', date: '', image: null, hue: 350 },
];

// Polaroids from the trips in Mission 007 (one per place).
// Add your real photos the same way: image: 'memories/lucknow.jpg'
export const TRIP_PHOTOS = [
  { id: 'mem_trip_lucknow', title: 'Lucknow', caption: 'The wedding. (your photo goes here)', date: '', image: null, hue: 20 },
  { id: 'mem_trip_ahmedabad', title: 'Ahmedabad', caption: 'The concert. (your photo goes here)', date: '', image: null, hue: 300 },
  { id: 'mem_trip_rishikesh', title: 'Rishikesh', caption: 'The river. (your photo goes here)', date: '', image: null, hue: 150 },
  { id: 'mem_trip_sikkim', title: 'Sikkim', caption: 'The mountains. (your photo goes here)', date: '', image: null, hue: 210 },
  { id: 'mem_trip_thailand', title: 'Thailand', caption: 'The ferry. (your photo goes here)', date: '', image: null, hue: 170 },
];

export function memoryById(id) {
  return MEMORIES.find((m) => m.id === id) || TRIP_PHOTOS.find((m) => m.id === id) || null;
}
