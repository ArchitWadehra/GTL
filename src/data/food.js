// ============================================================
//  CHILLY'S MENU (Mission 003: The Great Food Heist)
//
//  Every dish on the menu. Change the words freely:
//    name   what the menu says
//    type   'main' or 'dessert'
//    chef   what Chilly says when you order it
//    ishi   what Ishi says about it at dinner
//  The icons are drawn in src/art/food.js (same ids).
// ============================================================

export const FOODS = {
  sushi: {
    name: 'Sushi',
    type: 'main',
    chef: 'Sushi. Rolled so tight it has abs.',
    ishi: 'CHUCHI! You know I steal the last piece. Every time.',
  },
  pizza: {
    name: 'Pizza',
    type: 'main',
    chef: 'Pizza, extra cheese. Is there any other way?',
    ishi: 'Pizza and a rom-com. Okie, this is a crime scene of happiness.',
  },
  biryani: {
    name: 'Biryani',
    type: 'main',
    chef: 'Biryani. Slow-cooked. Do not rush it. Do not rush ME.',
    ishi: 'The biryani smells like a hug. A spicy hug.',
  },
  tacos: {
    name: 'Tacos',
    type: 'main',
    chef: 'Tacos. Hold them flat or they WILL betray you.',
    ishi: 'Tacos! Like the Mexican place in Ahmedabad. Nobody watch me eat these.',
  },
  chole_bhature: {
    name: 'Chole Bhature',
    type: 'main',
    chef: 'Chole bhature. The bhatura is bigger than your face. As it should be.',
    ishi: 'The bhatura is so puffy! Don\'t pop it, I want a picture first.',
  },
  dal_paranthe: {
    name: 'Dal Paranthe',
    type: 'main',
    chef: 'Dal and paranthe. Extra butter. Like grandma, but faster.',
    ishi: 'Dal paranthe. Okay. Now it actually feels like home. Hihihihihi.',
  },
  donuts: {
    name: 'Donuts',
    type: 'dessert',
    chef: 'Donuts. Pink glaze. Sprinkles are free, love is extra.',
    ishi: 'Pink donuts! You know me way too well.',
  },
  cake: {
    name: 'Cake',
    type: 'dessert',
    chef: 'Chocolate cake. One slice. Two forks, I assume.',
    ishi: 'Cake for no reason is the BEST kind of cake.',
  },
  ice_cream: {
    name: 'Ice Cream',
    type: 'dessert',
    chef: 'Ice cream. Three scoops. Eat it before the movie gets sad.',
    ishi: 'Ice cream during the sad part. That\'s the rule.',
  },
};

export const MENU_ORDER = ['sushi', 'pizza', 'biryani', 'tacos', 'chole_bhature', 'dal_paranthe', 'donuts', 'cake', 'ice_cream'];

// how many dishes fit in one takeout bag
export const MAX_ORDER = 5;

// The rom-com you've been "about to watch" for two years (still not watched in real life!)
export const ROMCOM = {
  title: 'The Notebook',
};
