// ============================================================
//  MISSION 004: TILL 7 AM - the 7 songs
//
//  The real seven songs (in the order they matter):
//    title   the song's name (as it shows in the game)
//    artist  who sings it
//    ishi    what Ishi says when the song comes on at the beach
//    found   what Jash thinks when he finds it in the city
//    jash    what Jash says after Ishi, at the beach (optional)
//    tune    which built-in synth loop plays for it (song1 ... song7)
//    file    your own audio file, e.g. 'songs/song1.mp3' -> put the file
//            in public/songs/ with exactly that name. If the file is not
//            there, the built-in tune plays instead.
//    x, y    where it is hidden on Ocean Drive (in tiles, see the big map)
// ============================================================

export const PLAYLIST_NAME = 'TILL 7 AM';

export const SONGS = [
  {
    id: 'song_1',
    title: 'Kiska Rasta Dekhe',
    artist: 'Kishore Kumar',
    ishi: 'Remember when I sent you this? That night we started vibing on our love for Kishore Kumar.',
    found: 'The first song she ever sent me. I played it on the speaker and mere dost sutta leke aagaye room pe.',
    jash: 'Kishore da brought us together. And my friends. With sutta.',
    tune: 'song1',
    file: 'songs/song1.mp3',
    x: 13.5,
    y: 9,
  },
  {
    id: 'song_2',
    title: 'Tu Jaane Na',
    artist: 'Atif Aslam',
    ishi: 'This was literally us that night. Lying there, stressed, butterflies everywhere.',
    found: 'The night we confessed. Spotify kept playing confession songs like it knew.',
    jash: 'Kaise batayein, kyu tujhko chahein, yaar bata na paaye... that was literally me. Please samajh jaaa.',
    tune: 'song2',
    file: 'songs/song2.mp3',
    x: 27.5,
    y: 9.5,
  },
  {
    id: 'song_3',
    title: 'Samjho Na',
    artist: 'Aditya Rikhari',
    ishi: 'Spotify understood the assignment. Honestly.',
    found: 'A song begging the other person to understand a scared confession. Relatable. Very relatable.',
    jash: '(singing) Jaana samjhooo naa... dil kehta haiii...',
    tune: 'song3',
    file: 'songs/song3.mp3',
    x: 42.5,
    y: 9,
  },
  {
    id: 'song_4',
    title: 'Tu Meri',
    artist: 'Vishal Dadlani',
    ishi: 'Our dance song! Full club vibe. Get UP.',
    found: 'This was playing when I poked her forehead. Right before I confessed.',
    jash: 'I dance just like Hrithik on this song. Do not argue.',
    tune: 'song4',
    file: 'songs/song4.mp3',
    x: 62.5,
    y: 9,
  },
  {
    id: 'song_5',
    title: 'Subhanallah',
    artist: 'Sreerama Chandra',
    ishi: 'I just love this song so much.',
    found: 'The first time both of us felt like this. This song gets it.',
    jash: 'I wish she could see herself from my eyes.',
    tune: 'song5',
    file: 'songs/song5.mp3',
    x: 20,
    y: 21,
  },
  {
    id: 'song_6',
    title: 'Darmiyaan',
    artist: 'Shafqat Ali',
    ishi: 'This is our song...',
    found: 'Every single lyric is that night. Benaam rishta wo...',
    jash: 'Every line. That night. Every line.',
    tune: 'song6',
    file: 'songs/song6.mp3',
    x: 50,
    y: 26,
  },
  {
    id: 'song_7',
    title: 'I Think They Call This Love',
    artist: 'Elliot James',
    ishi: 'I remember when you told me you were falling in love with me, when we were dancing to this on New Year\'s Eve.',
    found: 'New Year\'s Eve. Her birthday. We were dancing and I told her I was falling in love with her.',
    jash: 'I confessed to her on this song... Oh, the memories.',
    tune: 'song7',
    file: 'songs/song7.mp3',
    x: 71,
    y: 25,
  },
];
