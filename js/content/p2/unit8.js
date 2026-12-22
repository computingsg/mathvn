// P2 Unit 8 · Draw a Diagram — original content, Vietnamese context.
// Topics: queue problems; sum and times; difference and times; Maths Story: crossing every bridge once;
// Maths in Life: how many times can you fold paper?
import { svg, T, INK } from './draw.js';
import * as A from '../../art.js';

const COLS = ['#ffd27a', '#9fd8ff', '#ffb3a8', '#b8e6c4', '#d9ccff'];
// bar model: rows of { name, segs: [{ n, text, fill, dash }], right }, braces: { row, from, to, text, top }
export function bars(rows, { u = 22, braces = [], label = 'bar model', maxw = 440, nameW = 78 } = {}) {
  const rh = 30, gap = 34, x0 = nameW + 10;
  const tops = rows.map((_, i) => 26 + i * (rh + gap));
  let g = '', maxX = 0;
  rows.forEach((r, i) => {
    const y = tops[i];
    g += T(nameW, y + rh / 2 + 5, r.name, { size: 14, anchor: 'end' });
    let x = x0;
    r.segs.forEach((s, k) => {
      const w = s.n * u;
      g += `<rect x="${x}" y="${y}" width="${w}" height="${rh}" fill="${s.fill || COLS[k % 5]}" stroke="${INK}" stroke-width="2" ${s.dash ? 'stroke-dasharray="5 4" fill-opacity="0.35"' : ''}/>`;
      if (s.text) g += T(x + w / 2, y + rh / 2 + 5, s.text, { size: 13 });
      x += w;
    });
    if (r.right) g += T(x + 8, y + rh / 2 + 5, r.right, { size: 13, anchor: 'start', fill: '#4a5670' });
    maxX = Math.max(maxX, x + (r.right ? 8 + r.right.length * 7.4 : 0));
  });
  braces.forEach(b => {
    const a = x0 + b.from * u, c = x0 + b.to * u, y = b.top ? tops[b.row] - 6 : tops[b.row] + rh + 6, d = b.top ? -6 : 6;
    g += `<path d="M${a} ${y} V${y + d} H${c} V${y}" fill="none" stroke="#ff6b5b" stroke-width="2"/>` + T((a + c) / 2, y + d + (b.top ? -5 : 16), b.text, { size: 13, fill: '#ff6b5b' });
  });
  const W = Math.max(maxX, ...braces.map(b => x0 + b.to * u)) + 14, H = tops[rows.length - 1] + rh + 30;
  return svg(`0 0 ${W.toFixed(0)} ${H}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}
const booksBanner = () => A.svg('0 0 360 220', `<rect width="360" height="220" rx="16" fill="#fff4e0"/><rect y="176" width="360" height="44" fill="#cdeccf"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => `<rect x="190" y="${160 - i * 11}" width="52" height="11" rx="2" fill="${['#ff6b5b', '#4aa8ff', '#ffc94a', '#3dbb6b', '#7b61ff'][i % 5]}" stroke="${A.ink}" stroke-width="2"/>`).join('')}${[0, 1, 2].map(i => `<rect x="262" y="${160 - i * 11}" width="52" height="11" rx="2" fill="${['#0f9d94', '#ff6b5b', '#ffc94a'][i]}" stroke="${A.ink}" stroke-width="2"/>`).join('')}${A.kid('chloe', { x: 130, y: 78, s: 0.82, pose: 'cheer' })}${A.kid('weiming', { x: 330, y: 92, s: 0.7, mood: 'happy', flip: true })}${A.leo({ x: 50, y: 92, s: 0.66, pose: 'wave' })}`, 'Mỷ cheers beside a tall stack of 12 storybooks while Minh sits by his stack of 3, and Nghé the buffalo calf waves');
const foldBanner = () => A.svg('0 0 360 220', `<rect width="360" height="220" rx="16" fill="#eaf6ff"/><rect y="176" width="360" height="44" fill="#f3e2c3"/>${[[135, 104, 80, 50], [228, 112, 40, 42], [280, 118, 20, 36]].map(([x, y, w, h], i) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff" stroke="${A.ink}" stroke-width="2.5"/><text x="${x + w / 2}" y="${y + h + 22}" font-size="14" font-weight="800" text-anchor="middle" font-family="Signika, sans-serif" fill="${A.ink}">${2 ** (i + 1)}</text>`).join('')}${A.kid('weiming', { x: 62, y: 84, s: 0.8, pose: 'wave' })}${A.kid('chloe', { x: 330, y: 112, s: 0.6, mood: 'think', pose: 'think' })}`, 'Minh and Mỷ fold a sheet of paper again and again: 2, 4 and then 8 layers');
const units = (n, fill) => Array.from({ length: n }, () => ({ n: 3, fill }));
// a queue of people: n figures with one highlighted (1-based from the front)
export function queue(n, { hl = [], label = '' } = {}) {
  const s = Math.min(30, 380 / n), W = n * s + 40;
  let g = T(14, 20, 'front', { size: 11, anchor: 'start', fill: '#4a5670' });
  for (let i = 0; i < n; i++) {
    const x = 20 + i * s + s / 2, on = hl.includes(i + 1);
    g += `<circle cx="${x}" cy="34" r="${s * 0.22}" fill="${on ? '#ff6b5b' : '#ffd27a'}" stroke="${INK}" stroke-width="1.4"/><rect x="${x - s * 0.25}" y="${34 + s * 0.24}" width="${s * 0.5}" height="${s * 0.7}" rx="4" fill="${on ? '#ff6b5b' : '#9fd8ff'}" stroke="${INK}" stroke-width="1.4"/>`;
  }
  return svg(`0 0 ${W} ${40 + s}`, g, label || `A queue of ${n} people`, `style="max-width:${Math.min(W, 420)}px"`);
}
// islands and bridges graph: nodes {id: [x,y,label]}, edges [[a,b,bend]]
export function bridges(nodes, edges, { label = '', w = 320, h = 200 } = {}) {
  let g = `<rect x="0" y="0" width="${w}" height="${h}" rx="14" fill="#cdeffd"/>`;
  const seen = {};
  edges.forEach(([a, b, bend = 0]) => {
    const [x1, y1] = nodes[a], [x2, y2] = nodes[b];
    const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    const cx = mx - (dy / L) * bend, cy = my + (dx / L) * bend;
    g += `<path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><path d="M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}" fill="none" stroke="#e7b57a" stroke-width="3" stroke-linecap="round"/>`;
    seen[a] = (seen[a] || 0) + 1; seen[b] = (seen[b] || 0) + 1;
  });
  Object.entries(nodes).forEach(([k, [x, y, name]]) => {
    g += `<ellipse cx="${x}" cy="${y}" rx="26" ry="18" fill="#b8e6c4" stroke="${INK}" stroke-width="2"/>` + T(x, y + 5, name || k, { size: 14 });
  });
  return svg(`0 0 ${w} ${h}`, g, label, `style="max-width:${w}px"`);
}

// ---------- t20 · Queue problems ----------
const t20 = {
  id: 'p2t20',
  title: 'Queue Problems',
  intro: 'In a queue, being <b>5th from the front</b> means 4 people are in front of you. To count everyone, add the people in front, the people behind, and <b>yourself</b>. Drawing the queue stops you from counting someone twice or not at all.',
  skills: ['Draw the queue', 'Count yourself once', 'From the front and from the back'],
  img: { src: 'img/p2/t20-banner.webp', alt: 'Pupils queue with trays at a school canteen stall while a smiling stall assistant serves rice, noodles and fruit; classmates eat at round tables behind.' },
  explore: {
    setup: 'Pupils queue at the school canteen at lunchtime and wait their turn. Mỷ is <b>6th from the front</b> and <b>4th from the back</b>. How many pupils are in the queue?',
    img: { src: 'img/p2/t20-explore.webp', alt: 'In the school canteen Mỷ turns and waves while holding a tray, with classmates in the queue in front of her at the food counter and others behind her.' },
    art: () => queue(9, { hl: [6], label: 'A queue of 9 pupils; the 6th from the front, who is also 4th from the back, is highlighted' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '6 + 4 = 10 pupils?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s draw it. 6th from the front: 5 people in front of Mỷ. 4th from the back: 3 people behind her.' },
      { who: 'aisyah', text: '5 in front + Mỷ + 3 behind = 5 + 1 + 3 = <b>9</b>.' },
      { who: 'leo', mood: 'teach', text: 'When you add 6 + 4, Mỷ is counted <b>twice</b>. So it\'s 6 + 4 − 1 = <b>9</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Ah, I was in both counts. Count me only once, please!' },
    ],
  },
  keys: [
    { title: 'People in front', text: '5th from the front: 4 people in front.' },
    { title: 'Total', text: 'Front position + back position − 1 = total.' },
    { title: 'Between two people', text: 'Between the 3rd and the 8th: 8 − 3 − 1 = 4 people.' },
    { title: 'Draw it', text: 'A quick row of circles makes these questions easy.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Minh is <b>7th</b> from the front of the queue at a phở shop. How many people are in front of him?',
      template: '{0}', blanks: [{ answer: 6 }], hint: 'Don\'t count Minh himself.', solution: ['7 − 1 = <b>6</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mai is queuing for the ferry across the Hậu River. She has <b>4</b> people in front of her and <b>5</b> people behind her. How many people are in the queue?',
      template: '{0}', blanks: [{ answer: 10 }], hint: 'Remember to count Mai.', solution: ['4 + 1 + 5 = <b>10</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Y Đăm is <b>3rd</b> from the front and <b>3rd</b> from the back. How many people are in the queue?',
      art: queue(5, { hl: [3] }), template: '{0}', blanks: [{ answer: 5 }], hint: '3 + 3 − 1.', solution: ['3 + 3 − 1 = <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>12</b> pupils stand in a line. Mỷ is <b>5th</b> from the front. What is her position from the back?',
      template: '{0}th from the back', blanks: [{ answer: 8 }], hint: 'Front position + back position − 1 = 12.', solution: ['5 + back − 1 = 12, so back = <b>8</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In a queue, how many people are between the <b>4th</b> person and the <b>10th</b> person?',
      template: '{0}', blanks: [{ answer: 5 }], hint: 'Count the 5th, 6th, … 9th.', solution: ['10 − 4 − 1 = <b>5</b> people (the 5th to the 9th).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Pupils stand in a line. Counting from the left, Minh is <b>8th</b>. Counting from the right, Mai is <b>8th</b>. There are <b>3</b> pupils between them, and Minh is to the left of Mai. How many pupils are there?',
      template: '{0}', blanks: [{ answer: 19 }], hint: 'Draw it: 7 people, Minh, 3 people, Mai, 7 people.', solution: ['7 + 1 + 3 + 1 + 7 = <b>19</b> pupils.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Pupils stand in a line. Counting from the left, Minh is <b>8th</b>. Counting from the right, Mai is <b>8th</b>. There are <b>3</b> pupils between them, but this time Mai is to the <b>left</b> of Minh. How many pupils are there?',
      template: '{0}', blanks: [{ answer: 11 }], hint: 'Now the two counts overlap. Find Mai\'s place from the left first.', solution: ['Minh is 8th from the left. Mai is to his left with 3 pupils between them, so she is 8 − 4 = 4th from the left.', 'Mai is 4th from the left and 8th from the right: 4 + 8 − 1 = <b>11</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>5</b> rows of pupils stand for the Monday flag ceremony (chào cờ), with the same number in each row. Y Đăm is <b>3rd</b> from the left and <b>4th</b> from the right in his row. How many pupils are there altogether?',
      template: '{0}', blanks: [{ answer: 30 }], hint: 'First find how many are in one row.', solution: ['One row: 3 + 4 − 1 = 6 pupils.', '5 rows: 5 × 6 = <b>30</b> pupils.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A queue has <b>15</b> people. Every 3rd person (the 3rd, 6th, 9th, …) wears a red cap. How many red caps are there?',
      art: queue(15, { hl: [3, 6, 9, 12, 15], label: 'A queue of 15 with every 3rd person highlighted' }),
      template: '{0}', blanks: [{ answer: 5 }], hint: '3, 6, 9, 12, 15.', solution: ['15 ÷ 3 = <b>5</b> red caps.'] },
  ],
  adult: '<b>Syllabus link:</b> positions and order (thứ nhất, thứ hai, …) are used from <b>Grade 1</b> in the GDPT 2018 programme; these questions use them with the strategy "draw a diagram". Enrichment (the classic "bài toán xếp hàng").<br><b>Common mistakes:</b> adding the two positions without subtracting the person counted twice; counting "between" including the end people.<br><b>Tip:</b> line up toys and play the questions out.',
};

// ---------- t21 · Sum and times ----------
const t21 = {
  id: 'p2t21',
  title: 'Sum and Times',
  intro: 'If one amount is <b>a few times</b> another, draw the smaller amount as <b>1 unit</b> and the bigger one as several units. The <b>total</b> (sum) is then a number of equal units. Find 1 unit first: <b>1 unit = total ÷ number of units</b>.',
  skills: ['Draw 1 unit', 'Count the units', 'Total ÷ units = 1 unit'],
  img: { src: 'img/p2/t21-banner.webp', alt: 'Four pupils crowd round a classroom table covered in sticker sheets and an open sticker album, pointing and peeling off stickers.' },
  explore: {
    img: { src: 'img/p2/t21-explore.webp', alt: 'At recess, Y Đăm holds a big sticker book and Mai a small sticker sheet on a bench under a tree, while Mỷ looks on.' },
    setup: 'At recess (giờ ra chơi), Y Đăm and Mai count their stickers. They have <b>24</b> stickers altogether. Y Đăm has <b>3 times</b> as many as Mai. How many stickers does each of them have?',
    art: () => bars([{ name: 'Mai', segs: units(1) }, { name: 'Y Đăm', segs: units(3) }], { braces: [{ row: 1, from: 0, to: 9, text: '24 altogether' }], label: 'Bar model: Mai has 1 unit, Y Đăm has 3 units; together they have 24' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Y Đăm has more, but how much more?' },
      { who: 'leo', mood: 'teach', text: 'Draw Mai\'s stickers as a bar model (sơ đồ đoạn thẳng, the line-segment diagram in Vietnamese textbooks): Mai has <b>1 unit</b>. Y Đăm has 3 times as many, so he has <b>3 units</b>.' },
      { who: 'chloe', text: 'Altogether that\'s 1 + 3 = <b>4 units</b>, and 4 units = 24.' },
      { who: 'leo', mood: 'teach', text: '1 unit = 24 ÷ 4 = <b>6</b>. So Mai has 6 and Y Đăm has 3 × 6 = <b>18</b>.' },
      { who: 'arjun', mood: 'happy', text: 'Check: 6 + 18 = 24 ✓ and 18 is 3 times 6 ✓' },
    ],
  },
  keys: [
    { title: '1 unit', text: 'The smaller amount is 1 unit.' },
    { title: 'Times', text: '"3 times as many" means 3 units.' },
    { title: 'Units altogether', text: 'Add the units: 1 + 3 = 4 units.' },
    { title: 'Find 1 unit', text: 'Total ÷ units = 1 unit. Then multiply for the bigger amount.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mỷ and Minh have <b>15</b> marbles altogether. Minh has <b>2 times</b> as many as Mỷ. How many does Mỷ have?',
      art: bars([{ name: 'Mỷ', segs: units(1) }, { name: 'Minh', segs: units(2) }], { braces: [{ row: 1, from: 0, to: 6, text: '15 altogether' }], label: 'Mỷ 1 unit, Minh 2 units, 15 altogether' }),
      template: '{0}', blanks: [{ answer: 5 }], hint: '3 units = 15.', solution: ['1 unit = 15 ÷ 3 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A red ribbon and a blue ribbon are <b>20 cm</b> long altogether. The blue ribbon is <b>4 times</b> as long as the red one. How long is the blue ribbon?',
      template: '{0} cm', blanks: [{ answer: 16 }], hint: '5 units = 20 cm.', solution: ['1 unit = 20 ÷ 5 = 4 cm.', 'Blue = 4 × 4 = <b>16 cm</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'There are <b>30</b> chickens and ducks on Grandma Tư\'s farm in the Mekong Delta. There are <b>5 times</b> as many chickens as ducks. How many ducks are there?',
      template: '{0}', blanks: [{ answer: 5 }], hint: '6 units = 30.', solution: ['1 unit = 30 ÷ 6 = <b>5</b> ducks.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mai and her mother pick <b>40</b> rambutans altogether. Her mother picks <b>3 times</b> as many as Mai. How many <b>more</b> does her mother pick?',
      template: '{0}', blanks: [{ answer: 20 }], hint: '4 units = 40. The difference is 2 units.', solution: ['1 unit = 40 ÷ 4 = 10.', 'Mother has 2 units more: 2 × 10 = <b>20</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A pencil case and a notebook cost <b>36 thousand đồng</b> together. The pencil case costs <b>2 times</b> as much as the notebook. How much does the pencil case cost?',
      template: '{0} thousand đồng', blanks: [{ answer: 24 }], hint: '3 units = 36 thousand đồng.', solution: ['1 unit = 12 thousand đồng. Pencil case = 2 × 12 thousand đồng = <b>24 thousand đồng</b> (24,000 đồng).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'There are <b>3</b> classes. Class A and Class B each have the <b>same</b> number of pupils, and Class C has <b>2 times</b> as many as Class A. Altogether there are <b>80</b> pupils. How many are in Class C?',
      art: bars([{ name: 'Class A', segs: units(1) }, { name: 'Class B', segs: units(1) }, { name: 'Class C', segs: units(2) }], { label: 'Class A 1 unit, Class B 1 unit, Class C 2 units' }),
      template: '{0}', blanks: [{ answer: 40 }], hint: '1 + 1 + 2 = 4 units.', solution: ['4 units = 80, so 1 unit = 20.', 'Class C = 2 × 20 = <b>40</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Minh has some 10,000-đồng notes in his piggy bank (heo đất). His sister has <b>4 times</b> as many. If his sister gives him <b>6</b> notes, they will have the <b>same</b> number. How many notes does Minh have?',
      template: '{0}', blanks: [{ answer: 4 }], hint: 'The difference is 3 units. Giving 6 notes makes them equal, so the difference is 12.', solution: ['Difference = 4 units − 1 unit = 3 units.', 'Giving 6 makes them equal, so the difference was 6 + 6 = 12.', '3 units = 12, 1 unit = <b>4</b>. Check: 4 and 16; after giving 6: 10 and 10 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A pencil box and a ruler cost <b>12 thousand đồng</b>. A pencil box costs <b>3 times</b> as much as a ruler. Mỷ buys <b>2</b> pencil boxes. How much does she pay?',
      template: '{0} thousand đồng', blanks: [{ answer: 18 }], hint: 'Find the cost of one pencil box first.', solution: ['4 units = 12 thousand đồng, so 1 unit = 3 thousand đồng.', 'Pencil box = 9 thousand đồng. Two boxes: <b>18 thousand đồng</b> (18,000 đồng).'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Y Đăm\'s father is <b>4 times</b> as old as Y Đăm. Their ages add up to <b>40</b>. How old will Y Đăm be in <b>5</b> years?',
      template: '{0}', blanks: [{ answer: 13 }], hint: '5 units = 40.', solution: ['1 unit = 8, so Y Đăm is 8 now.', 'In 5 years: <b>13</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> uses the meaning of × and ÷ (GDPT 2018 <b>Grade 2</b>) and "times as many" problems (gấp một số lên nhiều lần, <b>Grade 3</b>), drawn as a bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks). Finding two numbers from their sum and ratio (tổng và tỉ) is formally <b>Grade 5</b>, so this is Enrichment that prepares for it.<br><b>Common mistakes:</b> dividing the total by the "times" number (24 ÷ 3) instead of by the total number of units (24 ÷ 4).<br><b>Tip:</b> always draw the bars, label them, and write the total with a bracket.',
};

// ---------- t22 · Difference and times ----------
const t22 = {
  id: 'p2t22',
  title: 'Difference and Times',
  intro: 'If one amount is a few times another and you know the <b>difference</b>, draw units again. Bigger − smaller is a number of units: for "3 times", the difference is <b>3 − 1 = 2 units</b>. Find 1 unit: <b>difference ÷ (times − 1)</b>.',
  skills: ['Draw units', 'Difference in units', 'Difference ÷ units = 1 unit'],
  art: booksBanner,
  img: { src: 'img/p2/t22-banner.webp', alt: 'In the library reading corner, four friends sit on cushions comparing tall and short stacks of storybooks.' },
  explore: {
    setup: 'Mỷ has <b>4 times</b> as many storybooks as Minh. She has <b>9 more</b> than he does. How many storybooks does each of them have?',
    img: { src: 'img/p2/t22-explore.webp', alt: 'Mỷ raises her hand beside a tall stack of twelve storybooks while Minh laughs next to his small stack of three.' },
    art: () => bars([{ name: 'Minh', segs: units(1) }, { name: 'Mỷ', segs: units(4) }], { braces: [{ row: 1, from: 3, to: 12, text: '9 more' }], label: 'Bar model: Minh 1 unit, Mỷ 4 units; the extra 3 units are 9' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I don\'t know the total this time. Only the difference.' },
      { who: 'leo', mood: 'teach', text: 'Draw it the same way: Minh 1 unit, Mỷ 4 units. Mỷ\'s extra part is <b>3 units</b>.' },
      { who: 'aisyah', text: 'And her extra part is 9 books. So 3 units = 9, and 1 unit = <b>3</b>.' },
      { who: 'leo', mood: 'teach', text: 'Minh has <b>3</b> books and Mỷ has 4 × 3 = <b>12</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Check: 12 − 3 = 9 ✓' },
    ],
  },
  keys: [
    { title: 'Same drawing', text: 'Smaller amount 1 unit, bigger amount several units.' },
    { title: 'Difference', text: '"4 times as many" gives a difference of 3 units.' },
    { title: 'Find 1 unit', text: 'Difference ÷ (times − 1) = 1 unit.' },
    { title: 'Check', text: 'Subtract your two answers. Do you get the difference?' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A watermelon is <b>2 times</b> as heavy as a papaya. It is <b>3 kg</b> heavier. How heavy is the papaya?',
      art: bars([{ name: 'papaya', segs: units(1) }, { name: 'watermelon', segs: units(2) }], { nameW: 92, braces: [{ row: 1, from: 3, to: 6, text: '3 kg more' }], label: 'Papaya 1 unit, watermelon 2 units; the extra unit is 3 kg' }),
      template: '{0} kg', blanks: [{ answer: 3 }], hint: 'The difference is 1 unit.', solution: ['2 − 1 = 1 unit = 3 kg. The papaya is <b>3 kg</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At Tết, Y Đăm has <b>4 times</b> as many red envelopes (<i>lì xì</i>) as his little sister. He has <b>15</b> more. How many does his sister have?',
      template: '{0}', blanks: [{ answer: 5 }], hint: 'The difference is 3 units.', solution: ['3 units = 15, so 1 unit = <b>5</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'An areca palm is <b>5 times</b> as tall as a tea bush. It is <b>8 m</b> taller. How tall is the palm?',
      template: '{0} m', blanks: [{ answer: 10 }], hint: '4 units = 8 m.', solution: ['1 unit = 2 m.', 'The palm = 5 × 2 = <b>10 m</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'There are <b>3 times</b> as many girls as boys in a lion-dance and drum club. There are <b>16</b> more girls than boys. How many children are in the club?',
      template: '{0}', blanks: [{ answer: 32 }], hint: '2 units = 16. The club has 4 units.', solution: ['1 unit = 8.', 'Club = 4 units = <b>32</b> children.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mum is <b>4 times</b> as old as Mỷ. Mum is <b>24</b> years older. How old is Mum?',
      template: '{0}', blanks: [{ answer: 32 }], hint: '3 units = 24.', solution: ['1 unit = 8 (Mỷ\'s age).', 'Mum = 4 × 8 = <b>32</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A box of tissues costs <b>3 times</b> as much as a pen. The box costs <b>4 thousand đồng</b> more than the pen. How much do they cost together?',
      template: '{0} thousand đồng', blanks: [{ answer: 8 }], hint: '2 units = 4 thousand đồng.', solution: ['1 unit = 2 thousand đồng (the pen). The box is 6 thousand đồng.', 'Together: 2 thousand + 6 thousand = <b>8 thousand đồng</b> (8,000 đồng).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Basket A has <b>2 times</b> as many eggs as Basket B. After <b>10</b> eggs are moved from A to B, they have the <b>same</b> number. How many eggs were in Basket A?',
      template: '{0}', blanks: [{ answer: 40 }], hint: 'Moving 10 makes them equal, so the difference was 20.', solution: ['Difference = 10 + 10 = 20 = 1 unit (2 units − 1 unit).', 'Basket A = 2 × 20 = <b>40</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Minh\'s piggy-bank savings are <b>5 times</b> Y Đăm\'s. If Minh spends <b>12 thousand đồng</b>, they will have the same amount. How much does Y Đăm have?',
      template: '{0} thousand đồng', blanks: [{ answer: 3 }], hint: 'The difference is 12 thousand đồng = 4 units.', solution: ['4 units = 12 thousand đồng, so 1 unit = <b>3 thousand đồng</b> (3,000 đồng).'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'There are some red and blue beads. There are <b>3 times</b> as many red beads as blue beads. After Mai adds <b>6</b> blue beads, there are <b>10</b> more red beads than blue beads. How many red beads are there?',
      template: '{0}', blanks: [{ answer: 24 }], hint: 'Before adding, the difference was 10 + 6 = 16.', solution: ['Before: difference = 16 = 2 units, so 1 unit = 8 blue beads.', 'Red = 3 × 8 = <b>24</b>. Check: blue becomes 14, and 24 − 14 = 10 ✓'] },
  ],
  adult: '<b>Syllabus link:</b> uses GDPT 2018 <b>Grade 3</b> multiplication and division ("times as many", gấp một số lên nhiều lần), with a comparison bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks). Finding two numbers from their difference and ratio (hiệu và tỉ) is formally <b>Grade 5</b>, so this is Enrichment that prepares for it.<br><b>Common mistakes:</b> dividing the difference by the "times" number (12 ÷ 3) instead of by times − 1 (12 ÷ 2).<br><b>Tip:</b> shade the extra part of the longer bar and label it with the difference.',
};

// ---------- S3 · Maths Story: crossing every bridge once ----------
const KB = { N: [160, 32, 'North'], S: [160, 170, 'South'], I: [100, 100, 'Isle'], E: [260, 100, 'East'] };
const S3 = {
  id: 'p2S3',
  title: 'Crossing Every Bridge Once',
  intro: 'About 300 years ago, in the city of Königsberg, people tried to take a walk that crosses each of the city\'s <b>seven bridges</b> exactly <b>once</b>. Nobody could. The mathematician Leonhard Euler showed why: count how many bridges touch each piece of land. If <b>more than two</b> pieces of land have an <b>odd</b> number of bridges, the walk is impossible.',
  skills: ['Count bridges at each place', 'Odd and even', 'Plan a route'],
  img: { src: 'img/p2/s3-banner.webp', alt: 'An old European town like Königsberg, by a river, with two garden islands joined to the shores and to each other by seven stone bridges, and people strolling and boating.' },
  explore: {
    img: { src: 'img/p2/s3-explore.webp', alt: 'On a walk by a lake in Đà Lạt, Y Đăm points at the park map while his father points across the water to an island and its wooden bridges.' },
    setup: 'On a family walk around a lake park in Đà Lạt, Y Đăm looks at a map of one part of the park. There are four places, North, South, the Isle and East, joined by <b>7</b> bridges, just like old Königsberg. Can he cross every bridge exactly once?',
    art: () => bridges(KB, [['N', 'I', 14], ['N', 'I', -14], ['S', 'I', 14], ['S', 'I', -14], ['I', 'E', 0], ['N', 'E', 0], ['S', 'E', 0]], { label: 'A map with four places: North, South, Isle and East. North and the Isle are joined by 2 bridges, South and the Isle by 2 bridges, and East is joined to the Isle, North and South by 1 bridge each.' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I tried three times and always missed a bridge!' },
      { who: 'leo', mood: 'teach', text: 'Count the bridges at each place. The Isle has <b>5</b>. North has <b>3</b>, South has <b>3</b> and East has <b>3</b>.' },
      { who: 'chloe', text: 'They are all odd!' },
      { who: 'leo', mood: 'teach', text: 'Every time you walk <b>through</b> a place, you use 2 bridges: one in, one out. So only the <b>start</b> and the <b>end</b> can have an odd number. Here 4 places are odd, so it\'s <b>impossible</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'That\'s just what Euler found in 1736!' },
    ],
  },
  keys: [
    { title: 'Count at each place', text: 'Count the bridges touching each piece of land.' },
    { title: 'All even', text: 'You can start anywhere and come back to the start.' },
    { title: 'Exactly two odd', text: 'Start at one odd place and finish at the other.' },
    { title: 'More than two odd', text: 'The walk is impossible.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In the story, how many bridges touch the Isle?',
      template: '{0}', blanks: [{ answer: 5 }], hint: '2 to North, 2 to South, 1 to East.', solution: ['2 + 2 + 1 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Three islands, A, B and C, are joined in a triangle: one bridge A–B, one bridge B–C and one bridge C–A. Can you cross every bridge once?',
      art: bridges({ A: [70, 150, 'A'], B: [250, 150, 'B'], C: [160, 40, 'C'] }, [['A', 'B'], ['B', 'C'], ['C', 'A']], { label: 'Three islands joined in a triangle by three bridges' }),
      options: ['Yes', 'No'], answer: 0, hint: 'Each island has 2 bridges.', solution: ['All three have an even number (2), so <b>yes</b>: A → B → C → A.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A walk goes <b>through</b> a place (in and out) 3 times. How many bridges at that place does it use?',
      template: '{0}', blanks: [{ answer: 6 }], hint: 'Each time through uses 2 bridges.', solution: ['3 × 2 = <b>6</b> bridges.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'In old Königsberg, one bridge between North and the Isle is closed. Can you now cross every <b>open</b> bridge exactly once?',
      options: ['Yes', 'No'], answer: 0,
      hint: 'Count again: North and the Isle each lose one bridge.', solution: ['Now North has 2, the Isle has 4, South has 3 and East has 3.', 'Only two places are odd (South and East), so <b>yes</b>: start at South and finish at East (or the other way).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In question 4, the walk must start at one odd place and end at the other. If it starts at South, where must it end?',
      template: '{0}', blanks: [{ answer: ['east', 'đông', 'dong', 'phía đông', 'phia dong'], kind: 'text' }], hint: 'The two odd places are South and East.', solution: ['It must end at <b>East</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Four islands each have exactly <b>2</b> bridges. Which is true?',
      options: ['You can cross every bridge once and end where you started.', 'You must start and end at different islands.', 'It is impossible.'], answer: 0,
      hint: 'All the numbers are even.', solution: ['All even: you can start anywhere and <b>come back to the start</b> (if every island is joined up).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'To fix the original Königsberg walk, the city builds <b>new</b> bridges. What is the <b>smallest</b> number of new bridges needed so that the walk becomes possible?',
      template: '{0}', blanks: [{ answer: 1 }], hint: 'A new bridge changes two places from odd to even.', solution: ['4 places are odd. One new bridge (for example, between North and South) makes both of them even.', 'Then only 2 odd places are left, so the walk is possible: <b>1</b> new bridge.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A map has <b>5</b> places. The numbers of bridges at them are 2, 4, 3, 3 and 2. How many places could the walk <b>start</b> from, if it must cross every bridge exactly once?',
      template: '{0}', blanks: [{ answer: 2 }], hint: 'With exactly two odd places, you must start at one of them.', solution: ['Only the two places with 3 bridges are odd.', 'The walk must start at one of them: <b>2</b> places.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Can a map have exactly <b>one</b> place with an odd number of bridges?',
      options: ['Yes', 'No'], answer: 1,
      hint: 'Every bridge has two ends. Add up all the numbers of bridges at all the places.', solution: ['Every bridge is counted twice (once at each end), so the total is even.', 'If only one number were odd, the total would be odd. So <b>no</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> not in the GDPT 2018 programme: Enrichment. It uses odd and even numbers (số chẵn, số lẻ) and is a first taste of graph theory, a favourite of Vietnamese maths clubs and olympiads.<br><b>Where the idea comes from:</b> Leonhard Euler solved the Seven Bridges of Königsberg problem in 1736; it is often called the start of graph theory. Königsberg is now Kaliningrad.<br><b>Common mistakes:</b> trying random routes instead of counting; thinking it depends on the shape of the land.<br><b>Tip:</b> draw the places as dots and the bridges as lines, then trace with a finger without lifting it.',
};

// ---------- L5 · Maths in Life: how many times can you fold paper? ----------
const L5 = {
  id: 'p2L5',
  title: 'How Many Times Can You Fold Paper?',
  intro: 'Fold a sheet of paper in half and it is <b>2</b> layers thick. Fold again: <b>4</b>. Then <b>8</b>, <b>16</b>, <b>32</b>… The thickness <b>doubles</b> every time, so it grows very fast. Most people cannot fold a normal sheet more than about <b>7</b> times!',
  skills: ['Doubling', 'Count the folds', 'Very fast growth'],
  art: foldBanner,
  img: { src: 'img/p2/l5-banner.webp', alt: 'In a craft lesson, four friends fold coloured paper into frogs, planes and other shapes, with stacks of paper on the table.' },
  explore: {
    setup: 'Minh and Mỷ take turns folding a sheet of paper in half. After each fold they count the layers. It gets harder each time, but they keep trying. How many layers are there after <b>5</b> folds?',
    img: { src: 'img/p2/l5-explore.webp', alt: 'Minh and Mỷ press down a sheet of white paper folded many times on a round table, with coloured paper squares and a paper crane and boat nearby.' },
    steps: [
      { who: 'weiming', text: 'One fold: 2 layers. Two folds: 4 layers.' },
      { who: 'leo', mood: 'teach', text: 'Each fold puts one half on top of the other, so the layers <b>double</b>: 2, 4, 8, 16, <b>32</b>.' },
      { who: 'chloe', mood: 'think', text: 'After 6 folds it would be 64 layers, and after 7 folds 128! It\'s getting really hard to fold.' },
      { who: 'leo', mood: 'teach', text: 'And each fold also makes the paper <b>half</b> as big, so it is short and thick. That is why it gets so hard.' },
      { who: 'arjun', mood: 'happy', text: 'In 2002, a student called Britney Gallivan folded a very long roll of special paper <b>12</b> times!' },
    ],
  },
  keys: [
    { title: 'Doubling', text: 'Layers after each fold: 2, 4, 8, 16, 32, 64, 128, …' },
    { title: 'Halving', text: 'The folded paper gets half as big each time.' },
    { title: 'Fast growth', text: 'Doubling grows faster than adding the same number each time.' },
    { title: 'Count folds', text: 'To reach 64 layers you need 6 folds.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many layers after <b>3</b> folds?',
      template: '{0}', blanks: [{ answer: 8 }], hint: '2, 4, …', solution: ['2 → 4 → <b>8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many layers after <b>6</b> folds?',
      template: '{0}', blanks: [{ answer: 64 }], hint: 'Double 32.', solution: ['2, 4, 8, 16, 32, <b>64</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many folds give <b>16</b> layers?',
      template: '{0} folds', blanks: [{ answer: 4 }], hint: '2, 4, 8, 16.', solution: ['<b>4</b> folds.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A stack of <b>10</b> sheets of paper is <b>1 mm</b> thick. A single sheet is folded <b>7</b> times. Is the folded paper thicker or thinner than 1 cm (10 mm)? Give its thickness.',
      template: '{0} layers', blanks: [{ answer: 128 }], hint: '7 folds = 128 layers. 10 layers = 1 mm.', solution: ['7 folds: <b>128</b> layers.', '128 layers is about 13 mm: thicker than 1 cm!'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A rumour starts with <b>1</b> person. Each hour, everyone who knows it tells <b>one</b> new person. How many people know it after <b>5</b> hours?',
      template: '{0} people', blanks: [{ answer: 32 }], hint: 'The number of people doubles each hour.', solution: ['1 → 2 → 4 → 8 → 16 → <b>32</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the smallest number of folds that makes <b>more than 100</b> layers?',
      template: '{0} folds', blanks: [{ answer: 7 }], hint: '2, 4, 8, 16, 32, 64, …', solution: ['6 folds give 64, which is not enough.', '7 folds give 128: <b>7</b> folds.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Which is bigger: <b>doubling</b> 1 six times (1 → 2 → 4 → …), or <b>adding 10</b> to 1 six times (1 → 11 → 21 → …)? Give the bigger answer.',
      template: '{0}', blanks: [{ answer: 64 }], hint: 'Doubling: 2, 4, 8, 16, 32, 64. Adding 10: 11, 21, 31, 41, 51, 61.', solution: ['Doubling six times gives 64; adding 10 six times gives 61.', 'The bigger answer is <b>64</b>, and doubling pulls further ahead after that.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A square of paper is <b>32 cm</b> wide. Minh folds it in half again and again, always across the longer side. After <b>4</b> folds, what are the length and width of the folded paper?',
      template: '{0} cm by {1} cm', blanks: [{ answer: 8, label: 'length' }, { answer: 8, label: 'width' }],
      hint: 'Each fold halves the longer side: 32 × 32 → 32 × 16 → …', solution: ['32 × 32 → 32 × 16 → 16 × 16 → 16 × 8 → 8 × 8.', 'After 4 folds: <b>8 cm by 8 cm</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In Đồng Tháp, a patch of lotus leaves doubles in size every day. On day <b>10</b> it covers the whole pond. On which day did it cover <b>a quarter</b> of the pond?',
      template: 'day {0}', blanks: [{ answer: 8 }], hint: 'Go backwards: half on day 9.', solution: ['Day 10: whole. Day 9: half. Day 8: a quarter.', 'So <b>day 8</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> doubling and halving use GDPT 2018 <b>Grade 2</b> multiplication and division (the table of 2); powers (lũy thừa) are taught in <b>Grade 6</b> (lower secondary), so this is Enrichment.<br><b>Where the idea comes from:</b> the "you can\'t fold paper more than 7 times" claim was famously beaten in 2002 by Britney Gallivan, a high-school student, who folded a 1.2 km strip of paper 12 times and worked out a formula for it.<br><b>Tip:</b> try it! Use a big, thin sheet such as newspaper.',
};

export default { p2t20: t20, p2t21: t21, p2t22: t22, p2S3: S3, p2L5: L5 };
