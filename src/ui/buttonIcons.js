// Small pixel-art PlayStation button icons for the controls bar (13x13, drawn once).
// '#' = symbol pixel. Each badge is a dark round button with the symbol in its colour.
const SYMBOLS = {
  cross: { color: '#8fb8ff', rows: ['#.....#', '.#...#.', '..#.#..', '...#...', '..#.#..', '.#...#.', '#.....#'] },
  circle: { color: '#ff7a7a', rows: ['..###..', '.#...#.', '#.....#', '#.....#', '#.....#', '.#...#.', '..###..'] },
  triangle: { color: '#6fe0a8', rows: ['...#...', '..#.#..', '..#.#..', '.#...#.', '.#...#.', '#.....#', '#######'] },
  square: { color: '#ff9ccb', rows: ['#######', '#.....#', '#.....#', '#.....#', '#.....#', '#.....#', '#######'] },
  // Create: three short slanted strokes, like the button on the DualSense
  create: { color: '#fff4ea', rows: ['.......', '..#.#.#', '..#.#.#', '.#.#.#.', '.#.#.#.', '.......', '.......'] },
  // Options: three lines
  options: { color: '#fff4ea', rows: ['.......', '#######', '.......', '#######', '.......', '#######', '.......'] },
  // left stick: a ring with a dot
  stick: { color: '#fff4ea', rows: ['..###..', '.#...#.', '#.....#', '#..#..#', '#.....#', '.#...#.', '..###..'] },
};

const BADGE = [
  '...#######...',
  '..#.......#..',
  '.#.........#.',
  '#...........#',
  '#...........#',
  '#...........#',
  '#...........#',
  '#...........#',
  '#...........#',
  '#...........#',
  '.#.........#.',
  '..#.......#..',
  '...#######...',
];

export function buttonIcon(scene, name) {
  const key = `btn_${name}`;
  if (scene.textures.exists(key)) return key;
  const sym = SYMBOLS[name];
  const tex = scene.textures.createCanvas(key, 13, 13);
  const ctx = tex.getContext();
  // dark filled badge with a light rim
  BADGE.forEach((row, y) => {
    const first = row.indexOf('#');
    const last = row.lastIndexOf('#');
    ctx.fillStyle = '#1a1020';
    ctx.fillRect(first, y, last - first + 1, 1);
    ctx.fillStyle = '#6a5a88';
    [...row].forEach((c, x) => c === '#' && ctx.fillRect(x, y, 1, 1));
  });
  ctx.fillStyle = sym.color;
  sym.rows.forEach((row, y) => [...row].forEach((c, x) => c === '#' && ctx.fillRect(x + 3, y + 3, 1, 1)));
  tex.refresh();
  return key;
}
