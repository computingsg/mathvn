// Pages that grow out of Vietnamese life and folk maths, one or two for each of Grades 1 to 5.
// Listed in the grade catalogs next to the topics they practise. Answers are recomputed in tools/verify/vietnam.py.
import { T, INK, svg } from './p5/draw.js';
import { dataTable } from '../datatable.js';

const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
export const wide = px => `style="max-width:${px}px"`;

/* ---------- drawings ---------- */
// Ô ăn quan board: five squares a side and a half-circle "mandarin" square at each end.
function quanBoard() {
  let g = `<path d="M70 20 H370 V140 H70 A60 60 0 0 1 70 20 Z" fill="#fff3d6" ${S}/><path d="M370 20 A60 60 0 0 1 370 140" fill="#fff3d6" ${S}/><path d="M70 80 H370 M70 20 V140 M370 20 V140" ${S}/>`;
  for (let i = 1; i < 5; i++) g += `<path d="M${70 + i * 60} 20 V140" ${S}/>`;
  const dots = [[-12, -10], [12, -10], [0, 0], [-12, 11], [12, 11]];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 5; c++) for (const [x, y] of dots) g += `<circle cx="${100 + c * 60 + x}" cy="${50 + r * 60 + y}" r="5.5" fill="#8a96a3" stroke="${INK}" stroke-width="1.5"/>`;
  for (const x of [42, 398]) g += `<ellipse cx="${x}" cy="80" rx="15" ry="19" fill="#ff6b5b" ${S}/>`;
  return svg('0 0 440 160', g, 'Ô ăn quan board: ten squares with 5 pebbles each and one big stone at each end', wide(440));
}
// A stretch of the board as a row of numbered squares. The first one is where the turn starts.
function strip(ns) {
  const w = 46;
  const g = ns.map((n, i) => `<rect x="${6 + i * w}" y="8" width="${w}" height="46" fill="${i ? '#fff3d6' : '#ffd27a'}" ${S}/>${T(6 + i * w + w / 2, 39, n, { size: 22 })}`).join('')
    + `<path d="M10 70 H${ns.length * w - 4} m-9 -7 l9 7 l-9 7" fill="none" stroke="#0f9d94" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  return svg(`0 0 ${12 + ns.length * w} 82`, g, `Squares in a row holding ${ns.join(', ')} pebbles; the turn starts at the first square and goes right`, wide(12 + ns.length * w));
}
// Embroidered band. t = triangle, d = diamond, o = circle, ? = the missing motif.
const MOTIF = { t: ['#ff5c8a', 'M0 -17 L17 14 H-17 Z', 'triangle'], d: ['#4aa8ff', 'M0 -18 L16 0 L0 18 L-16 0 Z', 'diamond'], o: ['#ffc94a', 'M-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 Z', 'circle'], '?': ['#fff', 'M-16 -16 H16 V16 H-16 Z', 'missing'] };
function band(code) {
  const w = 44, W = code.length * w + 12;
  const g = `<rect x="2" y="2" width="${W - 4}" height="60" rx="6" fill="#2b3566" ${S}/>` + [...code].map((c, i) => `<g transform="translate(${28 + i * w} 32)"><path d="${MOTIF[c][1]}" fill="${MOTIF[c][0]}" stroke="#fff" stroke-width="2"/>${c === '?' ? T(0, 8, '?', { size: 22 }) : ''}</g>`).join('');
  return svg(`0 0 ${W} 64`, g, `Embroidered band: ${[...code].map(c => MOTIF[c][2]).join(', ')}`, wide(W));
}
const crosses = rows => {
  let g = '';
  for (let r = 0; r < rows; r++) for (let c = 0; c < 2 * r + 1; c++) g += `<path d="M${120 + (c - r) * 24 - 7} ${20 + r * 24 - 7} l14 14 m0 -14 l-14 14" stroke="#ff5c8a" stroke-width="4" stroke-linecap="round"/>`;
  return svg(`0 0 240 ${rows * 24 + 16}`, g, `Rows of cross-stitches: ${Array.from({ length: rows }, (_, r) => 2 * r + 1).join(', ')}`, wide(240));
};
export function tally(n) {
  let g = '', x = 12;
  for (let k = 0; k < n; k++) { if (k % 5 === 4) { g += `<path d="M${x - 52} 48 L${x - 4} 14" ${S}/>`; x += 16; } else { g += `<path d="M${x} 12 V50" ${S}/>`; x += 13; } }
  return svg(`0 0 ${x + 8} 62`, g, `Tally marks in groups of five: ${n}`, wide(x + 8));
}
// Pictograph: one wheel stands for `each` motorbikes, half a wheel for half of that.
function pictograph(rows, each) {
  const wheel = x => `<circle cx="${x}" cy="0" r="12" fill="#cfd8e3" ${S}/><circle cx="${x}" cy="0" r="3" fill="${INK}"/>`;
  const half = x => `<path d="M${x} -12 A12 12 0 0 0 ${x} 12 Z" fill="#cfd8e3" ${S}/>`;
  const g = rows.map(([d, n], r) => { let s = T(60, 6, d, { size: 15, anchor: 'end' }); for (let i = 0; i < Math.floor(n); i++) s += wheel(88 + i * 32); if (n % 1) s += half(88 + Math.floor(n) * 32); return `<g transform="translate(0 ${26 + r * 36})">${s}</g>`; }).join('')
    + `<g transform="translate(0 ${34 + rows.length * 36})">${wheel(88)}${T(108, 6, `= ${each} motorbikes`, { size: 15, anchor: 'start' })}</g>`;
  return svg(`0 0 300 ${54 + rows.length * 36}`, g, `Pictograph, one wheel for ${each} motorbikes: ${rows.map(([d, n]) => `${d} ${n} wheels`).join(', ')}`, wide(340));
}
export function columns(data, max, step) {
  const H = 150, y = v => 170 - v / max * H, w = 74; let g = '';
  for (let v = 0; v <= max; v += step) g += `<path d="M44 ${y(v)} H${52 + data.length * w}" stroke="#c9d2de" stroke-width="1.5"/>${T(38, y(v) + 5, v, { size: 13, anchor: 'end' })}`;
  data.forEach(([n, v, c], i) => { g += `<rect x="${60 + i * w}" y="${y(v)}" width="48" height="${170 - y(v)}" fill="${c}" ${S}/>${T(84 + i * w, 190, n, { size: 13 })}`; });
  return svg(`0 0 ${60 + data.length * w} 200`, g + `<path d="M44 170 H${52 + data.length * w}" ${S}/>`, `Column chart: ${data.map(([n, v]) => `${n} ${v}`).join(', ')}`, wide(420))
    + dataTable(['', 'Number'], data.map(([n, v]) => [n, v]));
}
const ANIMALS = ['Rat', 'Buffalo', 'Tiger', 'Cat', 'Dragon', 'Snake', 'Horse', 'Goat', 'Monkey', 'Rooster', 'Dog', 'Pig'];
function zodiac() {
  const g = `<circle cx="180" cy="180" r="112" fill="none" stroke="#f2a516" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round"/>` + ANIMALS.map((a, i) => {
    const t = i * Math.PI / 6 - Math.PI / 2, x = 180 + 138 * Math.cos(t), y = 180 + 138 * Math.sin(t);
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="34" fill="${i === 1 ? '#ffd27a' : '#fff3d6'}" ${S}/>${T(x.toFixed(1), (y - 1).toFixed(1), a, { size: 14 })}${T(x.toFixed(1), (y + 16).toFixed(1), String(2020 + i), { size: 12, fill: '#a8431f' })}`;
  }).join('') + T(180, 176, '12 years', { size: 20 }) + T(180, 200, 'then again', { size: 14 });
  return svg('0 0 360 360', g, `Ring of the twelve animals: ${ANIMALS.map((a, i) => `${a} ${2020 + i}`).join(', ')}`, wide(380));
}
const bundle = (x, y) => `<path d="M${x - 9} ${y - 16} L${x + 9} ${y + 16} M${x + 9} ${y - 16} L${x - 9} ${y + 16} M${x} ${y - 18} V${y + 18}" stroke="#3dbb6b" stroke-width="5" stroke-linecap="round"/><path d="M${x - 7} ${y} h14" stroke="#a8431f" stroke-width="5" stroke-linecap="round"/>`;
function rations() {
  const card = (x, name, n) => `<rect x="${x}" y="6" width="140" height="92" rx="12" fill="#f2fbef" ${S}/>${T(x + 70, 32, name, { size: 15 })}${Array.from({ length: n }, (_, i) => bundle(x + 70 + (i - (n - 1) / 2) * 25, 66)).join('')}`;
  return svg('0 0 460 104', card(6, '1 standing', 5) + card(160, '1 lying', 3) + card(314, '3 old ones', 1), 'One standing buffalo eats 5 bundles, one lying buffalo eats 3, three old buffaloes share 1', wide(480));
}

/* ---------- Grade 1 · Ô ăn quan ---------- */
const p1L5 = {
  id: 'p1L5',
  title: 'Maths in Life: The Ô Ăn Quan Game',
  intro: 'Vietnamese children have played <b>ô ăn quan</b> for hundreds of years. All you need is chalk, pebbles and good counting! The board has <b>10</b> small squares and a half-circle at each end. Every small square starts with <b>5</b> pebbles. Each half-circle holds one big stone, the <b>quan</b> (mandarin).',
  skills: ['Count in fives and tens', 'Move one at a time', 'Look ahead'],
  img: { src: 'img/p1/l5-banner.webp', alt: 'A boy and a girl squat beside an ô ăn quan board chalked on the bricks under a big banyan tree.' },
  explore: {
    setup: 'Minh and Mai draw a board in the schoolyard. On your turn, you pick up <b>all</b> the pebbles in one of your squares and drop them <b>one by one</b> into the next squares. Then look at the next square. If it has pebbles, pick them up and go on. If it is <b>empty</b>, you win everything in the square <b>after</b> it! How many small pebbles do they need to set up?',
    img: { src: 'img/p1/l5-explore.webp', alt: 'Close up, a child\'s hand drops pebbles one by one into the squares of a chalk board.' },
    art: () => quanBoard(),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Each square has 5 pebbles. My side has 5 squares: 5, 10, 15, 20, <b>25</b>.' },
      { who: 'aisyah', text: 'My side has 25 too. 25 + 25 = <b>50</b> small pebbles!' },
      { who: 'leo', mood: 'teach', text: 'At the end we count points. A small pebble is <b>1</b> point. A quan is <b>10</b> points.' },
      { who: 'aisyah', text: 'Two quan are 20 points. So the whole board is worth 50 + 20 = <b>70</b> points.' },
      { who: 'leo', mood: 'happy', text: 'Good players count <b>before</b> they move. Where will my last pebble land? What comes after it?' },
    ],
  },
  keys: [
    { title: 'Count in fives', text: '5, 10, 15, 20, 25: one side of the board.' },
    { title: 'One each', text: 'With 4 pebbles you reach 4 squares further on.' },
    { title: 'Look ahead', text: 'Empty square next? You win the square after it.' },
    { title: 'Quan = 10', text: 'Count tens for the quan, then add the small pebbles.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A square has <b>5</b> pebbles. Mai drops <b>1</b> more into it. How many are there now?',
      template: '{0} pebbles', blanks: [{ answer: 6 }], hint: 'One more than 5.', solution: ['5 + 1 = <b>6</b> pebbles.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many pebbles are in <b>3</b> squares of <b>5</b>?',
      template: '{0} pebbles', blanks: [{ answer: 15 }], hint: 'Count in fives.', solution: ['5, 10, <b>15</b> pebbles.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The squares on the path are numbered 1, 2, 3, … Minh picks up <b>4</b> pebbles from square <b>1</b> and drops one in each next square. In which square does his <b>last</b> pebble land?',
      template: 'square {0}', blanks: [{ answer: 5 }], hint: 'The first pebble goes into square 2.', solution: ['The pebbles land in squares 2, 3, 4 and 5.', 'The last one is in square <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Minh wins <b>1</b> quan and <b>14</b> small pebbles. A quan is <b>10</b> points and a small pebble is <b>1</b> point. How many points does he have?',
      template: '{0} points', blanks: [{ answer: 24 }], hint: '10 and 14 more.', solution: ['10 + 14 = <b>24</b> points.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The whole board is worth <b>70</b> points. Minh has <b>38</b> points and Mai has all the rest. How many points does Mai have?',
      template: '{0} points', blanks: [{ answer: 32 }], hint: '70 − 38. Take away 30, then 8.', solution: ['70 − 30 = 40 and 40 − 8 = <b>32</b> points.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mai starts at the yellow square and goes right. Drop her pebbles one by one. The next square is empty, so how many pebbles does she <b>win</b>?', art: strip([3, 1, 1, 1, 0, 6]),
      template: '{0} pebbles', blanks: [{ answer: 6 }], hint: 'Her 3 pebbles go into the next 3 squares. What is after the empty square?', solution: ['The 3 pebbles go into the next 3 squares.', 'Then comes an empty square, and after it a square with 6. She wins <b>6</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Minh starts at the yellow square and goes right. After his pebbles are dropped, the next square is <b>not</b> empty, so he picks it up and goes on. How many pebbles does he win?', art: strip([2, 1, 1, 3, 1, 1, 1, 0, 5]),
      template: '{0} pebbles', blanks: [{ answer: 5 }], hint: '2 pebbles, then he picks up the 3.', solution: ['2 pebbles go into the next 2 squares. The next square has 3, so he picks them up.', 'Those 3 go into the next 3 squares. Then comes an empty square, and after it a square with 5. He wins <b>5</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At the end, Minh and Mai have <b>70</b> points altogether. Mai has <b>8 more</b> than Minh. How many points does each have?',
      template: 'Mai {0}, Minh {1}', blanks: [{ answer: 39 }, { answer: 31 }], hint: '70 − 8 = 62. Half of 62?', solution: ['70 − 8 = 62, and half of 62 is 31: Minh has <b>31</b>.', 'Mai has 31 + 8 = <b>39</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 1 (counting and adding within 100). Sharing out one by one prepares for division in Grade 2.<br><b>About the game:</b> rules differ from place to place. Some families count a quan as 5 points, and most say a quan may not be won in the opening turns. Use your own rules and change the sums to match.<br><b>Tip:</b> play it! Ask "Where will your last pebble land?" before each move.',
};

/* ---------- Grade 2 · Weaving patterns ---------- */
const p2L6 = {
  id: 'p2L6',
  title: 'Maths in Life: Patterns on Brocade',
  intro: 'Many peoples in Vietnam make <b>brocade</b> (thổ cẩm). H\'Mông families embroider triangles, diamonds and spirals. Ê Đê weavers set bright red and yellow bands on dark cloth. A long pattern is built from one small part, repeated again and again: the <b>repeating unit</b>.',
  skills: ['Find the repeating unit', 'Multiply the repeats', 'Spot a mirror pattern'],
  img: { src: 'img/p2/l6-banner.webp', alt: 'On a wooden porch in the misty mountains, a H\'Mông grandmother and her granddaughter embroider colourful bands of cloth.' },
  explore: {
    setup: 'Mỷ helps her grandmother embroider a band for a skirt. The pattern goes <b>triangle, diamond, diamond</b>, then starts again. The band needs <b>20</b> shapes. What is the 20th shape?',
    img: { src: 'img/p2/l6-explore.webp', alt: 'Mỷ and Y Đăm lay two pieces of brocade side by side on a wooden table to compare their patterns.' },
    art: () => band('tddtddtdd'),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I could draw all 20 shapes, but Grandma does it in her head.' },
      { who: 'leo', mood: 'teach', text: 'Find the unit first: triangle, diamond, diamond. That is <b>3</b> shapes.' },
      { who: 'chloe', text: '3, 6, 9, 12, 15, 18. After 18 shapes, <b>6</b> units are finished.' },
      { who: 'arjun', text: 'Shape 19 starts a new unit: a triangle. Shape 20 is a <b>diamond</b>!' },
      { who: 'arjun', mood: 'happy', text: 'My aunt\'s Ê Đê cloth has bands too: red, yellow, red. It looks the same from both ends!' },
    ],
  },
  keys: [
    { title: 'Repeating unit', text: 'The smallest part that comes again and again.' },
    { title: 'Count in units', text: '6 units of 3 shapes: 6 × 3 = 18 shapes.' },
    { title: 'What is left?', text: 'Start a new unit for the shapes that are left.' },
    { title: 'Mirror pattern', text: 'It reads the same from left to right and from right to left.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which shape comes next on the band?', art: band('tdotdot?'),
      options: ['triangle', 'diamond', 'circle'], answer: 1, hint: 'The unit is triangle, diamond, circle.', solution: ['The unit is triangle, diamond, circle.', 'After the triangle comes the <b>diamond</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A band has <b>6</b> units. Each unit has <b>3</b> shapes. How many shapes are on the band?',
      template: '{0} shapes', blanks: [{ answer: 18 }], hint: '6 groups of 3.', solution: ['6 × 3 = <b>18</b> shapes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'One small diamond takes Mỷ <b>8</b> stitches. How many stitches do <b>5</b> diamonds take?',
      template: '{0} stitches', blanks: [{ answer: 40 }], hint: '5 groups of 8, the same as 8 × 5.', solution: ['8 × 5 = <b>40</b> stitches.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'This band reads the <b>same from both ends</b>. Which shape is missing?', art: band('tdod?'),
      options: ['triangle', 'diamond', 'circle'], answer: 0, hint: 'Match the last shape with the first shape.', solution: ['The last shape must match the first shape.', 'The first is a <b>triangle</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Coloured threads repeat <b>red, pink, blue, white</b>. What colour is the <b>10th</b> thread?',
      options: ['red', 'pink', 'blue', 'white'], answer: 1, hint: 'After 8 threads, 2 units are finished.', solution: ['4 + 4 = 8 threads make 2 units.', 'The 9th is red and the 10th is <b>pink</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A band is <b>60 cm</b> long. Each unit is <b>10 cm</b> long. How many units fit on the band?',
      template: '{0} units', blanks: [{ answer: 6 }], hint: 'How many tens make 60?', solution: ['60 ÷ 10 = <b>6</b> units.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Cross-stitches make a triangle with rows of 1, 3, 5 and 7. How many stitches are there in <b>5</b> rows if the pattern goes on?', art: crosses(4),
      template: '{0} stitches', blanks: [{ answer: 25 }], hint: 'The next row has 9.', solution: ['1 + 3 + 5 + 7 = 16. The 5th row has 9.', '16 + 9 = <b>25</b> stitches.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The pattern <b>triangle, diamond, diamond</b> repeats. In the first <b>20</b> shapes, how many are <b>diamonds</b>?', art: band('tddtdd'),
      template: '{0} diamonds', blanks: [{ answer: 13 }], hint: '6 units use 18 shapes. Then 2 more shapes.', solution: ['6 units have 6 × 2 = 12 diamonds.', 'The last 2 shapes are a triangle and a diamond: 12 + 1 = <b>13</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 2 (multiplication as equal groups, tables of 2 and 5, shapes); a few facts look ahead. Finding a far-off term is enrichment that prepares for division with remainder in Grade 3.<br><b>Culture:</b> motifs differ between H\'Mông groups and between Ê Đê villages. The bands here are simple drawings for counting, not copies of real designs.<br><b>Tip:</b> look for repeating units on floor tiles, baskets and áo dài at home.',
};

/* ---------- Grade 3 · Traffic count ---------- */
const COUNT = [['motorbikes', 60, '#ff6b5b'], ['bicycles', 15, '#3dbb6b'], ['cars', 20, '#4aa8ff'], ['buses', 5, '#f2a516']];
const WEEK = [['Mon', 6], ['Tue', 4.5], ['Wed', 7]];
const p3L5 = {
  id: 'p3L5',
  title: 'Maths in Life: How Many Motorbikes?',
  intro: 'Vietnam has tens of millions of motorbikes. How busy is <b>your</b> street? To find out, you collect <b>data</b>: watch, make a mark for each vehicle, then show the numbers in a table or a chart so that everyone can see the story.',
  skills: ['Make tally marks', 'Read tables and charts', 'Say how likely it is'],
  img: { src: 'img/p3/l5-banner.webp', alt: 'A busy Hà Nội street: many motorbikes, a few bicycles, a car and a green bus pass tall, narrow houses.' },
  explore: {
    setup: 'Minh\'s class wants a safer crossing at the school gate. With their teacher, they stand on the pavement and count for <b>10 minutes</b>: 60 motorbikes, 15 bicycles, 20 cars and 5 buses. What can the chart tell the ward office?',
    img: { src: 'img/p3/l5-explore.webp', alt: 'Two pupils with red scarves stand on the pavement at a yellow school gate and count the traffic on a clipboard.' },
    art: () => columns(COUNT, 60, 20),
    steps: [
      { who: 'weiming', text: 'I make one mark for each vehicle, and cross every <b>5th</b> mark. Then I can count in fives.' },
      { who: 'aisyah', text: 'Altogether: 60 + 15 + 20 + 5 = <b>100</b> vehicles in 10 minutes.' },
      { who: 'leo', mood: 'teach', text: 'The tallest column shows it at once: there are <b>more motorbikes</b> than all the others together. 60 is more than 40.' },
      { who: 'chloe', mood: 'think', text: 'So the next vehicle will <b>probably</b> be a motorbike. But it is not certain!' },
      { who: 'weiming', mood: 'happy', text: '10 vehicles every minute! We put the chart in our letter and ask for a zebra crossing.' },
    ],
  },
  keys: [
    { title: 'Tally', text: 'Cross every 5th mark, then count in fives.' },
    { title: 'Check the key', text: 'In a picture chart, one picture can stand for 10.' },
    { title: 'Compare', text: 'The tallest column is the biggest number.' },
    { title: 'How likely?', text: 'Certain, possible or impossible: use the data to decide.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mai makes a mark for every motorbike. How many motorbikes did she see?', art: tally(23),
      template: '{0} motorbikes', blanks: [{ answer: 23 }], hint: 'Count the groups of 5 first.', solution: ['4 groups of 5 make 20, and 3 more.', '20 + 3 = <b>23</b> motorbikes.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'After school, the class counts again for 10 minutes: <b>84</b> motorbikes, <b>26</b> bicycles, <b>17</b> cars and <b>3</b> buses. How many vehicles is that altogether?',
      template: '{0} vehicles', blanks: [{ answer: 130 }], hint: '84 + 26 and 17 + 3.', solution: ['84 + 26 = 110 and 17 + 3 = 20.', '110 + 20 = <b>130</b> vehicles.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The chart shows the motorbikes parked at school on three days. How many were there on <b>Tuesday</b>?', art: pictograph(WEEK, 10),
      template: '{0} motorbikes', blanks: [{ answer: 45 }], hint: 'A whole wheel is 10. What is half a wheel?', solution: ['4 whole wheels are 40, and half a wheel is 5.', '40 + 5 = <b>45</b> motorbikes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Look at the same kind of chart. How many <b>more</b> motorbikes were there on <b>Wednesday</b> than on <b>Tuesday</b>?', art: pictograph(WEEK, 10),
      template: '{0} more', blanks: [{ answer: 25 }], hint: 'Read both days first.', solution: ['Wednesday: 70. Tuesday: 45.', '70 − 45 = <b>25</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In the count after school there were <b>84</b> motorbikes, 26 bicycles, 17 cars and 3 buses. How many <b>more</b> motorbikes were there than all the other vehicles together?',
      template: '{0} more', blanks: [{ answer: 38 }], hint: 'Add the others first.', solution: ['The others: 26 + 17 + 3 = 46.', '84 − 46 = <b>38</b> more.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Only <b>motorbikes and bicycles</b> fit into a small lane (<i>ngõ</i>). Which of these is <b>impossible</b> there?',
      options: ['The next vehicle has 2 wheels.', 'The next vehicle is a bus.', 'The next vehicle is a bicycle.'], answer: 1, hint: 'Which vehicle cannot get in?', solution: ['Motorbikes and bicycles have 2 wheels, so the first one is certain. A bicycle is possible.', '<b>A bus</b> cannot use the lane, so it is impossible.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'At a red light Y Đăm counts <b>12</b> vehicles. All are motorbikes or cars, and there are <b>32</b> wheels on the road. How many are <b>cars</b>?',
      template: '{0} cars', blanks: [{ answer: 4 }], hint: 'If all 12 were motorbikes, how many wheels would there be?', solution: ['12 motorbikes have 24 wheels. 32 − 24 = 8 extra wheels.', 'Each car has 2 extra wheels: 8 ÷ 2 = <b>4</b> cars.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>84</b> motorbikes pass in <b>10 minutes</b>. If it stays just as busy, how many pass in <b>1 hour</b>?',
      template: '{0} motorbikes', blanks: [{ answer: 504 }], hint: '1 hour is 6 lots of 10 minutes.', solution: ['1 hour = 60 minutes = 6 × 10 minutes.', '84 × 6 = <b>504</b> motorbikes.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 "Một số yếu tố thống kê và xác suất": sorting and counting data and pictographs (Grade 2), data tables and possible outcomes (Grade 3), column charts (Grade 4). The column chart here looks one year ahead.<br><b>The numbers</b> are made up for the lesson. Try a real count from a window or a safe pavement, with an adult.<br><b>Tip:</b> ask "What does this chart <b>not</b> tell us?" For example, it says nothing about rainy days.',
};

/* ---------- Grade 3 · The twelve animals ---------- */
const p3L6 = {
  id: 'p3L6',
  title: 'Maths in Life: Which Animal Is Your Year?',
  intro: 'In Vietnam, every lunar year has an animal. There are <b>12</b>: Rat, Buffalo, Tiger, Cat, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog and Pig. After the Pig, the Rat comes again. So the pattern repeats every <b>12</b> years, and <b>division with remainder</b> can find any year!',
  skills: ['Repeat every 12', 'Divide and use the remainder', 'Count forwards and back'],
  img: { src: 'img/p3/l6-banner.webp', alt: 'The animals of the lunar years, with a water buffalo and a tiger in front, parade past a village gate and peach blossom.' },
  explore: {
    setup: 'It is almost Tết. Grandma tells Mỷ, "<b>2026</b> is a year of the <b>Horse</b>." Mỷ wonders which animal the year <b>2050</b> will have. Does she have to count every year?',
    img: { src: 'img/p3/l6-explore.webp', alt: 'A grandmother shows her two grandchildren little clay animals of the lunar years on a wooden table at Tết.' },
    art: () => zodiac(),
    steps: [
      { who: 'chloe', mood: 'think', text: 'From 2026 to 2050 is 2050 − 2026 = <b>24</b> years.' },
      { who: 'leo', mood: 'teach', text: 'Every 12 years we are back at the same animal. 24 ÷ 12 = <b>2</b>, with nothing left over.' },
      { who: 'chloe', text: 'Two full rounds! So 2050 is a year of the <b>Horse</b> again.' },
      { who: 'aisyah', text: 'And 2045? From the Rat year 2020 it is 25 years. 25 ÷ 12 = 2 remainder <b>1</b>: one step after the Rat.' },
      { who: 'leo', mood: 'happy', text: 'That is <b>my</b> year, the Buffalo! In some other countries the 4th animal is a Rabbit. In Vietnam it is a Cat.' },
    ],
  },
  keys: [
    { title: 'Same animal', text: 'The years are 12, 24, 36, 48 or 60 years apart.' },
    { title: 'Remainder', text: 'Years apart ÷ 12: the remainder tells you how many steps to go on.' },
    { title: 'Start at the Rat', text: '2020 was a Rat year. Count on from there.' },
    { title: 'Tết decides', text: 'The animal changes at Tết, not on 1 January.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>2026</b> is a year of the Horse. When is the <b>next</b> year of the Horse?',
      template: '{0}', blanks: [{ answer: 2038 }], hint: 'Add 12.', solution: ['2026 + 12 = <b>2038</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: '<b>2020</b> was a year of the Rat. Which animal has the year <b>2027</b>?',
      options: ['Horse', 'Goat', 'Monkey'], answer: 1, hint: 'Take 7 steps after the Rat.', solution: ['2027 − 2020 = 7. Buffalo, Tiger, Cat, Dragon, Snake, Horse, <b>Goat</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Long ago, a day and night was split into <b>12</b> equal hours, one for each animal. How many of our hours long was the "hour of the Rat"?',
      template: '{0} hours', blanks: [{ answer: 2 }], hint: 'A day and night has 24 hours.', solution: ['24 ÷ 12 = <b>2</b> hours.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Mai and her grandmother were both born in a year of the <b>Dog</b>. How many years older could her grandmother be?',
      options: ['50 years', '54 years', '60 years'], answer: 2, hint: 'Which number is in the 12 times table?', solution: ['12 × 5 = 60. 50 and 54 do not divide by 12.', 'She could be <b>60 years</b> older.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: '<b>2020</b> was a year of the Rat. Which animal had the year <b>2000</b>?',
      options: ['Dragon', 'Snake', 'Goat'], answer: 0, hint: '2020 − 12 = 2008 is a Rat year too. Then go back 8 more.', solution: ['2008 was also a Rat year. Go back 8 steps: Pig, Dog, Rooster, Monkey, Goat, Horse, Snake, <b>Dragon</b>.', 'Check: 2000 + 24 = 2024, a Dragon year ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Minh and his uncle were both born in a year of the <b>Cat</b>. In a year when Minh turns <b>9</b>, his uncle turns more than 30 but less than 40. How old does his uncle turn?',
      template: '{0}', blanks: [{ answer: 33 }], hint: '9 + 12, 9 + 24, …', solution: ['9 + 12 = 21 and 9 + 24 = 33.', 'Only <b>33</b> is between 30 and 40.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: '<b>2026</b> is a year of the Horse. Which animal will have the year <b>2126</b>, 100 years later?',
      options: ['Rooster', 'Dog', 'Pig'], answer: 1, hint: '100 ÷ 12 = 8 remainder ?', solution: ['100 ÷ 12 = 8 remainder 4.', '4 steps after the Horse: Goat, Monkey, Rooster, <b>Dog</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'What is the <b>smallest</b> number of people that makes it <b>certain</b> that at least two of them share an animal?',
      template: '{0} people', blanks: [{ answer: 13 }], hint: 'What if 12 people all have different animals?', solution: ['12 people could have 12 different animals.', 'The next person must share one: <b>13</b> people.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 3 (division with remainder). Dividing by 12 can be done by counting in twelves.<br><b>Careful with birthdays:</b> the lunar year starts at Tết, in late January or February. A child born before Tết belongs to the animal of the year before.<br><b>Tip:</b> make a family chart of animals and ages. Ages of people with the same animal always differ by a multiple of 12.',
};

/* ---------- Grade 4 · Bánh chưng ---------- */
const L3 = {
  id: 'L3',
  title: 'Maths in Life: Bánh Chưng for Tết',
  intro: 'Before Tết, families sit together to wrap <b>bánh chưng</b>: sticky rice, mung beans and pork in green dong leaves. Making a few is easy. Making enough for the whole family needs <b>scaling up</b>, <b>units of mass</b> and careful <b>timing</b>.',
  skills: ['Scale a recipe', 'Change g and kg', 'Work out times past midnight'],
  img: { src: 'img/p4/l3-banner.webp', alt: 'At night in a courtyard, grandparents and two sleepy children sit round a big pot of bánh chưng on a wood fire.' },
  explore: {
    setup: 'Grandma\'s recipe for <b>1</b> bánh chưng is: <b>400 g</b> of sticky rice, <b>150 g</b> of mung beans, <b>150 g</b> of pork and <b>4</b> dong leaves. Minh\'s family wants <b>12</b> cakes: some for the altar, some for the neighbours and some to eat. What should they buy?',
    img: { src: 'img/p4/l3-explore.webp', alt: 'A family sits on a mat wrapping square bánh chưng, with bowls of white rice, yellow beans and pork and a pile of green leaves.' },
    steps: [
      { who: 'weiming', text: 'Everything times 12. Rice: 400 g × 12 = 4800 g = <b>4 kg 800 g</b>.' },
      { who: 'aisyah', text: 'Beans: 150 g × 12 = 1800 g = <b>1 kg 800 g</b>. The pork is the same.' },
      { who: 'arjun', text: 'Leaves: 4 × 12 = <b>48</b>. Let\'s buy 50, in case some tear.' },
      { who: 'leo', mood: 'teach', text: 'Now the time. The cakes boil for <b>10 hours</b>. If the pot goes on at 8 p.m., it is 4 hours to midnight and 6 hours more: ready at <b>6 a.m.</b>' },
      { who: 'weiming', mood: 'happy', text: 'Staying up by the fire with Grandpa is the best part of Tết!' },
    ],
  },
  keys: [
    { title: 'Scale everything', text: '12 cakes need 12 times <b>each</b> ingredient.' },
    { title: 'g and kg', text: '1000 g = 1 kg, so 4800 g = 4 kg 800 g.' },
    { title: 'Past midnight', text: 'Count to midnight first, then the hours after it.' },
    { title: 'The one that runs out', text: 'The ingredient that runs out first decides how many cakes you can make.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'One cake needs <b>400 g</b> of sticky rice. How many <b>kilograms</b> do <b>10</b> cakes need?',
      template: '{0} kg', blanks: [{ answer: 4 }], hint: '400 g × 10, then change to kg.', solution: ['400 g × 10 = 4000 g = <b>4 kg</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'One cake needs <b>4</b> dong leaves. How many leaves do <b>15</b> cakes need?',
      template: '{0} leaves', blanks: [{ answer: 60 }], hint: '4 × 15.', solution: ['4 × 15 = <b>60</b> leaves.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'One cake has <b>400 g</b> of rice, <b>150 g</b> of beans and <b>150 g</b> of pork. What is the mass of these ingredients in <b>2</b> cakes?',
      template: '{0} g', blanks: [{ answer: 1400 }], hint: 'Find one cake first.', solution: ['One cake: 400 + 150 + 150 = 700 g.', 'Two cakes: 700 × 2 = <b>1400 g</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Grandma has <b>3 kg</b> of mung beans. Each cake needs <b>150 g</b>. For how many cakes is that enough?',
      template: '{0} cakes', blanks: [{ answer: 20 }], hint: '3 kg = 3000 g.', solution: ['3 kg = 3000 g.', '3000 ÷ 150 = <b>20</b> cakes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The pot goes on the fire at <b>7:30 p.m.</b> The cakes boil for <b>10 hours</b>. At what time in the morning are they ready?',
      template: '{0}:{1} a.m.', blanks: [{ answer: 5 }, { answer: 30 }], hint: 'From 7:30 p.m. to midnight is 4 and a half hours.', solution: ['7:30 p.m. to midnight is 4 h 30 min. 10 h − 4 h 30 min = 5 h 30 min.', 'They are ready at <b>5:30 a.m.</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>20</b> cakes need <b>150 g</b> of pork each. Pork costs <b>140,000 đồng</b> a kilogram. How much does the pork cost?',
      template: '{0} đồng', blanks: [{ answer: 420000 }], hint: 'How many kilograms are 20 × 150 g?', solution: ['20 × 150 g = 3000 g = 3 kg.', '140,000 × 3 = <b>420,000 đồng</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>4</b> people take turns to watch the fire for <b>10 hours</b>. Every turn is equally long and there is one turn each. How long is a turn?',
      template: '{0} h {1} min', blanks: [{ answer: 2 }, { answer: 30 }], hint: '10 hours = 600 minutes.', solution: ['10 h = 600 min. 600 ÷ 4 = 150 min.', '150 min = <b>2 h 30 min</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A family has <b>6 kg</b> of rice, <b>2 kg</b> of beans and <b>2 kg 700 g</b> of pork. One cake needs 400 g of rice, 150 g of beans and 150 g of pork. What is the <b>greatest</b> number of whole cakes they can make?',
      template: '{0} cakes', blanks: [{ answer: 13 }], hint: 'Work it out for each ingredient. Which one runs out first?', solution: ['Rice: 6000 ÷ 400 = 15. Pork: 2700 ÷ 150 = 18.', 'Beans: 2000 ÷ 150 = 13 remainder 50. The beans run out first: <b>13</b> cakes.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 4 (multiplying and dividing by two-digit numbers, units of mass and time, multi-step problems). The programme also asks for hands-on maths tied to real life.<br><b>The recipe</b> is a typical one for a medium cake. Every family has its own, so let your child redo the sums with yours. In the south, use bánh tét.<br><b>Safety:</b> only adults should look after the pot and the fire.',
};

/* ---------- Grade 4 · Chickens and dogs ---------- */
const L4 = {
  id: 'L4',
  title: 'Maths in Life: The Chickens and Dogs Rhyme',
  intro: 'Vietnamese grandparents have tested children with this rhyme for generations: <i>"Vừa gà vừa chó / Bó lại cho tròn / Ba mươi sáu con / Một trăm chân chẵn."</i> It means: chickens and dogs, all bundled together, <b>36</b> animals, exactly <b>100</b> legs. How many chickens and how many dogs?',
  skills: ['Make a supposition', 'Find the difference', 'Swap one at a time'],
  img: { src: 'img/p4/l4-banner.webp', alt: 'In a sunny farmyard, a farmer in a conical hat scratches his head as chickens and yellow dogs run about.' },
  explore: {
    setup: 'Grandpa says the rhyme at dinner and winks. "No writing," he says. "Just think!" Y Đăm, Mai and Mỷ want to answer before the tea gets cold.',
    img: { src: 'img/p4/l4-explore.webp', alt: 'A grandfather sits on a wooden bed telling a rhyme to three laughing children, with a teapot beside him.' },
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Suppose all 36 animals are <b>chickens</b>. Then there are 36 × 2 = <b>72</b> legs.' },
      { who: 'arjun', text: 'But the rhyme says 100. We are 100 − 72 = <b>28</b> legs short.' },
      { who: 'leo', mood: 'teach', text: 'Swap a chicken for a dog: the number of animals stays the same, but there are <b>2</b> more legs.' },
      { who: 'chloe', text: '28 ÷ 2 = <b>14</b> swaps. So 14 dogs, and 36 − 14 = <b>22</b> chickens!' },
      { who: 'leo', mood: 'happy', text: 'A funny way to see it: every animal lifts 2 legs. 72 legs go up, and the 28 still on the ground all belong to dogs!' },
    ],
  },
  keys: [
    { title: 'Suppose', text: 'Pretend that all the animals are chickens.' },
    { title: 'Compare', text: 'How many legs are missing?' },
    { title: 'Swap', text: 'Each dog brings 2 more legs than a chicken.' },
    { title: 'Check', text: '22 × 2 + 14 × 4 = 44 + 56 = 100 ✓' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>10</b> chickens and dogs have <b>28</b> legs altogether. How many are <b>dogs</b>?',
      template: '{0} dogs', blanks: [{ answer: 4 }], hint: '10 chickens would have 20 legs.', solution: ['10 × 2 = 20. 28 − 20 = 8 extra legs.', '8 ÷ 2 = <b>4</b> dogs.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In the rhyme, suppose all <b>36</b> animals are <b>dogs</b>. How many legs <b>too many</b> are there?',
      template: '{0} legs', blanks: [{ answer: 44 }], hint: '36 × 4, then compare with 100.', solution: ['36 × 4 = 144.', '144 − 100 = <b>44</b> legs too many. (44 ÷ 2 = 22 chickens ✓)'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>15</b> chickens and dogs have <b>44</b> legs. How many of each are there?',
      template: 'chickens {0}, dogs {1}', blanks: [{ answer: 8 }, { answer: 7 }], hint: '15 × 2 = 30.', solution: ['15 × 2 = 30. 44 − 30 = 14 extra legs, so 14 ÷ 2 = <b>7</b> dogs.', '15 − 7 = <b>8</b> chickens.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A parking lot at Đồng Xuân Market has <b>20</b> motorbikes and cars with <b>52</b> wheels altogether. How many are <b>cars</b>?',
      template: '{0} cars', blanks: [{ answer: 6 }], hint: 'Motorbikes are like chickens. Cars are like dogs.', solution: ['20 × 2 = 40. 52 − 40 = 12 extra wheels.', '12 ÷ 2 = <b>6</b> cars.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A farm has the <b>same number</b> of chickens and dogs. They have <b>36</b> legs altogether. How many <b>chickens</b> are there?',
      template: '{0} chickens', blanks: [{ answer: 6 }], hint: 'One chicken and one dog make a pair with 6 legs.', solution: ['A pair has 2 + 4 = 6 legs.', '36 ÷ 6 = <b>6</b> pairs, so 6 chickens.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Water-puppet tickets cost <b>100,000 đồng</b> for adults and <b>50,000 đồng</b> for children. A group buys <b>12</b> tickets for <b>850,000 đồng</b>. How many <b>adults</b> are there?',
      template: '{0} adults', blanks: [{ answer: 5 }], hint: 'Suppose all 12 are children.', solution: ['12 × 50,000 = 600,000. 850,000 − 600,000 = 250,000 more.', 'Each adult adds 50,000: 250,000 ÷ 50,000 = <b>5</b> adults.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mỷ makes up her own rhyme: "Ducks and cats in the yard, <b>25</b> heads and <b>70</b> legs." How many <b>cats</b> are there?',
      template: '{0} cats', blanks: [{ answer: 10 }], hint: '25 × 2 = 50.', solution: ['25 × 2 = 50. 70 − 50 = 20 extra legs.', '20 ÷ 2 = <b>10</b> cats (and 15 ducks).'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Minh writes a rhyme with <b>20</b> chickens and dogs and <b>55</b> legs. What is wrong with it?',
      options: ['There are too many legs.', 'The number of legs can never be odd.', 'Nothing is wrong.'], answer: 1, hint: 'Chickens have 2 legs and dogs have 4.', solution: ['2 and 4 are both even, so any total of legs is even.', '55 is odd: <b>the number of legs can never be odd</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> the "giả thiết tạm" (temporary supposition) method is a well-known enrichment topic for Grades 4 and 5. It only uses the four operations.<br><b>Compare:</b> the topic "Chickens and Rabbits" in this unit uses the same idea with an older Chinese puzzle. The rhyme here is the Vietnamese folk version.<br><b>Tip:</b> learn the rhyme by heart, then change the numbers. Which totals work and which do not?',
};

/* ---------- Grade 5 · Terraced fields ---------- */
const p5L4 = {
  id: 'p5L4',
  title: 'Maths in Life: Harvest on the Terraces',
  intro: 'In the northern mountains, farmers cut <b>terraces</b> into the hillside so that water stays on flat steps of land. How much rice can they grow? To answer, we join <b>area</b> (m² and hectares) with <b>mass</b> (kg, tạ and tonnes).',
  skills: ['Change m² and hectares', 'Use kg, tạ and tonnes', 'Use yield per hectare'],
  img: { src: 'img/p5/l4-banner.webp', alt: 'Golden rice terraces curve down a mountainside while farmers in indigo clothes cut and carry the rice.' },
  explore: {
    setup: 'Mỷ\'s village harvests a hillside of terraces with a total area of <b>25,000 m²</b>. In a good year, <b>1 hectare</b> gives about <b>5 tonnes</b> of paddy (rice still in its husk). How much paddy can the village expect?',
    img: { src: 'img/p5/l4-explore.webp', alt: 'Villagers weigh sacks of paddy on an old scale beside the terraces while a girl writes in a notebook.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'The area is in square metres, but the yield is per hectare. I need the same unit.' },
      { who: 'leo', mood: 'teach', text: '1 hectare is a square of 100 m by 100 m: <b>10,000 m²</b>. So 25,000 m² = <b>2.5 ha</b>.' },
      { who: 'weiming', text: '2.5 × 5 = <b>12.5 tonnes</b> of paddy.' },
      { who: 'arjun', text: 'My uncle sells coffee by the <b>tạ</b>. 1 tạ is 100 kg, so 1 tonne is 10 tạ. That makes <b>125 tạ</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Farmers in the north also use the <b>sào</b>, 360 m². Always ask: which unit?' },
    ],
  },
  keys: [
    { title: 'Hectare', text: '1 ha = 10,000 m², a square of 100 m by 100 m.' },
    { title: 'Tạ and tonne', text: '1 tạ = 100 kg. 1 tonne = 10 tạ = 1000 kg.' },
    { title: 'Yield', text: 'Harvest = area in ha × tonnes per ha.' },
    { title: 'Sào', text: 'In northern Vietnam, 1 sào = 360 m².' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Change to square metres: <b>3 ha</b>.',
      template: '{0} m²', blanks: [{ answer: 30000 }], hint: '1 ha = 10,000 m².', solution: ['3 × 10,000 = <b>30,000 m²</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A lorry carries <b>5.2 tonnes</b> of paddy. How many <b>tạ</b> is that?',
      template: '{0} tạ', blanks: [{ answer: 52 }], hint: '1 tonne = 10 tạ.', solution: ['5.2 × 10 = <b>52 tạ</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'One terrace is almost a rectangle, <b>40 m</b> long and <b>4.5 m</b> wide. What is its area?',
      template: '{0} m²', blanks: [{ answer: 180 }], hint: '40 × 4.5.', solution: ['40 × 4.5 = <b>180 m²</b>. (That is half a sào.)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A cooperative in the Red River Delta farms <b>12 ha</b>. Each hectare gives <b>6.5 tonnes</b> of paddy. How many tonnes is the harvest?',
      template: '{0} tonnes', blanks: [{ answer: 78 }], hint: '12 × 6.5.', solution: ['12 × 6.5 = <b>78</b> tonnes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many <b>sào</b> of 360 m² are there in <b>1.8 ha</b>?',
      template: '{0} sào', blanks: [{ answer: 50 }], hint: 'Change 1.8 ha into m² first.', solution: ['1.8 ha = 18,000 m².', '18,000 ÷ 360 = <b>50</b> sào.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Fresh paddy loses <b>14%</b> of its mass when it is dried in the sun. What is the mass of <b>500 kg</b> of fresh paddy after drying?',
      template: '{0} kg', blanks: [{ answer: 430 }], hint: '14% of 500 is 70.', solution: ['500 × 14 ÷ 100 = 70 kg is lost.', '500 − 70 = <b>430 kg</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Three terraces are each <b>5 m</b> wide. The lowest is <b>60 m</b> long, and each one above it is <b>8 m shorter</b> than the one below. What is their total area?',
      template: '{0} m²', blanks: [{ answer: 780 }], hint: 'The lengths are 60 m, 52 m and …', solution: ['The lengths are 60, 52 and 44 m: 156 m altogether.', '156 × 5 = <b>780 m²</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>1 kg</b> of paddy gives <b>0.65 kg</b> of white rice. A family eats <b>2 kg</b> of rice a day. For how many days is <b>1 tonne</b> of paddy enough?',
      template: '{0} days', blanks: [{ answer: 325 }], hint: 'First find the mass of white rice.', solution: ['1000 × 0.65 = 650 kg of rice.', '650 ÷ 2 = <b>325</b> days.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018: yến, tạ and tấn (Grade 4); hectares, decimals and percentages (Grade 5).<br><b>Local units:</b> a sào is 360 m² in the north, about 500 m² in central Vietnam and 1000 m² (also called a công) in the south. It is a good reason to have standard units.<br><b>The yields</b> are rounded for the lesson. Real terraces often give less than lowland fields.',
};

/* ---------- Grade 5 · A hundred buffaloes ---------- */
// Every way to make both totals; the first row is ruled out because no buffalo is standing.
const herdTable = () => `<table class="tbl tight"><thead><tr><th>Standing</th><th>Lying</th><th>Old</th><th>All 3?</th></tr></thead><tbody>${
  [[0, 25, 75], [4, 18, 78], [8, 11, 81], [12, 4, 84]].map(([s, l, o]) =>
    `<tr><td>${s}</td><td>${l}</td><td>${o}</td><td${s ? ' class="hl"' : ''}>${s ? '✓' : '✗'}</td></tr>`).join('')}</tbody></table>`;

const p5S5 = {
  id: 'p5S5',
  title: 'Maths Story: A Hundred Buffaloes, a Hundred Bundles',
  intro: 'Nghé\'s favourite puzzle is an old Vietnamese verse: <i>"Trăm trâu trăm cỏ / Trâu đứng ăn năm / Trâu nằm ăn ba / Lụ khụ trâu già / Ba con một bó."</i> A hundred buffaloes share a hundred bundles of grass. Each <b>standing</b> buffalo eats <b>5</b>, each <b>lying</b> one eats <b>3</b>, and <b>3 old</b> ones share <b>1</b>. Each buffalo belongs to just one kind, and there is <b>at least one of every kind</b>. How many of each kind could there be?',
  skills: ['Suppose, then swap', 'Two totals at once', 'Find every answer'],
  img: { src: 'img/p5/s5-banner.webp', alt: 'A boy plays a bamboo flute on the back of a resting water buffalo while a herd eats bundles of grass by the river.' },
  explore: {
    setup: '"A hundred of my cousins!" says Nghé. There are <b>two</b> totals to get right: 100 buffaloes <b>and</b> 100 bundles. The children could try numbers all day. Can you be cleverer?',
    img: { src: 'img/p5/s5-explore.webp', alt: 'Four children sit on the grass near a buffalo calf and sort small stones into three groups to solve a puzzle.' },
    art: () => rations(),
    steps: [
      { who: 'leo', mood: 'teach', text: 'Forget the standing ones at first. Old buffaloes come in threes. Suppose <b>99</b> are old and <b>1</b> is lying: 33 + 3 = <b>36</b> bundles.' },
      { who: 'weiming', text: 'We need 100, so we are <b>64</b> short. If 3 old ones become 3 lying ones, they eat 9 instead of 1: <b>8</b> more. 64 ÷ 8 = <b>8</b> swaps.' },
      { who: 'aisyah', text: '8 swaps move 24 buffaloes: <b>25</b> lying and <b>75</b> old. 75 + 25 = 100 bundles. Both totals are right, but nobody is standing, and we need <b>at least one</b> of every kind!' },
      { who: 'chloe', mood: 'think', text: 'Look: <b>7 lying</b> buffaloes eat 21. And <b>4 standing + 3 old</b> are also 7 buffaloes, and eat 20 + 1 = 21. So we can swap them!' },
      { who: 'arjun', mood: 'happy', text: 'One swap: 4 standing, 18 lying, 78 old. Two: 8, 11, 81. Three: 12, 4, 84. With at least one of every kind, there are <b>three</b> answers!', art: () => herdTable() },
    ],
  },
  keys: [
    { title: 'Two totals', text: 'Check the buffaloes <b>and</b> the bundles every time.' },
    { title: 'Think in threes', text: 'The number of old buffaloes must be a multiple of 3.' },
    { title: 'A fair swap', text: '7 lying ones and 4 standing + 3 old ones have the same two totals.' },
    { title: 'Find them all', text: 'Swap again until there are fewer than 7 lying ones left.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many bundles do <b>4</b> standing buffaloes and <b>18</b> lying buffaloes eat?',
      template: '{0} bundles', blanks: [{ answer: 74 }], hint: '4 × 5 and 18 × 3.', solution: ['4 × 5 = 20 and 18 × 3 = 54.', '20 + 54 = <b>74</b> bundles.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>78</b> old buffaloes eat, and every <b>3</b> of them share <b>1</b> bundle. How many bundles is that?',
      template: '{0} bundles', blanks: [{ answer: 26 }], hint: '78 ÷ 3.', solution: ['78 ÷ 3 = <b>26</b> bundles.', 'With the 74 from question 1, that is 100 ✓.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which of these could be the number of <b>old</b> buffaloes, if no bundle is left half eaten?',
      options: ['76', '80', '84'], answer: 2, hint: 'They share in threes. Add up the digits.', solution: ['The number must divide by 3. 7 + 6 = 13 and 8 + 0 = 8 do not work.', '8 + 4 = 12 does: <b>84</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>3</b> old buffaloes are replaced by <b>3</b> lying ones. How many <b>more</b> bundles are eaten?',
      template: '{0} more', blanks: [{ answer: 8 }], hint: '3 lying ones eat 9.', solution: ['3 old ones eat 1 bundle. 3 lying ones eat 3 × 3 = 9.', '9 − 1 = <b>8</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In one answer to the verse, <b>8</b> buffaloes are standing. How many are lying and how many are old?',
      template: 'lying {0}, old {1}', blanks: [{ answer: 11 }, { answer: 81 }], hint: 'Start from 4, 18, 78 and make one more fair swap.', solution: ['7 lying ones become 4 standing and 3 old: 18 − 7 = <b>11</b> and 78 + 3 = <b>81</b>.', 'Check: 8 × 5 + 11 × 3 + 81 ÷ 3 = 40 + 33 + 27 = 100 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the <b>greatest</b> number of standing buffaloes the verse allows?',
      template: '{0}', blanks: [{ answer: 12 }], hint: 'Keep swapping. How many lying ones are left?', solution: ['4, 18, 78 → 8, 11, 81 → 12, 4, 84.', 'Only 4 lying ones are left, too few for another swap: <b>12</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A small herd: <b>20</b> buffaloes share <b>20</b> bundles in the same way, but <b>none</b> are standing. How many are lying and how many are old?',
      template: 'lying {0}, old {1}', blanks: [{ answer: 5 }, { answer: 15 }], hint: 'Suppose 18 are old and 2 are lying: 6 + 6 = 12 bundles.', solution: ['18 old and 2 lying eat 6 + 6 = 12, which is 8 short. One swap of 3 adds 8.', '<b>5</b> lying and <b>15</b> old. Check: 15 + 5 = 20 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>40</b> buffaloes share <b>40</b> bundles in the same way, with <b>at least one of every kind</b>. How many are there of each kind?',
      template: 'standing {0}, lying {1}, old {2}', blanks: [{ answer: 4 }, { answer: 3 }, { answer: 33 }], hint: 'With none standing it is 10 lying and 30 old. Now make a fair swap.', solution: ['10 lying and 30 old eat 30 + 10 = 40 bundles.', 'Swap 7 lying for 4 standing and 3 old: <b>4</b> standing, <b>3</b> lying, <b>33</b> old. Check: 20 + 9 + 11 = 40 ✓'] },
  ],
  adult: '<b>Syllabus link:</b> enrichment for strong Grade 5 pupils. It uses only the four operations and divisibility by 3. In secondary school the same verse appears as a system of equations.<br><b>All the answers:</b> with x standing, y lying and z old, x + y + z = 100 and 5x + 3y + z ÷ 3 = 100 give 7x + 4y = 100. So (x, y, z) is (4, 18, 78), (8, 11, 81) or (12, 4, 84). The old verse does not say whether a kind may be missing. If it may, (0, 25, 75) is a fourth answer, so our question asks for at least one of every kind. Old buffaloes are counted apart from standing and lying ones.<br><b>Tip:</b> for smaller numbers, start with the herd of 20 in question 7, using counters. Let your child try the verse before opening the last step, which shows a table of all the answers.',
};

export default { p1L5, p2L6, p3L5, p3L6, L3, L4, p5L4, p5S5 };
