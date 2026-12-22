// P1 Unit 7 · Maths Modelling — original content, Vietnamese context.
// Topics: counting shapes in a figure; counting line segments; making numbers with digit cards;
// Maths in Life: how many games in a round robin.
import { svg, T, INK } from './draw.js';
import { cards } from './unit3.js';

// a big triangle with n points on its base joined to the top
function fan(n, { label = '' } = {}) {
  const L = 20, R = 240, top = [130, 14], y = 150;
  let g = `<polygon points="${top} ${L},${y} ${R},${y}" fill="#fff4d1" stroke="${INK}" stroke-width="2.4" stroke-linejoin="round"/>`;
  for (let i = 1; i < n - 1; i++) { const x = L + (R - L) * i / (n - 1); g += `<line x1="${top[0]}" y1="${top[1]}" x2="${x}" y2="${y}" stroke="${INK}" stroke-width="2.2"/>`; }
  return svg('0 0 260 164', g, label || `A triangle split by ${n - 2} lines from the top into ${n - 1} small triangles`, 'style="max-width:260px"');
}
// a grid of w × h squares
function grid(w, h, { label = '' } = {}) {
  const s = 40, W = w * s + 16, H = h * s + 16;
  let g = `<rect x="8" y="8" width="${w * s}" height="${h * s}" fill="#e6f4ff" stroke="${INK}" stroke-width="2.4"/>`;
  for (let i = 1; i < w; i++) g += `<line x1="${8 + i * s}" y1="8" x2="${8 + i * s}" y2="${8 + h * s}" stroke="${INK}" stroke-width="2"/>`;
  for (let j = 1; j < h; j++) g += `<line x1="8" y1="${8 + j * s}" x2="${8 + w * s}" y2="${8 + j * s}" stroke="${INK}" stroke-width="2"/>`;
  return svg(`0 0 ${W} ${H}`, g, label || `A grid of ${w} by ${h} squares`, `style="max-width:${Math.min(W * 1.2, 260)}px"`);
}
// a square with both diagonals
function squareX() {
  const g = `<rect x="10" y="10" width="120" height="120" fill="#fff4d1" stroke="${INK}" stroke-width="2.4"/><line x1="10" y1="10" x2="130" y2="130" stroke="${INK}" stroke-width="2.2"/><line x1="130" y1="10" x2="10" y2="130" stroke="${INK}" stroke-width="2.2"/>`;
  return svg('0 0 140 140', g, 'A square with both of its corner-to-corner lines drawn', 'style="max-width:150px"');
}
// points on a line with letters
export function pointsLine(n, { label = '', gaps = null } = {}) {
  const W = 320, L = 24, R = 296;
  let g = `<line x1="${L}" y1="40" x2="${R}" y2="40" stroke="${INK}" stroke-width="2.6"/>`;
  let xs = [];
  if (gaps) { const tot = gaps.reduce((a, b) => a + b, 0); let acc = 0; xs = [L]; gaps.forEach(d => { acc += d; xs.push(L + (R - L) * acc / tot); }); }
  else xs = Array.from({ length: n }, (_, i) => L + (R - L) * i / (n - 1));
  xs.forEach((x, i) => { g += `<circle cx="${x}" cy="40" r="5.5" fill="#ff6b5b" stroke="${INK}" stroke-width="1.6"/>` + T(x, 24, 'ABCDEFGH'[i], { size: 14 }); });
  if (gaps) gaps.forEach((d, i) => { g += T((xs[i] + xs[i + 1]) / 2, 62, `${d} cm`, { size: 12, fill: '#0b7a73' }); });
  return svg(`0 0 ${W} 72`, g, label || `${xs.length} points on a line`, 'style="max-width:340px"');
}
// players round a circle with every pair joined
function roundRobin(n, { label = '', from = null } = {}) {
  const cx = 110, cy = 100, r = 78;
  const P = Array.from({ length: n }, (_, i) => [cx + r * Math.sin(2 * Math.PI * i / n), cy - r * Math.cos(2 * Math.PI * i / n)]);
  let g = '';
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (from === null || i === from || j === from) g += `<line x1="${P[i][0].toFixed(1)}" y1="${P[i][1].toFixed(1)}" x2="${P[j][0].toFixed(1)}" y2="${P[j][1].toFixed(1)}" stroke="${from === null ? '#4aa8ff' : '#ff6b5b'}" stroke-width="2"/>`;
  P.forEach(([x, y], i) => { g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="13" fill="#ffd27a" stroke="${INK}" stroke-width="1.8"/>` + T(x, y + 5, i + 1, { size: 13 }); });
  return svg('0 0 220 200', g, label || `${n} players in a circle, each pair joined by a line`, 'style="max-width:240px"');
}

// ---------- t19 · Counting shapes ----------
const t19 = {
  id: 'p1t19',
  title: 'Counting Shapes',
  intro: 'A picture can hide shapes made of <b>more than one piece</b>. Count in an <b>order</b> so you don\'t miss any: first the shapes made of 1 piece, then 2 pieces, then 3 pieces, and so on. Add up all your counts.',
  skills: ['Count 1-piece, 2-piece, 3-piece shapes', 'Don\'t forget the biggest one', 'Use a pattern'],
  img: { src: 'img/p1/t19-banner.webp', alt: 'In class, pupils point at triangles and squares drawn on a whiteboard, with shape tiles on the floor mat.' },
  explore: {
    img: { src: 'img/p1/t19-explore.webp', alt: 'Minh holds up his drawing of a big triangle and Mai points at it, smiling.' },
    setup: 'Minh draws a big triangle and two lines from the top. "I see 3 triangles," he says. Mai says there are more. How many triangles are there?',
    art: () => fan(4, { label: 'A big triangle split by 2 lines from the top into 3 small triangles side by side' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I can see 3 small triangles. That\'s all, isn\'t it?' },
      { who: 'leo', mood: 'teach', text: 'Count in order. <b>1-piece</b> triangles: there are <b>3</b>.' },
      { who: 'aisyah', text: '<b>2-piece</b> triangles: left two together, and right two together. That\'s <b>2</b>.' },
      { who: 'leo', mood: 'teach', text: '<b>3-piece</b>: the whole big triangle, <b>1</b>. So 3 + 2 + 1 = <b>6</b> triangles.' },
      { who: 'weiming', mood: 'happy', text: 'Six! Counting in order found the hidden ones.' },
    ],
  },
  keys: [
    { title: 'In order', text: 'Count 1-piece shapes, then 2-piece, then 3-piece …' },
    { title: 'The big one', text: 'The whole shape often counts too.' },
    { title: 'Pattern', text: '3 small pieces in a row give 3 + 2 + 1 shapes.' },
    { title: 'Squares in a grid', text: 'A 2 by 2 grid has 4 small squares and 1 big one: 5.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many triangles?', art: fan(3, { label: 'A triangle split by 1 line from the top into 2 small triangles' }),
      template: '{0} triangles', blanks: [{ answer: 3 }], hint: '2 small ones and 1 big one.', solution: ['1-piece: 2. 2-piece: 1.', '2 + 1 = <b>3</b> triangles.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many squares?', art: grid(2, 2),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: '4 small squares and …', solution: ['4 small squares + 1 big square.', '<b>5</b> squares.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many rectangles of any size? (A square is a rectangle too.)', art: grid(3, 1),
      template: '{0} rectangles', blanks: [{ answer: 6 }], hint: '1-piece, 2-piece and 3-piece.', solution: ['1-piece: 3. 2-piece: 2. 3-piece: 1.', '3 + 2 + 1 = <b>6</b> rectangles.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many triangles?', art: fan(5, { label: 'A triangle split by 3 lines from the top into 4 small triangles' }),
      template: '{0} triangles', blanks: [{ answer: 10 }], hint: '4 + 3 + 2 + 1.', solution: ['1-piece: 4, 2-piece: 3, 3-piece: 2, 4-piece: 1.', '4 + 3 + 2 + 1 = <b>10</b> triangles.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many squares?', art: grid(3, 2),
      template: '{0} squares', blanks: [{ answer: 8 }], hint: 'Small squares, then 2 by 2 squares.', solution: ['Small squares: 6. Squares 2 by 2: 2.', '6 + 2 = <b>8</b> squares.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many rectangles of any size?', art: grid(4, 1),
      template: '{0} rectangles', blanks: [{ answer: 10 }], hint: '4 + 3 + 2 + 1.', solution: ['1-piece: 4, 2-piece: 3, 3-piece: 2, 4-piece: 1.', '4 + 3 + 2 + 1 = <b>10</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'How many triangles?', art: squareX(),
      template: '{0} triangles', blanks: [{ answer: 8 }], hint: '4 small ones. Then 2 small ones together make bigger ones.', solution: ['1-piece: 4 small triangles.', '2-piece: each half of the square cut by one line, 4 of them. 4 + 4 = <b>8</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'How many squares?', art: grid(3, 3),
      template: '{0} squares', blanks: [{ answer: 14 }], hint: 'Small, 2 by 2 and 3 by 3.', solution: ['Small: 9. 2 by 2: 4. 3 by 3: 1.', '9 + 4 + 1 = <b>14</b> squares.'] },
  ],
  adult: '<b>Syllabus link:</b> Within the GDPT 2018 Grade 1 programme (geometry: recognising squares, circles, triangles and rectangles). Counting every shape in a figure systematically (đếm hình) is enrichment, a classic of Vietnamese "Toán nâng cao" books, and leads to later work on counting.<br><b>Common mistakes:</b> counting only the small pieces; counting the same shape twice.<br><b>Tip:</b> trace each shape with a different coloured pencil as you count it.',
};

// ---------- t20 · Counting line segments ----------
const t20 = {
  id: 'p1t20',
  title: 'Counting Line Segments',
  intro: 'A <b>line segment</b> is a straight piece of line between two points. With points A, B, C on a line, the segments are AB, AC and BC. Count in order: all the segments that start at A, then all that start at B, and so on.',
  skills: ['Start at each point', 'Count in order', 'Spot the pattern 1 + 2 + 3 …'],
  img: { src: 'img/p1/t20-banner.webp', alt: 'A yellow minibus full of children drives past a bus shelter, colourful houses and two people on motorbikes.' },
  explore: {
    setup: 'A shuttle bus runs along a straight road beside the beach in Đà Nẵng with <b>4</b> stops: A, B, C and D. The driver needs one fare card for every trip <b>between two stops</b> (A to B is the same as B to A). How many different trips are there?',
    img: { src: 'img/p1/t20-explore.webp', alt: 'Y Đăm and Mỷ wait at a bus shelter on a long road beside the beach, lined with coconut palms.' },
    art: () => pointsLine(4, { label: '4 bus stops A, B, C, D on a straight road' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'A to B, B to C, C to D… only 3 trips?' },
      { who: 'leo', mood: 'teach', text: 'Those are just the short ones. Count <b>in order</b>, starting from A: AB, AC, AD. That\'s <b>3</b>.' },
      { who: 'chloe', text: 'From B (A is done already): BC, BD. That\'s <b>2</b>. From C: CD. That\'s <b>1</b>.' },
      { who: 'leo', mood: 'teach', text: 'Altogether 3 + 2 + 1 = <b>6</b> trips.' },
      { who: 'arjun', mood: 'happy', text: 'The same 3 + 2 + 1 pattern as counting triangles!' },
    ],
  },
  keys: [
    { title: 'Segment', text: 'A straight piece between two points.' },
    { title: 'In order', text: 'Start at the first point, then the next, never going back.' },
    { title: 'Pattern', text: '4 points: 3 + 2 + 1 = 6 segments.' },
    { title: 'Directions', text: 'If A to B and B to A are different, double the count.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many line segments?', art: pointsLine(3),
      template: '{0} segments', blanks: [{ answer: 3 }], hint: 'AB, AC, …', solution: ['AB, AC, BC.', '<b>3</b> segments.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many line segments start at point <b>A</b>?', art: pointsLine(5),
      template: '{0} segments', blanks: [{ answer: 4 }], hint: 'A to each of the other points.', solution: ['AB, AC, AD, AE.', '<b>4</b> segments.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many line segments?', art: pointsLine(4),
      template: '{0} segments', blanks: [{ answer: 6 }], hint: '3 + 2 + 1.', solution: ['From A: 3. From B: 2. From C: 1.', '3 + 2 + 1 = <b>6</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many line segments?', art: pointsLine(5),
      template: '{0} segments', blanks: [{ answer: 10 }], hint: '4 + 3 + 2 + 1.', solution: ['From A: 4, B: 3, C: 2, D: 1.', '4 + 3 + 2 + 1 = <b>10</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>6</b> stilt houses (<i>nhà sàn</i>) stand along a straight village path. How many line segments join two houses?',
      template: '{0} segments', blanks: [{ answer: 15 }], hint: '5 + 4 + 3 + 2 + 1.', solution: ['5 + 4 + 3 + 2 + 1 = <b>15</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A train on the North–South line stops at <b>4</b> stations: Hà Nội, Vinh, Huế and Đà Nẵng. A ticket from Hà Nội to Huế is <b>different</b> from a ticket from Huế to Hà Nội. How many kinds of tickets are needed?',
      template: '{0} tickets', blanks: [{ answer: 12 }], hint: 'There are 6 trips. Each trip goes two ways.', solution: ['4 stations make 3 + 2 + 1 = 6 trips.', 'Each trip has 2 directions: 6 + 6 = <b>12</b> tickets.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'AB is 2 cm, BC is 3 cm and CD is 4 cm. Add up the lengths of <b>all</b> the line segments.', art: pointsLine(4, { gaps: [2, 3, 4], label: 'Points A, B, C, D: AB 2 cm, BC 3 cm, CD 4 cm' }),
      template: '{0} cm', blanks: [{ answer: 30 }], hint: 'List all 6: AB, AC, AD, BC, BD, CD.', solution: ['AB 2, AC 5, AD 9, BC 3, BD 7, CD 4.', '2 + 5 + 9 + 3 + 7 + 4 = <b>30</b> cm.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A broken ruler only has marks at <b>0</b>, <b>1</b>, <b>3</b> and <b>7</b> cm. Measuring from one mark to another, how many <b>different</b> lengths can you measure?',
      template: '{0} lengths', blanks: [{ answer: 6 }], hint: 'List all pairs of marks and work out each length.', solution: ['0–1: 1, 0–3: 3, 0–7: 7, 1–3: 2, 1–7: 6, 3–7: 4.', 'All 6 lengths are different: <b>6</b> lengths.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: beyond the GDPT 2018 Grade 1 content. Points and line segments (điểm, đoạn thẳng) are named in Grade 2; counting all segments systematically (đếm đoạn thẳng) builds on addition within 100 (the triangle numbers 1, 3, 6, 10, 15).<br><b>Common mistakes:</b> counting only neighbouring points; counting AB and BA as two segments.<br><b>Tip:</b> list segments in a neat table, one row for each starting point.',
};

// ---------- t21 · Making numbers with cards ----------
const t21 = {
  id: 'p1t21',
  title: 'Making Numbers with Cards',
  intro: 'To make every number from some digit cards, fill the places <b>in order</b>. Choose the <b>tens</b> digit first (it can\'t be 0!), then the ones digit from the cards that are left. Making a list in order means you never miss one or count one twice.',
  skills: ['Fill the biggest place first', 'Zero can\'t go first', 'List in order'],
  img: { src: 'img/p1/t21-banner.webp', alt: 'Four children sit on a round rug, sorting coloured paper squares into piles.' },
  explore: {
    img: { src: 'img/p1/t21-explore.webp', alt: 'Mai thinks hard over three blank cards on a low table while Y Đăm and Mỷ lean in to watch.' },
    setup: 'Mai has three digit cards: <b>0</b>, <b>4</b> and <b>5</b>. How many different <b>3-digit</b> numbers can she make, using each card once?',
    art: () => cards([0, 4, 5], { label: 'Three digit cards: 0, 4 and 5' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Can 0 go first? 045 is just 45, not a 3-digit number.' },
      { who: 'leo', mood: 'teach', text: 'Right! So the <b>hundreds</b> digit must be <b>4</b> or <b>5</b>. Let\'s fill the places in order.' },
      { who: 'arjun', text: 'Hundreds 4: then 0 and 5 are left, so <b>405</b> and <b>450</b>.' },
      { who: 'chloe', text: 'Hundreds 5: then 0 and 4 are left, so <b>504</b> and <b>540</b>.' },
      { who: 'leo', mood: 'happy', text: 'That makes <b>4</b> numbers: 405, 450, 504, 540. A neat list never misses one!' },
    ],
  },
  keys: [
    { title: 'First place', text: 'Choose the first digit first. It can\'t be 0.' },
    { title: 'What\'s left', text: 'Then use the cards that are left for the next place.' },
    { title: 'List in order', text: 'Write the numbers from smallest to biggest.' },
    { title: 'Biggest number', text: 'Put the biggest digit first, then the next biggest.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Using the cards <b>2</b> and <b>7</b> once each, how many 2-digit numbers can you make?', art: cards([2, 7]),
      template: '{0} numbers', blanks: [{ answer: 2 }], hint: '27 and …', solution: ['27 and 72.', '<b>2</b> numbers.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Using the cards <b>2</b>, <b>7</b> and <b>9</b>, what is the <b>biggest</b> 2-digit number you can make? (Use 2 different cards.)', art: cards([2, 7, 9]),
      template: '{0}', blanks: [{ answer: 97 }], hint: 'Put the biggest digit in the tens place.', solution: ['Tens: 9 (the biggest). Ones: 7 (the next biggest).', 'The biggest is <b>97</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Using the cards <b>0</b>, <b>3</b> and <b>6</b>, what is the <b>smallest</b> 2-digit number you can make? (Use 2 different cards.)', art: cards([0, 3, 6]),
      template: '{0}', blanks: [{ answer: 30 }], hint: 'The tens digit can\'t be 0.', solution: ['The smallest tens digit allowed is 3. Then the smallest ones digit is 0.', 'The smallest is <b>30</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Using two of the cards <b>3</b>, <b>5</b> and <b>8</b> (different cards), how many 2-digit numbers can you make?', art: cards([3, 5, 8]),
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'Tens 3: 35, 38. Tens 5: …', solution: ['Tens 3: 35, 38. Tens 5: 53, 58. Tens 8: 83, 85.', '<b>6</b> numbers.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Using two of the cards <b>0</b>, <b>1</b> and <b>2</b> (different cards), how many 2-digit numbers can you make?', art: cards([0, 1, 2]),
      template: '{0} numbers', blanks: [{ answer: 4 }], hint: 'The tens digit can be 1 or 2 only.', solution: ['Tens 1: 10, 12. Tens 2: 20, 21.', '<b>4</b> numbers.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Using the cards <b>3</b>, <b>4</b> and <b>9</b> once each, how many 3-digit numbers can you make?', art: cards([3, 4, 9]),
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'Each card can go first, then 2 ways for the rest.', solution: ['349, 394, 439, 493, 934, 943.', '<b>6</b> numbers.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Using the cards <b>1</b>, <b>2</b> and <b>3</b> once each, how many of the 3-digit numbers you can make are <b>even</b>?', art: cards([1, 2, 3]),
      template: '{0} numbers', blanks: [{ answer: 2 }], hint: 'Even numbers end in 0, 2, 4, 6 or 8.', solution: ['The ones digit must be 2. Then 1 and 3 fill the other places.', '132 and 312: <b>2</b> numbers.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using two of the cards <b>1</b>, <b>2</b>, <b>3</b> and <b>4</b> (different cards), how many 2-digit numbers are <b>bigger than 30</b>?', art: cards([1, 2, 3, 4]),
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'The tens digit must be 3 or 4.', solution: ['Tens 3: 31, 32, 34. Tens 4: 41, 42, 43.', '<b>6</b> numbers.'] },
  ],
  adult: '<b>Syllabus link:</b> Within the GDPT 2018 Grade 1 programme (numbers to 100: tens and ones, comparing numbers). 3-digit numbers are Grade 2, and listing all arrangements systematically (lập số từ các chữ số) is enrichment that prepares for later counting work.<br><b>Common mistakes:</b> putting 0 in the first place; missing or repeating numbers because the list is not in order.<br><b>Tip:</b> use real cards and physically swap them while your child writes the list.',
};

// ---------- L4 · How many games? ----------
const L4 = {
  id: 'p1L4',
  title: 'Maths in Life: How Many Games?',
  intro: 'In a <b>round robin</b>, every player plays every other player <b>once</b>. To count the games, draw each player as a dot and join every pair with a line. Each line is one game. It is the same as counting line segments: 1 + 2 + 3 + …',
  skills: ['Draw dots and lines', 'Each pair plays once', 'Spot the pattern'],
  img: { src: 'img/p1/l4-banner.webp', alt: 'At the neighbourhood cultural house, children cheer as two of them play cờ tướng (Vietnamese chess) on a wooden board.' },
  explore: {
    setup: 'At the nhà văn hóa (the neighbourhood cultural house) in their ward, <b>6</b> children enter a competition in cờ tướng (Vietnamese chess). Every pair of children plays each other <b>once</b>. How many games will be played?',
    img: { src: 'img/p1/l4-explore.webp', alt: 'Children gather round a cờ tướng board on a low table, watching a game.' },
    art: () => roundRobin(6, { label: '6 players in a circle, every pair joined by a line: 15 lines' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Each child plays 5 others. So is it 6 × 5 = 30 games?' },
      { who: 'leo', mood: 'teach', text: 'Careful! When player 1 plays player 2, that is also player 2 playing player 1. Let\'s count in order.' },
      { who: 'arjun', text: 'Player 1 plays 2, 3, 4, 5, 6: <b>5</b> games. Player 2 still has to play 3, 4, 5, 6: <b>4</b> games.' },
      { who: 'leo', mood: 'teach', text: 'Then 3 more, then 2, then 1. So 5 + 4 + 3 + 2 + 1 = <b>15</b> games.' },
      { who: 'chloe', mood: 'happy', text: '30 counted every game twice. Half of 30 is 15. It matches!' },
    ],
  },
  keys: [
    { title: 'Dots and lines', text: 'Each player is a dot; each game is a line.' },
    { title: 'Count once', text: 'A plays B is the same game as B plays A.' },
    { title: 'Pattern', text: '6 players: 5 + 4 + 3 + 2 + 1 = 15 games.' },
    { title: 'Each player', text: 'Each player plays everyone except themselves.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>3</b> friends play a round robin. How many games?', art: roundRobin(3),
      template: '{0} games', blanks: [{ answer: 3 }], hint: '2 + 1.', solution: ['1 v 2, 1 v 3, 2 v 3.', '<b>3</b> games.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In a round robin of <b>5</b> players, how many games does <b>each</b> player play?', art: roundRobin(5, { from: 0, label: '5 players; player 1 is joined to the other 4' }),
      template: '{0} games', blanks: [{ answer: 4 }], hint: 'Everyone except themselves.', solution: ['Each player meets the other 4 players.', '<b>4</b> games each.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>4</b> friends play a round robin. How many games?', art: roundRobin(4),
      template: '{0} games', blanks: [{ answer: 6 }], hint: '3 + 2 + 1.', solution: ['3 + 2 + 1 = <b>6</b> games.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>5</b> villages play a round robin in tug-of-war (<i>kéo co</i>) at the spring festival. How many matches?',
      template: '{0} matches', blanks: [{ answer: 10 }], hint: '4 + 3 + 2 + 1.', solution: ['4 + 3 + 2 + 1 = <b>10</b> matches.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>4</b> friends meet, and every two of them shake hands once. How many handshakes?',
      template: '{0} handshakes', blanks: [{ answer: 6 }], hint: 'It is the same as a round robin of 4.', solution: ['3 + 2 + 1 = <b>6</b> handshakes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>4</b> friends send each other a Tết card. Each friend sends one card to <b>every</b> other friend. How many cards are sent?',
      template: '{0} cards', blanks: [{ answer: 12 }], hint: 'This time A to B and B to A are two different cards.', solution: ['Each friend sends 3 cards.', '3 + 3 + 3 + 3 = <b>12</b> cards.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A round robin has <b>10</b> games. How many players are there?',
      template: '{0} players', blanks: [{ answer: 5 }], hint: 'Try 4 players, then 5 players.', solution: ['4 players: 6 games. 5 players: 4 + 3 + 2 + 1 = 10 games.', 'So there are <b>5</b> players.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At a Tết wrestling festival (<i>hội vật</i>), the loser of each match goes out: it is a <b>knock-out</b>. <b>8</b> wrestlers start. How many matches until there is one winner?',
      template: '{0} matches', blanks: [{ answer: 7 }], hint: 'Each match knocks out exactly 1 wrestler.', solution: ['7 wrestlers must be knocked out, and each match knocks out 1.', 'So <b>7</b> matches. (4 + 2 + 1 = 7 ✓)'] },
  ],
  adult: '<b>About this page:</b> in a round robin of n players there are 1 + 2 + … + (n − 1) games. A knock-out needs one game fewer than the number of players.<br><b>Syllabus link:</b> addition within 100 (GDPT 2018 Grade 1); counting pairs (bài toán bắt tay, thi đấu vòng tròn) is enrichment.<br><b>Tip:</b> draw the dots-and-lines picture for a real family games night.',
};

export default { p1t19: t19, p1t20: t20, p1t21: t21, p1L4: L4 };
