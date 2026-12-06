// P3 Unit 10 · Multiplying Choices — original content, Vietnamese context.
// Topics: counting shapes (segments and rectangles in grids); making numbers with rules.
import { svg, T, INK } from './draw.js';

// grid of cols × rows cells; marks: [{ c, r, t }]; hl: [c0, r0, c1, r1] a rectangle to shade
function grid(cols, rows, { s = 40, marks = [], hl = null, label = '' } = {}) {
  const W = cols * s + 12, H = rows * s + 12;
  let g = `<rect x="6" y="6" width="${cols * s}" height="${rows * s}" fill="#fff"/>`;
  if (hl) g += `<rect x="${6 + hl[0] * s}" y="${6 + hl[1] * s}" width="${(hl[2] - hl[0]) * s}" height="${(hl[3] - hl[1]) * s}" fill="#ffd27a" fill-opacity="0.6" stroke="#ff6b5b" stroke-width="3"/>`;
  for (let i = 0; i <= cols; i++) g += `<line x1="${6 + i * s}" y1="6" x2="${6 + i * s}" y2="${6 + rows * s}" stroke="${INK}" stroke-width="2"/>`;
  for (let j = 0; j <= rows; j++) g += `<line x1="6" y1="${6 + j * s}" x2="${6 + cols * s}" y2="${6 + j * s}" stroke="${INK}" stroke-width="2"/>`;
  marks.forEach(m => { g += T(6 + m.c * s + s / 2, 6 + m.r * s + s / 2 + 7, m.t || '★', { size: 20, fill: '#ff6b5b' }); });
  return svg(`0 0 ${W} ${H}`, g, label || `A grid ${cols} squares wide and ${rows} squares tall`, `style="max-width:${Math.min(W, 300)}px"`);
}
// points on a line
function pts(n, { label = '' } = {}) {
  const s = 56, W = (n - 1) * s + 40;
  let g = `<line x1="20" y1="24" x2="${W - 20}" y2="24" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < n; i++) g += `<circle cx="${20 + i * s}" cy="24" r="6" fill="${INK}"/>` + T(20 + i * s, 50, String.fromCharCode(65 + i), { size: 14 });
  return svg(`0 0 ${W} 58`, g, label || `${n} points on a straight line`, `style="max-width:${Math.min(W, 380)}px"`);
}
// number cards
function cards(list, { label = '' } = {}) {
  const w = 44, W = list.length * (w + 10) + 8;
  let g = '';
  list.forEach((c, i) => { const x = 8 + i * (w + 10); g += `<rect x="${x}" y="6" width="${w}" height="58" rx="8" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` + T(x + w / 2, 45, String(c), { size: 26, font: 'Baloo 2, sans-serif' }); });
  return svg(`0 0 ${W} 70`, g, label || `Number cards ${list.join(', ')}`, `style="max-width:${Math.min(W, 300)}px"`);
}

// ---------- t24 · Counting shapes ----------
const t24 = {
  id: 'p3t24',
  title: 'Counting Shapes',
  intro: 'How many rectangles hide in a grid? Counting them one by one is easy to get wrong. A rectangle is fixed by choosing its <b>side-to-side</b> part and its <b>up-and-down</b> part. Count the choices for each and <b>multiply</b>.',
  skills: ['Count segments: 1 + 2 + 3 + …', 'Rectangles = across × up', 'Rectangles through a marked square'],
  img: { src: 'img/p3/t24-banner.webp', alt: 'Minh draws coloured rectangles on squared paper while Mỷ beside him points at a chocolate bar divided into squares' },
  explore: {
    setup: 'Mỷ\'s classroom window in Hà Giang has <b>3</b> panes across and <b>2</b> panes up. How many rectangles (including squares) can she find in the window?',
    art: () => grid(3, 2, { hl: [1, 0, 3, 1], label: 'A grid 3 squares wide and 2 tall, with one 2 by 1 rectangle shaded' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Small ones: 6. Then 2 joined together… I keep losing count.' },
      { who: 'leo', mood: 'teach', text: 'Look along the bottom edge first. With 3 panes, the widths you can choose are: 3 single ones, 2 doubles and 1 triple: <b>3 + 2 + 1 = 6</b>.' },
      { who: 'arjun', text: 'And going up there are 2 + 1 = <b>3</b> choices.' },
      { who: 'leo', mood: 'teach', text: 'Every rectangle is one "across" choice with one "up" choice. So there are 6 × 3 = <b>18</b> rectangles.' },
      { who: 'chloe', mood: 'happy', text: 'Multiplying is much faster than counting!' },
    ],
  },
  keys: [
    { title: 'Segments in a row', text: 'n squares in a row give n + (n − 1) + … + 1 lengths.' },
    { title: 'Multiply', text: 'Rectangles = (across choices) × (up choices).' },
    { title: 'Through a marked square', text: 'Count the choices for each edge: left, right, top and bottom. Multiply all four.' },
    { title: 'Two marks', text: 'Add the two counts, then take away rectangles counted twice.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many line segments can you name using these points? (AB, AC, …)',
      art: pts(5), template: '{0}', blanks: [{ answer: 10 }],
      hint: 'From A: 4 segments. From B (new ones only): 3…', solution: ['4 + 3 + 2 + 1 = <b>10</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many rectangles are in a strip of <b>4</b> squares in a row?',
      art: grid(4, 1), template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Lengths 1, 2, 3, 4.', solution: ['4 + 3 + 2 + 1 = <b>10</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many rectangles (including squares) are in a <b>2 by 2</b> grid?',
      art: grid(2, 2), template: '{0}', blanks: [{ answer: 9 }],
      hint: 'Across: 2 + 1. Up: 2 + 1.', solution: ['3 × 3 = <b>9</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many rectangles (including squares) are in a <b>3 by 3</b> grid?',
      art: grid(3, 3), template: '{0}', blanks: [{ answer: 36 }],
      hint: 'Across: 6 choices. Up: 6 choices.', solution: ['6 × 6 = <b>36</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many rectangles (including squares) are in a grid <b>4</b> squares wide and <b>2</b> tall?',
      art: grid(4, 2), template: '{0}', blanks: [{ answer: 30 }],
      hint: 'Across: 10. Up: 3.', solution: ['10 × 3 = <b>30</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many <b>squares</b> of any size are in a <b>3 by 3</b> grid?',
      template: '{0}', blanks: [{ answer: 14 }],
      hint: '1 by 1, 2 by 2 and 3 by 3 squares.', solution: ['1 by 1: 9, 2 by 2: 4, 3 by 3: 1.', '9 + 4 + 1 = <b>14</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'How many rectangles (including squares) in this grid contain the <b>star</b>?',
      art: grid(4, 3, { marks: [{ c: 1, r: 1 }], label: 'A grid 4 squares wide and 3 tall with a star in the second square of the middle row' }),
      template: '{0}', blanks: [{ answer: 24 }],
      hint: 'Left edge: 2 choices. Right edge: 3 choices. Top: 2. Bottom: 2.', solution: ['Left edge: 2 lines, right edge: 3 lines, top: 2 lines, bottom: 2 lines.', '2 × 3 × 2 × 2 = <b>24</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In the same 4 by 3 grid, the star is now in the <b>top-left corner</b> square. How many rectangles contain it?',
      art: grid(4, 3, { marks: [{ c: 0, r: 0 }], label: 'A grid 4 squares wide and 3 tall with a star in the top-left corner square' }),
      template: '{0}', blanks: [{ answer: 12 }],
      hint: 'The left and top edges have only 1 choice each.', solution: ['1 × 4 × 1 × 3 = <b>12</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'How many rectangles (including squares) contain <b>at least one</b> of the two stars?',
      art: grid(4, 3, { marks: [{ c: 0, r: 2 }, { c: 2, r: 0 }], label: 'A grid 4 squares wide and 3 tall with one star in the bottom-left square and one in the third square of the top row' }),
      template: '{0}', blanks: [{ answer: 28 }],
      hint: 'Count for each star, then take away those containing both.', solution: ['Bottom-left star: 1 × 4 × 3 × 1 = 12.', 'Top star: 3 × 2 × 1 × 3 = 18.', 'Both stars: 1 × 2 × 1 × 1 = 2.', '12 + 18 − 2 = <b>28</b>'] },
  ],
  adult: '<b>Programme link:</b> enrichment: counting shapes (bài toán đếm hình) is not a GDPT 2018 topic, but it is a classic of Vietnamese enrichment books, and "make a systematic list" and the multiplication rule (quy tắc nhân, formally Grade 10) are useful problem-solving strategies. It uses Grade 3 multiplication and the rectangles and squares of Grades 1 to 3; the 1 + 2 + 3 + … pattern links to number patterns.<br><b>Common mistakes:</b> counting only the small rectangles; double counting when there are two stars.<br><b>Tip:</b> use a 3 by 2 piece of chocolate and ask how many rectangles can be snapped off.',
};

// ---------- t25 · Making numbers with rules ----------
const t25 = {
  id: 'p3t25',
  title: 'Making Numbers with Rules',
  intro: 'How many numbers can you make with some digit cards? Fill the places one at a time: count the choices for each place and <b>multiply</b>. Watch out for the rules: a number cannot <b>start with 0</b>, and a card cannot be used twice.',
  skills: ['Choices for each place', 'Multiply the choices', 'Fill the hardest place first'],
  img: { src: 'img/p3/t25-banner.webp', alt: 'Pupils at a round table with rows of blank number cards; a boy cheers with both arms up while a teacher watches and smiles' },
  explore: {
    setup: 'Y Đăm has number cards <b>1</b>, <b>3</b> and <b>5</b>. How many different <b>2-digit</b> numbers can he make, using each card at most once?',
    art: () => cards([1, 3, 5]),
    steps: [
      { who: 'arjun', mood: 'think', text: '13, 15, 31, 35, 51, 53. Six! But is there a quicker way?' },
      { who: 'leo', mood: 'teach', text: 'The tens place has <b>3</b> choices. Then the ones place has <b>2</b> cards left. 3 × 2 = <b>6</b>.' },
      { who: 'aisyah', mood: 'think', text: 'What if the cards were 0, 2, 4 and 6, and we made 3-digit numbers?' },
      { who: 'leo', mood: 'teach', text: 'The hundreds place can\'t be 0: <b>3</b> choices. Tens: 3 left (0 is allowed now). Ones: 2 left. 3 × 3 × 2 = <b>18</b>.' },
    ],
  },
  keys: [
    { title: 'One place at a time', text: 'Count the choices for each place.' },
    { title: 'Multiply', text: 'Total = choices × choices × choices.' },
    { title: 'No 0 in front', text: 'The first digit cannot be 0.' },
    { title: 'Hardest place first', text: 'If the number must be even, choose the ones digit first.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'With cards 2, 5 and 8, how many different 2-digit numbers can you make (each card at most once)?',
      art: cards([2, 5, 8]), template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Tens: 3 choices, ones: 2.', solution: ['3 × 2 = <b>6</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mỷ has <b>3</b> T-shirts, <b>2</b> pairs of shorts and <b>2</b> caps. How many different outfits of one of each can she wear?',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: 'Multiply the choices.', solution: ['3 × 2 × 2 = <b>12</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many 3-digit numbers can be made from the cards 1, 2 and 3 (each used once)?',
      template: '{0}', blanks: [{ answer: 6 }],
      hint: '3 × 2 × 1', solution: ['3 × 2 × 1 = <b>6</b> (123, 132, 213, 231, 312, 321)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many 3-digit numbers use only the digits 1, 2 and 3, if a digit <b>may</b> be repeated (like 113)?',
      template: '{0}', blanks: [{ answer: 27 }],
      hint: 'Each place has 3 choices.', solution: ['3 × 3 × 3 = <b>27</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'With cards 0, 1, 2 and 3, how many different 2-digit numbers can be made (each card at most once)?',
      art: cards([0, 1, 2, 3]), template: '{0}', blanks: [{ answer: 9 }],
      hint: 'The tens digit cannot be 0.', solution: ['Tens: 3 choices (1, 2, 3). Ones: 3 left.', '3 × 3 = <b>9</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'With cards 0, 2, 4 and 6, how many different 3-digit numbers can be made (each card at most once)?',
      template: '{0}', blanks: [{ answer: 18 }],
      hint: 'Hundreds: 3 choices.', solution: ['3 × 3 × 2 = <b>18</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'With cards 1, 2, 3 and 4, how many 3-digit <b>even</b> numbers can be made (each card at most once)?',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: 'Choose the ones digit first: 2 or 4.', solution: ['Ones: 2 choices. Hundreds: 3 left. Tens: 2 left.', '2 × 3 × 2 = <b>12</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'With cards 0, 1, 2, 3 and 4, how many 3-digit <b>even</b> numbers can be made (each card at most once)?',
      template: '{0}', blanks: [{ answer: 30 }],
      hint: 'Split into two cases: ones digit 0, or ones digit 2 or 4.', solution: ['Ones = 0: hundreds 4 choices, tens 3: 12.', 'Ones = 2 or 4: hundreds 3 choices (not 0), tens 3: 2 × 9 = 18.', '12 + 18 = <b>30</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'How many 3-digit numbers have digits that add up to <b>4</b>? (For example, 211.)',
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'List them by the hundreds digit: 1, 2, 3 or 4.', solution: ['Hundreds 1: 103, 112, 121, 130 (4). Hundreds 2: 202, 211, 220 (3).', 'Hundreds 3: 301, 310 (2). Hundreds 4: 400 (1).', '4 + 3 + 2 + 1 = <b>10</b>'] },
  ],
  adult: '<b>Programme link:</b> place value up to 100 000 is GDPT 2018 <b>Grade 3</b>, and odd and even numbers are met in Grades 2 to 4; counting arrangements is enrichment: the counting rules and permutations (quy tắc nhân, hoán vị) are taught in Grade 10 (upper secondary).<br><b>Common mistakes:</b> letting 0 be the first digit; forgetting that a used card is gone.<br><b>Tip:</b> use real cards and list the answers for small cases to check the multiplication.',
};

export default { p3t24: t24, p3t25: t25 };
