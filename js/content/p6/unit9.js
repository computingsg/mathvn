// P6 Unit 9 · Challenge Zone — original mixed problems, Malaysian context.
import { svg, T, INK } from './draw.js';

// a 1 × n path of tiles; pattern: list of tile lengths, colours by index
function tilePath(pattern, { s = 34, label = '', cols = { 1: '#ffffff', 2: '#4aa8ff', 3: '#ff6b5b' }, alt = null } = {}) {
  let x = 10, g = '';
  pattern.forEach((t, i) => {
    const len = typeof t === 'number' ? t : t.n, col = typeof t === 'number' ? cols[t] : t.c;
    g += `<rect x="${x}" y="10" width="${len * s}" height="${s}" rx="4" fill="${col}" stroke="${INK}" stroke-width="2.5"/>`;
    x += len * s;
  });
  const n = pattern.reduce((a, t) => a + (typeof t === 'number' ? t : t.n), 0);
  for (let k = 0; k <= n; k++) g += T(10 + k * s, s + 28, String(k), { size: 11, fill: '#4a5670' });
  return svg(`0 0 ${x + 10} ${s + 34}`, g, alt || label || `A path ${n} squares long covered with tiles of lengths ${pattern.map(t => typeof t === 'number' ? t : t.n).join(', ')}`, `style="max-width:${Math.min(x + 10, 420)}px"`);
}

const cz = {
  id: 'p6CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have a full Year 6 toolbox now: clever calculation, numbers below zero, circles and solids, counting arrangements, work and clock problems, letters for unknowns, equations and extremes. These problems don\'t tell you which tool to use. Choose wisely!',
  skills: ['Choosing a strategy', 'Build up from small cases', 'Checking'],
  explore: {
    img: { src: 'img/p6/cz-explore.webp', alt: 'Two workers lay a long, narrow path of small white tiles and longer red and blue tiles at the ground floor of a block of flats while two pupils point at the pattern.' },
    title: 'Build Up from Small Cases',
    setup: 'The town council in Seremban is tiling a path <b>5 squares long</b> beside the playground at a block of flats. It has <b>white</b> 1 × 1 tiles, and 1 × 2 tiles in <b>two colours</b>: blue and red. In how many different ways can the path be tiled?',
    art: () => tilePath([1, 2, { n: 2, c: '#ff6b5b' }], { label: 'One way to tile a path 5 squares long: a white 1 by 1 tile, a blue 1 by 2 tile, then a red 1 by 2 tile' }),
    steps: [
      { who: 'leo', text: '<b>1. Understand.</b> Order matters, and so do colours: "blue then red" is different from "red then blue".' },
      { who: 'arjun', mood: 'think', text: '<b>2. Plan.</b> Listing everything for length 5 is risky. Let\'s count short paths first and look for a rule.' },
      { who: 'chloe', text: '<b>3. Do it.</b> Length 1: just white, 1 way. Length 2: white-white, blue, red: 3 ways.' },
      { who: 'weiming', mood: 'think', text: 'Think about the <b>last tile</b>. If it\'s white, the rest is a path one shorter. If it\'s a 1 × 2 tile (2 colours), the rest is two shorter. So ways(n) = ways(n − 1) + 2 × ways(n − 2).' },
      { who: 'aisyah', text: 'Length 3: 3 + 2 × 1 = 5. Length 4: 5 + 2 × 3 = 11. Length 5: 11 + 2 × 5 = <b>21</b> ways.' },
      { who: 'leo', mood: 'happy', text: '<b>4. Check.</b> Length 3 by listing: WWW, W+blue, W+red, blue+W, red+W: 5 ✓. Building up from small cases turns a big listing job into a few additions.' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'Read twice. What is given? What is asked? Does order or colour matter?' },
    { title: 'Plan', text: 'Which tool fits? Try smaller cases, draw a diagram, let a part be a letter, write an equation, or think about the extremes.' },
    { title: 'Last step', text: 'For counting, look at the <b>last</b> move or tile: the count splits into smaller problems you have already solved.' },
    { title: 'Check', text: 'Test small cases by listing, and put your answer back into the story.' },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'A path <b>6 squares long</b> is tiled with white 1 × 1 tiles and 1 × 2 tiles that come in <b>4 colours</b>. In how many ways can it be tiled?',
      template: '{0} ways', blanks: [{ answer: 181 }],
      hint: 'ways(n) = ways(n − 1) + 4 × ways(n − 2). Start: length 1 → 1 way, length 2 → 5 ways.',
      solution: ['Length 1: 1. Length 2: 1 + 4 = 5.', 'Length 3: 5 + 4 × 1 = 9. Length 4: 9 + 4 × 5 = 29.', 'Length 5: 29 + 4 × 9 = 65. Length 6: 65 + 4 × 29 = <b>181</b>'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'Dayang picks some of the numbers <b>1 to 8</b> for a game. No two picked numbers may be <b>next to each other</b> (so she can\'t pick both 3 and 4). Picking none at all is allowed. How many different choices are there?',
      template: '{0} choices', blanks: [{ answer: 55 }],
      hint: 'Look at the number 8: either it is not picked (then choose from 1–7), or it is picked (then 7 is not, so choose from 1–6).',
      solution: ['Let c(n) = choices from 1 to n. c(n) = c(n − 1) + c(n − 2).', 'c(1) = 2 (none, or {1}); c(2) = 3.', 'c(3) = 5, c(4) = 8, c(5) = 13, c(6) = 21, c(7) = 34, c(8) = <b>55</b>'] },
    { id: 'c', level: 3, type: 'blanks', prompt: 'A garden path <b>8 squares long</b> is tiled with white 1 × 2 tiles and 1 × 3 tiles in <b>2 colours</b> (red and blue). In how many ways can it be tiled?',
      art: tilePath([2, 3, { n: 3, c: '#4aa8ff' }], { cols: { 2: '#ffffff', 3: '#ff6b5b' }, alt: 'One way to tile a path 8 squares long: a white 1 by 2 tile, a red 1 by 3 tile, then a blue 1 by 3 tile' }),
      template: '{0} ways', blanks: [{ answer: 13 }],
      hint: 'ways(n) = ways(n − 2) + 2 × ways(n − 3). Length 0 counts as 1 way (nothing to do); length 1 is impossible (0 ways).',
      solution: ['w(0) = 1, w(1) = 0, w(2) = 1, w(3) = 2', 'w(4) = w(2) + 2w(1) = 1; w(5) = w(3) + 2w(2) = 4', 'w(6) = w(4) + 2w(3) = 5; w(7) = w(5) + 2w(4) = 6', 'w(8) = w(6) + 2w(5) = 5 + 8 = <b>13</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Calculate cleverly:<br>(1 + 0.2 + 0.3) × (0.2 + 0.3 + 0.4) − (1 + 0.2 + 0.3 + 0.4) × (0.2 + 0.3)',
      template: '{0}', blanks: [{ answer: 0.4 }],
      hint: 'Let x = 0.2 + 0.3. Everything else cancels.',
      solution: ['(1 + x)(x + 0.4) − (1 + x + 0.4) × x', '= x + 0.4 + x² + 0.4x − x − x² − 0.4x = <b>0.4</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A semicircular flower bed has a straight edge of <b>14 m</b>. A low fence goes all the way round it. How long is the fence? Take π = [[f:22/7]].',
      template: '{0} m', blanks: [{ answer: 36 }],
      hint: 'Half the circumference, plus the straight edge.',
      solution: ['Curved edge: ½ × [[f:22/7]] × 14 = 22 m', 'Fence: 22 + 14 = <b>36 m</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>5</b> friends sit at a round table at a food court in Kota Kinabalu. Siti and Mei Ling refuse to sit <b>next to each other</b>. How many seating plans are there? (Turning the table doesn\'t make a new plan.)',
      template: '{0} plans', blanks: [{ answer: 12 }],
      hint: 'All plans minus the plans where they sit together.',
      solution: ['All: fix one person, 4 × 3 × 2 × 1 = 24', 'Together: tie them, 4 "things" round the table: 3 × 2 × 1 = 6, × 2 for swapping = 12', 'Apart: 24 − 12 = <b>12</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Taps A and B together fill a pool in <b>12 hours</b>. Tap A alone takes <b>20 hours</b>. How long does tap B take alone?',
      template: '{0} hours', blanks: [{ answer: 30 }],
      hint: 'B\'s rate = together rate − A\'s rate: [[f:1/12]] − [[f:1/20]].',
      solution: ['[[f:1/12]] − [[f:1/20]] = [[f:5/60]] − [[f:3/60]] = [[f:1/30]]', 'Tap B alone: <b>30 hours</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At what time <b>between 4 and 5 o\'clock</b> are the clock hands in a <b>straight line</b>, pointing in opposite directions?',
      template: '4 : {m:0,1,2}', blanks: [{ answer: 54, label: 'whole minutes' }, { answer: 6, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'At 4:00 the minute hand is 120° behind. It must catch up 120° and then get 180° ahead.',
      solution: ['Angle to gain: 120 + 180 = 300°', '300 × [[f:2/11]] = [[f:600/11]] = [[m:54 6/11]] minutes', 'Time: <b>4:[[m:54 6/11]]</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A shop raised the price of a bicycle by <b>25%</b>. In a sale it then gave <b>20% off</b> the new price, and a customer paid <b>RM360</b>. What was the price before the increase?',
      template: 'RM{0}', blanks: [{ answer: 360 }],
      hint: 'x × 1.25 × 0.8. What is 1.25 × 0.8?',
      solution: ['x × 1.25 × 0.8 = x × 1 = x', 'So x = <b>RM360</b>. A 25% rise followed by a 20% cut brings the price exactly back!'] },
  ],
  adult: '<b>KSSR link:</b> <b>Enrichment (KBAT)</b>: a mixed review of the whole Year 6 enrichment book, beyond the KSSR Year 6 content. Question i (percentage increase and discount) fits KSSR Year 6 percentages and money; KSSR Year 6 names the parts of a circle, but circumference (question e) is taught in Form 2, and recursion, round-table arrangements, work rates, clock-hand angles and the algebra in question d are not in primary KSSR. Questions a–c use <b>recursion</b> (building a count from smaller counts), a powerful competition idea that pupils met with staircases in Year 5; the others revisit Year 6 units (letting a part be unknown, circles, round tables, work, clock hands and percentages).<br><b>Common mistakes:</b> in tiling problems, forgetting that tiles of different colours make different patterns; starting the build-up with wrong small cases (check by listing!); in question i, assuming +25% and −20% leave a change.<br><b>Tip:</b> ask your child which tool they chose for each question and why. Explaining the choice is as valuable as the answer.',
};

export default { p6CZ: cz };
