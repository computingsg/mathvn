// P2 (Grade 2) Unit 5 · Shape Sense — original content, Vietnamese context.
// Topics: perimeter and area on a grid; adding and taking away cubes; moving cubes;
// Maths in Life: a big ring through a small hole (folding and cutting paper).
import { svg, T, INK } from './draw.js';

// cells: list of [col,row] unit squares on a grid of w × h; draws grid, shades the shape, outlines its boundary
export function gridShape(cells, w, h, { label = '', s = 26, half = [] } = {}) {
  const set = new Set(cells.map(c => c.join(',')));
  const W = w * s + 16, H = h * s + 16;
  let g = '';
  for (let i = 0; i <= w; i++) g += `<line x1="${8 + i * s}" y1="8" x2="${8 + i * s}" y2="${8 + h * s}" stroke="#c9d3e3" stroke-width="1"/>`;
  for (let j = 0; j <= h; j++) g += `<line x1="8" y1="${8 + j * s}" x2="${8 + w * s}" y2="${8 + j * s}" stroke="#c9d3e3" stroke-width="1"/>`;
  for (const [c, r] of cells) g += `<rect x="${8 + c * s}" y="${8 + r * s}" width="${s}" height="${s}" fill="#ffd27a"/>`;
  for (const [c, r, corner] of half) {
    const x = 8 + c * s, y = 8 + r * s, P = { tl: `${x},${y} ${x + s},${y} ${x},${y + s}`, tr: `${x},${y} ${x + s},${y} ${x + s},${y + s}`, bl: `${x},${y} ${x},${y + s} ${x + s},${y + s}`, br: `${x + s},${y} ${x + s},${y + s} ${x},${y + s}` }[corner];
    g += `<polygon points="${P}" fill="#ffd27a" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  }
  const edge = (x1, y1, x2, y2) => `<line x1="${8 + x1 * s}" y1="${8 + y1 * s}" x2="${8 + x2 * s}" y2="${8 + y2 * s}" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  for (const [c, r] of cells) {
    if (!set.has(`${c},${r - 1}`)) g += edge(c, r, c + 1, r);
    if (!set.has(`${c},${r + 1}`)) g += edge(c, r + 1, c + 1, r + 1);
    if (!set.has(`${c - 1},${r}`)) g += edge(c, r, c, r + 1);
    if (!set.has(`${c + 1},${r}`)) g += edge(c + 1, r, c + 1, r + 1);
  }
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(W, 340)}px"`);
}
// cubes from a height map: rows[0] is the back row and column 0 is the left. Keep heights falling towards the
// front and the right so that no cube is hidden.
export const towers = rows => rows.flatMap((row, r) => row.flatMap((hgt, c) => Array.from({ length: hgt }, (_, z) => [c, rows.length - 1 - r, z])));
// a 1-deep wall of cubes from column heights (left to right)
export const wall = hs => hs.flatMap((hgt, x) => Array.from({ length: hgt }, (_, z) => [x, 0, z]));
// oblique drawing: x to the right, y going back (up and to the right), z up. Shows front, top and right faces.
export function isoCubes(cubes, { s = 34, label = 'cubes', maxw = 300 } = {}) {
  const set = new Set(cubes.map(c => c.join(',')));
  const has = (x, y, z) => set.has([x, y, z].join(','));
  const d = s * 0.5, P = (x, y, z) => [x * s + y * d, -(z * s + y * d)];
  const order = [...cubes].sort((a, b) => (b[1] - a[1]) || (a[2] - b[2]) || (a[0] - b[0]));
  let g = '', minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const pts = arr => arr.map(p => { minX = Math.min(minX, p[0]); maxX = Math.max(maxX, p[0]); minY = Math.min(minY, p[1]); maxY = Math.max(maxY, p[1]); return p.map(v => v.toFixed(1)).join(','); }).join(' ');
  const face = (ps, c) => `<polygon points="${pts(ps)}" fill="${c}" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
  for (const [x, y, z] of order) {
    const c = (a, b, e) => P(x + a, y + b, z + e);
    if (!has(x, y - 1, z)) g += face([c(0, 0, 0), c(1, 0, 0), c(1, 0, 1), c(0, 0, 1)], '#ffd27a');
    if (!has(x, y, z + 1)) g += face([c(0, 0, 1), c(1, 0, 1), c(1, 1, 1), c(0, 1, 1)], '#ffe9b3');
    if (!has(x + 1, y, z)) g += face([c(1, 0, 0), c(1, 1, 0), c(1, 1, 1), c(1, 0, 1)], '#ffb347');
  }
  const pad = 6;
  return svg(`${(minX - pad).toFixed(0)} ${(minY - pad).toFixed(0)} ${(maxX - minX + 2 * pad).toFixed(0)} ${(maxY - minY + 2 * pad).toFixed(0)}`, g, label, `style="max-width:${maxw}px"`);
}
// folded-paper icons: steps of folding with a cut shape
function folds(n, { label = '' } = {}) {
  let g = '', x = 8;
  for (let k = 0; k <= n; k++) {
    const w = 80 / 2 ** Math.floor((k + 1) / 2), h = 80 / 2 ** Math.floor(k / 2);
    g += `<rect x="${x}" y="${8 + (80 - h)}" width="${w}" height="${h}" fill="#fff4d1" stroke="${INK}" stroke-width="2"/>`;
    if (k < n) g += `<path d="M${x + w + 6} 60 h18 m-6 -5 l6 5 l-6 5" fill="none" stroke="#ff6b5b" stroke-width="2.4" stroke-linecap="round"/>`;
    x += w + 32;
  }
  return svg(`0 0 ${x} 96`, g, label || `A sheet of paper folded in half ${n} times`, `style="max-width:${Math.min(x, 420)}px"`);
}

// ---------- t09 · Perimeter and area on a grid ----------
const t09 = {
  id: 'p2t09',
  title: 'Perimeter and Area on a Grid',
  intro: 'The <b>perimeter</b> is the distance all the way <b>around</b> a shape. The <b>area</b> is how much <b>flat space</b> it covers. On squared paper, count the <b>sides of squares</b> along the edge for the perimeter, and count the <b>squares</b> inside for the area.',
  skills: ['Count edges for perimeter', 'Count squares for area', 'Slide edges to make a rectangle'],
  img: { src: 'img/p2/t09-banner.webp', alt: 'Three pupils colour a garden plan drawn on a big sheet of squared paper, with flower beds, a path and a pond.' },
  explore: {
    setup: 'Y Đăm and Minh each make a plan for the community garden of their apartment block (chung cư), on squared paper. Each square side is <b>1 m</b>. Y Đăm\'s is a 4 × 3 rectangle. Minh\'s is a staircase that fits in the same 4 × 3 space. Whose garden needs the longer fence? Whose has more space for plants?',
    img: { src: 'img/p2/t09-explore.webp', alt: 'Y Đăm shows Minh the raised vegetable beds of a community garden beside the apartment blocks where they live, the kind of garden they are planning.' },
    art: () => gridShape([[0, 0], [1, 0], [2, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [0, 2], [1, 2], [2, 2], [3, 2]], 4, 3, { label: 'A 4 by 3 rectangle on squared paper' }) + gridShape([[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [3, 2]], 4, 3, { label: 'A staircase shape: 1 square in the top row, 2 in the middle row, 4 in the bottom row, all lined up on the left' }),
    steps: [
      { who: 'arjun', text: 'My rectangle has 4 + 3 + 4 + 3 = <b>14 m</b> of fence and 4 × 3 = <b>12</b> squares.' },
      { who: 'weiming', mood: 'think', text: 'My staircase has lots of little steps. Surely it needs more fence?' },
      { who: 'leo', mood: 'teach', text: 'Here\'s a trick. <b>Slide</b> each little step edge out to the side of the 4 × 3 box. The steps fill the box\'s edges exactly. So the staircase also needs <b>14 m</b> of fence!' },
      { who: 'chloe', text: 'But count the squares: 1 + 2 + 4 = <b>7</b>. Minh has less space for plants.' },
      { who: 'leo', mood: 'happy', text: 'Same perimeter, different area. Perimeter and area measure <b>different</b> things.' },
    ],
  },
  keys: [
    { title: 'Perimeter', text: 'Walk all the way round and count the square sides you pass.' },
    { title: 'Area', text: 'Count the squares inside. Two half squares make one whole square.' },
    { title: 'Slide the steps', text: 'A staircase that fills a box from one corner has the same perimeter as the box.' },
    { title: 'Different things', text: 'Two shapes can have the same perimeter but different areas.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Each square side is 1 cm. Find the perimeter and the area of the shape.',
      art: gridShape([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], 4, 3, { label: 'A 3 by 2 rectangle on squared paper' }),
      template: 'perimeter = {0} cm, area = {1} squares', blanks: [{ answer: 10, label: 'perimeter' }, { answer: 6, label: 'area' }],
      hint: 'Walk around the edge. Then count the squares.', solution: ['3 + 2 + 3 + 2 = <b>10 cm</b>.', '2 rows of 3: <b>6</b> squares.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many squares does this L-shape cover?',
      art: gridShape([[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], 4, 3, { label: 'An L-shape: a column of 3 squares with 2 more squares to the right along the bottom' }),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: 'Count them one by one.', solution: ['3 up the side and 2 along the bottom: <b>5</b> squares.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Each square side is 1 cm. What is the perimeter of the L-shape?',
      art: gridShape([[0, 0], [0, 1], [0, 2], [1, 2], [2, 2]], 4, 3, { label: 'An L-shape: a column of 3 squares with 2 more squares to the right along the bottom' }),
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'Slide the inner corner out: it is the same as a 3 by 3 box.', solution: ['The L fills a 3 by 3 box from one corner, so its perimeter is the same as the box.', '3 + 3 + 3 + 3 = <b>12 cm</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'This shape is made of whole squares and half squares. What is its area?',
      art: gridShape([[0, 1], [1, 1], [2, 1], [1, 0]], 4, 2, { half: [[0, 0, 'br'], [2, 0, 'bl']], label: 'Four whole squares, three in a row with one on top of the middle, and a half square on each side of the top one' }),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: 'Two half squares make one whole square.', solution: ['4 whole squares + 2 half squares = 4 + 1 = <b>5</b> squares.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which shape has the <b>bigger perimeter</b>?',
      art: gridShape([[0, 0], [1, 0], [2, 0], [3, 0]], 5, 2, { label: 'Shape A: 4 squares in a row' }) + gridShape([[0, 0], [1, 0], [0, 1], [1, 1]], 5, 2, { label: 'Shape B: 4 squares in a 2 by 2 block' }),
      options: ['A: the row of 4', 'B: the 2 × 2 block', 'They are the same'], answer: 0,
      hint: 'Both have 4 squares. Count the edges around each one.', solution: ['A: 4 + 1 + 4 + 1 = 10.', 'B: 2 + 2 + 2 + 2 = 8.', 'Shape <b>A</b> has the bigger perimeter, even though the areas are equal.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Each square side is 1 m. Find the perimeter of the staircase.',
      art: gridShape([[0, 0], [0, 1], [1, 1], [0, 2], [1, 2], [2, 2], [0, 3], [1, 3], [2, 3], [3, 3], [4, 3]], 5, 4, { label: 'A staircase: rows of 1, 2, 3 and 5 squares from top to bottom, all lined up on the left' }),
      template: '{0} m', blanks: [{ answer: 18 }], hint: 'Slide the steps out to make a rectangle.', solution: ['The staircase fills a 5 by 4 box from one corner.', 'Perimeter = 5 + 4 + 5 + 4 = <b>18 m</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A square is cut out of the middle of one side of a 5 × 3 rectangle. Each square side is 1 cm. What is the perimeter now?',
      art: gridShape([[0, 0], [1, 0], [3, 0], [4, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2]], 5, 3, { label: 'A 5 by 3 rectangle with one square missing from the middle of the top edge' }),
      template: '{0} cm', blanks: [{ answer: 18 }], hint: 'The notch has edges you cannot slide away. It adds two extra sides.',
      solution: ['The rectangle alone: 5 + 3 + 5 + 3 = 16 cm.', 'Cutting the notch keeps the top length the same, but adds its two inner sides: 16 + 2 = <b>18 cm</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ uses <b>12</b> matchsticks to make the edge of a rectangle on squared paper (one matchstick per square side). What is the <b>biggest</b> area she can make?',
      template: '{0} squares', blanks: [{ answer: 9 }], hint: 'Length + width = 6. Try 1 × 5, 2 × 4 and 3 × 3.', solution: ['Length + width = 12 ÷ 2 = 6.', '1 × 5 = 5, 2 × 4 = 8, 3 × 3 = <b>9</b> squares.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two 3 × 1 strips (each square side 1 cm) are joined to make a cross shape <b>+</b>, overlapping in the middle square. What is the perimeter of the cross?',
      art: gridShape([[1, 0], [0, 1], [1, 1], [2, 1], [1, 2]], 3, 3, { label: 'A plus-shaped cross of 5 squares' }),
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'Walk around the cross and count every square side on the edge.', solution: ['Each of the 4 arms shows 3 outside edges: 4 × 3 = <b>12 cm</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: in the GDPT 2018 programme, perimeter (of triangles, quadrilaterals, rectangles and squares) and the area of rectangles and squares in cm² are taught in <b>Grade 3</b>. This page is an early look using squared paper, building on Grade 2 counting and shapes (quadrilaterals, broken lines).<br><b>Common mistakes:</b> counting squares instead of edges for the perimeter; thinking a bigger area always means a bigger perimeter.<br><b>Tip:</b> use a pencil to trace the edge while counting, and tick each square when counting area.',
};

// ---------- t10 · Adding and taking away cubes ----------
const pyr = towers([[3, 2, 1], [2, 1, 0], [1, 0, 0]]);
const t10 = {
  id: 'p2t10',
  title: 'Adding and Taking Away Cubes',
  intro: 'A big cube made of small cubes has the same number of <b>layers</b>, <b>rows</b> and <b>columns</b>. A 2 × 2 × 2 cube has 8 small cubes; a 3 × 3 × 3 cube has 27. To find how many cubes to <b>add</b>, work out how many the big cube needs, then take away the cubes you already have.',
  skills: ['Count cubes layer by layer', 'Find the target', 'Target − what you have'],
  img: { src: 'img/p2/t10-banner.webp', alt: 'Four children on a round rug build a castle of wooden blocks with towers and a ring-shaped wall.' },
  explore: {
    setup: 'Mỷ builds this stack of building blocks. No blocks are hidden behind. What is the <b>smallest</b> number of blocks she must add to make it into a big <b>cube</b>?',
    img: { src: 'img/p2/t10-explore.webp', alt: 'At home, Mỷ kneels on the floor stacking coloured cubes into a stepped pile, with a basket of spare cubes beside her.' },
    art: () => isoCubes(pyr, { label: 'A staircase stack of cubes on a 3 by 3 base: the back-left tower is 3 high, the towers next to it are 2 high, then 1 high, and the front-right corner is empty', maxw: 260 }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'The stack is 3 blocks tall and 3 wide each way. So the smallest cube it fits in is 3 × 3 × 3.' },
      { who: 'leo', mood: 'teach', text: 'A 3 × 3 × 3 cube has 3 layers of 3 × 3 = 9 blocks. That is 9 + 9 + 9 = <b>27</b> blocks.' },
      { who: 'arjun', text: 'Now count Mỷ\'s blocks tower by tower: 3 + 2 + 2 + 1 + 1 + 1 = <b>10</b>.' },
      { who: 'leo', mood: 'teach', text: 'Target − what we have: 27 − 10 = <b>17</b> blocks to add.' },
      { who: 'aisyah', mood: 'happy', text: 'Counting towers is easier than counting single blocks. Write the height on top of each tower!' },
    ],
  },
  keys: [
    { title: 'Cube numbers', text: '2 × 2 × 2 = 8 and 3 × 3 × 3 = 27 small cubes.' },
    { title: 'Smallest cube', text: 'The big cube must be at least as tall, wide and deep as the stack.' },
    { title: 'Count towers', text: 'Add up the height of each tower to count the cubes.' },
    { title: 'Add = target − have', text: 'Cubes to add = cubes in the big cube − cubes already there.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many small cubes make a 2 × 2 × 2 cube?',
      art: isoCubes(towers([[2, 2], [2, 2]]), { label: 'A 2 by 2 by 2 cube made of small cubes', maxw: 160 }),
      template: '{0}', blanks: [{ answer: 8 }], hint: '2 layers of 2 × 2.', solution: ['Each layer has 2 × 2 = 4. Two layers: 4 + 4 = <b>8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many cubes are in this wall?',
      art: isoCubes(wall([3, 2, 1, 2]), { label: 'A wall of cubes one cube deep, with towers 3, 2, 1 and 2 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 8 }], hint: 'Add the heights of the towers.', solution: ['3 + 2 + 1 + 2 = <b>8</b> cubes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Minh has <b>5</b> cubes. How many more does he need to make a 2 × 2 × 2 cube?',
      template: '{0}', blanks: [{ answer: 3 }], hint: 'A 2 × 2 × 2 cube needs 8.', solution: ['8 − 5 = <b>3</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'No cubes are hidden. What is the smallest number of cubes to add to make a cube?',
      art: isoCubes(towers([[2, 2], [2, 1]]), { label: 'A 2 by 2 base with two towers 2 high at the back, a tower 2 high at the front left and a tower 1 high at the front right', maxw: 170 }),
      template: '{0}', blanks: [{ answer: 1 }], hint: 'Count the cubes, then compare with 8.', solution: ['2 + 2 + 2 + 1 = 7 cubes.', '8 − 7 = <b>1</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many cubes must be <b>taken away</b> from a 3 × 3 × 3 cube to leave this staircase? No cubes are hidden.',
      art: isoCubes(towers([[3, 3, 3], [2, 2, 2], [1, 1, 1]]), { label: 'A staircase on a 3 by 3 base: the back row of towers is 3 high, the middle row 2 high and the front row 1 high', maxw: 260 }),
      template: '{0}', blanks: [{ answer: 9 }], hint: 'Count the staircase: 3 rows of towers.', solution: ['Staircase: 3 × 3 + 3 × 2 + 3 × 1 = 9 + 6 + 3 = 18 cubes.', '27 − 18 = <b>9</b> taken away.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mai wants to turn this wall into a <b>4 × 1 × 3</b> wall (4 long, 1 deep, 3 high). How many cubes must she add?',
      art: isoCubes(wall([3, 1, 2, 1]), { label: 'A wall of cubes one cube deep, with towers 3, 1, 2 and 1 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 5 }], hint: 'The full wall needs 4 × 3 = 12 cubes.', solution: ['She has 3 + 1 + 2 + 1 = 7 cubes.', '12 − 7 = <b>5</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'No cubes are hidden. What is the smallest number of cubes to add to make a big cube?',
      art: isoCubes(towers([[3, 1, 1], [1, 1, 0], [1, 0, 0]]), { label: 'A 3 by 3 base: the back-left tower is 3 high, five other towers are 1 high, three spaces at the front right are empty', maxw: 260 }),
      template: '{0}', blanks: [{ answer: 19 }], hint: 'The tall tower is 3 high, so the big cube must be 3 × 3 × 3.', solution: ['Cubes now: 3 + 1 + 1 + 1 + 1 + 1 = 8.', 'A 3 × 3 × 3 cube has 27. 27 − 8 = <b>19</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A 3 × 3 × 3 cube is painted red on the outside. Then the corner cubes are taken away. How many small cubes are left?',
      template: '{0}', blanks: [{ answer: 19 }], hint: 'A cube has 8 corners.', solution: ['27 − 8 = <b>19</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Y Đăm has <b>20</b> cubes. He makes the biggest cube he can. How many cubes are left over?',
      template: '{0}', blanks: [{ answer: 12 }], hint: 'Cube sizes: 1, 8, 27… Which is the biggest that is not more than 20?', solution: ['27 is too many, so the biggest cube is 2 × 2 × 2 = 8.', '20 − 8 = <b>12</b> left over.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not in the GDPT 2018 Grade 2 programme. It uses cubes (recognised from Grade 1) and multiplication facts, and builds spatial sense for the volume of cubes and cuboids (<b>Grade 5</b>, cm³ and dm³).<br><b>Common mistakes:</b> forgetting hidden cubes (this page always says when none are hidden); counting faces instead of cubes.<br><b>Tip:</b> build the stacks with real blocks or Lego and count tower by tower.',
};

// ---------- t11 · Moving cubes ----------
const t11 = {
  id: 'p2t11',
  title: 'Moving Cubes',
  intro: 'To change one shape into another by <b>moving</b> cubes, first count the cubes to decide what the new shape will be. Then keep as many cubes as possible <b>where they are</b>. Only move the cubes that are in the wrong place.',
  skills: ['Count the cubes', 'Pick the target shape', 'Keep what fits'],
  img: { src: 'img/p2/t11-banner.webp', alt: 'Four pupils build towers with coloured toy bricks at a table while their teacher leans in to watch.' },
  explore: {
    setup: 'Minh has built this wall of 6 cubes. He wants a neat <b>rectangle</b> wall instead. What is the <b>smallest</b> number of cubes he must move?',
    art: () => isoCubes(wall([2, 2, 1, 1]), { label: 'A wall of 6 cubes one deep: towers 2, 2, 1 and 1 high', maxw: 240 }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I have 2 + 2 + 1 + 1 = 6 cubes. A rectangle of 6 could be 6 × 1, or 3 × 2.' },
      { who: 'leo', mood: 'teach', text: 'Pick the rectangle that already matches most of the wall. A 3 long, 2 high wall covers the first three towers.' },
      { who: 'chloe', text: 'The first two towers are already 2 high. The third tower needs 1 more cube on top.' },
      { who: 'leo', mood: 'teach', text: 'And the fourth tower\'s cube is outside the rectangle. Move it on top of the third tower. Just <b>1</b> move!' },
      { who: 'arjun', mood: 'happy', text: 'A 6 × 1 row would need 3 moves, so choosing the right target matters.' },
    ],
  },
  keys: [
    { title: 'Count first', text: 'The new shape uses the same number of cubes.' },
    { title: 'List the targets', text: '6 cubes in a wall: 6 × 1 or 3 × 2 (or 2 × 3 or 1 × 6).' },
    { title: 'Keep what fits', text: 'Lay the target over the old shape. Cubes already inside it stay.' },
    { title: 'Moves = outside cubes', text: 'Each cube outside the target must move into a gap.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many cubes must move to turn this wall into one flat row?',
      art: isoCubes(wall([2, 1, 1]), { label: 'A wall: towers 2, 1 and 1 high', maxw: 200 }),
      template: '{0}', blanks: [{ answer: 1 }], hint: 'Only the top cube is not on the floor.', solution: ['Move the top cube to the end of the row: <b>1</b> move.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many cubes does this wall have, and what is the only rectangle wall 2 cubes high you could make?',
      art: isoCubes(wall([2, 1, 2, 3]), { label: 'A wall: towers 2, 1, 2 and 3 high', maxw: 240 }),
      template: '{0} cubes, {1} long and 2 high', blanks: [{ answer: 8, label: 'cubes' }, { answer: 4, label: 'length' }],
      hint: 'Add the heights. Then divide by 2.', solution: ['2 + 1 + 2 + 3 = <b>8</b> cubes.', '8 ÷ 2 = <b>4</b> long.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Turn the wall in question 2 (towers 2, 1, 2, 3) into a 4 long, 2 high wall. How many cubes must move?',
      template: '{0}', blanks: [{ answer: 1 }], hint: 'Which tower is too tall? Which is too short?', solution: ['The last tower has 1 cube too many and the second tower has 1 too few.', 'Move the top cube: <b>1</b> move.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What is the smallest number of cubes to move to make a rectangle wall?',
      art: isoCubes(wall([3, 1, 1, 3]), { label: 'A wall: towers 3, 1, 1 and 3 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: '8 cubes could be 4 long and 2 high.', solution: ['8 cubes: try 4 long, 2 high.', 'The two end towers each have 1 extra; the middle towers each need 1.', 'Move <b>2</b> cubes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ has a tower <b>6</b> cubes tall. She wants a wall <b>3</b> long and <b>2</b> high, using the tower\'s bottom 2 cubes as the first column. How many cubes must she move?',
      template: '{0}', blanks: [{ answer: 4 }], hint: 'The first column keeps 2 cubes.', solution: ['The first column of the new wall is the bottom 2 cubes of the tower.', 'The other 4 cubes must move to make the next two columns: <b>4</b> moves.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the smallest number of cubes to move to make a 3 long, 2 high wall?',
      art: isoCubes(wall([1, 3, 1, 1]), { label: 'A wall: towers 1, 3, 1 and 1 high', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: 'Try the target on the first three towers, then on the last three.', solution: ['On the first three towers, cubes already inside: 1 + 2 + 1 = 4. So 6 − 4 = 2 must move.', 'On the last three: 1 + 2 + 1 = 4 inside too. Either way the answer is <b>2</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'This stack has 8 cubes. No cubes are hidden. What is the smallest number of cubes to move to make a 2 × 2 × 2 cube?',
      art: isoCubes(towers([[3, 2, 1], [2, 0, 0]]), { label: 'A stack on a 3 by 2 base: the back row has towers 3, 2 and 1 high; in the front row there is a tower 2 high in front of the tallest tower, and two empty spaces', maxw: 240 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: 'Put the 2 × 2 × 2 cube over the left part of the stack.', solution: ['Over the left 2 × 2: towers 3, 2, 2 and 0. Cubes inside the cube: 2 + 2 + 2 + 0 = 6.', 'So 8 − 6 = <b>2</b> cubes must move (the top of the tall tower and the right-hand tower).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>12</b> cubes are in one long row. What is the smallest number of cubes to move to make a wall <b>4</b> long and <b>3</b> high, using the first 4 cubes as the bottom row?',
      template: '{0}', blanks: [{ answer: 8 }], hint: 'The bottom row of the new wall is already there.', solution: ['The first 4 cubes stay. The other 12 − 4 = <b>8</b> must move up.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'What is the smallest number of cubes to move to make this into a rectangle wall 2 cubes high?',
      art: isoCubes(wall([1, 3, 3, 1, 2]), { label: 'A wall: towers 1, 3, 3, 1 and 2 high', maxw: 280 }),
      template: '{0}', blanks: [{ answer: 2 }], hint: '10 cubes, 2 high, means 5 long.', solution: ['10 cubes, 2 high: the wall is 5 long, the same length as now.', 'Towers 2 and 3 each have 1 extra; towers 1 and 4 each need 1. Move <b>2</b> cubes.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not in the GDPT 2018 programme. It uses cubes and cuboids (recognised from Grade 1) and builds spatial reasoning and the idea of "keep what is already right", which helps in many puzzles.<br><b>Common mistakes:</b> picking a target that does not match the shape well; counting cubes that are already in the right place as moves.<br><b>Tip:</b> sketch the target outline over the picture and shade the cubes outside it.',
};

// ---------- L2 · Maths in Life: a big ring through a small hole ----------
const L2 = {
  id: 'p2L2',
  title: 'A Big Ring Through a Small Hole',
  intro: 'Can a ring that is <b>bigger</b> than a square hole pass through it, without tearing the paper? Yes! <b>Folding</b> paper changes the shape of a hole. Folding and cutting are great ways to think about shapes, lines of symmetry and counting.',
  skills: ['Folding changes shapes', 'Fold and cut', 'Count the layers'],
  img: { src: 'img/p2/l2-banner.webp', alt: 'On the school stage at a talent show, Y Đăm holds up a sheet of paper with a dragon drawing while classmates in the audience clap and cheer.' },
  explore: {
    img: { src: 'img/p2/l2-explore.webp', alt: 'On the school stage, Y Đăm holds up a metal ring and a sheet of paper with a small square hole, while Mai and Mỷ watch from the front row, puzzled.' },
    setup: 'At a school talent show, Y Đăm cuts a <b>square hole</b> in a sheet of paper. He holds up a metal ring that is <b>wider</b> than the hole. "I will pass this ring through the hole without tearing the paper!" How can he do it?',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'The ring is wider than every side of the hole. It can\'t possibly fit!' },
      { who: 'leo', mood: 'teach', text: 'Watch the trick. Y Đăm folds the paper in half along a line through two corners of the square. The hole becomes a triangle on the fold.' },
      { who: 'arjun', text: 'Then I fold it again and gently pull the paper. The edge of the hole stretches into an almost straight line!' },
      { who: 'leo', mood: 'teach', text: 'All the way around, the square hole has 4 sides. When the paper is pulled straight, the hole\'s edge becomes a long slit, up to 2 sides long. The ring slips through!' },
      { who: 'chloe', mood: 'happy', text: 'So it\'s not magic: the hole\'s <b>edge</b> is longer than the ring is wide. Folding lets us use all of that edge.' },
    ],
  },
  keys: [
    { title: 'Edge length', text: 'A square hole with sides of 3 cm has an edge 12 cm long.' },
    { title: 'Fold and cut', text: 'A shape cut on the fold opens out to a shape twice as wide, the same on both sides.' },
    { title: 'Layers double', text: 'Each fold doubles the layers: 1, 2, 4, 8, …' },
    { title: 'Holes multiply', text: 'One punch through 4 layers makes 4 holes.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A square hole has sides of <b>3 cm</b>. How long is its edge all the way round?',
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'A square has 4 equal sides.', solution: ['4 × 3 cm = <b>12 cm</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mỷ folds a sheet of paper in half <b>2</b> times. How many layers thick is it?',
      art: folds(2), template: '{0} layers', blanks: [{ answer: 4 }], hint: 'Each fold doubles the layers.', solution: ['1 → 2 → <b>4</b> layers.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Mỷ punches <b>one</b> hole through the paper from question 2 and opens it out. How many holes are there?',
      template: '{0} holes', blanks: [{ answer: 4 }], hint: 'One punch goes through every layer.', solution: ['There are 4 layers, so <b>4</b> holes.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Minh folds a paper in half and cuts out a <b>half circle</b> along the fold. What shape is the hole when he opens it?',
      options: ['A half circle', 'A whole circle', 'Two half circles', 'A square'], answer: 1,
      hint: 'The cut is on the fold, so the other half is the same.', solution: ['The two halves join along the fold, making a <b>whole circle</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Mai folds a paper in half and cuts a <b>triangle</b> along the fold, with one side of the triangle on the fold. What shape is the hole when she opens it?',
      options: ['A triangle', 'A diamond shape (4 sides)', 'A circle', 'Two triangles'], answer: 1,
      hint: 'Picture the triangle and its mirror image joined along the fold.', solution: ['The triangle and its mirror image share the side that lies on the fold.', 'Together they make a shape with 4 sides: a <b>diamond</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A paper is folded in half <b>3</b> times. Then <b>2</b> holes are punched through it. How many holes are there when it is opened?',
      template: '{0} holes', blanks: [{ answer: 16 }], hint: '3 folds: 8 layers.', solution: ['3 folds make 8 layers.', '2 punches × 8 layers = <b>16</b> holes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A ring is <b>7 cm</b> across. A square hole has sides of <b>4 cm</b>. When the paper is folded and pulled straight, the slit can be as long as <b>half</b> of the hole\'s edge. How long can the slit be?',
      template: '{0} cm', blanks: [{ answer: 8 }], hint: 'The edge is 4 × 4 cm.', solution: ['Edge = 4 × 4 cm = 16 cm.', 'Half of 16 cm = <b>8 cm</b>, which is more than 7 cm, so the ring can pass!'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'How many times must a sheet be folded in half to be <b>16</b> layers thick?',
      template: '{0} times', blanks: [{ answer: 4 }], hint: '1, 2, 4, 8, 16…', solution: ['1 → 2 → 4 → 8 → 16: <b>4</b> folds.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A paper is folded in half <b>2</b> times. One corner, where all the folds meet, is cut off with a straight cut. When opened, how many sides does the hole in the middle have?',
      template: '{0} sides', blanks: [{ answer: 4 }], hint: 'The corner where both folds meet is the centre of the paper.', solution: ['The cut corner is at the centre. Each of the 4 layers there gives one straight edge.', 'So the hole is a diamond with <b>4</b> sides.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not a GDPT 2018 topic. It connects to Grade 2 shapes and to Grade 3 perimeter, and practises doubling. Lines of symmetry are taught formally in <b>Grade 6</b> (lower secondary).<br><b>Where the idea comes from:</b> "passing a large object through a small hole" is a classic paper puzzle; the key is that the hole\'s perimeter, not its width, limits what can pass.<br><b>Tip:</b> try every question with real paper, scissors and a hole punch.',
};

export default { p2t09: t09, p2t10: t10, p2t11: t11, p2L2: L2 };
