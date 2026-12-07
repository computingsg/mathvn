// P1 Unit 6 · Logical Thinking — original content, Vietnamese context.
// Topics: number patterns; shape patterns (repeating and growing); missing digits in + and −.
import { svg, T, INK } from './draw.js';
import { column } from '../p2/unit6.js';

// a row of tokens: 'c' circle, 's' square, 't' triangle, 'h' heart, '?' dashed box; optional colours per token
const TOK = {
  c: (x, y, f) => `<circle cx="${x}" cy="${y}" r="13" fill="${f || '#3dbb6b'}" stroke="${INK}" stroke-width="1.8"/>`,
  s: (x, y, f) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="${f || '#4aa8ff'}" stroke="${INK}" stroke-width="1.8"/>`,
  t: (x, y, f) => `<polygon points="${x},${y - 14} ${x + 14},${y + 11} ${x - 14},${y + 11}" fill="${f || '#f2a516'}" stroke="${INK}" stroke-width="1.8"/>`,
  h: (x, y, f) => `<path d="M${x} ${y + 12} C${x - 18} ${y - 2} ${x - 10} ${y - 16} ${x} ${y - 6} C${x + 10} ${y - 16} ${x + 18} ${y - 2} ${x} ${y + 12} z" fill="${f || '#ff6b5b'}" stroke="${INK}" stroke-width="1.6"/>`,
  '?': (x, y) => `<rect x="${x - 14}" y="${y - 14}" width="28" height="28" rx="5" fill="#fff4d1" stroke="#ff6b5b" stroke-width="1.8" stroke-dasharray="4 3"/>` + T(x, y + 6, '?', { size: 16, fill: '#ff6b5b' }),
};
export function tokens(seq, { label = '', colors = [] } = {}) {
  const W = seq.length * 36 + 12;
  let g = '';
  [...seq].forEach((k, i) => { g += TOK[k](24 + i * 36, 26, colors[i]); });
  return svg(`0 0 ${W} 52`, g, label || 'a pattern of shapes', `style="max-width:${Math.min(W * 1.1, 440)}px"`);
}
// matchstick squares in a row: k squares
function matchSquares(ks, { label = '' } = {}) {
  let g = '', x = 10;
  ks.forEach(k => {
    const s = 22;
    for (let i = 0; i < k; i++) {
      const xx = x + i * s;
      g += `<line x1="${xx}" y1="14" x2="${xx + s}" y2="14" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/><line x1="${xx}" y1="${14 + s}" x2="${xx + s}" y2="${14 + s}" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/>`;
      g += `<line x1="${xx + s}" y1="14" x2="${xx + s}" y2="${14 + s}" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/>`;
    }
    g += `<line x1="${x}" y1="14" x2="${x}" y2="${14 + s}" stroke="#c98b4a" stroke-width="3.5" stroke-linecap="round"/>`;
    x += k * s + 30;
  });
  return svg(`0 0 ${x} 50`, g, label || 'matchstick squares', `style="max-width:${Math.min(x * 1.3, 420)}px"`);
}
// triangle numbers of dots: rows 1..n for each n in ns
function dotTriangles(ns, { label = '' } = {}) {
  let g = '', x = 10;
  ns.forEach(n => {
    for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) g += `<circle cx="${x + (n - 1 - r) * 7 + c * 14 + 7}" cy="${12 + r * 13}" r="5" fill="#ff6b5b" stroke="${INK}" stroke-width="1"/>`;
    x += n * 14 + 20;
  });
  const H = Math.max(...ns) * 13 + 12;
  return svg(`0 0 ${x} ${H}`, g, label || 'triangles of dots', `style="max-width:${Math.min(x * 1.3, 380)}px"`);
}

// a row of narrow tube houses (nhà ống) with door numbers; the last door is a '?'
function tubeHouses(nums) {
  const cols = ['#ffd27a', '#8fd3c8', '#ffb3a7', '#b9c8ff', '#c8e6a0', '#fff4d1'];
  let g = `<rect width="360" height="220" rx="18" fill="#e6f4ff"/><rect x="0" y="196" width="360" height="24" fill="#cfd8e6"/>`;
  nums.forEach((n, i) => {
    const x = 14 + i * 56, top = 40 + (i % 2) * 14;
    g += `<rect x="${x}" y="${top}" width="52" height="${196 - top}" fill="${cols[i % 6]}" stroke="${INK}" stroke-width="2"/>`;
    g += `<rect x="${x + 10}" y="${top + 14}" width="32" height="22" rx="3" fill="#fff" stroke="${INK}" stroke-width="1.6"/><rect x="${x + 14}" y="148" width="24" height="48" fill="#c98b4a" stroke="${INK}" stroke-width="1.8"/>`;
    g += `<rect x="${x + 12}" y="118" width="28" height="22" rx="4" fill="${n === '?' ? '#fff4d1' : '#fff'}" stroke="${n === '?' ? '#ff6b5b' : INK}" stroke-width="1.6"/>` + T(x + 26, 135, n, { size: 15, fill: n === '?' ? '#ff6b5b' : INK, font: 'Baloo 2, sans-serif' });
  });
  return svg('0 0 360 220', g, 'A row of narrow tube houses with door numbers 1, 4, 7, 10, 13 and a missing number on the last door');
}

// ---------- t16 · Number patterns ----------
const t16 = {
  id: 'p1t16',
  title: 'Number Patterns',
  intro: 'In a number pattern, look at how each number <b>changes</b> to the next one. Does it go up by the same amount each time? Down? Does the jump get bigger? Write the jumps between the numbers, and the rule will pop out.',
  skills: ['Find the jump', 'Jumps that grow', 'Two patterns mixed together'],
  art: () => tubeHouses([1, 4, 7, 10, 13, '?']),
  img: { src: 'img/p1/t16-banner.webp', alt: 'A sunny street of colourful tube houses (nhà ống) with flowery balconies, motorbikes and a street-food cart.' },
  explore: {
    img: { src: 'img/p1/t16-explore.webp', alt: 'Y Đăm and Mỷ walk along a street of tube houses in Buôn Ma Thuột, past pots of plants on the red earth.' },
    setup: 'Y Đăm walks along a street of tube houses (nhà ống) in Buôn Ma Thuột. The door numbers on his side go <b>1, 4, 7, 10, …</b> What is the number on the <b>next</b> door?',
    art: () => svg('0 0 330 70', [1, 4, 7, 10].map((n, i) => `<rect x="${10 + i * 64}" y="12" width="48" height="40" rx="6" fill="#fff" stroke="${INK}" stroke-width="2"/>` + T(34 + i * 64, 40, n, { size: 20, font: 'Baloo 2, sans-serif' })).join('') + `<rect x="266" y="12" width="48" height="40" rx="6" fill="#fff4d1" stroke="#ff6b5b" stroke-width="2" stroke-dasharray="5 4"/>` + T(290, 40, '?', { size: 20, fill: '#ff6b5b' }), 'Door numbers 1, 4, 7, 10 and a missing next number', 'style="max-width:340px"'),
    steps: [
      { who: 'arjun', mood: 'think', text: '1, 4, 7, 10… they skip some numbers.' },
      { who: 'leo', mood: 'teach', text: 'Find the <b>jump</b> between neighbours: 1 to 4 is +3. 4 to 7 is +3. 7 to 10 is +3.' },
      { who: 'chloe', text: 'The jump is always <b>+3</b>. So the next door is 10 + 3 = <b>13</b>.' },
      { who: 'leo', mood: 'teach', text: 'Then 16, 19, 22… Once you know the rule, you can keep going for ever.' },
      { who: 'arjun', mood: 'happy', text: 'I\'ll check on the way home!' },
    ],
  },
  keys: [
    { title: 'Write the jumps', text: 'Write +3, +3, +3 (or −2, −2 …) between the numbers.' },
    { title: 'Same jump', text: 'If the jump stays the same, keep adding it.' },
    { title: 'Growing jump', text: 'Jumps can grow: +1, +2, +3, +4 …' },
    { title: 'Mixed patterns', text: 'Sometimes two patterns take turns: 1, 10, 2, 20, 3, 30 …' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What comes next? <b>5, 10, 15, 20, ?</b>', template: '{0}', blanks: [{ answer: 25 }],
      hint: 'Count in fives.', solution: ['The jump is +5.', '20 + 5 = <b>25</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What comes next? <b>30, 27, 24, 21, ?</b>', template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Is it going up or down? By how much?', solution: ['The jump is −3.', '21 − 3 = <b>18</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Fill in the missing number: <b>2, 4, 6, 8, ?, 12</b>', template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Count in twos.', solution: ['The jump is +2: 8 + 2 = <b>10</b>, and 10 + 2 = 12 ✓.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 2, 4, 7, 11, ?</b>', template: '{0}', blanks: [{ answer: 16 }],
      hint: 'Write the jumps: +1, +2, +3, …', solution: ['The jumps are +1, +2, +3, +4, so the next jump is +5.', '11 + 5 = <b>16</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'What are the next two numbers? <b>1, 10, 2, 20, 3, 30, ?, ?</b>', template: '{0}, {1}', blanks: [{ answer: 4 }, { answer: 40 }],
      hint: 'Look at every other number.', solution: ['One pattern goes 1, 2, 3 …; the other goes 10, 20, 30 ….', 'Next: <b>4</b>, then <b>40</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 2, 4, 8, ?</b>', template: '{0}', blanks: [{ answer: 16 }],
      hint: 'Each number is double the one before.', solution: ['1 + 1 = 2, 2 + 2 = 4, 4 + 4 = 8.', '8 + 8 = <b>16</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'What comes next? <b>3, 4, 6, 9, 13, ?</b>', template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Write the jumps.', solution: ['Jumps: +1, +2, +3, +4. Next jump: +5.', '13 + 5 = <b>18</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Each number is the <b>sum of the two before it</b>. What comes next? <b>1, 1, 2, 3, 5, 8, ?</b>', template: '{0}', blanks: [{ answer: 13 }],
      hint: '5 + 8.', solution: ['1 + 1 = 2, 1 + 2 = 3, 2 + 3 = 5, 3 + 5 = 8.', '5 + 8 = <b>13</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'What are the next two numbers? <b>2, 5, 3, 6, 4, 7, ?, ?</b>', template: '{0}, {1}', blanks: [{ answer: 5 }, { answer: 8 }],
      hint: 'Jumps: +3, −2, +3, −2 …', solution: ['The jumps take turns: +3, −2, +3, −2, +3.', '7 − 2 = <b>5</b>, then 5 + 3 = <b>8</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Builds on the GDPT 2018 Grade 1 programme (numbers to 100: counting, reading, comparing and ordering; counting on and back). Patterns with a fixed jump of 1, 2, 5 or 10 fit Grade 1; growing jumps, doubling and mixed patterns are enrichment (dãy số, quy luật in Vietnamese enrichment books).<br><b>Common mistakes:</b> looking only at the last two numbers; missing that two patterns take turns.<br><b>Tip:</b> always write the jumps under the numbers; spot patterns on house numbers in your alley (ngõ, hẻm), lift buttons and bus stops.',
};

// ---------- t17 · Shape patterns ----------
const t17 = {
  id: 'p1t17',
  title: 'Shape Patterns',
  intro: 'A <b>repeating</b> pattern has a part that repeats again and again, like ○ △ ○ △. Find the part that repeats, and you can say what comes at <b>any</b> place. A <b>growing</b> pattern gets bigger each step; count how much is added each time.',
  skills: ['Find the repeating part', 'What is in the 10th place?', 'Growing patterns'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="18" fill="#fff4d1"/><path d="M20 70 Q180 150 340 70" fill="none" stroke="${INK}" stroke-width="2"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => { const x = 30 + i * 30, y = 70 + 80 * (1 - ((x - 180) / 160) ** 2) / 2; return `<circle cx="${x}" cy="${y.toFixed(1)}" r="11" fill="${i % 3 === 0 ? '#ff6b5b' : '#4aa8ff'}" stroke="${INK}" stroke-width="1.8"/>`; }).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map(i => TOK['ctsh'[i % 4]](54 + i * 36, 178)).join(''), 'A string of red and blue beads in a repeating pattern, above a row of shapes: circle, triangle, square, heart, again and again'),
  img: { src: 'img/p1/t17-banner.webp', alt: 'On a house porch in Hà Giang, a H\'Mông grandmother shows embroidery with repeating patterns while children thread beads into patterns.' },
  explore: {
    setup: 'Mỷ makes a bead bracelet to wear at the Bắc Hà market fair, with colours like the H\'Mông patterns her grandmother sews: red, blue, blue, red, blue, blue, … What colour is the <b>10th</b> bead?',
    img: { src: 'img/p1/t17-explore.webp', alt: 'At home in Hà Giang, Mỷ threads red and blue beads onto a string at a table, with bowls of beads beside her.' },
    art: () => tokens('ccccccccc?', { colors: ['#ff6b5b', '#4aa8ff', '#4aa8ff', '#ff6b5b', '#4aa8ff', '#4aa8ff', '#ff6b5b', '#4aa8ff', '#4aa8ff'], label: 'Beads: red, blue, blue, red, blue, blue, red, blue, blue, then a missing 10th bead' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I could keep drawing beads until I get to 10…' },
      { who: 'leo', mood: 'teach', text: 'Find the part that <b>repeats</b>: red, blue, blue. It has <b>3</b> beads.' },
      { who: 'aisyah', text: 'So beads 1 to 3 are one group, 4 to 6 the next, 7 to 9 the next. Each group starts with red.' },
      { who: 'leo', mood: 'teach', text: 'Bead 10 starts the <b>4th group</b>, so it is <b>red</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Groups of 3 make it easy. Red starts every group!' },
    ],
  },
  keys: [
    { title: 'Find the unit', text: 'Find the shortest part that repeats, like red-blue-blue.' },
    { title: 'Count in groups', text: 'Split the places into groups the size of the unit.' },
    { title: 'Place in the group', text: 'The 1st place of each group is always the same shape.' },
    { title: 'Growing', text: 'For growing patterns, find what is added each step.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'What comes next?', art: tokens('ctctc?'), options: ['circle', 'triangle', 'square'], answer: 1,
      hint: 'Circle, triangle, circle, triangle …', solution: ['The pattern is circle, triangle, again and again.', 'Next is a <b>triangle</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'What comes next?', art: tokens('ccsccsc?'), options: ['circle', 'square', 'triangle'], answer: 0,
      hint: 'The repeating part is circle, circle, square.', solution: ['Circle, circle, square repeats. After one circle comes another circle.', 'Next is a <b>circle</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'What comes next?', art: tokens('shtshts?'), options: ['square', 'heart', 'triangle'], answer: 1,
      hint: 'Square, heart, triangle, then again.', solution: ['The unit is square, heart, triangle.', 'After the square comes the <b>heart</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Minh makes squares from matchsticks in a row. 1 square uses 4 sticks, 2 squares use 7, 3 squares use 10. How many sticks for <b>4</b> squares?',
      art: matchSquares([1, 2, 3], { label: 'Matchstick squares in a row: 1 square, 2 squares, 3 squares' }),
      template: '{0} sticks', blanks: [{ answer: 13 }], hint: 'Each new square adds 3 sticks.', solution: ['4, 7, 10 … each step adds 3.', '10 + 3 = <b>13</b> sticks.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Dots make triangles: 1, 3, 6, … How many dots in the <b>next</b> triangle?',
      art: dotTriangles([1, 2, 3], { label: 'Triangles of dots: 1 dot, 3 dots, 6 dots' }),
      template: '{0} dots', blanks: [{ answer: 10 }], hint: 'Each new triangle adds a longer row.', solution: ['1, 1 + 2 = 3, 3 + 3 = 6. Next we add a row of 4.', '6 + 4 = <b>10</b> dots.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'For a lantern night in Hội An, Lâm Gia Hào hangs a row of lanterns along his balcony. They go green, green, red, green, green, red, … How many <b>red</b> lanterns are there in the first <b>12</b> lanterns?',
      template: '{0} red lanterns', blanks: [{ answer: 4 }], hint: 'Each group of 3 has 1 red lantern.', solution: ['12 lanterns make 4 groups of 3.', 'Each group has 1 red lantern: <b>4</b> red lanterns.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'The letters go A, B, C, A, B, C, … What is the <b>20th</b> letter?', options: ['A', 'B', 'C'], answer: 1,
      hint: 'Groups of 3: the 18th letter ends the 6th group.', solution: ['3, 6, 9, 12, 15, 18 are all C.', 'The 19th is A and the 20th is <b>B</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mai builds a staircase pattern: step 1 uses 1 block, step 2 uses 3 blocks, step 3 uses 6 blocks, step 4 uses 10 blocks. How many blocks for <b>step 5</b>?',
      template: '{0} blocks', blanks: [{ answer: 15 }], hint: 'The jumps are +2, +3, +4, …', solution: ['1, 3, 6, 10: the jumps are +2, +3, +4. Next jump: +5.', '10 + 5 = <b>15</b> blocks.'] },
  ],
  adult: '<b>Syllabus link:</b> Links to the GDPT 2018 Grade 1 programme (geometry: recognising squares, circles, triangles and rectangles; counting). Continuing a repeating pattern of shapes and colours fits Grade 1 textbooks; finding what is in the 10th or 20th place and growing patterns are enrichment.<br><b>Common mistakes:</b> choosing a repeating unit that is too short (red-blue instead of red-blue-blue); counting the groups wrongly.<br><b>Tip:</b> thread beads (like the bracelets sold at the Bắc Hà market) or line up Lego in a pattern and ask "what will the 15th one be?" before checking.',
};

// ---------- t18 · Missing digits in + and − ----------
const t18 = {
  id: 'p1t18',
  title: 'Missing Digits in + and −',
  intro: 'Some digits in a column sum are hidden. Start with the <b>ones</b> column: what digit makes it work? Then do the <b>tens</b>. Watch out for <b>carrying</b> (when the ones make 10 or more) and <b>borrowing</b> (when you subtract a bigger ones digit). Always check by working out the whole sum.',
  skills: ['Ones column first', 'Carry and borrow', 'Check the whole sum'],
  img: { src: 'img/p1/t18-banner.webp', alt: 'Two children do their homework at a kitchen table set with sandwiches and cups of tea.' },
  explore: {
    setup: 'Mỷ spilled green pandan jam from her sandwich on her homework. She wipes it up and does not give up. Two digits are hidden: <b>3A + B4 = 59</b>. What are A and B?',
    img: { src: 'img/p1/t18-explore.webp', alt: 'Mỷ holds her face in dismay: a blob of green pandan jam has landed on her open homework book.' },
    art: () => column(['3A', 'B4', '59'], '+', { label: 'Column addition: 3 A plus B 4 equals 59' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Two hidden digits! Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>ones</b> column: A + 4 = 9. So A = <b>5</b>.' },
      { who: 'arjun', text: 'No carrying, because 9 is less than 10. Tens column: 3 + B = 5, so B = <b>2</b>.' },
      { who: 'leo', mood: 'teach', text: 'Check the whole sum: 35 + 24 = 59 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'Ones first, then tens, then check. Jam can\'t stop me!' },
    ],
  },
  keys: [
    { title: 'Ones first', text: 'Find the ones digit before the tens.' },
    { title: 'Carry', text: 'If the ones add to 10 or more, carry 1 to the tens.' },
    { title: 'Borrow', text: 'If you can\'t take away in the ones, borrow 1 ten.' },
    { title: 'Check', text: 'Put the digits back and work out the whole sum.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['2A', '13', '38'], '+', { label: '2 A plus 13 equals 38' }),
      template: 'A = {0}', blanks: [{ answer: 5 }], hint: 'Ones: A + 3 = 8.', solution: ['A + 3 = 8, so A = <b>5</b>.', 'Check: 25 + 13 = 38 ✓.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['4A', '12', '31'], '−', { label: '4 A minus 12 equals 31' }),
      template: 'A = {0}', blanks: [{ answer: 3 }], hint: 'Ones: A − 2 = 1.', solution: ['A − 2 = 1, so A = <b>3</b>.', 'Check: 43 − 12 = 31 ✓.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find A.', art: column(['A6', '21', '67'], '+', { label: 'A 6 plus 21 equals 67' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'Tens: A + 2 = 6.', solution: ['Ones: 6 + 1 = 7 ✓. Tens: A + 2 = 6, so A = <b>4</b>.', 'Check: 46 + 21 = 67 ✓.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find A and B. (Watch for carrying!)', art: column(['A7', '2B', '63'], '+', { label: 'A 7 plus 2 B equals 63' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 3 }, { answer: 6 }], hint: 'Ones: 7 + B ends in 3. That means 7 + B = 13.', solution: ['7 + B = 13, so B = 6, and 1 ten is carried.', 'Tens: A + 2 + 1 = 6, so A = 3. Check: 37 + 26 = 63 ✓.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find A and B. (Watch for borrowing!)', art: column(['8A', 'B4', '39'], '−', { label: '8 A minus B 4 equals 39' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 3 }, { answer: 4 }], hint: 'Ones: A − 4 ends in 9, so we must borrow: A + 10 − 4 = 9.', solution: ['A + 10 − 4 = 9, so A = 3. 1 ten was borrowed.', 'Tens: 8 − 1 − B = 3, so B = 4. Check: 83 − 44 = 39 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>AB</b> is a 2-digit number. <b>AB + AB = 54</b>. What is AB?', art: column(['AB', 'AB', '54'], '+', { label: 'A B plus A B equals 54' }),
      template: 'AB = {0}', blanks: [{ answer: 27 }], hint: 'A number plus itself is 54. Half of 54?', solution: ['Two equal numbers make 54, so each is half of 54.', 'Half of 54 is <b>27</b>. Check: 27 + 27 = 54 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The same digit A is used everywhere: <b>AA + A = 36</b>. Find A.', art: column(['AA', 'A', '36'], '+', { label: 'A A plus A equals 36' }),
      template: 'A = {0}', blanks: [{ answer: 3 }], hint: 'Ones: A + A ends in 6. Try A = 3 and A = 8.', solution: ['A = 3: 33 + 3 = 36 ✓. A = 8: 88 + 8 = 96 ✗.', 'So A = <b>3</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find A: <b>A5 + 5A = 99</b>.', art: column(['A5', '5A', '99'], '+', { label: 'A 5 plus 5 A equals 99' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'Ones: 5 + A = 9.', solution: ['Ones: 5 + A = 9, so A = 4. Tens: 4 + 5 = 9 ✓.', 'A = <b>4</b>: 45 + 54 = 99.'] },
  ],
  adult: '<b>Syllabus link:</b> Uses GDPT 2018 Grade 1 content (addition and subtraction within 100 <b>without</b> regrouping). The questions with carrying or borrowing use Grade 2 content (addition and subtraction with regrouping, có nhớ), and missing-digit puzzles are enrichment that deepen place value.<br><b>Common mistakes:</b> starting at the tens column; forgetting the carried or borrowed ten.<br><b>Tip:</b> after solving, cover a different digit and ask your child to make a new puzzle for you.',
};

export default { p1t16: t16, p1t17: t17, p1t18: t18 };
