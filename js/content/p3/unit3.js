// P3 Unit 3 · Calculation Power — original content, Vietnamese context.
// Topics: grouping to add and subtract; grouping to multiply and divide; base numbers; Maths Story: Sudoku.
import { svg, T, INK } from './draw.js';
import { kid, cloud, tree } from '../../art.js';

// grid puzzle: rows of strings, '.' = empty; mark: {r,c,label} letters for asked cells; box: [br, bc] sizes
function sudoku(rows, { box = [2, 2], mark = [], s = 44, label = '' } = {}) {
  const n = rows.length, W = n * s + 12;
  let g = `<rect x="6" y="6" width="${n * s}" height="${n * s}" fill="#fff"/>`;
  rows.forEach((row, r) => [...row].forEach((ch, c) => {
    const m = mark.find(q => q.r === r && q.c === c), x = 6 + c * s, y = 6 + r * s;
    if (m) g += `<rect x="${x + 2}" y="${y + 2}" width="${s - 4}" height="${s - 4}" rx="6" fill="#fff4d1"/>` + T(x + s / 2, y + s / 2 + 7, m.label, { size: 20, fill: '#ff6b5b', font: 'Baloo 2, sans-serif' });
    else if (ch !== '.') g += T(x + s / 2, y + s / 2 + 8, ch, { size: 22, font: 'Baloo 2, sans-serif' });
  }));
  for (let i = 0; i <= n; i++) {
    const thickR = i % box[0] === 0, thickC = i % box[1] === 0;
    g += `<line x1="6" y1="${6 + i * s}" x2="${6 + n * s}" y2="${6 + i * s}" stroke="${INK}" stroke-width="${thickR ? 3.5 : 1.2}"/>`;
    g += `<line x1="${6 + i * s}" y1="6" x2="${6 + i * s}" y2="${6 + n * s}" stroke="${INK}" stroke-width="${thickC ? 3.5 : 1.2}"/>`;
  }
  return svg(`0 0 ${W} ${W}`, g, label || `A ${n} by ${n} number grid puzzle${mark.length ? ' with cells ' + mark.map(m => m.label).join(', ') + ' to find' : ''}`, `style="max-width:${Math.min(W, 300)}px"`);
}
// banner for t07: a child skipping rope next to a bar chart of daily counts around the base 150
function skipBanner() {
  const counts = [152, 148, 151, 149, 153, 147, 150], base = 170;
  let g = `<rect width="360" height="220" fill="#dcefff"/>${cloud(250, 18, 0.8)}<rect y="170" width="360" height="50" fill="#bfe6b0"/>${tree(40, 176, 0.65)}`;
  g += `<ellipse cx="118" cy="112" rx="46" ry="66" fill="none" stroke="#ff6b5b" stroke-width="3"/>` + kid('weiming', { x: 118, y: 58, s: 0.78, pose: 'cheer' });
  g += `<rect x="190" y="52" width="158" height="128" rx="10" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  counts.forEach((v, i) => { const h = 60 + (v - 150) * 8, x = 200 + i * 20; g += `<rect x="${x}" y="${base - h}" width="14" height="${h}" rx="3" fill="${v >= 150 ? '#0f9d94' : '#ffc94a'}" stroke="${INK}" stroke-width="1.5"/>`; });
  g += `<line x1="196" y1="${base - 60}" x2="342" y2="${base - 60}" stroke="#ff6b5b" stroke-width="2.5" stroke-dasharray="6 4"/>` + T(270, 72, '150', { size: 15, fill: '#ff6b5b', font: 'Baloo 2, sans-serif' });
  return svg('0 0 360 220', g, 'A child skipping rope beside a bar chart of seven daily skip counts, all close to a dashed base line at 150');
}
// "friend pairs": numbers with arcs joining pairs
function pairArcs(nums, pairs, { label = '', ops = null } = {}) {
  const w = 52, W = nums.length * w + 20;
  let g = '';
  pairs.forEach(([i, j], k) => {
    const x1 = 10 + i * w + w / 2, x2 = 10 + j * w + w / 2, h = 16 + 10 * k;
    g += `<path d="M${x1} 52 V${52 - 8} Q${(x1 + x2) / 2} ${52 - 8 - h} ${x2} ${52 - 8} V52" fill="none" stroke="${['#ff6b5b', '#4aa8ff', '#3dbb6b', '#7b61ff'][k % 4]}" stroke-width="3"/>`;
  });
  nums.forEach((t, i) => { g += T(10 + i * w + w / 2, 76, String(t), { size: 18, font: 'Baloo 2, sans-serif' }); if (ops && i < nums.length - 1) g += T(10 + (i + 1) * w, 76, ops[i], { size: 18, fill: '#4a5670' }); });
  return svg(`0 0 ${W} 88`, g, label || `The numbers ${nums.join(', ')} with arcs joining friendly pairs`, `style="max-width:${Math.min(W, 440)}px"`);
}

// ---------- t05 · Group to add and subtract ----------
const t05 = {
  id: 'p3t05',
  title: 'Group to Add and Subtract',
  intro: 'Long sums get easy when you look for <b>friendly numbers</b>: numbers that add up to a round ten or hundred. You can move a number around a sum, as long as it keeps its own <b>+</b> or <b>−</b> sign.',
  skills: ['Friendly numbers', 'Move a number with its sign', 'Pair up a pattern'],
  img: { src: 'img/p3/t05-banner.webp', alt: 'A class charity sale in a covered school hall in Đà Nẵng, with pupils running stalls of cookies, potted plants, crayons, drinks and books under coloured bunting' },
  explore: {
    setup: 'At the class charity sale for families hit by the floods in central Vietnam, Y Đăm adds up the money from five stalls, in thousand đồng: <b>37 + 26 + 63 + 74 + 45</b>. His calculator is flat. Can he do it in his head?',
    art: () => pairArcs([37, 26, 63, 74, 45], [[0, 2], [1, 3]], { ops: ['+', '+', '+', '+'], label: '37 + 26 + 63 + 74 + 45 with arcs joining 37 with 63 and 26 with 74' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '37 + 26 = 63, then 63 + 63 = 126… This is slow.' },
      { who: 'leo', mood: 'teach', text: 'Look for <b>friendly numbers</b>. 37 and 63 make 100! 26 and 74 also make 100!' },
      { who: 'aisyah', text: 'So (37 + 63) + (26 + 74) + 45 = 100 + 100 + 45, so <b>245 thousand đồng</b>.' },
      { who: 'weiming', mood: 'think', text: 'Can we do it with minus too? Like 85 − 27 + 15 − 13?' },
      { who: 'leo', mood: 'think', text: 'Yes, but each number keeps its own sign as it moves. (85 + 15) − (27 + 13) = 100 − 40 = <b>60</b>. Taking away 27 and then 13 is the same as taking away 40.' },
    ],
  },
  keys: [
    { title: 'Friendly numbers', text: 'Look for pairs that make 10, 100 or 1000: 37 + 63, 26 + 74, 125 + 875.' },
    { title: 'Move with the sign', text: 'A number can move to a new place in the sum, but it must take its + or − sign with it.' },
    { title: 'Take away together', text: 'a − b − c = a − (b + c). Taking away 27 and 13 is the same as taking away 40.' },
    { title: 'Spot the pattern', text: 'In 9 − 8 + 7 − 6 + 5 − 4, each pair (9 − 8), (7 − 6), (5 − 4) equals 1.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find friendly numbers, then calculate.<br>143 + 18 + 57 + 82',
      template: '{0}', blanks: [{ answer: 300 }],
      hint: '143 + 57 = ? and 18 + 82 = ?',
      solution: ['(143 + 57) + (18 + 82) = 200 + 100 = <b>300</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Calculate cleverly.<br>357 + 42 − 57 + 58',
      template: '{0}', blanks: [{ answer: 400 }],
      hint: '357 − 57 is easy. 42 + 58 too.',
      solution: ['(357 − 57) + (42 + 58) = 300 + 100 = <b>400</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Calculate cleverly.<br>500 − 46 − 54',
      template: '{0}', blanks: [{ answer: 400 }],
      hint: 'Take away 46 and 54 together.',
      solution: ['500 − (46 + 54) = 500 − 100 = <b>400</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the pattern.<br>15 − 14 + 13 − 12 + 11 − 10 + 9 − 8 + 7 − 6',
      art: pairArcs([15, 14, 13, 12, 11, 10, 9, 8, 7, 6], [[0, 1], [2, 3], [4, 5], [6, 7], [8, 9]], { ops: ['−', '+', '−', '+', '−', '+', '−', '+', '−'], label: 'The numbers 15 down to 6 with arcs pairing 15 with 14, 13 with 12, 11 with 10, 9 with 8 and 7 with 6' }),
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Pair them: (15 − 14), (13 − 12), …',
      solution: ['Each pair (15 − 14), (13 − 12), (11 − 10), (9 − 8), (7 − 6) equals 1.', '5 pairs: <b>5</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Class 3A starts its charity sale with <b>452 thousand đồng</b>. It sells stationery for <b>189 thousand đồng</b>, spends <b>97 thousand đồng</b> on materials, sells crafts for <b>211 thousand đồng</b>, and spends <b>103 thousand đồng</b> on decorations. How much does it have at the end?',
      template: '{0} thousand đồng', blanks: [{ answer: 652 }],
      hint: '452 + 189 + 211 − 97 − 103. Look for friendly pairs.',
      solution: ['189 + 211 = 400, and 97 + 103 = 200', '452 + 400 − 200 = <b>652 thousand đồng</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A library corner lends and gets back books over a week.<br>Lent: 24, 32, 28, 35, 26<br>Returned: 16, 25, 14, 28, 22<br>How many <b>more</b> books were lent than returned?',
      template: '{0} books', blanks: [{ answer: 40 }],
      hint: 'Subtract day by day: 24 − 16, 32 − 25, …',
      solution: ['Day by day: 8 + 7 + 14 + 7 + 4 = <b>40</b>', 'Or: 145 lent − 105 returned = 40'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Calculate cleverly.<br>9 − 8 + 7 − 6 + 5 − 4 + 3 − 2 + 1',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Pair (9 − 8), (7 − 6), (5 − 4), (3 − 2). What is left over?',
      solution: ['4 pairs each equal 1: 4', 'Plus the 1 at the end: <b>5</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Calculate cleverly.<br>25 − 22 + 19 − 16 + 13 − 10 + 7 − 4',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: 'Each pair (25 − 22), (19 − 16), … has the same value.',
      solution: ['Each pair equals 3, and there are 4 pairs.', '4 × 3 = <b>12</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Calculate cleverly.<br>1 + 2 − 3 + 4 + 5 − 6 + 7 + 8 − 9 + 10 + 11 − 12',
      template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Group in threes: (1 + 2 − 3), (4 + 5 − 6), …',
      solution: ['(1 + 2 − 3) = 0, (4 + 5 − 6) = 3, (7 + 8 − 9) = 6, (10 + 11 − 12) = 9', '0 + 3 + 6 + 9 = <b>18</b>'] },
  ],
  adult: '<b>Programme link:</b> within the GDPT 2018 Grade 3 programme (numbers to 100 000; addition and subtraction, mental calculation). Regrouping and reordering (the commutative and associative properties, and a − b − c = a − (b + c), named as rules in Grade 4) are mental-calculation strategies, taken further here as enrichment. Money is counted in thousands of đồng so the numbers stay small.<br><b>Common mistakes:</b> moving a number without its minus sign; grouping 85 − 27 + 15 as 85 − (27 + 15).<br><b>Tip:</b> before calculating, ask "can any two numbers make a round number?"',
};

// ---------- t06 · Group to multiply and divide ----------
const t06 = {
  id: 'p3t06',
  title: 'Group to Multiply and Divide',
  intro: 'In multiplication, some numbers are best friends: <b>2 × 5 = 10</b>, <b>4 × 25 = 100</b>, <b>8 × 125 = 1000</b>. Find them, group them, and the rest is easy. You can also <b>split</b> a number to make a friend appear.',
  skills: ['Multiplying friends', 'Split to make a friend', 'Dividing in steps'],
  img: { src: 'img/p3/t06-banner.webp', alt: 'Two schoolchildren with backpacks at the counter of a corner grocery (tạp hóa), watching the shopkeeper grandpa stack trays of eggs, with tins and rice sacks around them' },
  explore: {
    setup: 'Grandpa Tư packs eggs at his corner grocery (tạp hóa) in Minh\'s alley in Hà Nội, and Minh drops by after school to help him count. There are <b>25</b> trays, each with <b>4</b> rows of <b>17</b> eggs. How many eggs are there?',
    img: { src: 'img/p3/t06-explore.webp', alt: 'A smiling shopkeeper grandpa lifting a tray of eggs from a stack of egg trays as Minh points at the rows of eggs' },
    steps: [
      { who: 'weiming', mood: 'think', text: '25 × 4 × 17… 25 × 4 first? Or 4 × 17?' },
      { who: 'leo', mood: 'teach', text: 'Look for friends! <b>25 × 4 = 100</b>. So 25 × 4 × 17 = 100 × 17 = <b>1700</b> eggs. Easy!' },
      { who: 'chloe', mood: 'think', text: 'What about 25 × 28? There\'s no 4.' },
      { who: 'leo', mood: 'think', text: 'Make one! <b>28 = 4 × 7</b>. So 25 × 28 = 25 × 4 × 7 = 100 × 7 = <b>700</b>.' },
      { who: 'aisyah', text: 'And dividing in steps: 360 ÷ 15… 15 = 3 × 5, so 360 ÷ 3 = 120, then 120 ÷ 5 = <b>24</b>.' },
    ],
  },
  keys: [
    { title: 'Multiplying friends', text: '2 × 5 = 10, 4 × 25 = 100, 8 × 125 = 1000. Group these first.' },
    { title: 'Order doesn\'t matter', text: 'In a chain of × only, you can multiply in any order: 25 × 17 × 4 = 25 × 4 × 17.' },
    { title: 'Split to make a friend', text: '25 × 28 = 25 × 4 × 7. 125 × 16 = 125 × 8 × 2.' },
    { title: 'Divide in steps', text: 'Dividing by 15 is the same as dividing by 3, then by 5. 400 ÷ 25 = 400 ÷ 100 × 4 = 16.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the friends, then calculate.<br>25 × 17 × 4',
      template: '{0}', blanks: [{ answer: 1700 }],
      hint: '25 × 4 = 100.',
      solution: ['25 × 4 × 17 = 100 × 17 = <b>1700</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Calculate cleverly.<br>5 × 39 × 2',
      template: '{0}', blanks: [{ answer: 390 }],
      hint: '5 × 2 = 10.',
      solution: ['5 × 2 × 39 = 10 × 39 = <b>390</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Calculate cleverly.<br>125 × 3 × 8',
      template: '{0}', blanks: [{ answer: 3000 }],
      hint: '125 × 8 = 1000.',
      solution: ['125 × 8 × 3 = 1000 × 3 = <b>3000</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Split a number to make a friend.<br>25 × 36',
      template: '{0}', blanks: [{ answer: 900 }],
      hint: '36 = 4 × 9.',
      solution: ['25 × 4 × 9 = 100 × 9 = <b>900</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Split a number to make a friend.<br>125 × 24',
      template: '{0}', blanks: [{ answer: 3000 }],
      hint: '24 = 8 × 3.',
      solution: ['125 × 8 × 3 = 1000 × 3 = <b>3000</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Divide in steps.<br>420 ÷ 14',
      template: '{0}', blanks: [{ answer: 30 }],
      hint: '14 = 2 × 7. Divide by 2, then by 7.',
      solution: ['420 ÷ 2 = 210, then 210 ÷ 7 = <b>30</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A school in Pleiku orders <b>25</b> boxes of pencils for the new school year. Each box has <b>16</b> packets, and each packet has <b>5</b> pencils. How many pencils are there?',
      template: '{0} pencils', blanks: [{ answer: 2000 }],
      hint: '16 = 4 × 4. Pair 25 with a 4, and 5 with … ?',
      solution: ['25 × 16 × 5 = 25 × 4 × 4 × 5 = (25 × 4) × (4 × 5) = 100 × 20 = <b>2000</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Calculate cleverly.<br>48 × 5 ÷ 8',
      template: '{0}', blanks: [{ answer: 30 }],
      hint: 'Do the ÷ 8 first: 48 ÷ 8 = 6. (In a chain of × and ÷, each number keeps its sign when it moves.)',
      solution: ['48 ÷ 8 × 5 = 6 × 5 = <b>30</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Calculate cleverly.<br>125 × 25 × 32',
      template: '{0}', blanks: [{ answer: 100000 }],
      hint: '32 = 8 × 4.',
      solution: ['125 × 25 × 8 × 4 = (125 × 8) × (25 × 4) = 1000 × 100 = <b>100 000</b>'] },
  ],
  adult: '<b>Programme link:</b> within the GDPT 2018 Grade 3 programme (multiplication and division, numbers to 100 000); grouping to make friendly products is enrichment, and multiplying by 25 or 125 goes beyond the Grade 3 times tables. These "friendly products" use the commutative and associative properties of multiplication and are a classic mental-maths extension.<br><b>Common mistakes:</b> moving a ÷ number as if it were ×; in 48 × 5 ÷ 8, dividing 5 by 8.<br><b>Tip:</b> learn the "big three" by heart: 2 × 5, 4 × 25, 8 × 125.',
};

// ---------- t07 · Pick a base number ----------
const t07 = {
  id: 'p3t07',
  title: 'Pick a Base Number',
  intro: 'When numbers are all <b>close to one round number</b>, pick that number as a <b>base</b>. Add up the base many times, then fix the small differences above and below it.',
  skills: ['Choose a base', 'Ups and downs', 'Finding an average'],
  art: skipBanner,
  img: { src: 'img/p3/t07-banner.webp', alt: 'Children skip rope in the courtyard of an apartment block in Hà Nội: a boy in a red T-shirt jumps while friends turn the rope and cheer.' },
  explore: {
    setup: 'Khang practises skipping rope every day for a week, ready for the Phù Đổng sports festival. His counts are <b>152, 148, 151, 149, 153, 147</b> and <b>150</b>. He writes down every count honestly, even on the days he did fewer. How many skips is that altogether?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'Seven three-digit numbers. That\'s a lot of carrying!' },
      { who: 'leo', mood: 'teach', text: 'They are all <b>close to 150</b>. Use 150 as the base. 7 days × 150 = 1050.' },
      { who: 'aisyah', text: 'Now the differences: +2, −2, +1, −1, +3, −3, 0. They add up to <b>0</b>!' },
      { who: 'leo', mood: 'think', text: 'So the total is just <b>1050</b>. And the average each day is 1050 ÷ 7 = <b>150</b>.' },
      { who: 'chloe', mood: 'happy', text: 'With a base number, the hard sum becomes "base × how many, plus the ups and downs".' },
    ],
  },
  keys: [
    { title: 'Choose a base', text: 'Pick a round number in the middle of all the numbers: 150, 200, 1000…' },
    { title: 'Count the base', text: 'Base × (how many numbers).' },
    { title: 'Fix the ups and downs', text: 'Add how much each number is above the base; take away how much it is below.' },
    { title: 'Average', text: 'The average is the base plus (ups minus downs) ÷ how many numbers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Use 40 as the base.<br>41 + 38 + 39 + 44 + 37 + 42',
      template: '{0}', blanks: [{ answer: 241 }],
      hint: '6 × 40 = 240. Differences: +1, −2, −1, +4, −3, +2.',
      solution: ['6 × 40 = 240', 'Differences: 1 − 2 − 1 + 4 − 3 + 2 = 1', '240 + 1 = <b>241</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Use 100 as the base.<br>96 + 97 + 98 + 99 + 101 + 102 + 103 + 104',
      template: '{0}', blanks: [{ answer: 800 }],
      hint: 'The ups and downs cancel out in pairs.',
      solution: ['8 × 100 = 800', 'Differences: −4 −3 −2 −1 +1 +2 +3 +4 = 0', 'Total: <b>800</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Use 50 as the base.<br>53 + 47 + 46 + 52 + 49 + 51',
      template: '{0}', blanks: [{ answer: 298 }],
      hint: '6 × 50 = 300.',
      solution: ['6 × 50 = 300', 'Differences: 3 − 3 − 4 + 2 − 1 + 1 = −2', '300 − 2 = <b>298</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Calculate cleverly.<br>396 + 409 + 399 + 407',
      template: '{0}', blanks: [{ answer: 1611 }],
      hint: 'Use 400 as the base.',
      solution: ['4 × 400 = 1600', 'Differences: −4 + 9 − 1 + 7 = 11', '1600 + 11 = <b>1611</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At a fruit stall in Cần Thơ, the masses of five durians are <b>1980 g, 2015 g, 1995 g, 2020 g</b> and <b>1990 g</b>. What is their total mass?',
      template: '{0} g', blanks: [{ answer: 10000 }],
      hint: 'Use 2000 g as the base.',
      solution: ['5 × 2000 = 10 000', 'Differences: −20 + 15 − 5 + 20 − 10 = 0', 'Total: <b>10 000 g</b> (that\'s 10 kg)'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In a mental-maths quiz, the five teams of Class 3A score <b>92, 88, 91, 89</b> and <b>95</b> points. What is the average score?',
      template: '{0}', blanks: [{ answer: 91 }],
      hint: 'Use 90 as the base. Average = base + (ups and downs) ÷ 5.',
      solution: ['Differences from 90: +2 −2 +1 −1 +5 = +5', 'Average: 90 + 5 ÷ 5 = <b>91</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Fill in: 148 + 149 + 150 + 152 + 153 = 150 × 5 + ▢',
      template: '{0}', blanks: [{ answer: 2 }],
      hint: 'Add the differences from 150.',
      solution: ['Differences: −2 −1 + 0 + 2 + 3 = 2', 'So ▢ = <b>2</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Calculate cleverly.<br>314 − 298 + 305',
      template: '{0}', blanks: [{ answer: 321 }],
      hint: '298 is 300 − 2. Taking away 298 is taking away 300 and adding 2 back.',
      solution: ['314 − 300 + 2 + 305 = 14 + 2 + 305 = <b>321</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Calculate cleverly.<br>507 − 495 + 506 + 489 + 505',
      template: '{0}', blanks: [{ answer: 1512 }],
      hint: 'Use 500 as the base. There are 4 plus-numbers and 1 minus-number, so the bases give 4 × 500 − 500.',
      solution: ['Bases: 500 − 500 + 500 + 500 + 500 = 1500', 'Differences: +7 − (−5) + 6 − 11 + 5 = 7 + 5 + 6 − 11 + 5 = 12', 'Total: <b>1512</b>'] },
  ],
  adult: '<b>Programme link:</b> within the GDPT 2018 Grade 3 programme (addition within 100 000); the average (trung bình cộng) is taught in <b>Grade 4</b>, so question f is a gentle preview (enrichment). Choosing a base number is a powerful estimation and mental-maths habit.<br><b>Common mistakes:</b> forgetting to count how many numbers there are; adding a "below" difference instead of taking it away; in question i, forgetting that −495 is 5 below 500, so it <i>adds</i> 5.<br><b>Tip:</b> write the ups and downs under each number before adding them.',
};

// ---------- S2 · The Sudoku corner ----------
const S2 = {
  id: 'p3S2',
  title: 'The Sudoku Corner',
  intro: 'In a <b>Sudoku</b>, each row, each column and each box must contain every number exactly once. There\'s no adding or taking away, just careful reasoning. Nghé shows the class two clever tricks.',
  skills: ['Only one gap left', 'Rule out a row, column or box', 'Careful reasoning'],
  img: { src: 'img/p3/s2-banner.webp', alt: 'Pupils in a school library filling in grid puzzles with pencils, with a large blank grid poster on the wall' },
  explore: {
    setup: 'In the library, Minh finds a 4 × 4 Sudoku in the class newsletter: every row, every column and each 2 × 2 box must have the numbers <b>1, 2, 3</b> and <b>4</b> exactly once. Where should he start?',
    art: () => sudoku(['1..3', '.2..', '43..', '...4'], { mark: [{ r: 0, c: 1, label: 'A' }, { r: 1, c: 3, label: 'B' }], label: 'A 4 by 4 Sudoku. Row 1: 1, A, blank, 3. Row 2: blank, 2, blank, B. Row 3: 4, 3, blank, blank. Row 4: blank, blank, blank, 4' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'There are so many gaps. Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Trick 1: <b>rule things out</b>. Look at cell A. Its row has 1 and 3. Its column has 2 and 3. So A can\'t be 1, 2 or 3: <b>A = 4</b>.' },
      { who: 'aisyah', text: 'Cell B: its row has 2. Its column has 3 and 4. So B can\'t be 2, 3 or 4: <b>B = 1</b>.' },
      { who: 'leo', mood: 'think', text: 'Trick 2: <b>only one gap left</b>. Once a row, column or box has three numbers, the last gap must be the missing number.' },
      { who: 'chloe', mood: 'happy', text: 'Now row 1 is 1, 4, ▢, 3, so the gap is <b>2</b>. Each answer gives new clues for the next one!' },
    ],
  },
  keys: [
    { title: 'The rules', text: 'Every row, every column and every box has each number exactly once.' },
    { title: 'Only one gap', text: 'If a row, column or box has only one empty cell, write the missing number.' },
    { title: 'Rule out', text: 'For a cell, cross off the numbers already in its row, column and box. If only one is left, that\'s the answer.' },
    { title: 'Keep checking', text: 'Every number you write is a new clue. Go back and look again.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Use 1, 2, 3 and 4. Find the numbers in cells A and B.',
      art: sudoku(['12.4', '34..', '2..1', '41.3'], { mark: [{ r: 0, c: 2, label: 'A' }, { r: 3, c: 2, label: 'B' }] }),
      template: 'A = {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 3, label: 'A' }, { answer: 2, label: 'B' }],
      hint: 'Each of these rows has only one gap.',
      solution: ['Row 1 has 1, 2, 4, so <b>A = 3</b>.', 'Row 4 has 4, 1, 3, so <b>B = 2</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Use 1, 2, 3 and 4. Find cells A and B.',
      art: sudoku(['..1.', '3.24', '....', '1.3.'], { mark: [{ r: 1, c: 1, label: 'A' }, { r: 3, c: 3, label: 'B' }] }),
      template: 'A = {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 1, label: 'A' }, { answer: 2, label: 'B' }],
      hint: 'A\'s row has only one gap. For B, cross off the numbers in its row and its column.',
      solution: ['Row 2 has 3, 2, 4, so <b>A = 1</b>.', 'B\'s row has 1 and 3. Its column has 4. So <b>B = 2</b>.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Look back at the Sudoku in Let\'s Explore (rows: 1 ▢ ▢ 3 / ▢ 2 ▢ ▢ / 4 3 ▢ ▢ / ▢ ▢ ▢ 4). Which number goes in the <b>first cell of row 2</b>?',
      art: sudoku(['1..3', '.2..', '43..', '...4'], { mark: [{ r: 1, c: 0, label: '?' }] }),
      options: ['1', '2', '3', '4'], answer: [2],
      hint: 'Cross off what is in its row, its column and its box.',
      solution: ['Its row has 2. Its column has 1 and 4. Its box has 1 and 2.', 'Only <b>3</b> is left.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Solve the whole Sudoku (1 to 4). Type the <b>bottom row</b> from left to right.',
      art: sudoku(['1..4', '.4..', '...3', '.14.']),
      template: '{0}', blanks: [{ answer: '3142', kind: 'text', label: 'bottom row' }],
      hint: 'Start with the top-left box: it already has 1 and 4.',
      solution: ['Solved grid: 1 3 2 4 / 2 4 3 1 / 4 2 1 3 / 3 1 4 2', 'Bottom row: <b>3142</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Solve the Sudoku (1 to 4). Type the <b>top row</b> from left to right.',
      art: sudoku(['..2.', '32..', '.31.', '.4..']),
      template: '{0}', blanks: [{ answer: '4123', kind: 'text', label: 'top row' }],
      hint: 'Row 2 has 3 and 2 already. Look at columns 3 and 4 to place 1 and 4.',
      solution: ['Solved grid: 4 1 2 3 / 3 2 4 1 / 2 3 1 4 / 1 4 3 2', 'Top row: <b>4123</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A <b>3 × 3</b> grid uses 1, 2 and 3, with each number once in every row and every column (no boxes). The top row is <b>1 2 3</b>. In how many different ways can the grid be finished?',
      template: '{0} ways', blanks: [{ answer: 2 }],
      hint: 'Try putting 2 below the 1, then try 3 below the 1.',
      solution: ['If 2 is under the 1: row 2 is 2 3 1, row 3 is 3 1 2.', 'If 3 is under the 1: row 2 is 3 1 2, row 3 is 2 3 1.', 'So there are <b>2</b> ways.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A <b>6 × 6</b> Sudoku uses 1 to 6. Each row, column and 2 × 3 box has each number once. Find cells A and B.',
      art: sudoku(['..216.', '.3..5.', '.134..', '6..3..', '2..631', '......'], { box: [2, 3], s: 40, mark: [{ r: 2, c: 0, label: 'A' }, { r: 2, c: 4, label: 'B' }] }),
      template: 'A = {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 5, label: 'A' }, { answer: 2, label: 'B' }],
      hint: 'For each cell, cross off the numbers in its row, its column and its box.',
      solution: ['A: its row has 1, 3, 4; its column has 6 and 2. Only <b>5</b> is left.', 'B: its row has 1, 3, 4; its column has 6, 5 and 3. Only <b>2</b> is left.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Solve this <b>6 × 6</b> Sudoku (1 to 6, 2 × 3 boxes). Type the <b>third row</b> from left to right.',
      art: sudoku(['..61..', '45.2..', '1..53.', '.3.41.', '.....1', '...32.'], { box: [2, 3], s: 40 }),
      template: '{0}', blanks: [{ answer: '164532', kind: 'text', label: 'third row' }],
      hint: 'Start with row 2, which is missing only 1, 3 and 6, and look at the boxes.',
      solution: ['Solved grid: 326145 / 451263 / 164532 / 532416 / 243651 / 615324', 'Third row: <b>164532</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Solve this <b>6 × 6</b> Sudoku (1 to 6, 2 × 3 boxes). Type the <b>bottom row</b> from left to right.',
      art: sudoku(['.1....', '...6.3', '.5..64', '.....2', '.21.36', '.35.2.'], { box: [2, 3], s: 40 }),
      template: '{0}', blanks: [{ answer: '635421', kind: 'text', label: 'bottom row' }],
      hint: 'Row 5 is missing 4 and 5. Column 5 already has a 6 and a 3…',
      solution: ['Solved grid: 316245 / 542613 / 253164 / 164352 / 421536 / 635421', 'Bottom row: <b>635421</b>'] },
  ],
  adult: '<b>Programme link:</b> enrichment: Sudoku is not in the GDPT 2018 content, but it trains <b>mathematical thinking and reasoning</b> (tư duy và lập luận toán học), one of the competences the programme aims to build. No arithmetic is needed, so every pupil can join in.<br><b>Where the idea comes from:</b> the puzzle grew from the "Latin squares" studied by the Swiss mathematician Leonhard Euler in the 1700s (his famous "36 officers" problem). The modern Sudoku was published in 1979 and named in Japan in the 1980s.<br><b>Common mistakes:</b> guessing instead of ruling out; forgetting to check the box as well as the row and column.<br><b>Tip:</b> solve one together and say each reason out loud: "this can\'t be 3 because there\'s a 3 in this column".',
};

export default { p3t05: t05, p3t06: t06, p3t07: t07, p3S2: S2 };
