// P5 Unit 6 · Draw a Diagram — original content, Vietnamese context.
import { fig, T, INK, svg } from './draw.js';
import { frac } from '../../format.js';
const C = ['#ffc94a', '#ff8fb1', '#7fd4cf', '#c3b5ff', '#8edb9f', '#ffb3a7', '#bfe3ff'];

// a square split in half, then the remaining half split in half, ... n pieces, labelled
function halving(n, { s = 220, shadeAll = true } = {}) {
  let x = 0, y = 0, w = s, h = s, g = '';
  for (let k = 1; k <= n; k++) {
    const vertical = k % 2 === 1;
    const pw = vertical ? w / 2 : w, ph = vertical ? h : h / 2;
    g += `<rect x="${10 + x}" y="${10 + y}" width="${pw}" height="${ph}" fill="${shadeAll ? C[(k - 1) % C.length] : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    const lab = `1/${2 ** k}`;
    if (pw > 18 && ph > 14) g += T(10 + x + pw / 2, 10 + y + ph / 2 + 5, lab, { size: Math.max(10, Math.min(18, pw / 4)) });
    if (vertical) { x += pw; w -= pw; } else { y += ph; h -= ph; }
  }
  g += `<rect x="${10 + x}" y="${10 + y}" width="${w}" height="${h}" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
  g += `<rect x="10" y="10" width="${s}" height="${s}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  return svg(`0 0 ${s + 20} ${s + 20}`, g, `A square cut in half again and again, ${n} pieces shaded`, `style="max-width:${s + 30}px"`);
}
// odd numbers as L-shapes making an n by n square
function oddSquare(n) {
  const s = 22; let g = '';
  for (let k = 0; k < n; k++) for (let i = 0; i <= k; i++) for (const [a, b] of i === k ? [[k, k]] : [[i, k], [k, i]]) g += `<rect x="${8 + a * s}" y="${8 + b * s}" width="${s - 2}" height="${s - 2}" rx="4" fill="${C[k % C.length]}" stroke="${INK}" stroke-width="1.5"/>`;
  return svg(`0 0 ${n * s + 16} ${n * s + 16}`, g, `${n} L-shapes making a ${n} by ${n} square`, `style="max-width:${n * s + 30}px"`);
}
// area model for (a)(b) split into parts: rows/cols of [length, label]
function areaModel(cols, rows, { k = 3, fills } = {}) {
  const W = cols.reduce((a, c) => a + c[0], 0) * k, H = rows.reduce((a, r) => a + r[0], 0) * k;
  let g = '', y = 0;
  rows.forEach(([rh, rl], i) => { let x = 0; cols.forEach(([cw, cl], j) => { g += `<rect x="${40 + x}" y="${30 + y}" width="${cw * k}" height="${rh * k}" fill="${(fills && fills[i][j]) || C[(i * 2 + j) % C.length]}" stroke="${INK}" stroke-width="2"/>`; x += cw * k; }); y += rh * k; });
  let x = 0; cols.forEach(([cw, cl]) => { g += T(40 + x + cw * k / 2, 22, cl, { size: 13 }); x += cw * k; });
  y = 0; rows.forEach(([rh, rl]) => { g += T(34, 30 + y + rh * k / 2 + 5, rl, { size: 13, anchor: 'end' }); y += rh * k; });
  return svg(`0 0 ${W + 60} ${H + 44}`, g, 'Area model', `style="max-width:${W + 80}px"`);
}

/* ===================== Topic 17: Drawing Diagrams to Calculate ===================== */
const t17 = {
  id: 'p5t17',
  title: 'Drawing Diagrams to Calculate',
  intro: 'Long sums can become easy when you <b>draw</b> them! Squares that are cut in half, L-shaped layers and rectangles turn tricky calculations into pictures you can see.',
  skills: ['Area models', 'Halving a square', 'Number patterns'],
  img: { src: 'img/p5/t17-banner.webp', alt: 'Two pupils laying coloured tiles in L-shaped rows on the classroom floor' },
  explore: {
    setup: 'Nghé challenges the class: "Work out ' + frac(1, 2) + ' + ' + frac(1, 4) + ' + ' + frac(1, 8) + ' + ' + frac(1, 16) + ' + ' + frac(1, 32) + ' without finding a common denominator!"',
    steps: [
      { who: 'chloe', mood: 'think', text: 'Adding five fractions with different denominators… that will take forever!' },
      { who: 'leo', text: 'Draw a square for the whole, 1. Shade half of it. Then shade half of what is left, then half of what is left again…', art: () => halving(5) },
      { who: 'arjun', text: 'The shaded pieces are ' + frac(1, 2) + ', ' + frac(1, 4) + ', ' + frac(1, 8) + ', ' + frac(1, 16) + ' and ' + frac(1, 32) + '. Only one small white piece is left, and it is the same size as the last piece: ' + frac(1, 32) + '!' },
      { who: 'weiming', text: 'So the shaded part is the whole minus the white piece: 1 − ' + frac(1, 32) + ' = <b>' + frac(31, 32) + '</b>. No common denominators needed!' },
      { who: 'aisyah', text: 'Pictures help with whole numbers too. Odd numbers make L-shapes that build a square: 1 + 3 + 5 + 7 = 4 × 4 = 16.', art: () => oddSquare(4) },
      { who: 'leo', mood: 'think', text: 'And a multiplication is the <b>area</b> of a rectangle. Cutting the rectangle into easy pieces makes the multiplication easy too.' },
    ],
  },
  keys: [
    { title: 'Halving a square', text: frac(1, 2) + ' + ' + frac(1, 4) + ' + … + (the last fraction) = 1 − (the last fraction).' },
    { title: 'Odd numbers make squares', text: '1 + 3 + 5 + … (n odd numbers) = n × n. For example, the first 10 odd numbers add up to 100.' },
    { title: 'Area model', text: 'Split a multiplication into parts: 23 × 23 = 20 × 20 + 20 × 3 + 3 × 20 + 3 × 3.' },
    { title: 'Square minus square', text: '51 × 51 − 50 × 50 is the L-shaped strip around a 50 × 50 square: 50 + 50 + 1 = 101.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Use the halving square to work out ' + frac(1, 2) + ' + ' + frac(1, 4) + ' + ' + frac(1, 8) + '.',
      art: halving(3, { s: 160 }),
      template: '{f:0,1}', blanks: [{ answer: 7 }, { answer: 8 }],
      hint: 'Only one white piece is left. How big is it?',
      solution: ['The white piece left is ' + frac(1, 8) + ' of the square.', 'So the sum is 1 − ' + frac(1, 8) + ' = <b>' + frac(7, 8) + '</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Work out 1 − ' + frac(1, 2) + ' − ' + frac(1, 4) + ' − ' + frac(1, 8) + ' − ' + frac(1, 16) + '.',
      template: '{f:0,1}', blanks: [{ answer: 1 }, { answer: 16 }],
      hint: 'Taking away the shaded pieces from the whole square leaves just the last white piece.',
      solution: ['Taking away ' + frac(1, 2) + ', ' + frac(1, 4) + ', ' + frac(1, 8) + ' and ' + frac(1, 16) + ' leaves the last white piece.', 'It is the same size as the last piece taken: <b>' + frac(1, 16) + '</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Use the L-shapes to work out 1 + 3 + 5 + 7 + 9.',
      art: oddSquare(5),
      template: '{0}', blanks: [{ answer: 25 }],
      hint: 'How many odd numbers are there? They build a square of that size.',
      solution: ['5 odd numbers make a 5 by 5 square.', '5 × 5 = <b>25</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Work out 1 + 3 + 5 + 7 + … + 39.',
      template: '{0}', blanks: [{ answer: 400 }],
      hint: 'How many odd numbers are there from 1 to 39? (39 = 2 × 20 − 1.)',
      solution: ['The odd numbers 1 to 39 are the first 20 odd numbers.', 'They make a 20 by 20 square: 20 × 20 = <b>400</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Use the area model to work out 23 × 23.',
      art: areaModel([[20, '20'], [3, '3']], [[20, '20'], [3, '3']], { k: 6 }),
      template: '23 × 23 = 400 + {0} + {1} + 9 = {2}', blanks: [{ answer: 60, size: 'sm' }, { answer: 60, size: 'sm' }, { answer: 529 }],
      hint: 'The two long thin rectangles are each 20 by 3.',
      solution: ['400 + 60 + 60 + 9 = <b>529</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Work out 51 × 51 − 50 × 50 by drawing a picture.',
      art: areaModel([[50, '50'], [1, '1']], [[50, '50'], [1, '1']], { k: 4, fills: [['#fff', '#ff8fb1'], ['#ff8fb1', '#ff8fb1']] }),
      template: '{0}', blanks: [{ answer: 101 }],
      hint: 'Take a 50 by 50 square out of a 51 by 51 square. What is left is the thin L-shape.',
      solution: ['The L-shape is a 50 by 1 strip, another 50 by 1 strip, and a 1 by 1 corner.', '50 + 50 + 1 = <b>101</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Work out 52 × 48 − 53 × 47.',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Write 52 × 48 = (50 + 2) × (50 − 2) and 53 × 47 = (50 + 3) × (50 − 3). Each is 50 × 50 minus a small square.',
      solution: ['52 × 48 = 2500 − 4 = 2496 (a 50 × 50 square minus a 2 × 2 square).', '53 × 47 = 2500 − 9 = 2491 (minus a 3 × 3 square).', '2496 − 2491 = <b>5</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Work out ' + frac(1, 3) + ' + ' + frac(1, 9) + ' + ' + frac(1, 27) + ' + ' + frac(1, 81) + '.',
      template: '{f:0,1}', blanks: [{ answer: 40 }, { answer: 81 }],
      hint: 'Imagine cutting a strip into 3 parts and shading 1 part, keeping 1 part aside and cutting the last part into 3 again… Or: three times the sum minus the sum is 1 − ' + frac(1, 81) + '.',
      solution: ['Call the sum S. Then 3 × S = 1 + ' + frac(1, 3) + ' + ' + frac(1, 9) + ' + ' + frac(1, 27) + '.', '3 × S − S = 1 − ' + frac(1, 81) + ' = ' + frac(80, 81) + '.', 'So 2 × S = ' + frac(80, 81) + ' and S = <b>' + frac(40, 81) + '</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Work out 2026 × 2026 − 2025 × 2025 in your head.',
      template: '{0}', blanks: [{ answer: 4051 }],
      hint: 'Just like 51 × 51 − 50 × 50: the difference is a thin L-shape.',
      solution: ['The L-shape around a 2025 × 2025 square is 2025 + 2025 + 1.', '= <b>4051</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> builds on the GDPT 2018 programme (adding fractions in Grade 4; area of rectangles and squares in Grade 3). Using pictures to evaluate long sums is <b>Enrichment</b>, a favourite of Vietnamese "Toán nâng cao" and Violympic practice. The identities used (odd numbers make squares, a² − b² as an L-shape, (a + b)² by area) are formally algebra in lower secondary (Grade 7 and 8).<br><b>Common mistakes:</b> forgetting the last white piece; counting odd numbers wrongly (1 to 39 is 20 numbers, not 39); missing one of the two thin rectangles in an area model.<br><b>Tip:</b> let children actually fold and cut paper squares. The visual proof sticks.',
};

/* ===================== Story 2: Sharing the Rambutans ===================== */
const S2 = {
  id: 'p5S2',
  title: 'Maths Story: Sharing the Rambutans',
  intro: 'Grandpa Sáu\'s rambutan (chôm chôm) tree has fruited, and all his grandchildren want a share. Some ways of sharing leave fruit over, others leave someone short. Can you work out how many children and how many rambutans there are?',
  skills: ['Excess and shortage', 'Bar models', 'Comparing two plans'],
  img: { src: 'img/p5/s2-banner.webp', alt: 'Children sharing rambutans into equal piles at a garden table under a rambutan tree in the Mekong Delta' },
  explore: {
    img: { src: 'img/p5/s2-explore.webp', alt: 'Grandpa Sáu sharing a basket of rambutans with his five grandchildren in his garden in Cần Thơ' },
    setup: 'In his orchard in Cần Thơ, Grandpa Sáu (ông Sáu) picks a basket of rambutans. "If I give each of you <b>5</b>, there will be <b>3</b> left over. But if I give each of you <b>6</b>, I will be <b>2</b> short!" How many grandchildren and how many rambutans?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'We don\'t know how many children OR how many rambutans. Two unknowns!' },
      { who: 'leo', text: 'Compare the two plans. Going from 5 each to 6 each, every child gets <b>1 more</b>. That uses up the 3 that were left over <b>and</b> needs 2 more on top.' },
      { who: 'aisyah', text: 'So the extra 1 per child adds up to 3 + 2 = <b>5</b> rambutans. That means there are 5 ÷ 1 = <b>5 grandchildren</b>!' },
      { who: 'chloe', text: 'Rambutans: 5 children × 5 each + 3 left over = <b>28</b>. Check with the other plan: 5 × 6 = 30, which is 2 more than 28 ✓.' },
      { who: 'leo', mood: 'think', text: 'The rule: <b>number of people = (difference in the totals) ÷ (difference per person)</b>. Leftover + shortage, or the difference of two leftovers, or of two shortages. People have shared things like this for hundreds of years, and the same reasoning works every time.' },
    ],
  },
  keys: [
    { title: 'Compare the two plans', text: 'Changing each share by the same amount changes the total needed by (change per person) × (number of people).' },
    { title: 'Excess and shortage', text: 'One plan has some left, the other is short: total difference = leftover + shortage.' },
    { title: 'Both left over, or both short', text: 'Both plans leave some: difference = bigger leftover − smaller. Both short: difference = bigger shortage − smaller.' },
    { title: 'Always check', text: 'Put your answer back into both plans. Both must work.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'If each grandchild gets <b>4</b> rambutans, <b>6</b> are left over. If each gets <b>6</b>, there are <b>4</b> too few. How many grandchildren and how many rambutans?',
      template: '{0} grandchildren, {1} rambutans', blanks: [{ answer: 5, label: 'grandchildren' }, { answer: 26, label: 'rambutans' }],
      hint: 'Leftover + shortage = 6 + 4. Each child gets 2 more in the second plan.',
      solution: ['Difference in totals: 6 + 4 = 10. Difference per child: 6 − 4 = 2.', 'Grandchildren: 10 ÷ 2 = <b>5</b>.', 'Rambutans: 5 × 4 + 6 = <b>26</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'If each child gets <b>5</b> sweets, <b>12</b> are left. If each gets <b>7</b>, <b>2</b> are left. How many children and how many sweets?',
      template: '{0} children, {1} sweets', blanks: [{ answer: 5, label: 'children' }, { answer: 37, label: 'sweets' }],
      hint: 'Both plans leave some over. The extra 2 each uses up 12 − 2 sweets.',
      solution: ['Difference: 12 − 2 = 10. Per child: 2.', 'Children: <b>5</b>. Sweets: 5 × 5 + 12 = <b>37</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'If each pupil gets <b>8</b> stickers, there are <b>10</b> too few. If each gets <b>6</b>, there are still <b>2</b> too few. How many pupils and how many stickers?',
      template: '{0} pupils, {1} stickers', blanks: [{ answer: 4, label: 'pupils' }, { answer: 22, label: 'stickers' }],
      hint: 'Both plans are short. The difference in shortage is 10 − 2.',
      solution: ['Difference: 10 − 2 = 8. Per pupil: 8 − 6 = 2.', 'Pupils: <b>4</b>. Stickers: 4 × 6 − 2 = <b>22</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For their Children\'s Day (1 June) party, a class packs goodie bags. With <b>8</b> sweets per bag, <b>14</b> sweets are left. With <b>10</b> per bag, they are <b>6</b> sweets short. How many bags and how many sweets?',
      template: '{0} bags, {1} sweets', blanks: [{ answer: 10, label: 'bags' }, { answer: 94, label: 'sweets' }],
      hint: 'Leftover + shortage, divided by the difference per bag.',
      solution: ['(14 + 6) ÷ (10 − 8) = <b>10</b> bags.', 'Sweets: 10 × 8 + 14 = <b>94</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At the playground in their neighbourhood, if <b>4</b> people sit on each bench, <b>3</b> people have to stand. If <b>5</b> sit on each bench, <b>one bench is empty</b> and all the others are full. How many benches and how many people?',
      template: '{0} benches, {1} people', blanks: [{ answer: 8, label: 'benches' }, { answer: 35, label: 'people' }],
      hint: '"One bench empty" means 5 seats are not used: that is a shortage of 5 people.',
      solution: ['Plan 1: 3 people too many. Plan 2: 5 seats too many (one empty bench).', '(3 + 5) ÷ (5 − 4) = <b>8</b> benches.', 'People: 8 × 4 + 3 = <b>35</b>. Check: 7 benches × 5 = 35 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandpa Sáu shares storybooks. If each grandchild gets <b>6</b> books, <b>5</b> are left. If each gets <b>8</b>, the last grandchild gets only <b>3</b>. How many grandchildren and how many books?',
      template: '{0} grandchildren, {1} books', blanks: [{ answer: 5, label: 'grandchildren' }, { answer: 35, label: 'books' }],
      hint: '"The last one gets only 3" means the second plan is 8 − 3 = 5 books short.',
      solution: ['Plan 2 is 5 books short.', '(5 + 5) ÷ (8 − 6) = <b>5</b> grandchildren.', 'Books: 5 × 6 + 5 = <b>35</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A school hires buses for an excursion. With <b>40</b> pupils on each bus, <b>10</b> pupils have no seat. With <b>45</b> on each bus, one bus has <b>20</b> empty seats and the rest are full. How many buses and how many pupils?',
      template: '{0} buses, {1} pupils', blanks: [{ answer: 6, label: 'buses' }, { answer: 250, label: 'pupils' }],
      hint: 'Plan 1 is 10 pupils over. Plan 2 has 20 seats to spare.',
      solution: ['(10 + 20) ÷ (45 − 40) = <b>6</b> buses.', 'Pupils: 6 × 40 + 10 = <b>250</b>. Check: 6 × 45 − 20 = 250 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Grandpa Sáu\'s puzzle: "If every <b>2</b> children share <b>5</b> rambutans, <b>10</b> are left over. If every <b>3</b> children share <b>8</b> rambutans, <b>2</b> are left over." How many children and how many rambutans?',
      template: '{0} children, {1} rambutans', blanks: [{ answer: 48, label: 'children' }, { answer: 130, label: 'rambutans' }],
      hint: 'Think in groups of 6 children. With the first plan, 6 children get 15 rambutans; with the second, 6 children get 16.',
      solution: ['For every 6 children: plan 1 gives 15, plan 2 gives 16, so plan 2 uses 1 more per group of 6.', 'Plan 2 uses 10 − 2 = 8 more rambutans in total, so there are 8 groups of 6 = <b>48</b> children.', 'Rambutans: 48 ÷ 2 × 5 + 10 = <b>130</b>. Check: 48 ÷ 3 × 8 + 2 = 130 ✓.'] },
  ],
  adult: '<b>About this story:</b> "excess and shortage" problems are among the oldest puzzles in mathematics, appearing in old texts in many cultures, often as poems about sharing fruit. This page retells the idea around a family in the Mekong Delta. <b>GDPT 2018 link:</b> the bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks) and comparing two plans; in Vietnam this type is often called "bài toán hai hiệu số" (the two-differences problem). The Grade 4 page on Excess and Shortage (Topic 17) introduced the method, and this page revisits it with harder variations. <b>Enrichment</b>: not in the GDPT 2018 Grade 5 content, but common in "Toán nâng cao" books.<br><b>Discussion:</b> ask children to write their own sharing puzzle for a friend, then check it has a whole-number answer.',
};

export default { p5t17: t17, p5S2: S2 };
