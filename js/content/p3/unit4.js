// P3 Unit 4 · Shape Sense — original content, Vietnamese context.
// Topics: clever perimeters (shift the sides, swap in one unit); clever areas (cut and fill, the difference stays the same).
import { fig, svg } from './draw.js';
import { kid } from '../../art.js';

// label beside a side: vertical sides need more room for the text. Sign of off picks the side.
const LEN = (F, a, b, t, off) => F.len(a, b, t, { off: Math.sign(off) * (a[0] === b[0] ? 27 : 15) });
const PEACH = '#ffe3c7', MINT = '#d6f5e3', SKY = '#dcefff', ROSE = '#ffd9df';

// A rectilinear shape. pts go anticlockwise (maths axes, y up). lab: [[edgeIndex, text]] for edge pts[i] → pts[i+1].
// dash: extra dashed segments [[a, b], …] (e.g. sides shifted out, or a filled-in corner).
function shape(pts, { lab = [], dash = [], fill = PEACH, scale = 22, maxw = 320, label = 'a shape' } = {}) {
  const F = fig({ scale, pad: 48, maxw, label });
  dash.forEach(([a, b]) => F.line(a, b, { stroke: '#ff6b5b', sw: 2.2, dash: '6 5' }));
  F.poly(pts, { fill });
  lab.forEach(l => l.length === 4 ? LEN(F, ...l) : LEN(F, pts[l[0]], pts[(l[0] + 1) % pts.length], l[1], -1));
  return F.render();
}
// Rectangles in one picture: [x, y, w, h, fill, text?]. Outline-only labels with lab: [[a, b, text, off]].
function rects(list, { lab = [], scale = 22, maxw = 320, label = 'rectangles' } = {}) {
  const F = fig({ scale, pad: 48, maxw, label });
  list.forEach(([x, y, w, h, fill = '#fff', t = '', opacity = 1]) => { F.rect(x, y, w, h, { fill, opacity }); if (t) F.text([x + w / 2, y + h / 2], t, { size: 15 }); });
  lab.forEach(([a, b, t, off = -1]) => LEN(F, a, b, t, off));
  return F.render();
}

// ---------- t08 · Clever perimeters ----------
const STAIRS = [[0, 0], [9, 0], [9, 2], [6, 2], [6, 4], [3, 4], [3, 6], [0, 6]];
const t08 = {
  id: 'p3t08',
  title: 'Clever Perimeters',
  intro: 'The <b>perimeter</b> is the distance all the way round a shape. For a shape with steps and corners, you don\'t need every side: <b>slide</b> the sides outwards until they make a rectangle. Sliding a side doesn\'t change its length, so the perimeter stays the same.',
  skills: ['Slide sides to make a rectangle', 'Watch out for notches', 'Swap lengths into one unit'],
  img: { src: 'img/p3/t08-banner.webp', alt: 'Neighbours and two schoolchildren putting up a low green fence round a stepped vegetable garden at the foot of an apartment block in Hà Nội, with a measuring tape along one edge' },
  explore: {
    setup: 'On a Sunday working morning, the neighbours of Minh\'s residents\' group (tổ dân phố) fence a stair-shaped vegetable plot beside his apartment block in Hà Nội. The plot is <b>9 m</b> long along the bottom and <b>6 m</b> tall on the left, with three equal steps. How much fencing goes all the way round?',
    art: () => shape(STAIRS, { lab: [[0, '9 m'], [7, '6 m']], dash: [[[9, 2], [9, 6]], [[0, 6], [9, 6]]], label: 'A garden plot shaped like three steps, 9 m along the bottom and 6 m up the left side, with dashed lines showing the steps slid out to make a 9 m by 6 m rectangle' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'There are 8 sides and I only know 2 of them. Do I need to measure every step?' },
      { who: 'leo', mood: 'teach', text: 'No! Slide each <b>flat</b> part of a step <b>up</b> to the top, and each <b>upright</b> part <b>right</b> to the side. Together they fill the dashed lines exactly.' },
      { who: 'aisyah', text: 'So the steps go round the same distance as a <b>9 m by 6 m</b> rectangle!' },
      { who: 'leo', mood: 'happy', text: 'Perimeter = 9 + 6 + 9 + 6 = <b>30 m</b> of fencing. Sliding a side never changes its length.' },
      { who: 'chloe', mood: 'think', text: 'Does it always work?' },
      { who: 'leo', mood: 'teach', text: 'Only if every side can slide <b>out</b> to the edge. If a shape has a <b>notch</b> cut into a side, the notch\'s two walls can\'t slide out, so you must add them on.' },
    ],
  },
  keys: [
    { title: 'Slide the sides', text: 'Slide flat sides up or down, and upright sides left or right, until they line up with a rectangle.' },
    { title: 'Corners are free', text: 'Cutting a rectangle out of a corner does not change the perimeter.' },
    { title: 'Notches add extra', text: 'A notch cut into the middle of a side adds its two walls to the perimeter.' },
    { title: 'Swap into one unit', text: 'When a big rectangle is made of equal small ones, write every length using one small side, then add.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A corner has been cut off this rectangle. Find its perimeter.',
      art: shape([[0, 0], [8, 0], [8, 3], [5, 3], [5, 6], [0, 6]], { lab: [[0, '8 cm'], [5, '6 cm']], dash: [[[5, 6], [8, 6]], [[8, 3], [8, 6]]], label: 'An L-shape 8 cm along the bottom and 6 cm up the left, with a corner missing at the top right shown by dashed lines' }),
      template: '{0} cm', blanks: [{ answer: 28 }],
      hint: 'Slide the two sides at the cut corner out to the dashed lines.',
      solution: ['The cut corner\'s sides slide out to make an 8 cm by 6 cm rectangle.', '8 + 6 + 8 + 6 = <b>28 cm</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the perimeter of this staircase shape.',
      art: shape([[0, 0], [12, 0], [12, 3], [8, 3], [8, 6], [4, 6], [4, 9], [0, 9]], { lab: [[0, '12 cm'], [7, '9 cm']], scale: 18, label: 'A staircase shape with three steps, 12 cm along the bottom and 9 cm up the left' }),
      template: '{0} cm', blanks: [{ answer: 42 }],
      hint: 'The steps slide out to make a 12 cm by 9 cm rectangle.',
      solution: ['Slide the steps out: a 12 cm by 9 cm rectangle.', '2 × (12 + 9) = <b>42 cm</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'This plus sign is made of 5 squares, each with sides of <b>2 cm</b>. Find its perimeter.',
      art: shape([[2, 0], [4, 0], [4, 2], [6, 2], [6, 4], [4, 4], [4, 6], [2, 6], [2, 4], [0, 4], [0, 2], [2, 2]], { lab: [[0, '2 cm']], fill: SKY, scale: 26, label: 'A plus sign made of five 2 cm squares' }),
      template: '{0} cm', blanks: [{ answer: 24 }],
      hint: 'The plus sign is 6 cm across and 6 cm tall. Can its sides slide out?',
      solution: ['Every side slides out to make a 6 cm by 6 cm square.', '4 × 6 = <b>24 cm</b>', 'Check: the plus sign has 12 sides of 2 cm. 12 × 2 = 24.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A notch has been cut into the top of this rectangle. Find the perimeter.',
      art: shape([[0, 0], [10, 0], [10, 6], [7, 6], [7, 3], [3, 3], [3, 6], [0, 6]], { lab: [[0, '10 cm'], [7, '6 cm'], [3, '3 cm']], label: 'A 10 cm by 6 cm rectangle with a notch 3 cm deep cut into the middle of its top side' }),
      template: '{0} cm', blanks: [{ answer: 38 }],
      hint: 'The bottom of the notch slides up. The notch\'s two 3 cm walls cannot slide out.',
      solution: ['The rectangle part: 2 × (10 + 6) = 32 cm', 'Add the notch\'s two walls: 3 + 3 = 6 cm', '32 + 6 = <b>38 cm</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Nine identical tiles make this big rectangle. The long side of each tile is <b>5 cm</b>. Find the perimeter of the big rectangle.',
      art: rects([[0, 7, 5, 2, MINT], [5, 7, 5, 2, MINT], [0, 2, 2, 5, PEACH], [2, 2, 2, 5, PEACH], [4, 2, 2, 5, PEACH], [6, 2, 2, 5, PEACH], [8, 2, 2, 5, PEACH], [0, 0, 5, 2, MINT], [5, 0, 5, 2, MINT]],
        { lab: [[[0, 9], [5, 9], '5 cm', 1]], label: 'A big rectangle made of 9 identical tiles: two lying flat on top, five standing upright in the middle, and two lying flat at the bottom' }),
      template: '{0} cm', blanks: [{ answer: 38 }],
      hint: 'Two long sides fit across the top, and five short sides fit across the middle. So 2 × 5 cm = 5 short sides.',
      solution: ['Across the top: 2 long sides = 10 cm. Across the middle: 5 short sides = 10 cm, so a short side is 2 cm.', 'Width = 10 cm. Height = 2 + 5 + 2 = 9 cm.', '2 × (10 + 9) = <b>38 cm</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two identical rectangles, each <b>8 cm by 3 cm</b>, make this T shape. Find its perimeter.',
      art: shape([[2.5, 0], [5.5, 0], [5.5, 8], [8, 8], [8, 11], [0, 11], [0, 8], [2.5, 8]], { lab: [[0, '3 cm'], [1, '8 cm'], [4, '8 cm']], fill: ROSE, scale: 18, label: 'A T shape made of two 8 cm by 3 cm rectangles: one lying across the top and one standing below its middle' }),
      template: '{0} cm', blanks: [{ answer: 38 }],
      hint: 'Add both perimeters, then take away the parts that are hidden where they touch.',
      solution: ['Each rectangle: 2 × (8 + 3) = 22 cm. Two of them: 44 cm.', 'Where they touch, 3 cm of each is hidden: 44 − 3 − 3 = <b>38 cm</b>', 'Or slide the sides: it fits an 8 cm by 11 cm rectangle, 2 × (8 + 11) = 38 cm.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mỷ and Y Đăm each start with a <b>6 cm</b> square of card. Mỷ cuts a 2 cm square from a <b>corner</b>. Y Đăm cuts a 2 cm square from the <b>middle of one side</b>. Find the perimeter of each new shape.',
      art: rects([[0, 0, 6, 6, PEACH], [4, 4, 2, 2, '#fff'], [9, 0, 6, 6, PEACH], [11, 4, 2, 2, '#fff']], { lab: [[[0, 0], [6, 0], 'Mỷ'], [[9, 0], [15, 0], 'Y Đăm']], scale: 18, label: 'Two 6 cm squares: the first has a 2 cm square cut from its top right corner, the second has a 2 cm square cut from the middle of its top side' }),
      template: 'Mỷ: {0} cm &nbsp;&nbsp; Y Đăm: {1} cm', blanks: [{ answer: 24, label: 'Mỷ' }, { answer: 28, label: 'Y Đăm' }],
      hint: 'A corner cut slides back out. A notch adds two walls.',
      solution: ['Mỷ: the corner\'s sides slide out to make the 6 cm square again: 4 × 6 = <b>24 cm</b>', 'Y Đăm: 24 cm plus the notch\'s two 2 cm walls: 24 + 4 = <b>28 cm</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Three identical small rectangles make one big rectangle. Each small rectangle has a perimeter of <b>18 cm</b>. Find the perimeter of the big rectangle.',
      art: rects([[0, 6, 6, 3, SKY], [0, 0, 3, 6, PEACH], [3, 0, 3, 6, PEACH]], { label: 'A big rectangle made of three identical small rectangles: one lying flat on top and two standing side by side below it' }),
      template: '{0} cm', blanks: [{ answer: 30 }],
      hint: 'The top one\'s long side matches two short sides below. So long side = 2 short sides.',
      solution: ['Long side = 2 short sides. A small perimeter = 2 × (long + short) = 6 short sides = 18 cm, so a short side is 3 cm and a long side is 6 cm.', 'Big rectangle: width 6 cm, height 3 + 6 = 9 cm.', '2 × (6 + 9) = <b>30 cm</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'This outline of a building has steps on the right and a notch in its roof. Find its perimeter.',
      art: shape([[0, 0], [14, 0], [14, 5], [11, 5], [11, 10], [7, 10], [7, 7], [4, 7], [4, 10], [0, 10]], { lab: [[0, '14 cm'], [9, '10 cm'], [5, '3 cm']], fill: SKY, scale: 18, label: 'A building outline 14 cm along the bottom and 10 cm up the left, with a step on the right side and a notch 3 cm deep in its roof' }),
      template: '{0} cm', blanks: [{ answer: 54 }],
      hint: 'The step slides out. The notch does not.',
      solution: ['The step slides out to make a 14 cm by 10 cm rectangle: 2 × (14 + 10) = 48 cm', 'The notch adds two 3 cm walls: 48 + 6 = <b>54 cm</b>'] },
  ],
  adult: '<b>Programme link:</b> perimeter of triangles, quadrilaterals, rectangles and squares is in the GDPT 2018 <b>Grade 3</b> programme. Stepped and notched shapes, sliding sides ("translation") and expressing lengths in one unit are problem-solving heuristics that go beyond routine questions (enrichment).<br><b>Common mistakes:</b> thinking a cut-off corner makes the perimeter shorter; forgetting the two walls of a notch; adding only the labelled sides.<br><b>Tip:</b> cut a stair shape from paper and let your child trace its outline, then the outline of the full rectangle, with a piece of string.',
};

// banner for t09: a room floor being covered with wood planks, with a storeroom in one corner
function floorBanner() {
  let g = `<rect width="360" height="220" fill="#fdf3e4"/><rect x="20" y="30" width="220" height="150" fill="#f6e2c4" stroke="#23304a" stroke-width="3"/>`;
  for (let i = 0; i < 7; i++) g += `<rect x="20" y="${30 + i * 21.4}" width="${i < 3 ? 160 : 220}" height="21.4" fill="${i % 2 ? '#d9a066' : '#e5b27a'}" stroke="#a8713f" stroke-width="1.5"/>`;
  g += `<rect x="180" y="30" width="60" height="64" fill="#e4e8f0" stroke="#23304a" stroke-width="3"/><rect x="196" y="48" width="28" height="46" rx="3" fill="#fff" stroke="#23304a" stroke-width="2"/>`;
  g += `<rect x="20" y="30" width="220" height="150" fill="none" stroke="#23304a" stroke-width="3"/>` + kid('aisyah', { x: 300, y: 64, s: 0.82, pose: 'wave' });
  return svg('0 0 360 220', g, 'A living-room floor half covered with wood planks, with a small storeroom in one corner, and Mai waving beside it');
}

// ---------- t09 · Clever areas ----------
const t09 = {
  id: 'p3t09',
  title: 'Clever Areas',
  intro: 'To find the area of an odd-shaped figure, <b>fill in</b> the missing part to make a rectangle and take it away, or <b>cut</b> the shape into rectangles and add. When two shapes overlap, the overlap is in both, so it cancels out when you find the difference.',
  skills: ['Fill in, then take away', 'Cut up, then add', 'The overlap cancels out'],
  art: floorBanner,
  img: { src: 'img/p3/t09-banner.webp', alt: 'Mai and her dad lay wood-pattern floor planks in the living room of their flat in Ho Chi Minh City, with the furniture pushed aside.' },
  explore: {
    setup: 'Mai\'s family is laying new vinyl in the living room of their apartment in TP. Hồ Chí Minh. The room is <b>10 m by 6 m</b>, but a <b>3 m by 2 m</b> storeroom takes up one corner. How much floor needs vinyl?',
    art: () => rects([[0, 0, 10, 6, PEACH], [7, 4, 3, 2, '#e4e8f0', 'store']], { lab: [[[0, 0], [10, 0], '10 m'], [[0, 6], [0, 0], '6 m'], [[7, 6], [10, 6], '3 m', 1], [[7, 6], [7, 4], '2 m', -1]], label: 'A 10 m by 6 m living room with a 3 m by 2 m storeroom in its top right corner' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'It\'s not a rectangle any more. How do I find its area?' },
      { who: 'leo', mood: 'teach', text: '<b>Fill in</b> the missing corner to make the whole 10 m by 6 m room: 10 × 6 = 60 m². Then take away what you filled in: 3 × 2 = 6 m².' },
      { who: 'aisyah', text: '60 − 6 = <b>54 m²</b> of vinyl!' },
      { who: 'arjun', mood: 'think', text: 'Could I <b>cut</b> it instead? A 7 m by 6 m piece and a 3 m by 4 m piece: 42 + 12 = 54 m². Same!' },
      { who: 'leo', mood: 'happy', text: 'Both work. Fill in when a small piece is missing; cut when the shape breaks easily into rectangles.' },
      { who: 'chloe', mood: 'think', text: 'What if two squares overlap and I want the difference between the parts that don\'t overlap?' },
      { who: 'leo', mood: 'teach', text: 'The overlap is part of <b>both</b> squares, so it cancels out. The difference is just big square − small square. You don\'t even need to know the overlap!' },
    ],
  },
  keys: [
    { title: 'Fill in', text: 'Make a full rectangle, find its area, then take away the piece you filled in.' },
    { title: 'Cut up', text: 'Cut the shape into rectangles, find each area, then add.' },
    { title: 'Overlap cancels', text: 'Big − small = (big part only) − (small part only). The shared overlap cancels out.' },
    { title: 'Slide the paths', text: 'Paths across a garden can be slid to the edges. The grass left over is still one rectangle.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the area of this shape.',
      art: shape([[0, 0], [9, 0], [9, 4], [5, 4], [5, 7], [0, 7]], { lab: [[0, '9 cm'], [5, '7 cm'], [4, '5 cm'], [1, '4 cm']], dash: [[[5, 7], [9, 7]], [[9, 4], [9, 7]]], label: 'An L-shape 9 cm along the bottom, 7 cm up the left, 5 cm along the top and 4 cm up the right' }),
      template: '{0} cm²', blanks: [{ answer: 51 }],
      hint: 'Fill in the missing corner: it is (9 − 5) cm by (7 − 4) cm.',
      solution: ['Full rectangle: 9 × 7 = 63 cm²', 'Missing corner: 4 × 3 = 12 cm²', '63 − 12 = <b>51 cm²</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A T-shaped shelf is made of a <b>10 cm by 3 cm</b> top and a <b>4 cm by 5 cm</b> stand. Find its total area.',
      art: rects([[0, 5, 10, 3, MINT], [3, 0, 4, 5, PEACH]], { lab: [[[0, 8], [0, 5], '3 cm', -1], [[0, 8], [10, 8], '10 cm', 1], [[3, 0], [7, 0], '4 cm'], [[7, 0], [7, 5], '5 cm']], scale: 20, label: 'A T shape made of a 10 cm by 3 cm bar on top of a 4 cm by 5 cm stand' }),
      template: '{0} cm²', blanks: [{ answer: 50 }],
      hint: 'Cut it into the two rectangles.',
      solution: ['Top: 10 × 3 = 30 cm². Stand: 4 × 5 = 20 cm².', '30 + 20 = <b>50 cm²</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A <b>4 cm by 3 cm</b> notch is cut from the top of a <b>10 cm by 6 cm</b> card. Find the area that is left.',
      art: shape([[0, 0], [10, 0], [10, 6], [7, 6], [7, 3], [3, 3], [3, 6], [0, 6]], { lab: [[0, '10 cm'], [7, '6 cm'], [3, '3 cm'], [[3, 6], [7, 6], '4 cm', 1]], dash: [[[3, 6], [7, 6]]], fill: SKY, label: 'A 10 cm by 6 cm card with a notch 4 cm wide and 3 cm deep cut from the middle of its top side' }),
      template: '{0} cm²', blanks: [{ answer: 48 }],
      hint: 'Whole card minus the notch.',
      solution: ['Whole card: 10 × 6 = 60 cm². Notch: 4 × 3 = 12 cm².', '60 − 12 = <b>48 cm²</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A <b>5 cm</b> square overlaps an <b>8 cm</b> square. How much <b>bigger</b> is the pink part (big square only) than the blue part (small square only)?',
      art: rects([[3, 0, 8, 8, ROSE], [0, 6, 5, 5, SKY], [3, 6, 2, 2, '#c9c2f0']], { lab: [[[3, 0], [11, 0], '8 cm'], [[0, 11], [0, 6], '5 cm', -1]], scale: 18, label: 'A 5 cm blue square overlapping the top left corner of an 8 cm pink square, with the overlap shaded purple' }),
      template: '{0} cm²', blanks: [{ answer: 39 }],
      hint: 'The overlap is in both squares, so it cancels out.',
      solution: ['Pink part − blue part = big square − small square (the overlap cancels).', '8 × 8 − 5 × 5 = 64 − 25 = <b>39 cm²</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A rectangular lawn beside the village cultural house (nhà văn hóa) is <b>12 m by 8 m</b>. A path <b>1 m</b> wide runs all round the <b>inside</b> edge. What is the area of the path?',
      art: rects([[0, 0, 12, 8, '#e4e8f0'], [1, 1, 10, 6, MINT, 'grass']], { lab: [[[0, 0], [12, 0], '12 m'], [[0, 8], [0, 0], '8 m']], scale: 20, label: 'A 12 m by 8 m lawn with a 1 m wide grey path all round its inside edge and grass in the middle' }),
      template: '{0} m²', blanks: [{ answer: 36 }],
      hint: 'The grass in the middle is (12 − 2) m by (8 − 2) m.',
      solution: ['Whole lawn: 12 × 8 = 96 m²', 'Grass: 10 × 6 = 60 m²', 'Path: 96 − 60 = <b>36 m²</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A rectangle is <b>6 cm</b> wide. Its length grows by <b>4 cm</b>. By how much does its area grow?',
      art: rects([[0, 0, 7, 6, PEACH], [7, 0, 4, 6, MINT, '+?']], { lab: [[[0, 6], [0, 0], '6 cm', -1], [[7, 0], [11, 0], '4 cm']], scale: 20, label: 'A rectangle 6 cm wide with an extra 4 cm strip added to its length' }),
      template: '{0} cm²', blanks: [{ answer: 24 }],
      hint: 'The extra part is a 4 cm by 6 cm rectangle.',
      solution: ['Extra strip: 4 × 6 = <b>24 cm²</b>', 'You don\'t need the old length at all!'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'When the length of a rectangle grows by <b>5 cm</b>, its area grows by <b>40 cm²</b>. Its length was <b>9 cm</b> at first. What was its area at first?',
      template: '{0} cm²', blanks: [{ answer: 72 }],
      hint: 'The extra strip is 5 cm long with an area of 40 cm². How wide is it?',
      solution: ['Width = 40 ÷ 5 = 8 cm', 'Area at first: 9 × 8 = <b>72 cm²</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A <b>9 cm by 6 cm</b> rectangle overlaps a <b>7 cm by 4 cm</b> rectangle. How much bigger is the part that is only in the big rectangle than the part that is only in the small one?',
      art: rects([[0, 0, 9, 6, PEACH], [6, 4, 7, 4, SKY], [6, 4, 3, 2, '#e9c9b0']], { lab: [[[0, 0], [9, 0], '9 cm'], [[0, 6], [0, 0], '6 cm'], [[6, 8], [13, 8], '7 cm', 1], [[13, 4], [13, 8], '4 cm']], scale: 18, label: 'A 9 cm by 6 cm rectangle overlapping a 7 cm by 4 cm rectangle at one corner' }),
      template: '{0} cm²', blanks: [{ answer: 26 }],
      hint: 'The overlap cancels out.',
      solution: ['Big only − small only = big − small', '9 × 6 − 7 × 4 = 54 − 28 = <b>26 cm²</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A square garden has sides of <b>10 m</b>. Two paths, each <b>1 m</b> wide, cross it: one goes across and one goes down. What is the area of the grass?',
      art: rects([[0, 0, 10, 10, MINT], [0, 4, 10, 1, '#e4e8f0'], [6, 0, 1, 10, '#e4e8f0']], { lab: [[[0, 0], [10, 0], '10 m'], [[0, 10], [0, 0], '10 m']], scale: 18, label: 'A 10 m square garden crossed by two 1 m wide grey paths, one across and one down' }),
      template: '{0} m²', blanks: [{ answer: 81 }],
      hint: 'Slide the paths to the edges of the garden. What shape is the grass now?',
      solution: ['Slide the across path to the bottom and the down path to the right.', 'The grass becomes one (10 − 1) m by (10 − 1) m square.', '9 × 9 = <b>81 m²</b>'] },
  ],
  adult: '<b>Programme link:</b> area of rectangles and squares in cm² is in the GDPT 2018 <b>Grade 3</b> programme; the square metre (m²) comes in <b>Grade 4</b>, and composite shapes are enrichment. "Fill in and subtract" and "the difference is unchanged" are heuristics for non-routine questions.<br><b>Common mistakes:</b> subtracting the wrong piece (reading 9 − 5 as the height); counting the crossing square of two paths twice; trying to find the overlap when it isn\'t needed.<br><b>Tip:</b> draw on squared paper so your child can count squares to check a "clever" answer.',
};

export default { p3t08: t08, p3t09: t09 };
