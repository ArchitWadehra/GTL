// ============================================================
//  MISSION 004: TILL 7 AM - the 7 songs
//
//  These are PLACEHOLDERS. Replace them with your real songs:
//    title   the song's name (as it shows in the game)
//    artist  who sings it
//    ishi    what Ishi says when the song comes on at the beach
//    found   what Jash thinks when he finds it in the city
//    tune    which built-in synth loop plays for it (song1 ... song7)
//    file    (optional) your own audio file for YOUR copy of the game,
//            e.g. 'songs/song1.mp3' -> put the file in public/songs/
//            Leave it out to use the built-in tune.
//    x, y    where it is hidden on Ocean Drive (in tiles, see the big map)
// ============================================================

export const PLAYLIST_NAME = 'TILL 7 AM';

export const SONGS = [
  {
    id: 'song_1',
    title: 'Song One',
    artist: '(your pick)',
    ishi: 'Oh my god. THIS one. You remembered?!',
    found: 'This one was playing the night we met. Probably. Definitely.',
    tune: 'song1',
    x: 13.5,
    y: 9,
  },
  {
    id: 'song_2',
    title: 'Song Two',
    artist: '(your pick)',
    ishi: 'I scream this one in the shower. You have heard me. I know you have.',
    found: 'Her shower song. The neighbours know all the words now.',
    tune: 'song2',
    x: 27.5,
    y: 9.5,
  },
  {
    id: 'song_3',
    title: 'Song Three',
    artist: '(your pick)',
    ishi: 'The road trip song! Windows down, volume up!',
    found: 'The road trip song. Skipping it is illegal.',
    tune: 'song3',
    x: 42.5,
    y: 9,
  },
  {
    id: 'song_4',
    title: 'Song Four',
    artist: '(your pick)',
    ishi: 'Okay, this one makes me want to slow dance. Right now. In the sand.',
    found: 'A slow one. She always pretends she does not like slow ones.',
    tune: 'song4',
    x: 62.5,
    y: 9,
  },
  {
    id: 'song_5',
    title: 'Song Five',
    artist: '(your pick)',
    ishi: 'You hate this song! You put it in for ME?',
    found: 'I do not like this one. She LOVES it. Into the playlist it goes.',
    tune: 'song5',
    x: 20,
    y: 21,
  },
  {
    id: 'song_6',
    title: 'Song Six',
    artist: '(your pick)',
    ishi: 'This one is so us it is actually embarrassing.',
    found: 'Our song. Well. One of our many songs.',
    tune: 'song6',
    x: 50,
    y: 26,
  },
  {
    id: 'song_7',
    title: 'Song Seven',
    artist: '(your pick)',
    ishi: 'Last song. The sky is going pink. Do not let it end yet.',
    found: 'The sunrise song. Saving this one for last.',
    tune: 'song7',
    x: 71,
    y: 25,
  },
];
