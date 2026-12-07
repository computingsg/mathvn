// P2 (Grade 2) Unit 6 · Logical Thinking — original content, Vietnamese context.
// Topics: missing digits in multiplication; missing digits in division; fill in the signs; number and shape patterns;
// shapes that stand for numbers; Maths in Life: footprint detectives; the hundred birds rhyme.
import { svg, T, INK } from './draw.js';

// a vertical (column) sum: rows of strings, op shown before the last-but-one row; '□' or letters are blanks
export function column(rows, op, { label = '' } = {}) {
  const w = Math.max(...rows.map(r => r.length)), cw = 30, W = (w + 1) * cw + 20, rh = 36;
  let g = '';
  rows.forEach((r, i) => {
    const y = 14 + i * rh + (i === rows.length - 1 ? 10 : 0);
    [...r.padStart(w, ' ')].forEach((ch, j) => {
      const x = 14 + (j + 1) * cw;
      if (ch === ' ') return;
      if (ch === '□' || /[A-Z]/.test(ch)) g += `<rect x="${x}" y="${y}" width="${cw - 4}" height="${rh - 8}" rx="4" fill="#fff4d1" stroke="${INK}" stroke-width="1.8"/>` + (ch === '□' ? '' : T(x + cw / 2 - 2, y + 21, ch, { size: 17, fill: '#ff6b5b', font: 'Baloo 2, sans-serif' }));
      else g += T(x + cw / 2 - 2, y + 22, ch, { size: 22, font: 'Baloo 2, sans-serif' });
    });
    if (i === rows.length - 2) g += T(22, y + 22, op, { size: 22 }) + `<line x1="12" y1="${y + rh + 2}" x2="${W - 6}" y2="${y + rh + 2}" stroke="${INK}" stroke-width="2.4"/>`;
  });
  return svg(`0 0 ${W} ${rows.length * rh + 30}`, g, label, `style="max-width:${Math.min(W, 260)}px"`);
}
// a row of shape tokens with a value: e.g. [['star',2],['tri',1]] = 15
const SHAPE = {
  star: (x, y) => `<polygon points="${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(k => { const r = k % 2 ? 7 : 15, a = -Math.PI / 2 + k * Math.PI / 5; return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`; }).join(' ')}" fill="#ffd84a" stroke="${INK}" stroke-width="1.6"/>`,
  tri: (x, y) => `<polygon points="${x},${y - 14} ${x + 14},${y + 11} ${x - 14},${y + 11}" fill="#4aa8ff" stroke="${INK}" stroke-width="1.6"/>`,
  sq: (x, y) => `<rect x="${x - 12}" y="${y - 12}" width="24" height="24" fill="#ff9fb8" stroke="${INK}" stroke-width="1.6"/>`,
  ci: (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#3dbb6b" stroke="${INK}" stroke-width="1.6"/>`,
  heart: (x, y) => `<path d="M${x} ${y + 12} C${x - 18} ${y - 2} ${x - 10} ${y - 16} ${x} ${y - 6} C${x + 10} ${y - 16} ${x + 18} ${y - 2} ${x} ${y + 12} z" fill="#ff6b5b" stroke="${INK}" stroke-width="1.6"/>`,
};
export function shapeSum(lines, { label = '' } = {}) {
  const rh = 40; let g = '', W = 0;
  lines.forEach(([items, res], i) => {
    let x = 20; const y = 22 + i * rh;
    items.forEach((it, k) => {
      if (k) { g += T(x - 2, y + 6, it.op || '+', { size: 18 }); x += 16; }
      g += SHAPE[it.s](x + 6, y); x += 34;
    });
    g += T(x + 4, y + 7, '= ' + res, { size: 18, anchor: 'start', font: 'Baloo 2, sans-serif' }); W = Math.max(W, x + 60);
  });
  return svg(`0 0 ${W} ${lines.length * rh + 8}`, g, label, `style="max-width:${Math.min(W, 380)}px"`);
}
const S = (s, op) => ({ s, op });
// footprints with a length marker
function footprint(len, { label = '' } = {}) {
  const h = len * 4;
  const g = `<ellipse cx="44" cy="${16 + h * 0.62}" rx="16" ry="${h * 0.32}" fill="#c98b4a" stroke="${INK}" stroke-width="1.6"/><ellipse cx="44" cy="${16 + h * 0.15}" rx="13" ry="${h * 0.16}" fill="#c98b4a" stroke="${INK}" stroke-width="1.6"/>` +
    `<path d="M82 14 v${h + 4} M76 14 h12 M76 ${18 + h} h12" stroke="${INK}" stroke-width="2"/>` + T(94, 20 + h / 2, `${len} cm`, { size: 15, anchor: 'start' });
  return svg(`0 0 160 ${h + 30}`, g, label || `A footprint ${len} cm long`, 'style="max-width:150px"');
}

// ---------- t12 · Missing digits in multiplication ----------
const t12 = {
  id: 'p2t12',
  title: 'Missing Digits in Multiplication',
  intro: 'In a <b>digit puzzle</b>, some digits of a written sum are hidden. Find them one at a time. Start with the <b>ones</b>: the ones digit of the answer comes from the ones digits being multiplied. Then use the tens, and always <b>check</b> at the end.',
  skills: ['Start with the ones', 'Think about carrying', 'Check by multiplying'],
  img: { src: 'img/p2/t12-banner.webp', alt: 'Two pupils do maths homework at a kitchen table with a plate of bánh da lợn (layered steamed cake) and bánh cam (sesame balls) between them.' },
  explore: {
    setup: 'Minh spilled pandan jam on his homework! In this multiplication, two digits are hidden. What are A and B?',
    img: { src: 'img/p2/t12-explore.webp', alt: 'Minh spreads his hands in dismay at green pandan jam smeared across his open exercise book, with toast and a jar of the jam on a plate beside it.' },
    art: () => column(['2A', '3', 'B9'], '×', { label: 'Column multiplication: 2 A times 3 equals B 9' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'A × 3 must end in 9. Which number times 3 ends in 9?' },
      { who: 'leo', mood: 'teach', text: 'Go through the 3 times table: 3, 6, 9… <b>3 × 3 = 9</b>. So A = <b>3</b>, and nothing is carried.' },
      { who: 'chloe', text: 'Now the tens: 2 × 3 = 6, so B = <b>6</b>.' },
      { who: 'leo', mood: 'teach', text: 'Check: 23 × 3 = 69 ✓' },
      { who: 'arjun', mood: 'happy', text: 'And if the tens come out bigger than you expect, something was carried. In 1A × 4 = 5B, the 4 tens became 5 tens, so A × 4 carried 1 ten.' },
    ],
  },
  keys: [
    { title: 'Ones first', text: 'The ones digit of the answer is the ones digit of (ones × number).' },
    { title: 'Times-table hunt', text: 'Ends in 9 with × 3? 3 × 3 = 9. Ends in 8 with × 4? 2 × 4 or 7 × 4.' },
    { title: 'Carrying', text: 'If the ones make 10 or more, carry the tens into the next column.' },
    { title: 'Check', text: 'Put the digits back and multiply.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the missing digit.',
      art: column(['1A', '2', '28'], '×', { label: '1 A times 2 equals 28' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'A × 2 ends in 8.', solution: ['A × 2 = 8, so A = <b>4</b>.', 'Check: 14 × 2 = 28 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the missing digit.',
      art: column(['32', '3', 'A6'], '×', { label: '32 times 3 equals A 6' }),
      template: 'A = {0}', blanks: [{ answer: 9 }], hint: '3 tens × 3.', solution: ['32 × 3 = 96, so A = <b>9</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the missing digit.',
      art: column(['A1', '5', '205'], '×', { label: 'A 1 times 5 equals 205' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'A tens × 5 = 20 tens.', solution: ['A × 5 = 20, so A = <b>4</b>.', 'Check: 41 × 5 = 205 ✓'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the missing digits.',
      art: column(['2A', '4', 'B2'], '×', { label: '2 A times 4 equals B 2' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 3, label: 'A' }, { answer: 9, label: 'B' }],
      hint: 'A × 4 ends in 2: A could be 3 or 8. Try both.', solution: ['If A = 3: 23 × 4 = 92. That fits B2 with B = 9.', 'If A = 8: 28 × 4 = 112, which has 3 digits, so it does not fit.', 'So A = <b>3</b> and B = <b>9</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The same letter is the same digit. Find A.',
      art: column(['2A', '3', '7A'], '×', { label: '2 A times 3 equals 7 A' }),
      template: 'A = {0}', blanks: [{ answer: 5 }],
      hint: '2 tens × 3 = 6 tens, but the answer has 7 tens. So A × 3 carried 1 ten: A × 3 is in the teens.',
      solution: ['A × 3 in the teens: 4 × 3 = 12, 5 × 3 = 15 or 6 × 3 = 18.', 'The ones digit must be A itself: only 5 × 3 = 15 ends in 5.', '25 × 3 = 75, so A = <b>5</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Find the missing digit.',
      art: column(['A5', '2', '150'], '×', { label: 'A 5 times 2 equals 150' }),
      template: 'A = {0}', blanks: [{ answer: 7 }], hint: '5 × 2 = 10: write 0, carry 1.', solution: ['A × 2 + 1 = 15, so A × 2 = 14 and A = <b>7</b>.', 'Check: 75 × 2 = 150 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The same letter is the same digit. Find A.',
      art: column(['AA', '3', '132'], '×', { label: 'A A times 3 equals 132' }),
      template: 'A = {0}', blanks: [{ answer: 4 }], hint: 'A × 3 ends in 2.', solution: ['A × 3 ends in 2: 4 × 3 = 12, so A = 4.', 'Check: 44 × 3 = 132 ✓ So A = <b>4</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find the missing digits.',
      art: column(['A3', 'B', '92'], '×', { label: 'A 3 times B equals 92' }),
      template: 'A = {0}, B = {1}', blanks: [{ answer: 2, label: 'A' }, { answer: 4, label: 'B' }],
      hint: '3 × B ends in 2. Which B works?', solution: ['3 × B ends in 2 only when B = 4 (3 × 4 = 12).', 'A3 × 4 = 92 means A3 = 23. A = <b>2</b>, B = <b>4</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Fill the three boxes with the digits 2, 3 and 4 (each once) to make the <b>biggest</b> answer.',
      art: column(['□□', '□', '???'], '×', { label: 'A 2-digit number times a 1-digit number, all digits missing' }),
      template: '{0}', blanks: [{ answer: 128 }], hint: 'Put the biggest digit as the number you multiply by? Try 32 × 4 and 42 × 3.',
      solution: ['42 × 3 = 126, 43 × 2 = 86, 32 × 4 = 128, 34 × 2 = 68, 23 × 4 = 92, 24 × 3 = 72.', 'The biggest is 32 × 4 = <b>128</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: the GDPT 2018 <b>Grade 2</b> programme has the 2 and 5 times tables; the 3 and 4 tables and multiplying a 2-digit number by a 1-digit number are <b>Grade 3</b>. Digit puzzles like these are classic Vietnamese enrichment (Toán nâng cao, Violympic) and train logical reasoning.<br><b>Common mistakes:</b> forgetting the carried digit; stopping at the first digit that fits without checking.<br><b>Tip:</b> write the times-table row next to the puzzle and look for the right ones digit.',
};

// ---------- t13 · Missing digits in division ----------
const t13 = {
  id: 'p2t13',
  title: 'Missing Digits in Division',
  intro: 'Every division has a matching multiplication: if <b>□ ÷ 4 = 12</b>, then <b>□ = 12 × 4</b>. Use this to find missing numbers. When digits are missing, try the times table and check each one.',
  skills: ['Turn ÷ into ×', 'Try the times table', 'Check by dividing'],
  img: { src: 'img/p2/t13-banner.webp', alt: 'A teacher gestures at a blank whiteboard while her pupils sit at their desks, thinking hard.' },
  explore: {
    img: { src: 'img/p2/t13-explore.webp', alt: 'Ms Hạnh points to the whiteboard while Mai holds a marker and thinks.' },
    setup: 'Mai\'s teacher, Ms Hạnh, writes a puzzle on the board: <b>4A ÷ 3 = 1B</b>. A and B are digits. What could they be? There is more than one answer!',
    steps: [
      { who: 'aisyah', mood: 'think', text: '4A is a number in the 40s. It must divide exactly by 3.' },
      { who: 'leo', mood: 'teach', text: 'Turn it round: <b>1B × 3 = 4A</b>. Which numbers from 10 to 19, times 3, land in the 40s?' },
      { who: 'arjun', text: '14 × 3 = 42, 15 × 3 = 45, 16 × 3 = 48. 13 × 3 = 39 is too small and 17 × 3 = 51 is too big.' },
      { who: 'leo', mood: 'teach', text: 'So there are <b>3</b> answers: 42 ÷ 3 = 14, 45 ÷ 3 = 15 and 48 ÷ 3 = 16.' },
      { who: 'chloe', mood: 'happy', text: 'If the teacher adds a clue like "A is odd", only 45 ÷ 3 = 15 is left.' },
    ],
  },
  keys: [
    { title: '÷ and × are partners', text: '48 ÷ 3 = 16 means 16 × 3 = 48.' },
    { title: 'Missing number first', text: '□ ÷ 5 = 7 → □ = 7 × 5 = 35.' },
    { title: 'Missing divisor', text: '40 ÷ □ = 8 → □ × 8 = 40 → □ = 5.' },
    { title: 'Try and check', text: 'List the times-table answers in the right range. A <b>remainder</b> is always smaller than the number you divide by.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the missing number.',
      template: '{0} ÷ 4 = 12', blanks: [{ answer: 48 }], hint: '12 × 4.', solution: ['12 × 4 = <b>48</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the missing number.',
      template: '35 ÷ {0} = 7', blanks: [{ answer: 5 }], hint: 'What times 7 is 35?', solution: ['5 × 7 = 35, so the missing number is <b>5</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the missing digit.',
      template: '2A ÷ 2 = 13 &nbsp;&nbsp; A = {0}', blanks: [{ answer: 6 }], hint: '13 × 2.', solution: ['13 × 2 = 26, so A = <b>6</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the story, how many different answers did 4A ÷ 3 = 1B have?',
      template: '{0}', blanks: [{ answer: 3 }], hint: '1B × 3 must be in the 40s.', solution: ['42, 45 and 48: <b>3</b> answers.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing digit.',
      template: 'A6 ÷ 4 = 14 &nbsp;&nbsp; A = {0}', blanks: [{ answer: 5 }], hint: 'Turn it into a multiplication: 14 × 4.',
      solution: ['14 × 4 = 40 + 16 = 56.', 'So A6 = 56 and A = <b>5</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>3</b> friends share some marbles equally. Each gets <b>15</b>, and <b>none</b> are left. How many marbles were there?',
      template: '{0}', blanks: [{ answer: 45 }], hint: '□ ÷ 3 = 15.', solution: ['15 × 3 = <b>45</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A 2-digit number divided by <b>4</b> gives <b>2A</b>, with nothing left over. The number ends in <b>2</b>. Find the number.',
      template: '{0}', blanks: [{ answer: 92 }], hint: 'List 20 × 4, 21 × 4, 22 × 4, … and stop at 2 digits.', solution: ['20 × 4 = 80, 21 × 4 = 84, 22 × 4 = 88, 23 × 4 = 92, 24 × 4 = 96. 25 × 4 = 100 has 3 digits.', 'Only <b>92</b> ends in 2.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find the missing digits.',
      template: '□□ ÷ 5 = 9 &nbsp;&nbsp; □□ = {0}', blanks: [{ answer: 45 }], hint: '9 × 5.', solution: ['9 × 5 = <b>45</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mỷ thinks of a number. She divides it by <b>2</b>, then divides the answer by <b>5</b>, and gets <b>3</b>. What was her number?',
      template: '{0}', blanks: [{ answer: 30 }], hint: 'Work backwards: 3 × 5, then × 2.', solution: ['3 × 5 = 15, then 15 × 2 = <b>30</b>.', 'Check: 30 ÷ 2 = 15, 15 ÷ 5 = 3 ✓'] },
  ],
  adult: '<b>Syllabus link:</b> partly within the GDPT 2018 <b>Grade 2</b> programme (the meaning of × and ÷ and the link between them). Finding an unknown factor or dividend and dividing by 3 and 4 are <b>Grade 3</b> content; digit puzzles are enrichment.<br><b>Common mistakes:</b> multiplying when the missing number is the divisor (35 ÷ □ = 7); not checking every possible digit.<br><b>Tip:</b> turn every division puzzle into a multiplication first.',
};

// ---------- t14 · Fill in the signs ----------
const t14 = {
  id: 'p2t14',
  title: 'Fill in the Signs',
  intro: 'In these puzzles, the numbers are given but the <b>signs</b> are missing. Decide where to put <b>+</b>, <b>−</b>, <b>×</b> or <b>÷</b> to make the answer right. Look at the size of the answer first: a big answer may need ×, a small one may need −.',
  skills: ['Look at the size of the answer', 'Try and adjust', 'Use the odd/even rule'],
  img: { src: 'img/p2/t14-banner.webp', alt: 'Four pupils sit cross-legged on a round rug playing a card game, with blank cards laid out between them.' },
  explore: {
    img: { src: 'img/p2/t14-explore.webp', alt: 'Y Đăm stands at the whiteboard with a marker and grins, while Minh, Mai and Mỷ think hard at their table.' },
    setup: 'Y Đăm writes <b>1 2 3 4 5</b> on the whiteboard and asks: "Put + or − between the numbers to make <b>5</b>." How can it be done?',
    steps: [
      { who: 'chloe', mood: 'think', text: 'If I put + everywhere: 1 + 2 + 3 + 4 + 5 = 15. That\'s 10 too much.' },
      { who: 'leo', mood: 'teach', text: 'Changing a + into a − takes that number away <b>twice</b> (once to remove it, once to subtract it). We need to lose 10, so change the sign in front of a number, or numbers, adding up to <b>5</b>.' },
      { who: 'weiming', text: '5 is just 5! So 1 + 2 + 3 + 4 − 5 = <b>5</b>.' },
      { who: 'aisyah', text: 'Or 2 + 3 = 5: 1 − 2 − 3 + 4 + 5 = <b>5</b>. And 1 + 4 = 5 doesn\'t work, because the sign before 1 can\'t change.' },
      { who: 'leo', mood: 'happy', text: 'Two answers! The trick of "half the difference" makes these puzzles quick.' },
    ],
  },
  keys: [
    { title: 'Start with all +', text: 'Add everything up first and see how far off you are.' },
    { title: 'Half the difference', text: 'Changing + n to − n makes the total 2 × n smaller.' },
    { title: 'Odd and even', text: 'Changing signs never changes whether the total is odd or even. 1 + 2 + 3 = 6 can never become 5.' },
    { title: 'Big answers', text: 'If the answer is much bigger than the numbers, try ×.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Fill in + or −.',
      template: '9 {0} 3 {1} 2 = 8', blanks: [{ answer: ['−', '-'], kind: 'text', label: 'first sign' }, { answer: ['+'], kind: 'text', label: 'second sign' }],
      hint: '9 + 3 is too big.', solution: ['9 − 3 + 2 = <b>8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in × or ÷.',
      template: '4 {0} 5 = 20 &nbsp;&nbsp; 20 {1} 5 = 4', blanks: [{ answer: ['×'], kind: 'text', label: 'first sign' }, { answer: ['÷', '/', ':'], kind: 'text', label: 'second sign' }],
      hint: '20 is bigger than 4 and 5.', solution: ['4 × 5 = 20 and 20 ÷ 5 = 4.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Fill in + or −.',
      template: '10 {0} 4 {1} 3 = 3', blanks: [{ answer: ['−', '-'], kind: 'text', label: 'first sign' }, { answer: ['−', '-'], kind: 'text', label: 'second sign' }],
      hint: 'The answer is small. Try taking away twice.', solution: ['10 − 4 − 3 = <b>3</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which one makes <b>1 2 3 4 = 4</b> true?',
      options: ['1 + 2 + 3 − 4', '1 − 2 + 3 + 4', '1 + 2 − 3 + 4', '1 × 2 + 3 − 4'], answer: 2,
      hint: 'Work out each one.', solution: ['1 + 2 + 3 − 4 = 2', '1 − 2 + 3 + 4 = 6', '1 + 2 − 3 + 4 = <b>4</b> ✓', '1 × 2 + 3 − 4 = 1'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Using only + and −, how many ways can you make <b>1 2 3 4 5 = 5</b>? (The 1 always has + in front.)',
      template: '{0} ways', blanks: [{ answer: 2 }], hint: 'All + gives 15. You must lose 10, so the numbers you change must add up to 5.',
      solution: ['Numbers from 2 to 5 that add up to 5: 5, or 2 + 3.', 'So <b>2</b> ways: 1 + 2 + 3 + 4 − 5 and 1 − 2 − 3 + 4 + 5.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Can you put + or − between <b>1 2 3 4</b> to make <b>5</b>?',
      options: ['Yes', 'No'], answer: 1, hint: '1 + 2 + 3 + 4 = 10, which is even. What happens to odd and even when you change a sign?',
      solution: ['Changing + n to − n takes away 2 × n, an even number.', 'So the total always stays even. 5 is odd: <b>no</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Fill in the signs (+, −, × or ÷). Each sign is used once.',
      template: '8 {0} 2 {1} 3 = 12', blanks: [{ answer: ['÷', '/', ':'], kind: 'text', label: 'first sign' }, { answer: ['×'], kind: 'text', label: 'second sign' }],
      hint: 'What can you do to 8 and 2 to make 4? Then 4 and 3 make 12.', solution: ['8 ÷ 2 = 4, and 4 × 3 = 12.', 'So 8 <b>÷</b> 2 <b>×</b> 3 = 12.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Put + or − between <b>8 7 6 5 4 3 2 1</b> to make <b>0</b>. How many numbers have a − in front of them, at the least?',
      template: '{0}', blanks: [{ answer: 3 }], hint: 'All + gives 36. The numbers with − must add up to half of 36.', solution: ['The numbers with − must add up to 18, and 8 must stay +.', '7 + 6 + 5 = 18 uses 3 numbers, and two numbers can be at most 7 + 6 = 13. So at least <b>3</b>. For example 8 − 7 − 6 − 5 + 4 + 3 + 2 + 1 = 0.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Which of these make <b>2 2 2 2 = 1</b> true? Choose all of them.',
      options: ['2 ÷ 2 + 2 − 2', '2 × 2 ÷ 2 ÷ 2', '2 + 2 − 2 × 2', '2 − 2 ÷ 2 + 2'], answer: [0, 1],
      hint: 'Remember: × and ÷ come before + and −.', solution: ['2 ÷ 2 + 2 − 2 = 1 + 2 − 2 = 1 ✓', '2 × 2 ÷ 2 ÷ 2 = 4 ÷ 2 ÷ 2 = 1 ✓', '2 + 2 − 2 × 2 = 4 − 4 = 0', '2 − 2 ÷ 2 + 2 = 2 − 1 + 2 = 3'] },
  ],
  adult: '<b>Syllabus link:</b> partly within the GDPT 2018 programme: + and − are <b>Grade 2</b>; expressions mixing ×, ÷, + and − (and the order of operations) are <b>Grade 3</b>. The "changing + to − takes away twice" idea is enrichment.<br><b>Common mistakes:</b> working left to right with × and ÷ in the wrong order; giving up instead of starting from "all +".<br><b>Tip:</b> work out the total with all + signs first, then decide which numbers to flip.',
};

// ---------- t15 · Number and shape patterns ----------
const t15 = {
  id: 'p2t15',
  title: 'Number and Shape Patterns',
  intro: 'A <b>pattern</b> follows a rule. To find the rule, look at how each number <b>changes</b> from one step to the next: does it go up by the same amount, double, or go up by more each time? In a shape puzzle, look at how the numbers in each shape <b>relate</b> to one another.',
  skills: ['Find the step', 'Check the rule', 'Use it to find the missing number'],
  img: { src: 'img/p2/t15-banner.webp', alt: 'Two children climb the staircase of an apartment block beside a wall mural of repeating coloured half-circles and triangles; the boy points at the pattern.' },
  explore: {
    setup: 'Mỷ sees these numbers on the steps of a staircase mural at her aunt\'s apartment block in Hà Nội: <b>2, 5, 8, 11, 14, ?</b> What comes next? Then she sees another: <b>1, 2, 4, 7, 11, ?</b>',
    img: { src: 'img/p2/t15-explore.webp', alt: 'Mỷ stands on the staircase of an apartment block, finger on her chin, studying a wall mural of painted steps, arches and spotted balls.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'From 2 to 5 is +3. From 5 to 8 is +3. From 8 to 11 is +3!' },
      { who: 'leo', mood: 'teach', text: 'So the rule is <b>add 3</b>. 14 + 3 = <b>17</b>.' },
      { who: 'arjun', text: 'The second one: +1, +2, +3, +4… the step gets bigger by 1 each time.' },
      { who: 'leo', mood: 'teach', text: 'So the next step is +5: 11 + 5 = <b>16</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'Writing the steps between the numbers makes the rule easy to see.' },
    ],
  },
  keys: [
    { title: 'Write the steps', text: 'Write +3, +3, +3 or +1, +2, +3 between the numbers.' },
    { title: 'Same step', text: 'The numbers go up (or down) by the same amount each time.' },
    { title: 'Growing step', text: 'The step itself grows: +1, +2, +3, …' },
    { title: 'Doubling', text: '1, 2, 4, 8, 16: each number is 2 × the one before.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What comes next? <b>3, 6, 9, 12, 15, ?</b>',
      template: '{0}', blanks: [{ answer: 18 }], hint: 'The step is +3.', solution: ['15 + 3 = <b>18</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What comes next? <b>40, 36, 32, 28, ?</b>',
      template: '{0}', blanks: [{ answer: 24 }], hint: 'The numbers go down.', solution: ['The step is −4. 28 − 4 = <b>24</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'What comes next? <b>3, 6, 12, 24, ?</b>',
      template: '{0}', blanks: [{ answer: 48 }], hint: 'Each number is double the one before.', solution: ['24 × 2 = <b>48</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the missing number. <b>3, 4, 6, 9, ?, 18</b>',
      template: '{0}', blanks: [{ answer: 13 }], hint: 'Steps: +1, +2, +3, …', solution: ['9 + 4 = <b>13</b>, then 13 + 5 = 18 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the missing number. <b>2, 3, 5, 6, 8, 9, ?</b>',
      template: '{0}', blanks: [{ answer: 11 }], hint: 'The steps go +1, +2, +1, +2, …', solution: ['9 + 2 = <b>11</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In each triangle, the number in the middle is the <b>sum</b> of the three corners. Find the missing number: corners 4, 5 and □, middle 15.',
      template: '{0}', blanks: [{ answer: 6 }], hint: '4 + 5 + □ = 15.', solution: ['15 − 4 − 5 = <b>6</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Two patterns are mixed together: <b>1, 20, 3, 18, 5, 16, 7, ?</b> What comes next?',
      template: '{0}', blanks: [{ answer: 14 }], hint: 'Look at every second number.', solution: ['1, 3, 5, 7 goes up by 2. 20, 18, 16 goes down by 2.', 'Next is 16 − 2 = <b>14</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Nghé makes a pattern of squares with matchsticks: 1 square needs 4 sticks, 2 squares in a row need 7, 3 squares need 10. How many sticks for <b>6</b> squares in a row?',
      template: '{0} sticks', blanks: [{ answer: 19 }], hint: 'Each new square adds 3 sticks.', solution: ['4, 7, 10, 13, 16, <b>19</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In each box, the bottom number is the top-left number <b>times</b> the top-right number, <b>take away</b> 1. Top numbers 3 and 4 give 11; 2 and 5 give 9. What do <b>4</b> and <b>5</b> give?',
      template: '{0}', blanks: [{ answer: 19 }], hint: '4 × 5 − 1.', solution: ['Check the rule: 3 × 4 − 1 = 11 ✓, 2 × 5 − 1 = 9 ✓.', '4 × 5 − 1 = <b>19</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> within the GDPT 2018 <b>Grade 2</b> programme as practice of + and − within 100 and counting in steps; finding the rule of a sequence (dãy số, quy luật), and growing and mixed patterns, are enrichment.<br><b>Common mistakes:</b> checking only the first step; missing that two patterns are mixed together.<br><b>Tip:</b> always write the differences between neighbouring numbers underneath.',
};

// ---------- t16 · Shapes that stand for numbers ----------
const t16 = {
  id: 'p2t16',
  title: 'Shapes That Stand for Numbers',
  intro: 'Sometimes shapes hide numbers. The <b>same shape</b> is always the <b>same number</b>. Find the easiest shape first, then <b>put its value in</b> (substitute) to find the others. Sometimes a whole group of shapes can be swapped at once.',
  skills: ['Start with the easiest line', 'Substitute the value', 'Swap a whole group'],
  img: { src: 'img/p2/t16-banner.webp', alt: 'Two children lie on a rug colouring a big activity book of stars, hearts, triangles and circles, with crayons spread beside them.' },
  explore: {
    setup: 'Minh finds this puzzle in a magazine. What number is each shape?',
    art: () => shapeSum([[[S('star'), S('star'), S('star'), S('star'), S('star')], 25], [[S('star'), S('tri', '×')], 15], [[S('star'), S('ci'), S('tri')], 15]], { label: 'Five stars add up to 25. A star times a triangle is 15. A star plus a circle plus a triangle is 15.' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Where do I start? The first line only has stars.' },
      { who: 'leo', mood: 'teach', text: 'Yes! 5 stars make 25, so one star = 25 ÷ 5 = <b>5</b>.' },
      { who: 'aisyah', text: 'Put 5 into the second line: 5 × triangle = 15, so triangle = <b>3</b>.' },
      { who: 'chloe', text: 'Third line: 5 + circle + 3 = 15, so circle = 15 − 8 = <b>7</b>.' },
      { who: 'leo', mood: 'happy', text: 'Star 5, triangle 3, circle 7. Always start with the line that has only one kind of shape.' },
    ],
  },
  keys: [
    { title: 'Same shape, same number', text: 'Every star in the puzzle stands for the same number.' },
    { title: 'Easiest line first', text: 'Find a line with only one kind of shape.' },
    { title: 'Substitute', text: 'Put the number you found into the other lines.' },
    { title: 'Swap a group', text: 'If □ + ○ = 10, then □ + ○ + □ + ○ = 20.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Each heart is the same number. Find it.',
      art: shapeSum([[[S('heart'), S('heart'), S('heart')], 12]], { label: 'Three hearts add up to 12' }),
      template: 'heart = {0}', blanks: [{ answer: 4 }], hint: '12 shared by 3.', solution: ['12 ÷ 3 = <b>4</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the square and the circle.',
      art: shapeSum([[[S('sq'), S('sq')], 16], [[S('sq'), S('ci', '−')], 5]], { label: 'Two squares make 16. A square minus a circle is 5.' }),
      template: 'square = {0}, circle = {1}', blanks: [{ answer: 8, label: 'square' }, { answer: 3, label: 'circle' }],
      hint: 'Start with the first line.', solution: ['Square = 16 ÷ 2 = <b>8</b>.', '8 − circle = 5, so circle = <b>3</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the triangle.',
      art: shapeSum([[[S('star'), S('star')], 10], [[S('star'), S('tri')], 12]], { label: 'Two stars make 10. A star plus a triangle is 12.' }),
      template: 'triangle = {0}', blanks: [{ answer: 7 }], hint: 'Star = 5.', solution: ['Star = 10 ÷ 2 = 5.', '5 + triangle = 12, so triangle = <b>7</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the circle.',
      art: shapeSum([[[S('sq'), S('ci')], 9], [[S('sq'), S('ci'), S('ci')], 13]], { label: 'A square plus a circle is 9. A square plus two circles is 13.' }),
      template: 'circle = {0}', blanks: [{ answer: 4 }], hint: 'The second line is the first line plus one more circle.', solution: ['Square + circle = 9, so 9 + circle = 13.', 'Circle = <b>4</b> (and square = 5).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Swap a whole group! Find the triangle.',
      art: shapeSum([[[S('sq'), S('sq'), S('ci'), S('ci')], 38], [[S('sq'), S('sq'), S('ci'), S('ci'), S('tri')], 45]], { label: 'Two squares and two circles make 38. Two squares, two circles and a triangle make 45.' }),
      template: 'triangle = {0}', blanks: [{ answer: 7 }], hint: 'The group of squares and circles is 38 in both lines.', solution: ['38 + triangle = 45.', 'Triangle = <b>7</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Find the star and the heart.',
      art: shapeSum([[[S('star'), S('heart')], 11], [[S('star'), S('heart', '−')], 3]], { label: 'A star plus a heart is 11. A star minus a heart is 3.' }),
      template: 'star = {0}, heart = {1}', blanks: [{ answer: 7, label: 'star' }, { answer: 4, label: 'heart' }],
      hint: 'Two numbers that add up to 11 and differ by 3.', solution: ['Try pairs adding to 11: 7 and 4 differ by 3.', 'Star = <b>7</b>, heart = <b>4</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Find the square.',
      art: shapeSum([[[S('sq'), S('sq'), S('ci'), S('ci')], 38], [[S('sq'), S('ci'), S('ci'), S('ci'), S('ci')], 58]], { label: 'Two squares and two circles make 38. A square and four circles make 58.' }),
      template: 'square = {0}', blanks: [{ answer: 6 }], hint: 'Square + circle = 19. Use this in the second line.',
      solution: ['Two squares and two circles make 38, so one square + one circle = 19.', 'Second line: (square + circle) + 3 circles = 58, so 3 circles = 39 and circle = 13.', 'Square = 19 − 13 = <b>6</b>. Check: 2 × 6 + 2 × 13 = 38 ✓ and 6 + 4 × 13 = 58 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Find each shape.',
      art: shapeSum([[[S('tri'), S('tri'), S('tri')], 18], [[S('tri'), S('ci', '×')], 30], [[S('ci'), S('heart', '÷')], 1]], { label: 'Three triangles make 18. A triangle times a circle is 30. A circle divided by a heart is 1.' }),
      template: 'triangle = {0}, circle = {1}, heart = {2}', blanks: [{ answer: 6, label: 'triangle' }, { answer: 5, label: 'circle' }, { answer: 5, label: 'heart' }],
      hint: 'Triangle first. A number divided by itself is 1.', solution: ['Triangle = 18 ÷ 3 = <b>6</b>.', '6 × circle = 30, so circle = <b>5</b>.', 'Circle ÷ heart = 1, so heart = circle = <b>5</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'At a fruit stall in Cần Thơ, <b>2</b> durians cost the same as <b>6</b> mangoes. <b>1</b> mango costs <b>30 thousand đồng</b>. How much do <b>3</b> durians cost?',
      template: '{0} thousand đồng', blanks: [{ answer: 270 }], hint: '1 durian costs the same as 3 mangoes.', solution: ['1 durian = 3 mangoes = 3 × 30 = 90 thousand đồng.', '3 durians = 3 × 90 = <b>270 thousand đồng</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not in the GDPT 2018 Grade 2 programme. Shapes standing for numbers is an early form of algebra: pupils find an unknown in a calculation (tìm thành phần chưa biết) from Grade 2–3, and letters for numbers (algebraic expressions) come in <b>Grade 7</b>. Substituting a whole group is the "whole-group substitution" idea.<br><b>Common mistakes:</b> giving the same shape two different values; starting with a line that has too many unknowns.<br><b>Tip:</b> cover each shape you have solved with a sticky note showing its value.',
};

// ---------- L3 · Maths in Life: footprint detectives ----------
const L3 = {
  id: 'p2L3',
  title: 'Footprint Detectives',
  intro: 'Detectives sometimes use <b>footprints</b> to guess how tall someone is. For most people, their <b>height</b> is about <b>7 times</b> the length of their foot. It is only an estimate, but it is a useful clue!',
  skills: ['Height ≈ foot × 7', 'Estimate and check', 'Work backwards'],
  img: { src: 'img/p2/l3-banner.webp', alt: 'Three young detectives with magnifying glasses study a trail of paw prints in the sand on a beach, with a bucket of shells and a hermit crab nearby.' },
  explore: {
    img: { src: 'img/p2/l3-explore.webp', alt: 'On the beach at Vũng Tàu, Mai points ahead as she, Minh and Mỷ follow a trail of footprints towards a treasure chest under the coconut palms.' },
    setup: 'On a class trip to the beach at Vũng Tàu, Mai\'s group plays a detective game. A trail of footprints in the sand leads to a hidden treasure box. Each footprint is <b>23 cm</b> long. About how tall is the person who hid the box?',
    art: () => footprint(23, { label: 'A footprint marked 23 cm long' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'How can a footprint tell us someone\'s height?' },
      { who: 'leo', mood: 'teach', text: 'Grown-ups and children have a similar shape. Most people\'s height is about <b>7 times</b> their foot length.' },
      { who: 'weiming', text: '23 × 7: 20 × 7 = 140 and 3 × 7 = 21. So about <b>161 cm</b>.' },
      { who: 'chloe', text: 'That\'s about as tall as our teacher, Ms Hạnh! Her foot is about 23 cm too.' },
      { who: 'leo', mood: 'happy', text: 'Remember, it\'s an <b>estimate</b>. Real people can be a little taller or shorter.' },
    ],
  },
  keys: [
    { title: 'The rule', text: 'Height is about 7 × foot length.' },
    { title: 'Split to multiply', text: '23 × 7 = 20 × 7 + 3 × 7 = 140 + 21 = 161.' },
    { title: 'Backwards', text: 'Foot length is about height ÷ 7.' },
    { title: 'Estimate', text: 'Use "about" — it is a good guess, not an exact answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A footprint is <b>20 cm</b> long. About how tall is the person?',
      template: 'about {0} cm', blanks: [{ answer: 140 }], hint: '20 × 7.', solution: ['20 × 7 = <b>140 cm</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Y Đăm\'s foot is <b>18 cm</b> long. About how tall is he?',
      template: 'about {0} cm', blanks: [{ answer: 126 }], hint: '10 × 7 + 8 × 7.', solution: ['70 + 56 = <b>126 cm</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A footprint is <b>26 cm</b> long. Who probably made it?',
      options: ['A 2-year-old child', 'A Grade 2 pupil', 'A tall adult'], answer: 2,
      hint: '26 × 7 is about how much?', solution: ['26 × 7 = 182 cm, which is the height of a <b>tall adult</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A man is about <b>175 cm</b> tall. About how long is his foot?',
      template: 'about {0} cm', blanks: [{ answer: 25 }], hint: 'Work backwards: 175 ÷ 7.', solution: ['175 ÷ 7 = <b>25 cm</b> (because 25 × 7 = 175).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Two sets of footprints are <b>17 cm</b> and <b>24 cm</b> long. About how much taller is the person with the bigger feet?',
      template: 'about {0} cm', blanks: [{ answer: 49 }], hint: 'The feet differ by 7 cm. Each 1 cm of foot is about 7 cm of height.', solution: ['24 − 17 = 7 cm of difference in foot length.', '7 × 7 = <b>49 cm</b> taller.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Shoe sizes can give the foot length too. For grown-up shoe sizes, <b>foot length ≈ (shoe size + 10) ÷ 2</b> cm. A shoe size is <b>40</b>. About how long is the foot?',
      template: 'about {0} cm', blanks: [{ answer: 25 }], hint: '(40 + 10) ÷ 2.', solution: ['40 + 10 = 50, 50 ÷ 2 = <b>25 cm</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Use both rules. Someone wears size <b>42</b> shoes. About how tall are they?',
      template: 'about {0} cm', blanks: [{ answer: 182 }], hint: 'First the foot length: (42 + 10) ÷ 2.', solution: ['Foot: (42 + 10) ÷ 2 = 26 cm.', 'Height: 26 × 7 = <b>182 cm</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A footprint trail has <b>10</b> steps, and the distance from the first step to the last step is <b>540 cm</b>. How long is each stride (the distance between neighbouring footprints)?',
      template: '{0} cm', blanks: [{ answer: 60 }], hint: '10 footprints have 9 gaps between them.', solution: ['10 footprints, 9 gaps.', '540 ÷ 9 = <b>60 cm</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mỷ is <b>133 cm</b> tall. Her baby brother\'s foot is <b>12 cm</b> long. About how much taller is Mỷ?',
      template: 'about {0} cm', blanks: [{ answer: 49 }], hint: 'Her brother is about 12 × 7 cm tall.', solution: ['Brother: 12 × 7 = 84 cm.', '133 − 84 = <b>49 cm</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> uses length in cm, dm and m (GDPT 2018 <b>Grade 2</b>) and multiplying a 2-digit number by a 1-digit number (the 6 to 9 times tables and this kind of multiplication are <b>Grade 3</b>), so it looks ahead. The page also shows that maths gives <i>estimates</i> for real-life questions.<br><b>Where the idea comes from:</b> forensic scientists do use foot length to estimate height; the ratio is roughly 6.5 to 7 for adults.<br><b>Tip:</b> measure everyone\'s foot and height at home and see how close the rule is!',
};

// ---------- L4 · Maths in Life: the hundred birds rhyme ----------
const L4 = {
  id: 'p2L4',
  title: 'The Hundred Birds Rhyme',
  intro: 'Long ago in China, a poet was asked to write about a painting called "A Hundred Birds Return to Their Nests". His poem did not seem to say "hundred" at all, but a <b>hundred</b> was hidden inside using <b>times tables</b>! Here is a new rhyme with the same trick.',
  skills: ['Spot the hidden sums', 'Use times tables', 'Add up the parts'],
  img: { src: 'img/p2/l4-banner.webp', alt: 'A lush bird park with hornbills, macaws, parrots and cockatoos in the trees and three flamingos wading in a pool below a waterfall.' },
  explore: {
    setup: 'In the bird garden at Saigon Zoo (Thảo Cầm Viên), Minh\'s class walks quietly so as not to frighten the birds. Their guide reads out a riddle: "<i>One bird, then one more, / three fours on the shore, / five sixes in the trees, / seven eights on the breeze.</i>" "There are exactly a hundred birds in this rhyme," she says. Can you find them?',
    img: { src: 'img/p2/l4-explore.webp', alt: 'In a bird garden a guide points up at macaws, toucans and hummingbirds in the trees as Minh and his classmates look up excitedly from the boardwalk.' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'I only see small numbers: 1, 3, 4, 5, 6, 7, 8. How can that be a hundred?' },
      { who: 'leo', mood: 'teach', text: '"One bird, then one more" is <b>1 + 1 = 2</b>. "Three fours" means <b>3 × 4 = 12</b>.' },
      { who: 'arjun', text: '"Five sixes" is 5 × 6 = <b>30</b>. "Seven eights" is 7 × 8 = <b>56</b>.' },
      { who: 'chloe', text: '2 + 12 + 30 + 56 = <b>100</b>! The hundred birds were hiding in the times tables.' },
      { who: 'leo', mood: 'happy', text: 'The old poem used exactly these numbers: one and one, three fours, five sixes, seven eights.' },
    ],
  },
  keys: [
    { title: '"Three fours"', text: 'means 3 groups of 4: 3 × 4 = 12.' },
    { title: '"One and one more"', text: 'means 1 + 1 = 2.' },
    { title: 'Add the parts', text: 'Work out each part, then add them all.' },
    { title: 'Make your own', text: 'Choose times facts that add up to a target number.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many birds are "<b>three fours</b>"?',
      template: '{0}', blanks: [{ answer: 12 }], hint: '3 groups of 4.', solution: ['3 × 4 = <b>12</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many birds are "<b>five sixes</b>" and "<b>seven eights</b>" together?',
      template: '{0}', blanks: [{ answer: 86 }], hint: '5 × 6 = 30 and 7 × 8 = 56.', solution: ['30 + 56 = <b>86</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A new rhyme says: "<i>two fives on a wire, four tens flying higher</i>". How many birds?',
      template: '{0}', blanks: [{ answer: 50 }], hint: '2 × 5 and 4 × 10.', solution: ['10 + 40 = <b>50</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '"<i>Six fives at the pool, three twos by the school, and one by itself.</i>" How many birds?',
      template: '{0}', blanks: [{ answer: 37 }], hint: '6 × 5 + 3 × 2 + 1.', solution: ['30 + 6 + 1 = <b>37</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In the rhyme, which part has the <b>most</b> birds, and how many?',
      template: '{0}', blanks: [{ answer: 56 }], hint: 'Compare 2, 12, 30 and 56.', solution: ['"Seven eights" has <b>56</b> birds, more than half of the hundred.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Finish this rhyme so it has <b>100</b> birds: "<i>ten fives in the sky, and five ? flying by</i>".',
      template: 'five {0}s', blanks: [{ answer: 10 }], hint: '10 × 5 = 50. How many more to make 100?', solution: ['50 more birds are needed, and five tens = 50.', 'So "five <b>tens</b>".'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '"<i>Four threes, four fours, four fives</i>". How many birds?',
      template: '{0}', blanks: [{ answer: 48 }], hint: 'Four groups of (3 + 4 + 5).', solution: ['12 + 16 + 20 = <b>48</b>, or 4 × 12 = 48.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A rhyme has "<i>? nines</i>" and "<i>one more</i>" and makes <b>28</b> birds. How many nines?',
      template: '{0} nines', blanks: [{ answer: 3 }], hint: '28 − 1 = 27.', solution: ['27 birds are nines: 27 ÷ 9 = <b>3</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In the old poem, someone misread "seven eights" as "seven <b>and</b> eight". How many birds would they count?',
      template: '{0}', blanks: [{ answer: 59 }], hint: '2 + 12 + 30 + (7 + 8).', solution: ['2 + 12 + 30 + 15 = <b>59</b>, not 100!'] },
  ],
  adult: '<b>Syllabus link:</b> within the GDPT 2018 <b>Grade 2</b> programme (multiplication as equal groups); the 3, 4, 6, 7, 8 and 9 times tables are <b>Grade 3</b>, so some facts look ahead.<br><b>Where the idea comes from:</b> the poem "On the Painting of a Hundred Birds Returning to Their Nests" is said to be by Lun Wenxu of the Ming dynasty. Its first lines hide 1 + 1 + 3 × 4 + 5 × 6 + 7 × 8 = 100. The rhyme on this page is new.<br><b>Tip:</b> ask your child to write their own hidden-number rhyme for a target like 50.',
};

export default { p2t12: t12, p2t13: t13, p2t14: t14, p2t15: t15, p2t16: t16, p2L3: L3, p2L4: L4 };
