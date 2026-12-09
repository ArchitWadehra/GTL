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
//  focus: which part of a tall photo to keep (0 = top, 0.5 = middle, 1 = bottom)
//  hue: colour of the placeholder art (0-360)
// ============================================================

export const MEMORIES = [
  { id: 'mem_m001', title: 'The First Delivery', caption: 'Flowers fix everything. Mostly.', date: '', image: 'memories/m001-flowers.jpg', focus: 0.5, hue: 330 },
  { id: 'mem_m002', title: 'Clean Sweep', caption: 'The floor exists. We have proof.', date: '', image: 'memories/m002-cleaning.jpg', focus: 0.4, hue: 190 },
  { id: 'mem_m003', title: 'The Food Heist', caption: 'Two years on the list. Worth every bite.', date: '', image: 'memories/m003-food.jpg', hue: 30 },
  { id: 'mem_m004', title: 'Till 7 AM', caption: 'Seven songs. One blanket. The sun came up anyway.', date: '', image: 'memories/m004-playlist.jpg', focus: 0.65, hue: 280 },
  { id: 'mem_m005', title: 'Two Player Mode', caption: 'It does take two.', date: '', image: 'memories/m005-games.jpg', focus: 0.5, hue: 140 },
  { id: 'mem_m006', title: 'Nobody Was Watching', caption: 'Dance like a chhamiya.', date: '', image: 'memories/m006-dancing.jpg', hue: 310 },
  { id: 'mem_m007', title: 'The Great Getaway', caption: 'Five places. One scrapbook. Same person every time.', date: '', image: 'memories/m007-getaway.jpg', focus: 0.5, hue: 200 },
  { id: 'mem_m008', title: 'Panda Thaani', caption: 'He made up the language. She became fluent. Bhai saath hai.', date: '', image: 'memories/m008-reversal.jpg', hue: 170 },
  { id: 'mem_m009', title: 'One Shared Brain Cell', caption: 'One is all we need.....and have.', date: '', image: 'memories/m009-telepathy.jpg', hue: 50 },
  { id: 'mem_m010', title: 'The Reason Behind It All', caption: 'Forever.', date: '18 Dec 2026', image: 'memories/m010-final.jpg', hue: 350 },
];

// Polaroids from the trips in Mission 007 (one per place).
// Add your real photos the same way: image: 'memories/lucknow.jpg'
export const TRIP_PHOTOS = [
  { id: 'mem_trip_lucknow', title: 'Lucknow', caption: 'Kallu, the bus, a baraat she does not remember.', date: '28 Nov 2024', image: 'memories/trip-lucknow.jpg', focus: 0.65, hue: 20 },
  { id: 'mem_trip_ahmedabad', title: 'Ahmedabad', caption: 'Her first stadium concert. Everything went yellow.', date: '26 Jan 2025', image: 'memories/trip-ahmedabad.jpg', hue: 300 },
  { id: 'mem_trip_rishikesh', title: 'Rishikesh', caption: 'First road trip. Rafting, a swim, one diya.', date: '30 Mar 2025', image: 'memories/trip-rishikesh.jpg', focus: 0.5, hue: 150 },
  { id: 'mem_trip_sikkim', title: 'Sikkim', caption: 'Cold noses, a whole city to explore.', date: '28 Dec 2025', image: 'memories/trip-sikkim.jpg', hue: 210 },
  { id: 'mem_trip_thailand', title: 'Thailand', caption: 'His first trip abroad. Our first together.', date: '28 Nov 2026', image: 'memories/trip-thailand.jpg', hue: 170 },
];

export function memoryById(id) {
  return MEMORIES.find((m) => m.id === id) || TRIP_PHOTOS.find((m) => m.id === id) || null;
}
