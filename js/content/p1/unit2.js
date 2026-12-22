// P1 Unit 2 · Sense of Size — original content, Vietnamese context.
// Topics: comparing length, comparing mass (balances and swapping), comparing speed;
// Maths Stories: weighing a baby elephant (swap for equal things), planning time (do things at the same time).
import { svg, T, INK } from './draw.js';
import { balance } from '../p2/unit2.js';

// bars on squared paper; rows: [{ name, len, from = 0, color }]
export function rods(rows, { n = 12, label = '', s = 24 } = {}) {
  const nameW = 70, W = nameW + n * s + 16, H = rows.length * 34 + 16;
  let g = '';
  for (let i = 0; i <= n; i++) g += `<line x1="${nameW + i * s}" y1="6" x2="${nameW + i * s}" y2="${H - 6}" stroke="#d6dde8" stroke-width="1"/>`;
  rows.forEach((r, k) => {
    const y = 12 + k * 34, from = r.from || 0;
    g += T(nameW - 8, y + 16, r.name, { size: 12, anchor: 'end' });
    g += `<rect x="${nameW + from * s}" y="${y + 3}" width="${r.len * s}" height="18" rx="5" fill="${r.color || ['#ff6b5b', '#4aa8ff', '#3dbb6b', '#f2a516'][k % 4]}" stroke="${INK}" stroke-width="1.6"/>`;
  });
  return svg(`0 0 ${W} ${H}`, g, label || 'bars on squared paper', `style="max-width:${Math.min(W, 440)}px"`);
}
// tasks on a time line; rows: [{ name, from, len, color }]
export function timeline(rows, { n = 10, label = '', s = 30, unit = 'min' } = {}) {
  const nameW = 96, W = nameW + n * s + 20, H = rows.length * 30 + 40;
  let g = '';
  for (let i = 0; i <= n; i++) g += `<line x1="${nameW + i * s}" y1="6" x2="${nameW + i * s}" y2="${H - 22}" stroke="#d6dde8" stroke-width="1"/>` + T(nameW + i * s, H - 6, i, { size: 11 });
  g += T(nameW - 8, H - 6, unit, { size: 11, anchor: 'end' });
  rows.forEach((r, k) => {
    const y = 10 + k * 30;
    g += T(nameW - 8, y + 15, r.name, { size: 11, anchor: 'end' });
    g += `<rect x="${nameW + r.from * s}" y="${y + 2}" width="${r.len * s}" height="18" rx="5" fill="${r.color || ['#ff6b5b', '#4aa8ff', '#3dbb6b', '#f2a516', '#7b61ff'][k % 5]}" stroke="${INK}" stroke-width="1.4"/>`;
  });
  return svg(`0 0 ${W} ${H}`, g, label || 'time line', `style="max-width:${Math.min(W, 460)}px"`);
}

// two rafts in water sinking to the same red line: left carries a big animal, right carries n sacks
function rafts(n, { label = '', animal = 'elephant' } = {}) {
  const water = (x) => `<rect x="${x}" y="78" width="150" height="40" fill="#bfe6ff"/>`;
  const raft = (x) => `<rect x="${x + 20}" y="70" width="110" height="14" rx="3" fill="#c98b4a" stroke="${INK}" stroke-width="1.6"/><line x1="${x + 6}" y1="82" x2="${x + 144}" y2="82" stroke="#ff3b30" stroke-width="2" stroke-dasharray="6 4"/>`;
  let g = water(6) + water(176) + raft(6) + raft(176);
  g += `<ellipse cx="81" cy="48" rx="40" ry="22" fill="#9aa6ba" stroke="${INK}" stroke-width="1.6"/><circle cx="118" cy="40" r="13" fill="#9aa6ba" stroke="${INK}" stroke-width="1.6"/><path d="M128 44 q10 12 2 22" fill="none" stroke="${INK}" stroke-width="3"/><rect x="58" y="62" width="8" height="10" fill="#9aa6ba" stroke="${INK}"/><rect x="96" y="62" width="8" height="10" fill="#9aa6ba" stroke="${INK}"/>`;
  for (let i = 0; i < n; i++) {
    const x = 200 + (i % 5) * 20, y = 54 - Math.floor(i / 5) * 15;
    g += `<rect x="${x}" y="${y}" width="18" height="14" rx="4" fill="#d9c49a" stroke="${INK}" stroke-width="1.2"/>`;
  }
  g += T(81, 112, animal, { size: 12 }) + T(251, 112, `${n} sacks`, { size: 12 });
  return svg('0 0 332 122', g, label || `Two rafts sinking to the same red line: one carries the ${animal}, the other ${n} sacks`, 'style="max-width:360px"');
}

const IT = {
  apple: { c: '#ff6b5b', t: 'A' }, pine: { c: '#f2c14e', t: 'Pi' }, durian: { c: '#9cc95a', t: 'D' }, mango: { c: '#ffd84a', t: 'M' },
  orange: { c: '#ffb347', t: 'O' }, cube: { c: '#4aa8ff', t: '' }, ball: { c: '#ff9f6b', t: 'B' }, doll: { c: '#d59bf6', t: 'Do' },
  sack: { c: '#d9c49a', t: '10' },
};
const many = (k, n) => Array(n).fill(IT[k]);

// ---------- t04 · Longer or shorter ----------
const t04 = {
  id: 'p1t04',
  title: 'Longer or Shorter?',
  intro: 'To compare lengths fairly, line things up at <b>one end</b> and see which one sticks out further at the other end. If you can\'t line them up, count how many <b>squares</b> or <b>paper clips</b> long each one is. More squares means longer.',
  skills: ['Line up one end', 'Count squares', 'Taller than, shorter than'],
  img: { src: 'img/p1/t04-banner.webp', alt: 'Four children at a table compare the lengths of pencils, rulers, paper strips and a ribbon.' },
  explore: {
    img: { src: 'img/p1/t04-explore.webp', alt: 'Minh, Mai and Y Đăm stand in their classroom, laughing, each holding a pencil up high.' },
    setup: 'Minh, Mai and Y Đăm each think their own pencil is the <b>longest</b>. Each of them holds the pencil up high. How can they find out fairly, without quarrelling?',
    art: () => rods([{ name: 'Minh', len: 8 }, { name: 'Mai', len: 10 }, { name: 'Y Đăm', len: 7 }], { n: 11, label: 'Three pencils on squared paper, lined up at the left: Minh 8 squares, Mai 10 squares, Y Đăm 7 squares' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Mine looks longest when I hold it up high!' },
      { who: 'leo', mood: 'teach', text: 'Holding it higher doesn\'t make it longer! Put all three on the table and <b>line up the left ends</b>.' },
      { who: 'aisyah', text: 'Now look at the right ends. Mine sticks out the furthest, so mine is the <b>longest</b>.' },
      { who: 'leo', mood: 'teach', text: 'On squared paper we can also count: Mai 10 squares, Minh 8, Y Đăm 7.' },
      { who: 'weiming', mood: 'happy', text: 'So Mai\'s is 2 squares longer than mine, and Y Đăm\'s is the <b>shortest</b>.' },
    ],
  },
  keys: [
    { title: 'Line up', text: 'Put one end of each thing at the same starting line.' },
    { title: 'Look at the other end', text: 'The one that reaches furthest is the longest.' },
    { title: 'Count units', text: 'Squares, paper clips or hand-spans: more units means longer.' },
    { title: 'Chain clues', text: 'If A is longer than B and B is longer than C, then A is longer than C.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which ribbon is the <b>shortest</b>?',
      art: rods([{ name: 'red', len: 6 }, { name: 'blue', len: 9 }, { name: 'green', len: 4 }], { n: 10, label: 'Three ribbons lined up at the left: red 6 squares, blue 9 squares, green 4 squares' }),
      options: ['red', 'blue', 'green'], answer: 2, hint: 'They are lined up at the left. Look at the right ends.', solution: ['Green is only 4 squares long.', 'The <b>green</b> ribbon is the shortest.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many squares <b>longer</b> is the blue ribbon than the red ribbon?',
      art: rods([{ name: 'red', len: 6 }, { name: 'blue', len: 9 }], { n: 10, label: 'Red ribbon 6 squares, blue ribbon 9 squares' }),
      template: '{0} squares', blanks: [{ answer: 3 }], hint: 'Count both, then subtract.', solution: ['Blue is 9 squares, red is 6 squares.', '9 − 6 = <b>3</b> squares longer.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Y Đăm is taller than Minh. Minh is taller than Mỷ. Who is the <b>tallest</b>?',
      options: ['Y Đăm', 'Minh', 'Mỷ'], answer: 0, hint: 'Line them up in your head from tallest to shortest.', solution: ['Y Đăm > Minh > Mỷ.', '<b>Y Đăm</b> is the tallest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mai\'s pencil case is <b>9</b> paper clips long. Her eraser is <b>2</b> paper clips long. How many paper clips <b>longer</b> is the pencil case?',
      template: '{0} paper clips', blanks: [{ answer: 7 }], hint: '9 take away 2.', solution: ['9 − 2 = <b>7</b> paper clips longer.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Mai is shorter than Mỷ. Mỷ is shorter than Y Đăm. Minh is taller than Y Đăm. Who is the <b>shortest</b>?',
      options: ['Mai', 'Mỷ', 'Y Đăm', 'Minh'], answer: 0, hint: 'Put them in order: Minh > Y Đăm > Mỷ > ?', solution: ['From tallest: Minh, Y Đăm, Mỷ, Mai.', '<b>Mai</b> is the shortest.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandma ties bánh chưng with a thin strip of bamboo (lạt). She folds the strip in <b>half</b>. Folded, it is <b>8</b> squares long. How long is it when it is opened out?',
      template: '{0} squares', blanks: [{ answer: 16 }], hint: 'Folded in half means two equal parts lie on top of each other.', solution: ['Each half is 8 squares.', '8 + 8 = <b>16</b> squares.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Long ago, people in Vietnam measured with hand-spans (<i>gang tay</i>). Mỷ measures a sleeping mat: <b>10</b> hand-spans. Minh measures the same mat: <b>8</b> hand-spans. Whose hand-span is <b>longer</b>?',
      options: ['Mỷ\'s', 'Minh\'s', 'They are the same'], answer: 1, hint: 'Bigger steps need fewer steps to cross the same distance.', solution: ['The mat is the same length for both of them.', 'Minh needs fewer spans, so each of his spans is longer: <b>Minh\'s</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The red ribbon is <b>3</b> squares longer than the blue ribbon. The blue ribbon is <b>2</b> squares longer than the green ribbon. The green ribbon is <b>4</b> squares long. How long is the red ribbon?',
      template: '{0} squares', blanks: [{ answer: 9 }], hint: 'Start with green, then work out blue, then red.', solution: ['Blue = 4 + 2 = 6 squares.', 'Red = 6 + 3 = <b>9</b> squares.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Within the GDPT 2018 Grade 1 programme (length: comparing, measuring with non-standard units, then in cm). Ordering from chained clues (c, e, h) is Enrichment (reasoning).<br><b>Common mistakes:</b> comparing without lining up the ends; thinking a bigger number of hand-spans always means a longer object, even when different people measure.<br><b>Tip:</b> line up toothbrushes, shoes and pencils against a wall, and measure the dining table with spoons, then with chopsticks.',
};

// ---------- t05 · Heavier or lighter ----------
const t05 = {
  id: 'p1t05',
  title: 'Heavier or Lighter?',
  intro: 'On a balance, the <b>heavier</b> side goes <b>down</b> and the lighter side goes up. When the two sides are <b>level</b>, they weigh the same. Then you can <b>swap</b> one side for the other: if 1 pineapple balances 3 apples, a pineapple can be swapped for 3 apples.',
  skills: ['Heavier side goes down', 'Level means equal', 'Swap equal things'],
  img: { src: 'img/p1/t05-banner.webp', alt: 'A smiling fruit seller at a Vietnamese market stands behind a balance scale, with durians, mangoes, pineapples, apples, mangosteens and rambutans.' },
  explore: {
    img: { src: 'img/p1/t05-explore.webp', alt: 'At a fruit stall in Bến Thành Market, Mai and Mỷ watch the seller set fruit on a pan balance, beside piles of durians, pineapples and apples.' },
    setup: 'At Bến Thành Market, Mai sees a balance. <b>1 pineapple</b> balances <b>3 apples</b>. Then <b>1 durian</b> balances <b>2 pineapples</b>. How many apples would balance the durian?',
    art: () => balance([IT.pine], many('apple', 3), { label: 'A level balance: 1 pineapple on the left, 3 apples on the right' }) + balance([IT.durian], many('pine', 2), { label: 'A level balance: 1 durian on the left, 2 pineapples on the right' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'There are no apples next to the durian. How can I tell?' },
      { who: 'leo', mood: 'teach', text: 'The durian balances 2 pineapples. And each pineapple can be <b>swapped</b> for 3 apples.' },
      { who: 'chloe', text: 'So swap both pineapples: 3 apples + 3 apples = <b>6 apples</b>.' },
      { who: 'leo', mood: 'teach', text: 'Yes! 1 durian balances <b>6 apples</b>.' },
      { who: 'aisyah', mood: 'happy', text: 'Swapping is like trading stickers: the value stays the same!' },
    ],
  },
  keys: [
    { title: 'Goes down', text: 'The heavier side of a balance or seesaw goes down.' },
    { title: 'Level', text: 'Level means both sides weigh the same.' },
    { title: 'Swap', text: 'Things that balance can be swapped for each other.' },
    { title: 'Size can trick you', text: 'A big balloon can be lighter than a small stone.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is <b>heavier</b>?',
      art: balance([IT.pine], [IT.apple], { tilt: 1, label: 'A balance tipped down on the left: a pineapple on the left, an apple on the right' }),
      options: ['the pineapple', 'the apple'], answer: 0, hint: 'Which side goes down?', solution: ['The pineapple side is lower.', 'The <b>pineapple</b> is heavier.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>1</b> pineapple balances <b>3</b> apples. How many apples balance <b>2</b> pineapples?',
      template: '{0} apples', blanks: [{ answer: 6 }], hint: 'Swap each pineapple for 3 apples.', solution: ['2 pineapples = 3 + 3 apples.', 'That is <b>6</b> apples.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which is heavier: a bag holding <b>1 kg</b> of cotton wool or a bag holding <b>1 kg</b> of iron nails?',
      options: ['the cotton wool', 'the iron nails', 'They weigh the same'], answer: 2, hint: 'Read the numbers, not the pictures in your head!', solution: ['Both bags hold 1 kg.', 'They <b>weigh the same</b>, even though the cotton bag is much bigger.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>2</b> mangoes balance <b>4</b> oranges. How many oranges balance <b>3</b> mangoes?',
      art: balance(many('mango', 2), many('orange', 4), { label: 'A level balance: 2 mangoes on the left, 4 oranges on the right' }),
      template: '{0} oranges', blanks: [{ answer: 6 }], hint: 'First find how many oranges balance 1 mango.', solution: ['2 mangoes = 4 oranges, so 1 mango = 2 oranges.', '3 mangoes = 2 + 2 + 2 = <b>6</b> oranges.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'The red box is heavier than the blue box. The green box is heavier than the red box. Which box is the <b>lightest</b>?',
      options: ['red', 'blue', 'green'], answer: 1, hint: 'Order them: green > red > ?', solution: ['Green is heavier than red, and red is heavier than blue.', 'The <b>blue</b> box is the lightest.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>3</b> limes balance <b>1</b> orange. <b>2</b> oranges balance <b>1</b> pomelo. How many limes balance <b>1</b> pomelo?',
      template: '{0} limes', blanks: [{ answer: 6 }], hint: 'Swap each orange for 3 limes.', solution: ['1 pomelo = 2 oranges.', 'Each orange = 3 limes, so 1 pomelo = 3 + 3 = <b>6</b> limes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A pineapple and <b>2</b> apples balance <b>6</b> apples. How many apples does the pineapple balance?',
      art: balance([IT.pine, IT.apple, IT.apple], many('apple', 6), { label: 'A level balance: a pineapple and 2 apples on the left, 6 apples on the right' }),
      template: '{0} apples', blanks: [{ answer: 4 }], hint: 'Take 2 apples off both sides. It stays level.', solution: ['Take 2 apples off each side: it is still level.', 'Left: the pineapple. Right: 6 − 2 = <b>4</b> apples.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>1</b> durian balances <b>2</b> pineapples. <b>1</b> pineapple balances <b>3</b> apples. Mỷ puts <b>1</b> durian and <b>1</b> pineapple on one side. How many apples balance them?',
      template: '{0} apples', blanks: [{ answer: 9 }], hint: 'Change everything into apples.', solution: ['1 durian = 2 pineapples = 6 apples.', '1 durian + 1 pineapple = 6 + 3 = <b>9</b> apples.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'A soup bowl and a spoon together weigh the same as a plate. A spoon weighs the same as <b>2</b> chopsticks. Which is <b>heavier</b>: the plate or the bowl?',
      options: ['the plate', 'the bowl', 'They weigh the same'], answer: 0, hint: 'The plate balances the bowl and something else.', solution: ['Plate = bowl + spoon.', 'The spoon weighs something, so the <b>plate</b> is heavier than the bowl.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Comparing heavier and lighter is informal at Grade 1; mass in kg is formally Grade 2 in the GDPT 2018 programme. Swapping equal masses (b, d, f, h) is Enrichment and an early taste of substitution in algebra.<br><b>Common mistakes:</b> thinking bigger things are always heavier; forgetting to change every item to the same kind when swapping.<br><b>Tip:</b> make a coat-hanger balance with two cups and compare toys, fruit and spoons at home.',
};

// ---------- t06 · Faster or slower ----------
const t06 = {
  id: 'p1t06',
  title: 'Faster or Slower?',
  intro: 'Two ways to tell who is faster. If two people go the <b>same distance</b>, the one who takes <b>less time</b> is faster. If two people move for the <b>same time</b>, the one who goes <b>further</b> is faster.',
  skills: ['Same distance: less time wins', 'Same time: further wins', 'Making a fair comparison'],
  img: { src: 'img/p1/t06-banner.webp', alt: 'At the school sports festival (Hội khỏe Phù Đổng), four children race along a red track towards the finish ribbon while classmates cheer with pom-poms and flags.' },
  explore: {
    setup: 'At the school sports festival, Y Đăm and Minh both run <b>50 m</b>. Y Đăm takes <b>10 seconds</b>. Minh takes <b>12 seconds</b>. Who is faster? Then Mỷ and Mai each cycle for <b>5 minutes</b>: Mỷ goes <b>3</b> laps and Mai goes <b>4</b> laps. Who is faster?',
    img: { src: 'img/p1/t06-explore.webp', alt: 'Y Đăm and Minh race to the white finishing tape, neck and neck, with Y Đăm just ahead. A teacher holds the tape and a stopwatch.' },
    art: () => rods([{ name: 'Y Đăm', len: 10 }, { name: 'Minh', len: 12 }], { n: 12, label: 'Time bars for a 50 m race: Y Đăm 10 seconds, Minh 12 seconds' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'My number is bigger, 12. Doesn\'t that mean I won?' },
      { who: 'leo', mood: 'teach', text: 'You both ran the <b>same distance</b>. The one who needs <b>less time</b> gets there first.' },
      { who: 'arjun', text: '10 seconds is less than 12 seconds, so I am <b>faster</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now the bikes. Mỷ and Mai rode for the <b>same time</b>. The one who goes <b>further</b> is faster.' },
      { who: 'aisyah', mood: 'happy', text: '4 laps is more than 3 laps, so I am faster on the bike!' },
    ],
  },
  keys: [
    { title: 'Same distance', text: 'Less time means faster.' },
    { title: 'Same time', text: 'More distance means faster.' },
    { title: 'Big number trap', text: 'A bigger time is slower; a bigger distance is faster.' },
    { title: 'Be fair', text: 'Only compare when either the distance or the time is the same.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Mỷ and Mai both walk from the school gate to the bánh mì cart. Mỷ takes <b>4</b> minutes. Mai takes <b>6</b> minutes. Who walks faster?',
      options: ['Mỷ', 'Mai'], answer: 0, hint: 'Same distance: less time is faster.', solution: ['4 minutes is less than 6 minutes.', '<b>Mỷ</b> is faster.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In <b>1 minute</b>, a snail crawls <b>2</b> squares and a tortoise walks <b>6</b> squares. Which is faster?',
      art: rods([{ name: 'snail', len: 2 }, { name: 'tortoise', len: 6 }], { n: 7, label: 'Distance in 1 minute: snail 2 squares, tortoise 6 squares' }),
      options: ['the snail', 'the tortoise'], answer: 1, hint: 'Same time: who goes further?', solution: ['Both move for 1 minute.', 'The <b>tortoise</b> goes further, so it is faster.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Y Đăm swims a length in <b>30</b> seconds. Minh swims the same length in <b>27</b> seconds. How many seconds <b>faster</b> is Minh?',
      template: '{0} seconds', blanks: [{ answer: 3 }], hint: '30 − 27.', solution: ['30 − 27 = <b>3</b> seconds faster.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Four friends hop 20 m in a sack race (<i>nhảy bao bố</i>) at the spring fair. Times: Y Đăm <b>11 s</b>, Mỷ <b>9 s</b>, Minh <b>12 s</b>, Mai <b>10 s</b>. Who comes in <b>second</b>?',
      options: ['Y Đăm', 'Mỷ', 'Minh', 'Mai'], answer: 3, hint: 'Order the times from smallest to biggest.', solution: ['Mỷ 9 s, Mai 10 s, Y Đăm 11 s, Minh 12 s.', '<b>Mai</b> comes second.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Nghé walks <b>3</b> squares every minute. How many squares does he walk in <b>4</b> minutes?',
      template: '{0} squares', blanks: [{ answer: 12 }], hint: 'Add 3 four times.', solution: ['3 + 3 + 3 + 3 = <b>12</b> squares.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Going from Hoàn Kiếm Lake to the Temple of Literature takes <b>40</b> minutes on foot and <b>10</b> minutes by bus. Which is faster?',
      options: ['walking', 'the bus'], answer: 1, hint: 'Same trip: less time is faster.', solution: ['The trip is the same.', 'The <b>bus</b> takes less time, so it is faster.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Mỷ rows a round basket boat (<i>thuyền thúng</i>) <b>2</b> laps in <b>4</b> minutes. Y Đăm rows his <b>3</b> laps in <b>9</b> minutes. Who is faster?',
      options: ['Mỷ', 'Y Đăm', 'They are just as fast'], answer: 0, hint: 'How long does each of them take for <b>1</b> lap?', solution: ['Mỷ: 2 laps in 4 minutes, so 1 lap takes 2 minutes.', 'Y Đăm: 3 laps in 9 minutes, so 1 lap takes 3 minutes. <b>Mỷ</b> is faster.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A race is <b>20 m</b>. The tortoise walks <b>2 m</b> every minute without stopping. The hare runs <b>10 m</b> every minute, but takes a <b>9</b>-minute nap. How long does each take?',
      template: 'tortoise {0} minutes, hare {1} minutes', blanks: [{ answer: 10 }, { answer: 11 }],
      hint: 'Tortoise: count 2, 4, 6, … up to 20. Hare: running time + nap.', solution: ['Tortoise: 20 m at 2 m a minute takes 10 minutes.', 'Hare: 2 minutes of running + 9 minutes of sleep = 11 minutes. The tortoise wins!'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Enrichment: speed, distance and time are taught formally in Grade 5 of the GDPT 2018 programme; here it is an informal comparison of time and distance using Grade 1 numbers, building number sense for "less time means faster". Minutes are formally Grade 2 and seconds Grade 4.<br><b>Common mistakes:</b> thinking the bigger time is the winner; comparing when neither the time nor the distance is the same.<br><b>Tip:</b> time short races in the corridor with a phone stopwatch and line the results up on squared paper.',
};

// ---------- S1 · Maths Story: Weighing the Baby Elephant ----------
const S1 = {
  id: 'p1S1',
  title: 'Maths Story: Weighing the Baby Elephant',
  intro: 'Sometimes a thing is too big to weigh. The trick is to <b>swap</b> it for many small things that weigh <b>the same</b>, then weigh the small things one by one.',
  skills: ['Swap for equal things', 'Count in tens', 'Make a fair test'],
  img: { src: 'img/p1/s1-banner.webp', alt: 'At Thủ Lệ Zoo in Hà Nội, a mother elephant and her baby splash in a pool while two keepers watch from the fence.' },
  explore: {
    title: 'The Floating Raft',
    setup: 'At Thủ Lệ Zoo in Hà Nội, the keepers want to know how heavy the baby elephant is. Their scale only weighs things up to <b>20 kg</b>! Minh has an idea. The baby elephant steps onto a wooden raft in the pool, and the raft sinks down to a red line. The elephant steps off. The keepers load sacks of rice, <b>10 kg</b> each, until the raft sinks to the <b>same red line</b>. It takes <b>15</b> sacks. How heavy is the baby elephant?',
    img: { src: 'img/p1/s1-explore.webp', alt: 'The baby elephant stands on a wooden raft in the pool. Two keepers and Minh watch, with a pile of sacks on the rocks nearby.' },
    art: () => rafts(15, { label: 'Two rafts sinking to the same red line: one carries the baby elephant, the other carries 15 sacks of rice' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The raft sank to the same line both times. So the sacks push it down just as much as the elephant did.' },
      { who: 'leo', mood: 'teach', text: 'Exactly! The elephant and the sacks weigh <b>the same</b>. We have <b>swapped</b> the elephant for sacks.' },
      { who: 'aisyah', text: 'Each sack is small enough for the scale: 10 kg. Let\'s count in tens: 10, 20, 30, … 15 sacks.' },
      { who: 'arjun', text: '10 sacks is 100 kg, and 5 more sacks is 50 kg. So 100 + 50 = <b>150 kg</b>!' },
      { who: 'leo', mood: 'happy', text: 'The baby elephant weighs <b>150 kg</b>. A clever swap solved a giant problem!' },
    ],
  },
  keys: [
    { title: 'Swap', text: 'Replace something big with small things that weigh the same.' },
    { title: 'Same mark', text: 'The raft must sink to the same line both times.' },
    { title: 'Count in tens', text: '10, 20, 30, … makes counting sacks quick.' },
    { title: 'Fair test', text: 'Use the same raft and the same water both times.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Each sack is <b>10 kg</b>. How heavy are <b>6</b> sacks?',
      template: '{0} kg', blanks: [{ answer: 60 }], hint: 'Count in tens: 10, 20, 30, …', solution: ['10, 20, 30, 40, 50, 60.', '6 sacks weigh <b>60 kg</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Why must the raft sink to the <b>same red line</b> both times?',
      options: ['So the raft looks nice', 'So the sacks weigh the same as the elephant', 'So the water stays warm'], answer: 1,
      hint: 'What does sinking to the same line tell us?', solution: ['Sinking to the same line means the raft carries the same weight.', 'So the sacks <b>weigh the same as the elephant</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A young sun bear pushes the raft down to a line. It takes <b>8</b> sacks of <b>10 kg</b> to reach the same line. How heavy is the bear?',
      template: '{0} kg', blanks: [{ answer: 80 }], hint: '8 tens.', solution: ['8 sacks × 10 kg: 10, 20, … 80.', 'The bear weighs <b>80 kg</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The keepers only have <b>5 kg</b> bags of sand. The young otter family pushes the raft to a line, and it takes <b>7</b> bags to reach it. How heavy are the otters altogether?',
      template: '{0} kg', blanks: [{ answer: 35 }], hint: 'Count in fives: 5, 10, 15, …', solution: ['5, 10, 15, 20, 25, 30, 35.', 'The otters weigh <b>35 kg</b> altogether.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'To match the young tiger, the keepers use <b>9</b> sacks of <b>10 kg</b> and <b>4</b> bags of <b>1 kg</b>. How heavy is the tiger?',
      template: '{0} kg', blanks: [{ answer: 94 }], hint: '9 tens and 4 ones.', solution: ['9 sacks = 90 kg, 4 bags = 4 kg.', '90 + 4 = <b>94 kg</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Minh tries again, but this time the raft sinks <b>lower</b> with the sacks than with the elephant. What does that tell him?',
      options: ['The sacks are heavier than the elephant', 'The sacks are lighter than the elephant', 'They weigh the same'], answer: 0,
      hint: 'Heavier things push the raft down further.', solution: ['Sinking lower means more weight.', 'The <b>sacks are heavier</b>, so he should take some sacks off.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Next, the baby elephant\'s mother steps onto a bigger raft. It takes <b>40</b> sacks of <b>10 kg</b> to sink it to her line. How heavy is she?',
      template: '{0} kg', blanks: [{ answer: 400 }], hint: '10 sacks = 100 kg.', solution: ['10 sacks = 100 kg, so 40 sacks = 100 + 100 + 100 + 100.', 'She weighs <b>400 kg</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'With the baby elephant <b>and</b> a keeper on the raft, it takes <b>21</b> sacks of <b>10 kg</b>. The baby elephant alone took <b>15</b> sacks. How heavy is the keeper?',
      template: '{0} kg', blanks: [{ answer: 60 }], hint: 'How many extra sacks did the keeper need?', solution: ['21 − 15 = 6 extra sacks.', '6 sacks × 10 kg = <b>60 kg</b>.'] },
  ],
  adult: '<b>About this story:</b> an original retelling of the tale Vietnamese children know as Lương Thế Vinh weighing an elephant with a boat and stones (also told in China of Cao Chong). Swapping a big unknown for many equal known amounts is the idea behind substitution.<br><b>GDPT 2018 link:</b> Counting in tens is Grade 1 (numbers to 100); kilograms are formally Grade 2, and answers above 100 preview Grade 2.<br><b>Tip:</b> float a plastic tub in a basin, mark the water line with a toy inside, then match it with marbles.',
};

// ---------- S2 · Maths Story: Breakfast in Record Time ----------
const S2 = {
  id: 'p1S2',
  title: 'Maths Story: Breakfast in Record Time',
  intro: 'When you have many jobs to do, look for jobs that can happen <b>at the same time</b>. While the kettle is boiling, your hands are free for other jobs. Planning the order can save lots of time!',
  skills: ['Do jobs at the same time', 'Find the longest job', 'Draw a time line'],
  img: { src: 'img/p1/s2-banner.webp', alt: 'A kitchen counter with a loaf of bread, two cups of tea, a tea tin, a kettle on the stove and a bowl of oranges.' },
  explore: {
    title: 'Making Tea for Grandpa',
    setup: 'On Saturday morning, Mỷ wants to make green tea for Grandpa. The jobs are: fill the kettle (<b>1</b> min), boil the water (<b>8</b> min), wash the cup (<b>2</b> min), find the tea tin (<b>1</b> min), pour hot water on the tea (<b>1</b> min). Doing them one by one takes 13 minutes. Can she be faster?',
    img: { src: 'img/p1/s2-explore.webp', alt: 'Mỷ stands on a stool to wash a cup at the kitchen sink while Grandpa reads the newspaper at the table beside a teapot.' },
    art: () => timeline([{ name: 'fill kettle', from: 0, len: 1 }, { name: 'boil water', from: 1, len: 8 }, { name: 'wash cup', from: 1, len: 2 }, { name: 'find tea', from: 3, len: 1 }, { name: 'pour', from: 9, len: 1 }], { n: 10, label: 'Time line: fill kettle 0 to 1, boil water 1 to 9, wash cup 1 to 3, find tea 3 to 4, pour 9 to 10' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '1 + 8 + 2 + 1 + 1 = 13 minutes. That\'s a long wait for Grandpa.' },
      { who: 'leo', mood: 'teach', text: 'While the water boils, do you have to stand and watch the kettle?' },
      { who: 'chloe', text: 'No! I can wash the cup and find the tea tin while it boils.' },
      { who: 'leo', mood: 'teach', text: 'So: fill the kettle (1 min), boil (8 min, and wash and find during it), then pour (1 min). That\'s 1 + 8 + 1 = <b>10 minutes</b>.' },
      { who: 'chloe', mood: 'happy', text: 'I saved 3 minutes, and Grandpa gets his tea sooner!' },
    ],
  },
  keys: [
    { title: 'Waiting jobs', text: 'Boiling, baking and washing machines work by themselves.' },
    { title: 'Fill the wait', text: 'Do small jobs while a waiting job is running.' },
    { title: 'Order matters', text: 'Some jobs must come first: fill the kettle before it can boil.' },
    { title: 'Time line', text: 'Draw each job as a bar to see what overlaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which job can be done <b>while</b> the rice cooker is cooking?',
      options: ['Washing the rice', 'Setting the table', 'Eating the rice'], answer: 1,
      hint: 'Which job does not need the rice?', solution: ['The rice must be washed before cooking, and eaten after.', '<b>Setting the table</b> can be done while it cooks.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Brushing teeth takes <b>2</b> min, washing your face takes <b>1</b> min, and changing clothes takes <b>3</b> min. Done one after another, how long is that?',
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'Add them up.', solution: ['2 + 1 + 3 = <b>6</b> minutes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The washing machine runs for <b>9</b> minutes by itself. While it runs, Minh tidies his bed (<b>2</b> min) and packs his bag (<b>3</b> min). How long until <b>all</b> three jobs are done?',
      template: '{0} min', blanks: [{ answer: 9 }], hint: 'His two jobs fit inside the 9 minutes.', solution: ['2 + 3 = 5 minutes, which fits inside the 9 minutes.', 'Everything is done after <b>9</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Making a bánh mì: put the bread in the toaster (<b>1</b> min), toast it (<b>4</b> min), fill it with egg (<b>1</b> min). While it toasts, Mai pours a drink (<b>1</b> min) and gets a plate (<b>1</b> min). What is the <b>shortest</b> time for everything?',
      art: timeline([{ name: 'put bread in', from: 0, len: 1 }, { name: 'toast', from: 1, len: 4 }, { name: 'pour drink', from: 1, len: 1 }, { name: 'get plate', from: 2, len: 1 }, { name: 'add egg', from: 5, len: 1 }], { n: 7, label: 'Time line: put bread in 0 to 1, toast 1 to 5, pour drink 1 to 2, get plate 2 to 3, add egg 5 to 6' }),
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'The drink and the plate fit inside the toasting time.', solution: ['Put bread in (1) + toast (4) + add egg (1) = 6 minutes.', 'The drink and plate happen during the toasting: <b>6</b> minutes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A pan holds <b>2</b> eggs. Each egg needs <b>3</b> minutes to fry. How long does it take to fry <b>4</b> eggs?',
      template: '{0} min', blanks: [{ answer: 6 }], hint: 'Fry 2 at a time.', solution: ['First 2 eggs: 3 minutes. Next 2 eggs: 3 minutes.', '3 + 3 = <b>6</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Grandpa has 3 jobs: wait for the kettle (<b>5</b> min), read the newspaper (<b>5</b> min) and drink his tea (<b>4</b> min). He can read while the kettle boils, but he can only drink after the kettle has boiled. What is the shortest time?',
      template: '{0} min', blanks: [{ answer: 9 }], hint: 'Reading fits inside the kettle time.', solution: ['Kettle and reading together: 5 minutes.', 'Then the tea: 5 + 4 = <b>9</b> minutes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'At a street-food stall, the small grill holds <b>2</b> rice crackers (bánh đa). Each rice cracker needs <b>1</b> minute on <b>each side</b>. What is the shortest time to toast <b>3</b> rice crackers?',
      template: '{0} min', blanks: [{ answer: 3 }], hint: 'Call them A, B, C. Don\'t leave a space empty on the grill!', solution: ['Minute 1: A side 1, B side 1. Minute 2: A side 2, C side 1.', 'Minute 3: B side 2, C side 2. All done in <b>3</b> minutes (not 4).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Y Đăm must: put clothes in the washing machine (<b>1</b> min), wait for the wash (<b>10</b> min), hang the clothes (<b>3</b> min). He also wants to do homework (<b>8</b> min). What is the shortest time to finish everything?',
      template: '{0} min', blanks: [{ answer: 14 }], hint: 'Do the homework while the machine washes.', solution: ['1 min to load, then 10 min of washing: homework fits inside.', 'Then hang the clothes: 1 + 10 + 3 = <b>14</b> minutes.'] },
  ],
  adult: '<b>About this story:</b> an original Vietnamese version of a classic "planning time" puzzle about making tea efficiently. It introduces the idea of doing tasks in parallel, which underlies scheduling.<br><b>GDPT 2018 link:</b> uses Grade 1 addition within 100; minutes are formally Grade 2 (Grade 1 reads o\'clock times only). The planning idea is Enrichment.<br><b>Common mistakes:</b> adding every job\'s time even when jobs overlap; overlapping jobs that must come in order.<br><b>Tip:</b> ask your child to plan the morning routine on a strip of paper with coloured bars.',
};

export default { p1t04: t04, p1t05: t05, p1t06: t06, p1S1: S1, p1S2: S2 };
