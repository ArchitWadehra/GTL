// ============================================================
//  THE END CREDITS (after the rooftop party: talk to Ishi -> "End the game")
//
//  CREDITS: the text that scrolls up on the right third of the screen,
//  top to bottom, all centred. Each entry is one of:
//    { title: 'BIG YELLOW TEXT' }
//    { title: 'THE END', becomes: 'THE START' }   last line only: changes at the very end
//    { sub: 'smaller line under a title' }
//    { heading: 'PINK SECTION NAME' }        e.g. STARRING
//    { role: 'DIRECTED BY', name: 'Ishita Gupta' }
//    { line: 'a normal white line' }
//    { gap: 1 }                              empty space (1 = one line)
//
//  CREDITS_PICTURES: the pictures on the left, in order.
//    video:  (optional) a short looping clip in public/credits/, e.g. video: 'credits/01.mp4'
//    image:  (optional) a picture in public/credits/, e.g. image: 'credits/01.png'
//    memory: if the clip or picture is missing, the game pixelates this memory's photo instead
//  They are spread evenly over the length of the credits.
//
//  CREDITS_MUSIC: '' plays the soft, romantic version of the game's title tune
//  (src/data/music.js, 'credits'). Or a song file, e.g. 'songs/credits.mp3'.
// ============================================================

export const CREDITS = [
  { gap: 6 },
  { title: 'GRAND THEFT LOVE' },
  { sub: 'The Girlfriend Missions' },
  { gap: 3 },
  { line: 'A game by Ishi' },
  { line: 'for Jash' },
  { gap: 1 },
  { line: 'Happy 2nd Anniversary' },
  { gap: 4 },

  { role: 'DIRECTED BY', name: 'Ishita Gupta' },
  { role: 'WRITTEN BY', name: 'Ishita Gupta' },
  { role: 'STORY BY', name: 'Ishita Gupta' },
  { role: 'EXECUTIVE PRODUCER', name: 'Ishita Gupta' },
  { role: 'PRODUCER', name: 'Ishita Gupta' },
  { role: 'CO-PRODUCER', name: 'Archit' },
  { role: 'CREATIVE DIRECTOR', name: 'Ishita Gupta' },
  { role: 'GAME DESIGN', name: 'Ishita Gupta' },
  { role: 'PROGRAMMING', name: 'Claude' },
  { role: 'PIXEL ART', name: 'Claude and Gemini' },
  { role: 'TECHNOLOGY SUPPORT', name: 'Archit and Claude' },
  { role: 'MUSIC SUPERVISOR', name: 'Ishita Gupta' },
  { role: 'PHOTOGRAPHY', name: 'Our camera roll' },
  { gap: 3 },

  { heading: 'STARRING' },
  { line: 'Jash Bari as Jash' },
  { line: 'Ishita Gupta as Ishi' },
  { gap: 3 },

  { heading: 'FEATURING' },
  { line: 'Mehek' },
  { line: 'Archit' },
  { line: 'Adarsh' },
  { line: 'Mardav, lost at poker, again' },
  { line: 'Karni' },
  { line: 'Ayush' },
  { line: 'Ankur' },
  { line: 'Nikhil' },
  { line: 'Suvarchala' },
  { line: 'Aish' },
  { gap: 3 },

  { heading: 'ALSO APPEARING' },
  { line: 'The Flower Shop Owner' },
  { line: 'Officer Sharma, Department of Telepathy' },
  { line: 'The DJ' },
  { line: 'The Voice Behind the Door' },
  { gap: 3 },

  { heading: 'THE ANIMALS' },
  { line: 'Mango, the orange cat' },
  { line: 'Bruno, the dog' },
  { line: 'Chhotu, the black puppy' },
  { line: 'Shadow, the black cat' },
  { line: 'Quackers, the duck' },
  { line: 'The Pigeons, as themselves' },
  { line: 'Kallu, the Lucknow puppy' },
  { gap: 3 },

  { heading: 'THE MISSIONS' },
  { line: '001  The First Delivery' },
  { line: '002  Operation: Clean Sweep' },
  { line: '003  The Great Food Heist' },
  { line: '004  Till 7 AM' },
  { line: '005  Two Player Mode' },
  { line: "006  Dance Like Nobody's Watching" },
  { line: '007  The Great Getaway' },
  { line: '008  The Great Reversal' },
  { line: '009  The Department of Telepathy' },
  { line: '010  The Reason Behind It All' },
  { gap: 3 },

  { heading: 'FILMED ON LOCATION IN' },
  { line: 'Lucknow' },
  { line: 'Ahmedabad' },
  { line: 'Rishikesh' },
  { line: 'Sikkim' },
  { line: 'Thailand' },
  { gap: 3 },

  { heading: 'SOUNDTRACK' },
  { line: 'Kiska Rasta Dekhe, Kishore Kumar' },
  { line: 'Tu Jaane Na, Atif Aslam' },
  { line: 'Samjho Na, Aditya Rikhari' },
  { line: 'Tu Meri, Vishal Dadlani' },
  { line: 'Subhanallah, Sreerama Chandra' },
  { line: 'Darmiyaan, Shafqat Ali' },
  { line: 'I Think They Call This Love, Elliot James' },
  { line: 'Saree Ke Fall Sa, Antara Mishra' },
  { line: 'Chunnari Chunnari, Anu Malik' },
  { gap: 3 },

  { heading: 'SPECIAL THANKS' },
  { line: 'Jash, for being mine' },
  { gap: 5 },

  { line: 'No hearts were broken in the making of this game.' },
  { line: 'One necklace was lost.' },
  { gap: 4 },
  { line: 'Thank you for playing.' },
  { line: 'Thank you for the best two years.' },
  // gaps of 36 lines (taller than the screen): each of the last two lines is alone on screen
  { gap: 36 },
  { title: 'HAPPY ANNIVERSARY' },
  { gap: 36 },
  // stays a moment, then "END" fades into "START"
  { title: 'THE END', becomes: 'THE START' },
];

// left side: Ishi's 15 pixel-art clips (public/credits/01.mp4 ... 15.mp4, kept out of git).
// 12 is the close selfie, already framed inside a pixel-art phone.
export const CREDITS_PICTURES = [
  { video: 'credits/01.mp4', memory: 'mem_m001' },
  { video: 'credits/02.mp4', memory: 'mem_m002' },
  { video: 'credits/03.mp4', memory: 'mem_m003' },
  { video: 'credits/04.mp4', memory: 'mem_m004' },
  { video: 'credits/05.mp4', memory: 'mem_m005' },
  { video: 'credits/06.mp4', memory: 'mem_m006' },
  { video: 'credits/07.mp4', memory: 'mem_m007' },
  { video: 'credits/08.mp4', memory: 'mem_trip_lucknow' },
  { video: 'credits/09.mp4', memory: 'mem_trip_ahmedabad' },
  { video: 'credits/10.mp4', memory: 'mem_trip_rishikesh' },
  { video: 'credits/11.mp4', memory: 'mem_trip_sikkim' },
  { video: 'credits/12.mp4', memory: 'mem_trip_thailand' },
  { video: 'credits/13.mp4', memory: 'mem_m008' },
  { video: 'credits/14.mp4', memory: 'mem_m009' },
  { video: 'credits/15.mp4', memory: 'mem_m010' },
];

export const CREDITS_MUSIC = '';
