// P3 Unit 5 · Logical Thinking — original content, Vietnamese context.
// Topics: magic number shapes; reasoning with a table; number patterns; number tables and calendars;
// Maths in Life: the question you can't say no to (yes/no logic, truth-tellers and liars).
import { svg, T, INK } from './draw.js';

const SUN = '#fff4d1', CORAL = '#ff6b5b';

// circles joined by lines. nodes: [[x, y], …] in units (y down); vals: text per node ('' = empty, letters are highlighted)
function numShape(nodes, lines, vals, { s = 62, r = 21, label = 'number shape', maxw = 300 } = {}) {
  const xs = nodes.map(p => p[0]), ys = nodes.map(p => p[1]);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), pad = r + 8;
  const P = ([x, y]) => [pad + (x - x0) * s, pad + (y - y0) * s];
  const W = (Math.max(...xs) - x0) * s + 2 * pad, H = (Math.max(...ys) - y0) * s + 2 * pad;
  let g = '';
  lines.forEach(l => { for (let i = 0; i + 1 < l.length; i++) { const [a, b] = [P(nodes[l[i]]), P(nodes[l[i + 1]])]; g += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="${INK}" stroke-width="2.5"/>`; } });
  nodes.forEach((p, i) => {
    const [x, y] = P(p), v = vals[i] ?? '', letter = /^[A-Z?]$/.test(v);
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${letter ? SUN : '#fff'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (v !== '') g += T(x, y + 7, v, { size: 19, fill: letter ? CORAL : INK, font: 'Signika, sans-serif' });
  });
  return svg(`0 0 ${W.toFixed(0)} ${H.toFixed(0)}`, g, label, `style="max-width:${Math.min(maxw, W).toFixed(0)}px"`);
}
// shapes used below
const Y = { nodes: [[0, 0], [0, -1], [0, -2], [-0.87, 0.5], [-1.73, 1], [0.87, 0.5], [1.73, 1]], lines: [[2, 1, 0], [0, 3, 4], [0, 5, 6]] };
const CROSS = { nodes: [[-1, 0], [0, 0], [1, 0], [0, -1], [0, 1]], lines: [[0, 1, 2], [3, 1, 4]] };
const TRI6 = { nodes: [[0, -1.6], [-1.85, 1.6], [1.85, 1.6], [-0.92, 0], [0, 1.6], [0.92, 0]], lines: [[0, 3, 1], [1, 4, 2], [2, 5, 0]] };
const TRI9 = { nodes: [[0, -2.2], [-2.5, 2.2], [2.5, 2.2], [-0.83, -0.73], [-1.67, 0.73], [-0.83, 2.2], [0.83, 2.2], [1.67, 0.73], [0.83, -0.73]], lines: [[0, 3, 4, 1], [1, 5, 6, 2], [2, 7, 8, 0]] };

// square grid of cells (strings); letters are highlighted
function cells(rows, { s = 48, label = 'grid', maxw = 240 } = {}) {
  const n = rows[0].length, m = rows.length, W = n * s + 12, H = m * s + 12;
  let g = '';
  rows.forEach((row, r) => row.forEach((v, c) => {
    if (v === null) return;
    const x = 6 + c * s, y = 6 + r * s, letter = /^[A-Z?]$/.test(v);
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${letter ? SUN : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    if (v !== '') g += T(x + s / 2, y + s / 2 + 7, v, { size: 20, fill: letter ? CORAL : INK, font: 'Signika, sans-serif' });
  }));
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(maxw, W)}px"`);
}
// a row of boxes for a number pattern
function seq(list, { label = '' } = {}) {
  const s = 46, W = list.length * s + 12;
  let g = '';
  list.forEach((v, i) => {
    const x = 6 + i * s, q = v === '?';
    g += `<rect x="${x}" y="6" width="${s}" height="${s}" fill="${q ? SUN : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
    g += T(x + s / 2, 6 + s / 2 + 7, String(v), { size: 18, fill: q ? CORAL : INK, font: 'Signika, sans-serif' });
  });
  return svg(`0 0 ${W} ${s + 12}`, g, label || `The pattern ${list.join(', ')}`, `style="max-width:${Math.min(W, 470)}px"`);
}
// a month calendar starting on weekday `first` (0 = Monday), `days` long; hl: dates to circle
function calendar(first, days, { hl = [], hide = false, label = '' } = {}) {
  const s = 40, W = 7 * s + 12, rows = Math.ceil((first + days) / 7), H = 34 + rows * s + 8;
  const heads = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  let g = `<rect x="6" y="6" width="${7 * s}" height="26" rx="6" fill="#cdeffd" stroke="${INK}" stroke-width="2"/>`;
  heads.forEach((h, i) => { g += T(6 + i * s + s / 2, 24, h, { size: 12 }); });
  for (let d = 1; d <= days; d++) {
    const k = first + d - 1, x = 6 + (k % 7) * s, y = 34 + Math.floor(k / 7) * s, on = hl.includes(d);
    g += `<rect x="${x}" y="${y}" width="${s}" height="${s}" fill="${on ? SUN : '#fff'}" stroke="#b9c3d4" stroke-width="1"/>`;
    if (!hide || on) g += T(x + s / 2, y + s / 2 + 6, String(d), { size: 15, fill: on ? CORAL : INK });
  }
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}
// tick-and-cross reasoning table
function tickTable(rowNames, colNames, marks, { label = 'reasoning table' } = {}) {
  const cw = 86, rw = 92, h = 36, W = rw + colNames.length * cw + 12, H = h * (rowNames.length + 1) + 12;
  let g = `<rect x="6" y="6" width="${W - 12}" height="${h}" fill="#cdeffd" stroke="${INK}" stroke-width="2"/>`;
  colNames.forEach((c, j) => { g += T(6 + rw + j * cw + cw / 2, 6 + h / 2 + 5, c, { size: 13 }); });
  rowNames.forEach((r, i) => {
    const y = 6 + (i + 1) * h;
    g += `<rect x="6" y="${y}" width="${W - 12}" height="${h}" fill="${i % 2 ? '#fff' : '#fffaf0'}" stroke="${INK}" stroke-width="1"/>`;
    g += T(6 + rw / 2, y + h / 2 + 5, r, { size: 14 });
    colNames.forEach((c, j) => { const m = marks[i][j]; if (m) g += T(6 + rw + j * cw + cw / 2, y + h / 2 + 7, m === 'y' ? '✓' : '✗', { size: 20, fill: m === 'y' ? '#1a9e5a' : CORAL }); });
  });
  for (let j = 0; j <= colNames.length; j++) g += `<line x1="${6 + rw + j * cw - (j === colNames.length ? 0 : 0)}" y1="6" x2="${6 + rw + j * cw}" y2="${H - 6}" stroke="${INK}" stroke-width="1"/>`;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${Math.min(W, 400)}px"`);
}

// ---------- t10 · Magic number shapes ----------
const t10 = {
  id: 'p3t10',
  title: 'Magic Number Shapes',
  intro: 'In a <b>number shape</b>, you place numbers in circles so that every line adds up to the same total. The secret is the circle where lines <b>meet</b>: it is counted in more than one line, so find it first.',
  skills: ['Find the shared circle', 'Total of all lines', 'Pair up what is left'],
  img: { src: 'img/p3/t10-banner.webp', alt: 'Pupils in a classroom games corner placing round cards into circles on a large mat shaped like a star and a triangle, while their teacher smiles' },
  explore: {
    setup: 'For the class games corner, Y Đăm puts the number cards <b>1 to 7</b> into the circles of this Y shape. Each line of 3 circles must add up to <b>12</b>. Which card goes in the middle?',
    art: () => numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles: a middle circle with three arms of 2 circles each. The middle circle is marked with a question mark' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'There are so many ways to place 7 cards. Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>middle</b>. It is in all 3 lines! Add up the three lines: 12 × 3 = 36.' },
      { who: 'aisyah', text: 'But the cards only add up to 1 + 2 + 3 + 4 + 5 + 6 + 7 = 28.' },
      { who: 'leo', mood: 'teach', text: 'The extra 36 − 28 = 8 comes from the middle card being counted <b>2 extra times</b>. So the middle is 8 ÷ 2 = <b>4</b>.' },
      { who: 'arjun', mood: 'happy', text: 'Each arm then needs 12 − 4 = 8: <b>1 + 7</b>, <b>2 + 6</b> and <b>3 + 5</b>. Done!' },
    ],
  },
  keys: [
    { title: 'Find the shared circle', text: 'A circle in more than one line is the key. Find it first.' },
    { title: 'All lines − all numbers', text: '(Line total × number of lines) − (sum of the numbers) = the extra counting of the shared circles.' },
    { title: 'Share the extra', text: 'Divide the extra by how many extra times the circle is counted.' },
    { title: 'Pair up', text: 'With the shared circle known, pair the other numbers to make the rest of each line.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Put <b>1, 2, 3, 4, 5</b> in the circles so that the line across and the line down both add up to <b>9</b>. Which number goes in the middle?',
      art: numShape(CROSS.nodes, CROSS.lines, ['', '?', '', '', ''], { label: 'A cross of 5 circles: a middle circle with one circle above, below, left and right' }),
      template: '{0}', blanks: [{ answer: 3 }],
      hint: '2 lines × 9 = 18. The numbers add up to 15.',
      solution: ['Two lines: 9 × 2 = 18. The numbers: 1 + 2 + 3 + 4 + 5 = 15.', 'The middle is counted once extra: 18 − 15 = <b>3</b>', 'Then 1 + 5 across and 2 + 4 down: each line is 9.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Put <b>2, 4, 6, 8, 10</b> in this cross so that each line adds up to <b>18</b>. Which number goes in the middle?',
      art: numShape(CROSS.nodes, CROSS.lines, ['', '?', '', '', ''], { label: 'A cross of 5 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: '18 × 2 − (2 + 4 + 6 + 8 + 10) = ?',
      solution: ['36 − 30 = <b>6</b>', 'Then 2 + 10 and 4 + 8 make each line 18.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Put <b>1 to 6</b> in the circles of this triangle so that each side adds up to <b>9</b>. What do the three <b>corner</b> numbers add up to?',
      art: numShape(TRI6.nodes, TRI6.lines, ['A', 'A', 'A', '', '', ''], { label: 'A triangle of 6 circles: 3 corners marked A and 3 circles in the middle of the sides' }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Each corner is on 2 sides, so it is counted twice.',
      solution: ['Three sides: 9 × 3 = 27. The numbers: 1 + 2 + … + 6 = 21.', 'The corners are counted once extra: 27 − 21 = <b>6</b>', 'So the corners are 1, 2 and 3.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Now each side of the same triangle must add up to <b>12</b>, still using <b>1 to 6</b>. Find the sum of the corners, and the number between the corners 5 and 6.',
      art: numShape(TRI6.nodes, TRI6.lines, ['4', '5', '6', '', 'B', ''], { label: 'A triangle of 6 circles with corners 4, 5 and 6, and the circle between 5 and 6 marked B' }),
      template: 'corners: {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 15, label: 'corners' }, { answer: 1, label: 'B' }],
      hint: '12 × 3 − 21 = the corners.',
      solution: ['36 − 21 = <b>15</b> = 4 + 5 + 6', 'B: 12 − 5 − 6 = <b>1</b>', 'The others: 12 − 4 − 5 = 3 and 12 − 6 − 4 = 2.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Put <b>2, 4, 6, 8, 10, 12, 14</b> in this Y shape so that each line of 3 adds up to <b>24</b>. Which number goes in the middle?',
      art: numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 8 }],
      hint: 'The middle is counted 2 extra times.',
      solution: ['Lines: 24 × 3 = 72. Numbers: 2 + 4 + … + 14 = 56.', '72 − 56 = 16, and 16 ÷ 2 = <b>8</b>', 'The arms are 2 + 14, 4 + 12 and 6 + 10.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In this <b>magic square</b>, the numbers 1 to 9 are used once each. Every row, column and diagonal adds up to <b>15</b>. Find A and B.',
      art: cells([['2', 'A', '6'], ['9', '5', '1'], ['4', '3', 'B']], { label: 'A 3 by 3 magic square: top row 2, A, 6; middle row 9, 5, 1; bottom row 4, 3, B' }),
      template: 'A = {0} &nbsp;&nbsp; B = {1}', blanks: [{ answer: 7, label: 'A' }, { answer: 8, label: 'B' }],
      hint: 'Use the top row for A and the bottom row for B.',
      solution: ['Top row: 15 − 2 − 6 = <b>7</b>', 'Bottom row: 15 − 4 − 3 = <b>8</b>', 'Check the diagonal: 2 + 5 + 8 = 15 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mỷ puts <b>1 to 7</b> in the Y shape with <b>1</b> in the middle. Every line has the same total. What is that total?',
      art: numShape(Y.nodes, Y.lines, ['1', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with 1 in the middle' }),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'All three lines together = 28 + 1 + 1. Why?',
      solution: ['The three lines count every number once, and the middle 2 extra times: 28 + 2 × 1 = 30.', 'One line: 30 ÷ 3 = <b>10</b>', 'Arms: 2 + 7, 3 + 6, 4 + 5.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using <b>1 to 7</b> in the Y shape, every line must have the same total. What is the <b>biggest</b> number that can go in the middle?',
      art: numShape(Y.nodes, Y.lines, ['?', '', '', '', '', '', ''], { label: 'A Y shape of 7 circles with the middle circle marked' }),
      template: '{0}', blanks: [{ answer: 7 }],
      hint: '28 + 2 × middle must share equally into 3 lines. Try 7.',
      solution: ['With 7 in the middle: 28 + 14 = 42, and 42 ÷ 3 = 14 per line.', 'The arms need 14 − 7 = 7: 1 + 6, 2 + 5, 3 + 4. It works!', 'So the biggest middle is <b>7</b>. (The middle can be 1, 4 or 7.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Put <b>1 to 9</b> in this bigger triangle so that each side of 4 circles adds up to <b>17</b>. What do the three corners add up to?',
      art: numShape(TRI9.nodes, TRI9.lines, ['A', 'A', 'A', '', '', '', '', '', ''], { label: 'A triangle of 9 circles, 4 on each side, with the 3 corners marked A', maxw: 320 }),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: '17 × 3 − (1 + 2 + … + 9) = ?',
      solution: ['Sides: 17 × 3 = 51. Numbers: 1 + 2 + … + 9 = 45.', 'Corners: 51 − 45 = <b>6</b>, so they are 1, 2 and 3.', 'One way: 1, 5, 9, 2 / 2, 4, 8, 3 / 3, 6, 7, 1.'] },
  ],
  adult: '<b>Programme link:</b> uses addition within 1000 (GDPT 2018 Grades 2 to 3). Number shapes ("magic figures") are enrichment, common in Vietnamese olympiad practice such as Violympic: they train the heuristic of finding the key piece and reasoning about totals, beyond the programme content.<br><b>Common mistakes:</b> trying numbers at random; forgetting that a corner sits on two sides.<br><b>Tip:</b> use number cards on paper circles so your child can move them freely and check each line.',
};

// ---------- t11 · Reasoning with a table ----------
const t11 = {
  id: 'p3t11',
  title: 'Reasoning with a Table',
  intro: 'Some puzzles give clues like "Mỷ is not the one who…". Draw a <b>table</b> with people down the side and choices across the top. Put <b>✗</b> for every "no", and <b>✓</b> when only one choice is left. Each row and each column gets exactly one ✓.',
  skills: ['Turn clues into ✗', 'One ✓ per row and column', 'Fill in the last one'],
  img: { src: 'img/p3/t11-banner.webp', alt: 'A busy school canteen at recess, with pupils queueing at a drinks counter for cocoa milk, pink strawberry milk and soy milk' },
  explore: {
    setup: 'At recess, Y Đăm, Mỷ and Minh each buy a different drink: <b>cocoa milk</b>, <b>sugarcane juice</b> or <b>soy milk</b>.<br>• Mỷ\'s drink is not soy milk.<br>• Y Đăm sits with the sugarcane-juice drinker.<br>• Minh walked to the canteen with the sugarcane-juice drinker.<br>• Y Đăm doesn\'t like soy milk.<br>Who bought which drink?',
    art: () => tickTable(['Y Đăm', 'Mỷ', 'Minh'], ['cocoa', 'sugarcane', 'soy'], [['y', 'n', 'n'], ['n', 'y', 'n'], ['n', 'n', 'y']], { label: 'A reasoning table with Y Đăm, Mỷ and Minh down the side and cocoa, sugarcane and soy across the top. Y Đăm: cocoa ticked. Mỷ: sugarcane ticked. Minh: soy ticked. All other boxes crossed' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Four clues, three drinks… my head is spinning.' },
      { who: 'leo', mood: 'teach', text: 'Draw a table! Clue 1: ✗ for Mỷ and soy milk. Clue 2: Y Đăm sits <b>with</b> the sugarcane-juice drinker, so he isn\'t it: ✗. Clue 3: ✗ for Minh and sugarcane juice. Clue 4: ✗ for Y Đăm and soy milk.' },
      { who: 'arjun', text: 'Look at the sugarcane-juice column: Y Đăm ✗, Minh ✗. So <b>Mỷ</b> has sugarcane juice ✓!' },
      { who: 'leo', mood: 'teach', text: 'A ✓ means the rest of that row and column get ✗. Now look at the soy-milk column.' },
      { who: 'weiming', mood: 'happy', text: 'Soy milk: Mỷ ✗, Y Đăm ✗, so it\'s mine ✓. Y Đăm gets the last one: <b>cocoa milk</b>.' },
      { who: 'aisyah', text: 'Every row and every column has exactly one ✓. That\'s how you know it\'s finished.' },
    ],
  },
  keys: [
    { title: 'Draw the table', text: 'People down the side, choices across the top.' },
    { title: '"Not" means ✗', text: '"A is with the X person" also means A is not X.' },
    { title: 'One ✓ each', text: 'When a row or column has only one empty box, it gets the ✓. Then ✗ the rest of its row and column.' },
    { title: 'Still stuck?', text: 'If two answers still fit, look for a clue you haven\'t used yet.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Mai, Y Đăm and Minh each play a different sport: shuttlecock kicking (<i>đá cầu</i>), football or swimming.<br>• Mai does not play đá cầu or football.<br>• Y Đăm does not play đá cầu.<br>Who plays <b>đá cầu</b>?',
      options: ['Mai', 'Y Đăm', 'Minh'], answer: [2],
      hint: 'Mai must swim. Who is left for đá cầu?',
      solution: ['Mai: not đá cầu or football, so <b>swimming</b>.', 'Y Đăm: not đá cầu and not swimming (taken), so football.', '<b>Minh</b> plays đá cầu.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Mỷ, Y Đăm and Minh each have a different pet: a cat, a dog or a hamster.<br>• Mỷ\'s pet is not the dog.<br>• Y Đăm\'s pet is not the dog or the cat.<br>Whose pet is the <b>cat</b>?',
      options: ['Mỷ', 'Y Đăm', 'Minh'], answer: [0],
      hint: 'Start with Y Đăm.',
      solution: ['Y Đăm: the hamster.', 'Mỷ: not the dog, and the hamster is taken, so the <b>cat</b>.', 'Minh has the dog.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'Y Đăm, Mai and Mỷ each like a different fruit: durian, mango or rambutan.<br>• Mai lives in the same apartment block as the durian lover.<br>• Mỷ doesn\'t like mango or durian.<br>• The rambutan lover is shorter than Y Đăm.<br>Which fruit does <b>Mai</b> like?',
      options: ['Durian', 'Mango', 'Rambutan'], answer: [1],
      hint: '"Lives in the same apartment block as the durian lover" means Mai is not the durian lover.',
      solution: ['Mỷ: not mango, not durian → rambutan.', 'Y Đăm is not the rambutan lover (he is taller than them), and Mai is not the durian lover.', 'So Y Đăm likes durian and Mai likes <b>mango</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Minh, Mai, Y Đăm and Mỷ are each in a different after-school club: Chess, Choir, Robotics or Vovinam.<br>• Mai is not in Choir or Chess.<br>• Minh is not in Chess or Robotics.<br>• Mỷ is not in Robotics or Vovinam.<br>• Y Đăm is not in Choir.<br>• Minh takes the same bus as the Choir member.<br>Who is in <b>Vovinam</b>?',
      options: ['Minh', 'Mai', 'Y Đăm', 'Mỷ'], answer: [0],
      hint: 'The last clue means Minh is not in Choir. What is left for him?',
      solution: ['Minh: not Chess, Robotics or Choir → <b>Vovinam</b>.', 'Choir: not Mai, Y Đăm or Minh → Mỷ.', 'Mai: not Choir or Chess → Robotics. Y Đăm: Chess.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ\'s three cousins in Đồng Văn, Páo, Dình and Pà, are 8, 9 and 10 years old, one age each.<br>• Páo is older than Dình.<br>• Pà is not the oldest.<br>• Dình is not the youngest.<br>How old is Pà?',
      template: '{0} years old', blanks: [{ answer: 8 }],
      hint: 'Dình is not the youngest, but Páo is older than him.',
      solution: ['Dình is not 8, and Páo is older, so Dình is 9 and Páo is 10.', 'Pà is <b>8</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Mr Long, Mrs Lan and Ms Hạnh teach Maths, English and Music, one subject each.<br>• Mr Long and the Maths teacher are neighbours.<br>• Mrs Lan is older than the English teacher.<br>• The English teacher is older than Mr Long.<br>Who teaches <b>English</b>?',
      options: ['Mr Long', 'Mrs Lan', 'Ms Hạnh'], answer: [2],
      hint: 'Which teachers can\'t be the English teacher?',
      solution: ['Mrs Lan and Mr Long are both compared with the English teacher, so neither of them teaches English.', '<b>Ms Hạnh</b> teaches English.', 'Mr Long is not Maths either, so he teaches Music, and Mrs Lan teaches Maths.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Mỷ, Minh, Mai and Y Đăm run in a stilt race (<i>đi cà kheo</i>) at the village fair.<br>• Mai beats Y Đăm.<br>• Minh beats Mai but not Mỷ.<br>• No two of them finish together.<br>Who comes <b>second</b>?',
      options: ['Mỷ', 'Minh', 'Mai', 'Y Đăm'], answer: [1],
      hint: 'Put them in a line: who is in front of whom?',
      solution: ['Mỷ beats Minh, Minh beats Mai, Mai beats Y Đăm.', 'Order: Mỷ, <b>Minh</b>, Mai, Y Đăm.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'The four friends each buy a different snack at the night market: a fried spring roll (nem rán), a bánh mì, fresh spring rolls (gỏi cuốn) or a cup of chè.<br>• Y Đăm and Mỷ both say "No fried spring roll for me!"<br>• Mai doesn\'t eat fried food, and the nem rán is fried.<br>• The bánh mì eater is a boy.<br>• Mai sits next to the gỏi cuốn eater.<br>What does <b>Mỷ</b> eat?',
      options: ['Nem rán', 'Bánh mì', 'Gỏi cuốn', 'Chè'], answer: [2],
      hint: 'Who is left for the nem rán? Then who has the bánh mì?',
      solution: ['Nem rán: not Y Đăm, Mỷ or Mai → Minh.', 'Bánh mì: a boy, and Minh is taken → Y Đăm.', 'Mai is not the gỏi cuốn eater → chè. Mỷ has the <b>gỏi cuốn</b>.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Three friends own a red, a blue and a green bicycle, one each.<br>• Mỷ\'s bicycle is not red.<br>• Y Đăm\'s bicycle is not blue.<br>• Minh\'s bicycle is not red or green.<br>Who owns the <b>red</b> bicycle?',
      options: ['Mỷ', 'Y Đăm', 'Minh'], answer: [1],
      hint: 'Start with Minh.',
      solution: ['Minh: blue.', 'Red: not Mỷ, not Minh → <b>Y Đăm</b>.', 'Mỷ: green.'] },
  ],
  adult: '<b>Programme link:</b> enrichment: logic puzzles with tables are not in the GDPT 2018 content, but they build mathematical thinking and reasoning (tư duy và lập luận toán học) and the strategy "make a table / systematic list", and are common in Vietnamese enrichment books.<br><b>Common mistakes:</b> reading "A sits with the X person" without realising A is not X; forgetting to cross out the rest of a column after a ✓.<br><b>Tip:</b> after solving, check every clue against the answer one by one.',
};

// ---------- t12 · Number patterns ----------
const t12 = {
  id: 'p3t12',
  title: 'Number Patterns',
  intro: 'A <b>number pattern</b> follows a rule. Look at the jump from each number to the next. If the jumps are messy, try looking at <b>every other number</b>, or check whether each number comes from the <b>two before it</b>.',
  skills: ['Find the jump', 'Every other number', 'Add the two before'],
  img: { src: 'img/p3/t12-banner.webp', alt: 'Three pupils hopping along a winding path of colourful round stepping stones of different sizes in a school garden, with a flame tree and a lotus pond' },
  explore: {
    setup: 'Nghé writes a number train on the whiteboard: <b>3, 8, 4, 10, 5, 12, ?, ?</b>. The numbers go up and down. What comes next?',
    art: () => seq([3, 8, 4, 10, 5, 12, '?', '?'], { label: 'The number train 3, 8, 4, 10, 5, 12 followed by two blank boxes' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '3 to 8 is +5, 8 to 4 is −4, 4 to 10 is +6… The jumps don\'t follow a rule.' },
      { who: 'leo', mood: 'teach', text: 'When the numbers jump up and down, look at <b>every other number</b>. 1st, 3rd, 5th: <b>3, 4, 5</b>. 2nd, 4th, 6th: <b>8, 10, 12</b>.' },
      { who: 'aisyah', text: 'Two patterns zipped together! One goes up by 1, the other goes up by 2.' },
      { who: 'weiming', mood: 'happy', text: 'So the next two are <b>6</b> and <b>14</b>.' },
      { who: 'leo', mood: 'teach', text: 'Here\'s another kind: 1, 1, 2, 3, 5, 8… Each number is the <b>sum of the two before it</b>. Next: 5 + 8 = 13.' },
    ],
  },
  keys: [
    { title: 'Find the jump', text: 'Work out what you add, take away, multiply or divide to get from one number to the next.' },
    { title: 'Jumps that grow', text: 'Sometimes the jump itself has a pattern: +1, +2, +3, …' },
    { title: 'Every other number', text: 'If the numbers bounce up and down, split them into two patterns.' },
    { title: 'Two before', text: 'Check if each number is the sum of the two numbers before it.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([5, 12, 19, 26, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 33 }, { answer: 40 }],
      hint: 'What is the jump each time?', solution: ['Each jump is +7.', '26 + 7 = <b>33</b>, 33 + 7 = <b>40</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the next number.',
      art: seq([96, 88, 80, 72, '?']),
      template: '{0}', blanks: [{ answer: 64 }],
      hint: 'The numbers are going down.', solution: ['Each jump is −8.', '72 − 8 = <b>64</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the next number.',
      art: seq([1, 2, 4, 8, 16, '?']),
      template: '{0}', blanks: [{ answer: 32 }],
      hint: 'The jumps are getting bigger. Try multiplying.', solution: ['Each number is double the one before.', '16 × 2 = <b>32</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the next number.',
      art: seq([2, 3, 5, 8, 12, 17, '?']),
      template: '{0}', blanks: [{ answer: 23 }],
      hint: 'Write down the jumps: +1, +2, …', solution: ['The jumps are +1, +2, +3, +4, +5, so the next is +6.', '17 + 6 = <b>23</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([1, 2, 3, 5, 8, 13, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 21 }, { answer: 34 }],
      hint: 'Look at 2 + 3, 3 + 5, 5 + 8…', solution: ['Each number is the sum of the two before.', '8 + 13 = <b>21</b>, 13 + 21 = <b>34</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Find the next two numbers.',
      art: seq([20, 3, 18, 6, 16, 9, '?', '?']),
      template: '{0}, {1}', blanks: [{ answer: 14 }, { answer: 12 }],
      hint: 'Look at every other number.', solution: ['1st, 3rd, 5th: 20, 18, 16 (−2). Next: <b>14</b>', '2nd, 4th, 6th: 3, 6, 9 (+3). Next: <b>12</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Find the next number.',
      art: seq([1, 4, 9, 16, 25, '?']),
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Jumps: +3, +5, +7, … Or try 1 × 1, 2 × 2, …', solution: ['The jumps are +3, +5, +7, +9, so the next is +11: 25 + 11 = <b>36</b>', 'These are 1 × 1, 2 × 2, 3 × 3, … and 6 × 6 = 36.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find the next number.',
      art: seq([2, 6, 18, 54, '?']),
      template: '{0}', blanks: [{ answer: 162 }],
      hint: 'How many times bigger is each number?', solution: ['Each number is 3 times the one before.', '54 × 3 = <b>162</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The pattern <b>3, 7, 11, 15, …</b> goes on. What is the <b>20th</b> number?',
      template: '{0}', blanks: [{ answer: 79 }],
      hint: 'From the 1st to the 20th number there are 19 jumps of 4.', solution: ['19 jumps of 4: 19 × 4 = 76', '3 + 76 = <b>79</b>'] },
  ],
  adult: '<b>Programme link:</b> number patterns (dãy số theo quy luật) are not a separate GDPT 2018 topic, but simple counting-on patterns appear in Grades 1 to 3 and doubling or tripling uses the Grade 3 times tables. Interleaved patterns, growing jumps and "add the two before" (the Fibonacci pattern) are enrichment, and a favourite of Vietnamese olympiad practice.<br><b>Common mistakes:</b> counting 20 jumps for the 20th number (there are 19); giving up when the first two jumps differ.<br><b>Tip:</b> always write the jumps underneath the pattern in a different colour.',
};

// ---------- t13 · Number tables and calendars ----------
const t13 = {
  id: 'p3t13',
  title: 'Number Tables and Calendars',
  intro: 'A calendar is a <b>number table</b>. Moving one box <b>right</b> adds 1; moving one box <b>down</b> adds 7, because a week has 7 days. Know one date and its day, and you can work out the whole month.',
  skills: ['Right is +1, down is +7', 'Count in weeks', 'Patterns in a box of dates'],
  img: { src: 'img/p3/t13-banner.webp', alt: 'A mother lifting her son on a step stool to circle a date on a blank wall calendar in the kitchen, as his little sister watches' },
  explore: {
    setup: 'Minh says, "Tell me one date and its day, and I can make the whole month\'s calendar!" Mỷ is counting down to Children\'s Day on 1 June, so she tests him with May: "The <b>5th</b> is a <b>Monday</b>, and May has <b>31</b> days."',
    img: { src: 'img/p3/t13-explore.webp', alt: 'Minh proudly holding up a hand-drawn calendar grid in a classroom while Mỷ looks on, amazed' },
    art: () => calendar(3, 31, { hl: [5, 12, 19, 26], label: 'A 31-day month calendar with Monday first. The 1st falls on a Thursday, and the Mondays 5, 12, 19 and 26 are highlighted' }),
    steps: [
      { who: 'weiming', mood: 'happy', text: 'Monday 5th. Down one row is +7: Mondays are 5, 12, 19, 26.' },
      { who: 'chloe', mood: 'think', text: 'And the 1st? That\'s before the 5th.' },
      { who: 'weiming', text: 'Count back: 4th Sunday, 3rd Saturday, 2nd Friday, <b>1st Thursday</b>. Then fill in the rows!' },
      { who: 'leo', mood: 'teach', text: 'In a calendar, <b>right is +1</b> and <b>down is +7</b>. Up is −7 and left is −1.' },
      { who: 'chloe', mood: 'think', text: 'What day is the 31st then?' },
      { who: 'leo', mood: 'teach', text: '31 = 26 + 5. Five days after Monday is <b>Saturday</b>.' },
    ],
  },
  keys: [
    { title: 'Right +1, down +7', text: 'Across a row the dates go up by 1. Down a column they go up by 7.' },
    { title: 'Same day, every 7', text: 'Dates 7, 14, 21, 28 days apart fall on the same day of the week.' },
    { title: 'Three in a column', text: 'Three dates in a column add up to 3 × the middle one.' },
    { title: 'Other tables', text: 'In any number table, find how much you add going right and going down.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The <b>12th</b> of a month is a <b>Tuesday</b>. What day is the <b>19th</b>?',
      options: ['Monday', 'Tuesday', 'Wednesday', 'Saturday'], answer: [1],
      hint: '19 − 12 = ?', solution: ['19 is 7 days after 12.', 'Same day: <b>Tuesday</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The <b>3rd</b> of a month is a <b>Friday</b>. What is the date of the <b>fourth</b> Friday?',
      template: '{0}th', blanks: [{ answer: 24 }],
      hint: 'Fridays: 3, 10, …', solution: ['Fridays: 3, 10, 17, 24', 'The fourth Friday is the <b>24th</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A hill market (<i>chợ phiên</i>) near Mỷ\'s home opens every <b>Sunday</b>. The <b>1st</b> of a <b>30</b>-day month is a Sunday. On how many days is the market open that month?',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'List them: 1, 8, …', solution: ['Sundays: 1, 8, 15, 22, 29', 'There are <b>5</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mai circles <b>three dates in one column</b> of a calendar. They add up to <b>48</b>. What is the <b>top</b> date?',
      art: calendar(2, 30, { hl: [9, 16, 23], hide: true, label: 'A calendar with three dates highlighted, one above the other in the same column; the other dates are hidden' }),
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The dates are middle − 7, middle and middle + 7.', solution: ['The three dates add up to 3 × the middle: middle = 48 ÷ 3 = 16', 'Top date: 16 − 7 = <b>9</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Y Đăm draws a <b>2 by 2</b> box around four dates on a calendar. The four dates add up to <b>52</b>. What is the <b>smallest</b> date?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: 'If the smallest is A, the others are A + 1, A + 7 and A + 8.', solution: ['A + (A + 1) + (A + 7) + (A + 8) = 4 × A + 16 = 52', '4 × A = 36, so A = <b>9</b>', 'Check: 9 + 10 + 16 + 17 = 52 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The numbers <b>1 to 100</b> are written in a table, <b>10</b> in each row. Mỷ covers five numbers with a plus-shaped card: one in the middle and the ones above, below, left and right. They add up to <b>235</b>. What is the middle number?',
      art: cells([[null, 'm−10', null], ['m−1', 'm', 'm+1'], [null, 'm+10', null]], { s: 58, label: 'A plus shape of five boxes: m in the middle, m − 10 above, m + 10 below, m − 1 on the left and m + 1 on the right' }),
      template: '{0}', blanks: [{ answer: 47 }],
      hint: 'Going down a row adds 10. The four outside numbers balance out.', solution: ['(m − 10) + (m + 10) + (m − 1) + (m + 1) + m = 5 × m', 'm = 235 ÷ 5 = <b>47</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The numbers <b>1 to 40</b> are written in rows of <b>5</b>: 1 to 5 in row 1, 6 to 10 in row 2, and so on. In which row and column is <b>33</b>?',
      template: 'row {0}, column {1}', blanks: [{ answer: 7, label: 'row' }, { answer: 3, label: 'column' }],
      hint: 'Row 6 ends at 30.', solution: ['Row 6 ends at 6 × 5 = 30, so 31 to 35 are in row <b>7</b>.', '33 is the 3rd number in that row: column <b>3</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: '<b>1 January</b> is a <b>Monday</b>. January has 31 days. What day is <b>1 February</b>?',
      options: ['Monday', 'Wednesday', 'Thursday', 'Friday'], answer: [2],
      hint: '1 February is 31 days after 1 January. 31 = 4 weeks + ? days.', solution: ['31 days = 4 weeks + 3 days.', 'Monday + 3 days = <b>Thursday</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mỷ\'s birthday is on the <b>third Saturday</b> of the month. The <b>1st</b> of that month is a <b>Wednesday</b>. What is the date of her birthday?',
      template: '{0}th', blanks: [{ answer: 18 }],
      hint: 'Find the first Saturday, then add weeks.', solution: ['Wednesday 1st → Thursday 2nd → Friday 3rd → Saturday 4th.', 'Saturdays: 4, 11, 18. Her birthday is the <b>18th</b>.'] },
  ],
  adult: '<b>Programme link:</b> days of the week and the calendar are in GDPT 2018 <b>Grade 1</b>, days in a month in Grade 2, and months and years in Grade 3. Boxes of dates are a nice introduction to thinking with an unknown (finding a missing number is Grade 3, expressions with letters are Grade 4, and equations with letters are Grade 7), so questions d to f are enrichment.<br><b>Common mistakes:</b> counting the starting day as one of the days; mixing up +7 and +1.<br><b>Tip:</b> take an old calendar and play "I\'m thinking of four dates in a box that add up to…".',
};

// ---------- L2 · Maths in Life: the question you can't say no to ----------
const L2 = {
  id: 'p3L2',
  title: 'The Question You Can\'t Say No To',
  intro: 'Logic is about what <b>must</b> be true. With a few clever yes/no questions, Mỷ gets the answer she wants every time. Then try some puzzles about people who always tell the truth and people who always lie.',
  skills: ['Yes or no logic', 'If … then …', 'Truth-tellers and liars'],
  img: { src: 'img/p3/l2-banner.webp', alt: 'A school concert for Vietnamese Teachers\' Day, with pupils in animal costumes playing violins and a choir singing on stage while families clap in the audience' },
  explore: {
    setup: 'Mỷ wants her brother to come to her school\'s Teachers\' Day concert on Saturday. She says, "Answer my three questions with only <b>yes</b> or <b>no</b>, and honestly."<br>Q1: "Will you answer my next two questions honestly?" "Yes."<br>Q2: "If my third question is <i>Will you come to my concert?</i>, will your answer to it be the <b>same</b> as your answer to <b>this</b> question?"<br>Q3: "Will you come to my concert?"',
    steps: [
      { who: 'weiming', mood: 'think', text: 'What happens if her brother says YES to question 2?' },
      { who: 'leo', mood: 'teach', text: 'Then his answer to Q3 is the <b>same</b> as his answer to Q2, which was yes. So Q3 is <b>yes</b>.' },
      { who: 'aisyah', mood: 'think', text: 'And if he says NO to question 2?' },
      { who: 'leo', mood: 'teach', text: 'Then his answer to Q3 is <b>not</b> the same as his answer to Q2. Q2 was no, so Q3 is the opposite: <b>yes</b>!' },
      { who: 'chloe', mood: 'happy', text: 'Either way, he has to say yes. See you on Saturday!' },
      { who: 'leo', mood: 'think', text: 'Logic like this is a trap with no way out. Let\'s use the same careful thinking on some puzzles.' },
    ],
  },
  keys: [
    { title: 'Try every case', text: 'If something can only be yes or no, check what happens in each case.' },
    { title: 'If … then …', text: '"If it rains, sports day is indoors." If sports day was not indoors, it did not rain.' },
    { title: 'Truth-tellers and liars', text: 'A truth-teller\'s words are always true; a liar\'s are always false. Test each person both ways.' },
    { title: 'Look for a clash', text: 'If a guess leads to something impossible, the guess is wrong.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: '"If it rains, Sports Day moves into the hall." Sports Day was <b>not</b> in the hall. Did it rain?',
      options: ['Yes', 'No', 'Can\'t tell'], answer: [1],
      hint: 'If it had rained, where would Sports Day be?', solution: ['Rain would have moved Sports Day into the hall.', 'It wasn\'t in the hall, so it did <b>not</b> rain.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Everyone in the school choir can read music. Y Đăm cannot read music. Is Y Đăm in the choir?',
      options: ['Yes', 'No', 'Can\'t tell'], answer: [1],
      hint: 'If he were in the choir, what could he do?', solution: ['Every choir member reads music. Y Đăm doesn\'t.', 'So Y Đăm is <b>not</b> in the choir.'] },
    { id: 'c', level: 2, type: 'mcq', prompt: 'On Puzzle Island, everyone is either a <b>truth-teller</b> (always tells the truth) or a <b>liar</b> (always lies). You meet An, who says, "I am a truth-teller." What is An?',
      options: ['A truth-teller', 'A liar', 'You can\'t tell'], answer: [2],
      hint: 'Would a truth-teller say this? Would a liar?', solution: ['A truth-teller would say it (it\'s true).', 'A liar would also say it (it\'s a lie).', 'So <b>you can\'t tell</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'On Puzzle Island, Bảo says, "Dung is a liar." Dung says, "Bảo and I are both truth-tellers." Who is the truth-teller?',
      options: ['Only Bảo', 'Only Dung', 'Both', 'Neither'], answer: [0],
      hint: 'Suppose Dung is telling the truth. What goes wrong?', solution: ['If Dung told the truth, Bảo would be a truth-teller, so "Dung is a liar" would be true. Clash!', 'So Dung is a liar. Then Bảo\'s words are true: <b>only Bảo</b> is a truth-teller.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'There are three boxes. One has a prize. Exactly <b>one</b> label is true.<br>Box 1: "The prize is in this box."<br>Box 2: "The prize is not in this box."<br>Box 3: "The prize is not in Box 1."<br>Where is the prize?',
      options: ['Box 1', 'Box 2', 'Box 3'], answer: [1],
      hint: 'Try the prize in each box and count the true labels.', solution: ['Prize in Box 1: labels 1 and 2 are true. Two true ✗', 'Prize in Box 2: only label 3 is true ✓', 'Prize in Box 3: labels 2 and 3 are true ✗', 'The prize is in <b>Box 2</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Someone ate the last bánh bao. Exactly <b>one</b> of the four friends is telling the truth.<br>Y Đăm: "Mỷ ate it."<br>Mỷ: "Minh ate it."<br>Minh: "Mỷ is lying."<br>Mai: "I didn\'t eat it."<br>Who ate the bánh bao?',
      options: ['Y Đăm', 'Mỷ', 'Minh', 'Mai'], answer: [3],
      hint: 'Mỷ and Minh can\'t both lie, and can\'t both tell the truth. So one of them is the truth-teller.', solution: ['Exactly one of Mỷ and Minh tells the truth, so Y Đăm and Mai must both be lying.', 'Mai is lying, so <b>Mai</b> ate the bánh bao.', 'Check: Y Đăm ✗, Mỷ ✗, Minh ✓, Mai ✗. Exactly one true ✓'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'In Mỷ\'s three-question trick, her brother answers <b>NO</b> to question 2. What must his answer to question 3 be?',
      options: ['Yes', 'No', 'It could be either'], answer: [0],
      hint: 'NO to Q2 means Q3\'s answer is NOT the same as Q2\'s.', solution: ['Q2 was "no", and Q3 must be different from Q2.', 'So Q3 is <b>yes</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'On Puzzle Island: Hùng says, "Lan is a liar." Lan says, "Ngọc is a liar." Ngọc says, "Hùng and Lan are both liars." Who tells the truth?',
      options: ['Only Hùng', 'Only Lan', 'Only Ngọc', 'Hùng and Ngọc'], answer: [1],
      hint: 'Try "Hùng is a truth-teller" and follow it through.', solution: ['If Hùng tells the truth: Lan lies, so Ngọc tells the truth. But Ngọc says Hùng is a liar. Clash!', 'So Hùng lies: Lan tells the truth, so Ngọc lies. Ngọc\'s "both liars" is false (Lan isn\'t) ✓', '<b>Only Lan</b> tells the truth.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Two doors: one leads to the exit of Thủ Lệ Zoo in Hà Nội. Two keepers stand there. One always tells the truth and one always lies, but you don\'t know which is which. You ask one keeper, "Which door would the <b>other</b> keeper say leads to the exit?" He points to a door. What should you do?',
      options: ['Go through the door he points to', 'Go through the other door', 'Ask again'], answer: [1],
      hint: 'Try both cases: you asked the truth-teller, or you asked the liar.', solution: ['If you asked the truth-teller, he honestly reports the liar\'s wrong door.', 'If you asked the liar, he lies about the truth-teller\'s right door, so he points to the wrong one.', 'Either way he points to the wrong door: go through <b>the other door</b>.'] },
  ],
  adult: '<b>Programme link:</b> enrichment: logic puzzles are not in the GDPT 2018 content, but "test every case" and "spot a contradiction" are powerful reasoning habits.<br><b>Where the ideas come from:</b> the three-question trick is a playful version of a puzzle often told about the logician Raymond Smullyan, who wrote many books of truth-teller and liar puzzles (he called them knights and knaves). The two-doors puzzle is a classic of the same family.<br><b>Common mistakes:</b> deciding from only one case; thinking "I am a truth-teller" proves something.<br><b>Tip:</b> act the puzzles out, with one person wearing a "liar" hat.',
};

export default { p3t10: t10, p3t11: t11, p3t12: t12, p3t13: t13, p3L2: L2 };
