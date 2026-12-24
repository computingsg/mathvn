// P3 Unit 7 · Draw a Diagram — original content, Vietnamese context.
// Topics: unknown shapes split into equal parts; sum/difference and times; age problems; repeating patterns; gaps and intervals.
import { svg, T, INK } from './draw.js';

const COLS = ['#ffd27a', '#9fd8ff', '#ffb3a8', '#b8e6c4', '#d9ccff'];

// Bar model. rows: [{ name, segs: [{ n, text, fill, dash }], right }]; braces: [{ row, from, to, text, top }] in units.
function bars(rows, { u = 22, braces = [], label = 'bar model', maxw = 440, nameW = 78 } = {}) {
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
const parts = (n, text = '', fill) => Array.from({ length: n }, () => ({ n: 1, text, fill }));

// a row of repeating beads; seq: colours list (one period); n beads; show: how many to draw
function beads(seq, n, { label = '', mark = null } = {}) {
  const r = 12, s = 28, W = n * s + 16 + (mark ? 26 : 0);
  let g = '';
  for (let i = 0; i < n; i++) {
    const x = 8 + i * s + s / 2;
    g += `<circle cx="${x}" cy="22" r="${r}" fill="${seq[i % seq.length]}" stroke="${INK}" stroke-width="2"/>`;
    if (i > 0 && i % seq.length === 0) g += `<line x1="${x - s / 2}" y1="4" x2="${x - s / 2}" y2="40" stroke="#ff6b5b" stroke-width="2" stroke-dasharray="4 3"/>`;
  }
  if (mark) g += T(W - 16, 27, '…', { size: 20 });
  return svg(`0 0 ${W} 46`, g, label, `style="max-width:${Math.min(W, 460)}px"`);
}
// trees along a road: n trees, gap label; ends: whether trees at both ends
function trees(n, { gap = '', label = '' } = {}) {
  const s = 52, W = (n - 1) * s + 48;
  let g = `<line x1="14" y1="58" x2="${W - 14}" y2="58" stroke="#8a95a8" stroke-width="3"/>`;
  for (let i = 0; i < n; i++) {
    const x = 24 + i * s;
    g += `<rect x="${x - 3}" y="40" width="6" height="18" fill="#8b5a2b"/><circle cx="${x}" cy="32" r="13" fill="#3dbb6b" stroke="${INK}" stroke-width="1.5"/>`;
    if (i < n - 1 && gap) g += T(x + s / 2, 78, gap, { size: 12, fill: '#4a5670' });
  }
  return svg(`0 0 ${W} 86`, g, label || `${n} trees in a row`, `style="max-width:${Math.min(W, 460)}px"`);
}

// ---------- t17 · Draw to solve tricky sums ----------
const t17 = {
  id: 'p3t17',
  title: 'Draw to Solve Tricky Sums',
  intro: 'What if a mystery number is multiplied <b>and</b> divided in the same sum, like □ × 5 − □ ÷ 3 = 42? Draw □ as a bar cut into <b>equal parts</b>, enough parts that every ÷ comes out exactly. Then turn each piece of the sum into "how many parts", and you can find one part.',
  skills: ['Cut □ into equal parts', 'Count parts for × and ÷', 'Find one part, then □'],
  img: { src: 'img/p3/t17-banner.webp', alt: 'Pupils in school uniform at a classroom noticeboard covered in colourful puzzle cards; a girl points at one while the others think' },
  explore: {
    setup: 'Mỷ finds a puzzle on the class noticeboard: <b>□ × 2 + □ ÷ 3 = 35</b>. What number is □?',
    art: () => bars([{ name: '□', segs: parts(3) }, { name: '□ × 2', segs: parts(6) }, { name: '□ ÷ 3', segs: parts(1) }], { braces: [{ row: 0, from: 0, to: 3, text: '3 parts' }], label: 'A bar for the mystery number cut into 3 equal parts; □ × 2 is 6 parts and □ ÷ 3 is 1 part' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I can\'t divide by 3 if I don\'t know the number…' },
      { who: 'leo', mood: 'teach', text: 'Draw □ as a bar cut into <b>3 equal parts</b>, because of the ÷ 3. Then □ ÷ 3 is just <b>1 part</b>.' },
      { who: 'aisyah', text: 'And □ × 2 is two whole bars: <b>6 parts</b>.' },
      { who: 'leo', mood: 'teach', text: 'So 6 parts + 1 part = <b>7 parts = 35</b>. One part is 35 ÷ 7 = 5.' },
      { who: 'chloe', mood: 'happy', text: '□ is 3 parts: 3 × 5 = <b>15</b>. Check: 15 × 2 + 15 ÷ 3 = 30 + 5 = 35 ✓' },
    ],
  },
  keys: [
    { title: 'Choose the parts', text: 'Cut □ into a number of parts that every divisor divides: for ÷ 2 and ÷ 3, use 6 parts.' },
    { title: 'Turn into parts', text: '□ × 4 is 4 bars of parts; □ ÷ 3 is that many parts ÷ 3.' },
    { title: 'Add and take away', text: 'Combine all the parts, then find one part.' },
    { title: 'Check', text: 'Put your answer back into the sum.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find □.<br>□ + □ ÷ 2 = 24',
      art: bars([{ name: '□', segs: parts(2) }, { name: '□ ÷ 2', segs: parts(1) }], { label: 'A bar for □ cut into 2 parts, and □ ÷ 2 as 1 part' }),
      template: '□ = {0}', blanks: [{ answer: 16 }],
      hint: 'Cut □ into 2 parts. How many parts altogether?', solution: ['□ = 2 parts, □ ÷ 2 = 1 part. Together: 3 parts = 24.', 'One part = 8, so □ = <b>16</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find □.<br>□ × 3 + □ ÷ 4 = 39',
      template: '□ = {0}', blanks: [{ answer: 12 }],
      hint: 'Cut □ into 4 parts.', solution: ['□ = 4 parts. □ × 3 = 12 parts, □ ÷ 4 = 1 part. 13 parts = 39.', 'One part = 3, so □ = 4 × 3 = <b>12</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find △.<br>△ × 2 − △ ÷ 5 = 36',
      template: '△ = {0}', blanks: [{ answer: 20 }],
      hint: 'Cut △ into 5 parts.', solution: ['△ = 5 parts. △ × 2 = 10 parts, take away 1 part: 9 parts = 36.', 'One part = 4, so △ = <b>20</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find ○.<br>○ ÷ 2 + ○ ÷ 3 = 30',
      art: bars([{ name: '○', segs: parts(6) }, { name: '○ ÷ 2', segs: parts(3) }, { name: '○ ÷ 3', segs: parts(2) }], { label: 'A bar for ○ cut into 6 parts; ○ ÷ 2 is 3 parts and ○ ÷ 3 is 2 parts' }),
      template: '○ = {0}', blanks: [{ answer: 36 }],
      hint: 'Both 2 and 3 must divide the number of parts.', solution: ['○ = 6 parts. ○ ÷ 2 = 3 parts, ○ ÷ 3 = 2 parts: 5 parts = 30.', 'One part = 6, so ○ = <b>36</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find □.<br>□ × 5 − □ ÷ 3 + □ ÷ 6 = 58',
      template: '□ = {0}', blanks: [{ answer: 12 }],
      hint: 'Cut □ into 6 parts.', solution: ['□ = 6 parts. □ × 5 = 30 parts, □ ÷ 3 = 2 parts, □ ÷ 6 = 1 part.', '30 − 2 + 1 = 29 parts = 58, so one part = 2.', '□ = 6 × 2 = <b>12</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Y Đăm thinks of a number. Half of it plus a quarter of it is <b>27</b>. What is the number?',
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Cut the number into 4 parts.', solution: ['Number = 4 parts. Half = 2 parts, quarter = 1 part: 3 parts = 27.', 'One part = 9, so the number is <b>36</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Find ☆.<br>☆ × 4 + ☆ ÷ 5 − ☆ ÷ 10 = 82',
      template: '☆ = {0}', blanks: [{ answer: 20 }],
      hint: 'Cut ☆ into 10 parts.', solution: ['☆ = 10 parts. ☆ × 4 = 40 parts, ☆ ÷ 5 = 2 parts, ☆ ÷ 10 = 1 part.', '40 + 2 − 1 = 41 parts = 82, so one part = 2.', '☆ = <b>20</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find ○.<br>○ × 4 + ○ ÷ 2 − ○ ÷ 3 − ○ ÷ 4 = 141',
      template: '○ = {0}', blanks: [{ answer: 36 }],
      hint: '2, 3 and 4 all divide 12. Cut ○ into 12 parts.', solution: ['○ = 12 parts. ○ × 4 = 48, ○ ÷ 2 = 6, ○ ÷ 3 = 4, ○ ÷ 4 = 3 parts.', '48 + 6 − 4 − 3 = 47 parts = 141, so one part = 3.', '○ = 12 × 3 = <b>36</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Auntie Hằng spends a third of her money on groceries at the tạp hóa (grocery shop) and a sixth of it on a gift. She spends <b>450,000 đồng</b> altogether. How much money did she have?',
      template: '{0} đồng', blanks: [{ answer: 900000 }],
      hint: 'Cut her money into 6 parts.', solution: ['Money = 6 parts. A third = 2 parts, a sixth = 1 part: 3 parts = 450,000 đồng.', 'One part = 150,000 đồng, so she had 6 × 150,000 = <b>900,000 đồng</b>.'] },
  ],
  adult: '<b>Programme link:</b> Enrichment: beyond the GDPT 2018 Grade 3 content. It uses Grade 3 multiplication and division, finding an unknown (tìm thành phần chưa biết) and the bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks), and builds towards fraction-of-a-quantity problems in Grades 4 and 5. A single unknown is cut into equal units so × and ÷ both turn into unit counts, a gentle start to algebra (equations with letters come in Grade 7).<br><b>Common mistakes:</b> choosing too few parts, so a ÷ does not come out whole; forgetting to multiply back to the whole bar at the end.<br><b>Tip:</b> always draw the □ bar first and label the parts.',
};

// ---------- t18 · Sum, difference and times ----------
const t18 = {
  id: 'p3t18',
  title: 'Sum, Difference and Times',
  intro: 'When one amount is a number of <b>times</b> another, draw the smaller amount as <b>1 unit</b> and the bigger one as that many units. If you know the <b>total</b>, divide by the number of units altogether. If you know the <b>difference</b>, divide by the difference in units.',
  skills: ['Smaller = 1 unit', 'Total ÷ units altogether', 'Difference ÷ units more'],
  img: { src: 'img/p3/t18-banner.webp', alt: 'Recycling day in a schoolyard: a woman holds up a hanging scale while children bring bags of cans and bundles of newspapers beside blue bins' },
  explore: {
    img: { src: 'img/p3/t18-explore.webp', alt: 'Beside a blue recycling bin in the schoolyard, Mai and Minh hold their bags of cans and Mỷ gives a thumbs-up.' },
    setup: 'Mai and Minh collect <b>96</b> cans for recycling altogether. Minh collects <b>3 times</b> as many as Mai. How many cans does each of them collect?',
    art: () => bars([{ name: 'Mai', segs: parts(1, '', '#ffd27a') }, { name: 'Minh', segs: parts(3, '', '#9fd8ff') }], { u: 46, braces: [{ row: 1, from: 0, to: 3, text: '96 cans altogether' }], label: 'Bar model: Mai has 1 unit and Minh has 3 units; together 96 cans' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I have the smaller amount, so I\'m <b>1 unit</b>. Minh is 3 units.' },
      { who: 'leo', mood: 'teach', text: 'Altogether that is 1 + 3 = <b>4 units = 96 cans</b>. One unit = 96 ÷ 4 = 24.' },
      { who: 'weiming', mood: 'happy', text: 'So Mai has <b>24</b> and I have 3 × 24 = <b>72</b>. 24 + 72 = 96 ✓' },
      { who: 'chloe', mood: 'think', text: 'What if we only knew Minh has 48 more than Mai?' },
      { who: 'leo', mood: 'teach', text: 'Then the <b>difference</b> is 3 − 1 = 2 units = 48, so 1 unit = 24 again. Same answer!' },
    ],
  },
  keys: [
    { title: '1 unit first', text: 'The amount that the other is "times" of is 1 unit.' },
    { title: 'Sum and times', text: 'Total ÷ (times + 1) = 1 unit.' },
    { title: 'Difference and times', text: 'Difference ÷ (times − 1) = 1 unit.' },
    { title: 'Something moves', text: 'If some are given away, draw the bars after the change.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A bakery sells <b>60</b> bánh mì and bánh bao altogether. It sells <b>4 times</b> as many bánh mì as bánh bao. How many bánh bao does it sell?',
      art: bars([{ name: 'bánh bao', segs: parts(1) }, { name: 'bánh mì', segs: parts(4) }], { u: 36, braces: [{ row: 1, from: 0, to: 4, text: '60 altogether' }], label: 'Bánh bao 1 unit, bánh mì 4 units, total 60' }),
      template: '{0} bánh bao', blanks: [{ answer: 12 }],
      hint: 'How many units altogether?', solution: ['5 units = 60, so 1 unit = <b>12</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mỷ has <b>5 times</b> as many stickers as Y Đăm. She has <b>36</b> more than he does. How many stickers does Y Đăm have?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The difference is 5 − 1 units.', solution: ['4 units = 36, so 1 unit = <b>9</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A band of brocade (<i>thổ cẩm</i>) <b>84 cm</b> long is cut into two pieces. The longer piece is <b>twice</b> as long as the shorter. How long is the longer piece?',
      template: '{0} cm', blanks: [{ answer: 56 }],
      hint: '3 units = 84.', solution: ['3 units = 84 cm, 1 unit = 28 cm.', 'Longer piece: 2 × 28 = <b>56 cm</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A school has <b>3 times</b> as many pupils in the choir as in the drama club. The choir has <b>34</b> more pupils. How many are in each?',
      template: 'drama: {0} &nbsp;&nbsp; choir: {1}', blanks: [{ answer: 17, label: 'drama' }, { answer: 51, label: 'choir' }],
      hint: '2 units = 34.', solution: ['Difference: 3 − 1 = 2 units = 34, so 1 unit = 17.', 'Drama <b>17</b>, choir 3 × 17 = <b>51</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Box A has <b>4 times</b> as many marbles as Box B. After <b>15</b> marbles are moved from Box A to Box B, the two boxes have the same number. How many marbles were in Box B at first?',
      art: bars([{ name: 'Box A', segs: parts(4) }, { name: 'Box B', segs: parts(1) }], { u: 36, braces: [{ row: 0, from: 1, to: 4, text: 'difference: 3 units' }], label: 'Box A 4 units, Box B 1 unit; the difference is 3 units' }),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Moving 15 makes them equal, so the difference was 2 × 15.', solution: ['Moving 15 closes a gap of 30, so the difference was 30.', '3 units = 30, 1 unit = <b>10</b>.', 'Check: A 40, B 10. After: 25 and 25 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Y Đăm and his father together weigh <b>108 kg</b>. His father weighs <b>3 times</b> as much as Y Đăm. How much more does his father weigh than Y Đăm?',
      template: '{0} kg', blanks: [{ answer: 54 }],
      hint: '4 units = 108. The difference is 2 units.', solution: ['1 unit = 108 ÷ 4 = 27 kg.', 'Difference: 2 units = <b>54 kg</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'There are <b>56</b> pupils in the hall. The number of girls is <b>8 more</b> than <b>twice</b> the number of boys. How many boys are there?',
      art: bars([{ name: 'boys', segs: parts(1) }, { name: 'girls', segs: [...parts(2), { n: 0.8, text: '8', fill: '#fff' }] }], { u: 44, braces: [{ row: 1, from: 0, to: 2.8, text: '56 pupils altogether' }], label: 'Boys 1 unit; girls 2 units plus 8; total 56' }),
      template: '{0} boys', blanks: [{ answer: 16 }],
      hint: 'Take away the extra 8 first. Then 3 units are left.', solution: ['56 − 8 = 48 = 3 units, so 1 unit = <b>16</b> boys.', 'Girls: 2 × 16 + 8 = 40. Check: 16 + 40 = 56 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ has <b>3 times</b> as much money as Mai. After Mỷ spends <b>180,000 đồng</b>, she has the <b>same</b> amount as Mai. How much does Mai have?',
      template: '{0} đồng', blanks: [{ answer: 90000 }],
      hint: 'The 180,000 đồng Mỷ spends is the difference.', solution: ['Difference: 2 units = 180,000 đồng, 1 unit = <b>90,000 đồng</b>.', 'Check: Mỷ 270,000 − 180,000 = 90,000 đồng ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A tank has <b>5 times</b> as much water as a pail. After <b>12 L</b> is poured from the tank into the pail, the tank has <b>twice</b> as much as the pail. How much water was in the pail at first?',
      template: '{0} L', blanks: [{ answer: 12 }],
      hint: 'The total stays the same: 6 units. After pouring, the pail has a third of the total.', solution: ['Total = 5 + 1 = 6 units. After pouring, the pail has 6 ÷ 3 = 2 units.', 'The 12 L turned the pail\'s 1 unit into 2 units, so 1 unit = <b>12 L</b>.', 'Check: pail 12, tank 60. After: tank 48, pail 24, and 48 = 2 × 24 ✓'] },
  ],
  adult: '<b>Programme link:</b> Partly within the GDPT 2018 <b>Grade 3</b> programme (multiplying and dividing by one digit, "times as many" / gấp lên nhiều lần, and comparing how many times bigger). The general methods "find two numbers from their sum and ratio / difference and ratio" (tổng và tỉ, hiệu và tỉ) are formally taught in Grade 5; here they appear with whole-number multiples and the bar model (sơ đồ đoạn thẳng). The "transfer" problems (e, h, i) are enrichment.<br><b>Common mistakes:</b> using "times" as the total number of units (forgetting the +1); moving 15 and thinking the difference was 15.<br><b>Tip:</b> always label which bar is 1 unit.',
};

// ---------- t19 · Age problems ----------
const t19 = {
  id: 'p3t19',
  title: 'Age Problems',
  intro: 'The big secret of age problems: the <b>difference</b> between two people\'s ages <b>never changes</b>. Every year both get 1 year older. So draw the difference as a fixed gap and slide both bars together.',
  skills: ['The age gap stays the same', 'Both grow by the same years', 'Times + gap together'],
  img: { src: 'img/p3/t19-banner.webp', alt: 'A three-generation family celebrates Grandpa\'s birthday (mừng thọ): grandparents, parents and children smile around a cake with candles and a plate of peach-shaped longevity buns (bánh thọ đào)' },
  explore: {
    setup: 'Mỷ is <b>9</b>. Her aunt laughs: "When you are as old as I am now, I will be <b>51</b>!" How old is her aunt now?',
    img: { src: 'img/p3/t19-explore.webp', alt: 'Mỷ and her aunt laugh together on a sofa as they look through a photo album' },
    art: () => bars([{ name: 'ages', segs: [{ n: 3, text: '9', fill: '#fff' }, { n: 6, text: 'gap', fill: '#ffd27a' }, { n: 6, text: 'gap', fill: '#9fd8ff' }] }], { u: 18, braces: [{ row: 0, from: 0, to: 15, text: '51' }, { row: 0, from: 3, to: 15, text: '2 gaps = 42', top: true }], label: 'A bar from 0 to 51: Mỷ\'s age 9, then two equal age gaps' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Two different times, two different ages… this is confusing.' },
      { who: 'leo', mood: 'teach', text: 'Line up the ages: <b>9</b> (Mỷ now) → Aunt now → <b>51</b> (Aunt later). To grow from 9 to Aunt\'s age, Mỷ grows by the <b>age gap</b>, and Aunt grows by the same gap!' },
      { who: 'aisyah', text: 'From 9 to 51 is 42, and that\'s <b>2 gaps</b>. One gap = 42 ÷ 2 = 21.' },
      { who: 'chloe', mood: 'happy', text: 'So my aunt is 9 + 21 = <b>30</b>!' },
      { who: 'leo', mood: 'teach', text: 'Check: in 21 years Mỷ will be 30, Aunt\'s age now, and Aunt will be 30 + 21 = 51 ✓.' },
    ],
  },
  keys: [
    { title: 'The gap never changes', text: 'If Dad is 30 years older now, he is 30 years older forever.' },
    { title: 'Both grow together', text: 'In 5 years, everyone is 5 years older; a total of two ages grows by 10.' },
    { title: 'Times means units', text: '"Dad is 4 times as old" → child 1 unit, Dad 4 units; the gap is 3 units.' },
    { title: 'Line them up', text: 'Put ages from different times on one line to see equal gaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Minh is <b>9</b> and his grandfather is <b>66</b>. How much older is his grandfather <b>10 years from now</b>?',
      template: '{0} years', blanks: [{ answer: 57 }],
      hint: 'Does the gap change?', solution: ['The gap is always 66 − 9 = <b>57</b> years.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mai is <b>9</b> and her mother is <b>37</b>. In how many years will her mother be <b>3 times</b> as old as Mai?',
      template: 'in {0} years', blanks: [{ answer: 5 }],
      hint: 'The gap is 28. When mother is 3 times as old, the gap is 2 units.', solution: ['Gap = 28 = 2 units, so Mai will be 14.', '14 − 9 = <b>5</b> years from now.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'This year, Y Đăm and his sister\'s ages add up to <b>20</b>. What will their ages add up to in <b>4 years</b>?',
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'Both of them get 4 years older.', solution: ['20 + 4 + 4 = <b>28</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A father is <b>4 times</b> as old as his son. The father is <b>30</b> years older. How old is the son?',
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'The gap is 3 units.', solution: ['3 units = 30, so 1 unit = <b>10</b>.', 'Father: 40 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ\'s mother is <b>28</b> years older than Mỷ. This year their ages add up to <b>46</b>. How old is Mỷ?',
      art: bars([{ name: 'Mỷ', segs: [{ n: 4, text: '?' }] }, { name: 'Mother', segs: [{ n: 4, text: '?' }, { n: 7, text: '28', fill: '#ffb3a8' }] }], { u: 18, label: 'Mỷ\'s bar and her mother\'s bar, which is the same plus 28 more; together 46' }),
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'Take away the 28 first, then share equally.', solution: ['46 − 28 = 18, shared by 2: Mỷ is <b>9</b>.', 'Mother: 37 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandma is <b>59</b> and Minh is <b>9</b>. How many years ago was Grandma <b>11 times</b> as old as Minh?',
      template: '{0} years ago', blanks: [{ answer: 4 }],
      hint: 'The gap of 50 is 10 units.', solution: ['10 units = 50, so Minh was 5.', '9 − 5 = <b>4</b> years ago (Grandma was 55 = 11 × 5 ✓).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In <b>3 years</b>, a mother will be <b>3 times</b> as old as her daughter. Their ages <b>now</b> add up to <b>42</b>. How old is the daughter now?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'In 3 years their ages add up to 42 + 6 = 48.', solution: ['In 3 years: total 48 = 4 units, daughter 12.', 'Now: 12 − 3 = <b>9</b>. (Mother 33, in 3 years 36 = 3 × 12 ✓)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Y Đăm\'s big cousin Y Khoa says to their uncle: "When you were my age, I was <b>2</b>." Their uncle replies: "When you are my age, I will be <b>44</b>." How old is Y Khoa now?',
      template: '{0}', blanks: [{ answer: 16 }],
      hint: 'From 2 to 44 is three equal gaps.', solution: ['44 − 2 = 42 = 3 gaps, so a gap is 14.', 'Y Khoa: 2 + 14 = <b>16</b> (uncle 30).'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Three cousins are <b>2</b> years apart from each other. In <b>5 years</b>, their ages will add up to <b>45</b>. How old is the <b>youngest</b> now?',
      template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Their ages now add up to 45 − 15.', solution: ['Now: 45 − 3 × 5 = 30.', 'Youngest + (youngest + 2) + (youngest + 4) = 30, so 3 × youngest = 24.', 'Youngest: <b>8</b> (8, 10, 12).'] },
  ],
  adult: '<b>Programme link:</b> Enrichment: age problems (bài toán tính tuổi) are not a separate GDPT 2018 topic, but they use Grade 3 addition, subtraction, multiplication and division with the bar model (sơ đồ đoạn thẳng), and they are a favourite of Vietnamese enrichment books (Toán nâng cao). The invariant ("the age gap never changes") is the key idea.<br><b>Common mistakes:</b> adding years to only one person; forgetting that a total of two ages grows by 2 each year.<br><b>Tip:</b> ask your child: how old were you when I was your age? Draw it on a number line.',
};

// ---------- t20 · Repeating patterns ----------
const RYB = ['#ff6b5b', '#ffd27a', '#4aa8ff'];
const t20 = {
  id: 'p3t20',
  title: 'Repeating Patterns',
  intro: 'In a pattern that <b>repeats</b>, find one <b>group</b> (one full repeat). Then divide by the size of the group: the <b>remainder</b> tells you where you are inside the next group.',
  skills: ['Find one repeat', 'Divide and look at the remainder', 'Remainder 0 means the end of a group'],
  art: () => beads(['#ff6b5b', '#ffd27a', '#3dbb6b', '#4aa8ff'], 12, { mark: true, label: 'A string of beads repeating red, yellow, green, blue' }),
  img: { src: 'img/p3/t20-banner.webp', alt: 'Pupils make Mid-Autumn crafts under rows of lanterns: bead strings, paper chains, paper flowers and star lanterns.' },
  explore: {
    setup: 'For the Mid-Autumn Festival (Tết Trung Thu), Mai strings beads in the pattern <b>red, yellow, blue, red, yellow, blue, …</b> What colour is the <b>50th</b> bead?',
    art: () => beads(RYB, 12, { mark: true, label: 'A string of beads repeating red, yellow, blue, with dashed lines after every group of 3' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Do I have to draw 50 beads?' },
      { who: 'leo', mood: 'teach', text: 'No! The pattern repeats every <b>3</b> beads. 50 ÷ 3 = 16 remainder <b>2</b>.' },
      { who: 'arjun', text: '16 full groups take us to bead 48. The remainder 2 means 2 more beads into the next group.' },
      { who: 'aisyah', mood: 'happy', text: 'The 2nd bead of a group is <b>yellow</b>!' },
      { who: 'leo', mood: 'teach', text: 'Careful: if the remainder is <b>0</b>, you are at the <b>end</b> of a group. Bead 48 is blue.' },
    ],
  },
  keys: [
    { title: 'One repeat', text: 'Count how many items before the pattern starts again.' },
    { title: 'Divide', text: 'Position ÷ group size = full groups, remainder.' },
    { title: 'Read the remainder', text: 'Remainder 1 is the first item of a group; remainder 0 is the last item.' },
    { title: 'Days of the week', text: 'Days repeat every 7: use the same trick for "what day will it be?"' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Festival flags along a village road repeat <b>red, yellow, red, yellow, …</b> What colour is the <b>15th</b> flag?',
      options: ['Red', 'Yellow'], answer: [0],
      hint: '15 ÷ 2 = ? remainder ?', solution: ['15 ÷ 2 = 7 remainder 1.', 'Remainder 1: the first in the group, <b>red</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Beads repeat <b>red, yellow, blue</b>. What colour is the <b>30th</b> bead?',
      art: beads(RYB, 9, { mark: true, label: 'Beads repeating red, yellow, blue' }),
      options: ['Red', 'Yellow', 'Blue'], answer: [2],
      hint: '30 ÷ 3 has remainder 0.', solution: ['30 ÷ 3 = 10 remainder 0.', 'Remainder 0: the last in a group, <b>blue</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Today is <b>Monday</b>. What day of the week will it be in <b>20 days</b>?',
      options: ['Monday', 'Thursday', 'Saturday', 'Sunday'], answer: [3],
      hint: '20 = 2 weeks + ? days.', solution: ['20 ÷ 7 = 2 remainder 6.', 'Monday + 6 days = <b>Sunday</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mỷ writes the pattern <b>1, 2, 3, 4, 1, 2, 3, 4, …</b> What is the <b>43rd</b> number?',
      template: '{0}', blanks: [{ answer: 3 }],
      hint: '43 ÷ 4 = ? remainder ?', solution: ['43 ÷ 4 = 10 remainder 3.', 'The 3rd number of a group: <b>3</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In the pattern <b>1, 2, 3, 4, 1, 2, 3, 4, …</b>, what is the <b>total</b> of the first <b>30</b> numbers?',
      template: '{0}', blanks: [{ answer: 73 }],
      hint: 'Each group of 4 adds up to 10.', solution: ['30 ÷ 4 = 7 groups remainder 2.', '7 × 10 + (1 + 2) = 70 + 3 = <b>73</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At the Tết flower market, a row of pots goes <b>orchid, orchid, fern, cactus</b>, then repeats. In the first <b>26</b> pots, how many are <b>orchids</b>?',
      template: '{0} orchids', blanks: [{ answer: 14 }],
      hint: 'Each group of 4 has 2 orchids. What about the remainder?', solution: ['26 ÷ 4 = 6 groups remainder 2.', '6 × 2 = 12 orchids, plus the 2 left over (both orchids): <b>14</b>'] },
    { id: 'g', level: 3, type: 'mcq', prompt: '1 January is a <b>Thursday</b>. What day of the week is <b>1 March</b>? (It is not a leap year: February has 28 days.)',
      options: ['Wednesday', 'Thursday', 'Saturday', 'Sunday'], answer: [3],
      hint: 'From 1 January to 1 March is 31 + 28 days.', solution: ['31 + 28 = 59 days. 59 ÷ 7 = 8 remainder 3.', 'Thursday + 3 days = <b>Sunday</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'What is the <b>ones digit</b> of 2 × 2 × 2 × … × 2, with <b>21</b> twos?',
      template: '{0}', blanks: [{ answer: 2 }],
      hint: 'Ones digits of 2, 4, 8, 16, 32, 64, … repeat every 4.', solution: ['Ones digits: 2, 4, 8, 6, 2, 4, 8, 6, …', '21 ÷ 4 = 5 remainder 1: the first in the group, <b>2</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The letters <b>P H A N T H I E T</b> (Phan Thiết) are written again and again: PHANTHIETPHANTHIET… What is the <b>100th</b> letter? Type it.',
      template: '{0}', blanks: [{ answer: 'P', kind: 'text', label: 'letter' }],
      hint: 'The group has 9 letters.', solution: ['100 ÷ 9 = 11 remainder 1.', 'Remainder 1 means the 1st letter of the group: <b>P</b>'] },
  ],
  adult: '<b>Programme link:</b> Within the GDPT 2018 <b>Grade 3</b> programme (division with a remainder, phép chia có dư; number patterns, quy luật); repeating patterns use the remainder in a natural way. Days of the week and months link to Time (Grades 1 to 3); ones-digit cycles of repeated multiplication are enrichment (powers come in Grade 6).<br><b>Common mistakes:</b> reading remainder 0 as the first item; forgetting to count the leftover items in a total.<br><b>Tip:</b> make a short pattern with Lego bricks and ask "what is the 30th brick?"',
};

// ---------- t21 · Gaps and intervals ----------
const t21 = {
  id: 'p3t21',
  title: 'Gaps and Intervals',
  intro: 'Trees along a path, posts in a fence, floors in a block: count the <b>gaps</b>, not just the things. In a line with things at <b>both ends</b>, there is <b>one more thing than gaps</b>. In a <b>ring</b>, things and gaps are equal.',
  skills: ['Things = gaps + 1 (both ends)', 'Things = gaps (a ring)', 'Floors and clock chimes'],
  img: { src: 'img/p3/t21-banner.webp', alt: 'Three park workers in green uniforms plant and water a row of young trees beside Hoàn Kiếm Lake, with an old tower on an islet behind, while two pupils with school bags watch' },
  explore: {
    setup: 'For the Tết tree-planting festival (Tết trồng cây), the Huế city workers plant trees along one side of a <b>60 m</b> path in a park. There is a tree at <b>both ends</b>, and the trees are <b>10 m</b> apart. How many trees are planted?',
    art: () => trees(7, { gap: '10 m', label: '7 trees along a path with a 10 m gap between each pair' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '60 ÷ 10 = 6. So 6 trees?' },
      { who: 'leo', mood: 'teach', text: '60 ÷ 10 = 6 is the number of <b>gaps</b>. Look at the picture: 6 gaps need <b>7</b> trees, because there is a tree at both ends.' },
      { who: 'chloe', text: 'Trees = gaps + 1 = <b>7</b>.' },
      { who: 'leo', mood: 'teach', text: 'If the path went round a <b>circle</b> 60 m long, the last gap would end at the first tree: 6 gaps, <b>6</b> trees.' },
      { who: 'arjun', mood: 'happy', text: 'And if there were no trees at the ends, there would be gaps − 1 = 5.' },
    ],
  },
  keys: [
    { title: 'Count the gaps', text: 'Length ÷ gap = number of gaps.' },
    { title: 'Both ends', text: 'Things = gaps + 1.' },
    { title: 'A ring', text: 'Things = gaps.' },
    { title: 'Floors and chimes', text: 'From level 1 to level 5 is 4 flights of stairs. A clock striking 4 times has 3 gaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Lamp posts stand along a <b>100 m</b> road, <b>20 m</b> apart, with a post at both ends. How many lamp posts are there?',
      art: trees(6, { gap: '20 m', label: 'Six posts along a road, 20 m apart' }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Gaps = 100 ÷ 20.', solution: ['5 gaps, so 5 + 1 = <b>6</b> posts.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A big bamboo pole is sawn into <b>5</b> pieces. Each cut takes <b>3 minutes</b>. How long does it take altogether?',
      template: '{0} minutes', blanks: [{ answer: 12 }],
      hint: '5 pieces need how many cuts?', solution: ['5 pieces need 4 cuts.', '4 × 3 = <b>12 minutes</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Pots of yellow chrysanthemums are placed all the way round a circular lotus pond <b>48 m</b> round, every <b>4 m</b>. How many pots are there?',
      template: '{0} pots', blanks: [{ answer: 12 }],
      hint: 'In a ring, things = gaps.', solution: ['48 ÷ 4 = 12 gaps = <b>12</b> pots.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Minh climbs from <b>level 1</b> to <b>level 4</b> of his apartment block in Hà Nội in <b>36 seconds</b>. At the same speed, how long does he take from level 1 to <b>level 10</b>?',
      template: '{0} seconds', blanks: [{ answer: 108 }],
      hint: 'Level 1 to 4 is 3 flights of stairs.', solution: ['3 flights take 36 s, so 1 flight takes 12 s.', 'Level 1 to 10 is 9 flights: 9 × 12 = <b>108 seconds</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A clock strikes <b>5</b> times at 5 o\'clock, taking <b>8 seconds</b> from the first strike to the last. How long does it take to strike <b>12</b> times at 12 o\'clock?',
      template: '{0} seconds', blanks: [{ answer: 22 }],
      hint: '5 strikes have 4 gaps.', solution: ['4 gaps take 8 s, so 1 gap is 2 s.', '12 strikes have 11 gaps: 11 × 2 = <b>22 seconds</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Pupils stand in a line for assembly, <b>2 m</b> apart. The line is <b>38 m</b> from the first pupil to the last. How many pupils are in the line?',
      template: '{0} pupils', blanks: [{ answer: 20 }],
      hint: 'Gaps = 38 ÷ 2.', solution: ['19 gaps, so 19 + 1 = <b>20</b> pupils.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Flame trees (<i>phượng</i>) are planted along <b>both sides</b> of a <b>90 m</b> path, <b>9 m</b> apart, with trees at both ends of each side. How many trees altogether?',
      template: '{0} trees', blanks: [{ answer: 22 }],
      hint: 'One side first.', solution: ['One side: 90 ÷ 9 = 10 gaps, 11 trees.', 'Both sides: 2 × 11 = <b>22</b> trees'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A square garden has <b>5 posts on each side</b>, counting the corner posts. How many posts are there altogether?',
      template: '{0} posts', blanks: [{ answer: 16 }],
      hint: 'Each corner post belongs to two sides.', solution: ['4 × 5 = 20 counts each corner twice.', '20 − 4 = <b>16</b> posts', 'Or: round the square is a ring of 4 × 4 = 16 gaps.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mỷ walks along a row of coconut palms in Bến Tre. From the <b>1st</b> tree to the <b>6th</b> tree takes her <b>40 seconds</b>. How long does she take from the 1st tree to the <b>15th</b>?',
      template: '{0} seconds', blanks: [{ answer: 112 }],
      hint: '1st to 6th is 5 gaps.', solution: ['5 gaps take 40 s, 1 gap takes 8 s.', '1st to 15th is 14 gaps: 14 × 8 = <b>112 seconds</b>'] },
  ],
  adult: '<b>Programme link:</b> Enrichment: not a separate GDPT 2018 topic, but these "fence-post" problems (bài toán trồng cây) appear often in Vietnamese enrichment books and contests, and in coding (counting loops). They need only Grade 3 multiplication and division.<br><b>Common mistakes:</b> answering with the number of gaps; counting corner posts twice; using 4 flights for level 1 to level 4.<br><b>Tip:</b> draw small cases (2 trees, 3 trees) before the big one.',
};

export default { p3t17: t17, p3t18: t18, p3t19: t19, p3t20: t20, p3t21: t21 };
