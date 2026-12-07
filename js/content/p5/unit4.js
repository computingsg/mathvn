// P5 Unit 4 · Logical Thinking — original content, Vietnamese context.
import * as A from '../../art.js';
import { T, INK, svg } from './draw.js';

const MIN = ['#0f9d94', '#ff6b5b', '#7b61ff', '#f2a516', '#4aa8ff'];

/* ---------- diagrams ---------- */
// Phone tree: everyone who knows calls one new person each minute. Shows `mins` minutes.
function phoneTree(mins = 3, first = 'Ms Hạnh') {
  // build nodes: each node {m: minute learned, kids: []}; at each minute every node gets one more child
  const root = { m: 0, kids: [] }; const all = [root];
  for (let m = 1; m <= mins; m++) for (const n of all.slice()) { const c = { m, kids: [] }; n.kids.push(c); all.push(c); }
  // layout: leaves get columns (DFS), parent above
  let col = 0; const W = 30;
  const place = (n, d) => { n.d = n.m; if (!n.kids.length) { n.x = col++ * W; } else { n.kids.forEach(k => place(k, d + 1)); n.x = (n.kids[0].x + n.kids[n.kids.length - 1].x) / 2; } };
  place(root, 0);
  const width = col * W + 40, H = (mins + 1) * 62 + 30;
  let g = '';
  const Y = n => 26 + n.m * 62;
  const edges = n => n.kids.forEach(k => { g += `<line x1="${n.x + 20}" y1="${Y(n) + 10}" x2="${k.x + 20}" y2="${Y(k) - 12}" stroke="${MIN[k.m]}" stroke-width="2.5"/>`; edges(k); });
  edges(root);
  all.forEach(n => { g += `<circle cx="${n.x + 20}" cy="${Y(n)}" r="11" fill="${n.m === 0 ? '#ffc94a' : MIN[n.m]}" stroke="${INK}" stroke-width="2"/>`; });
  for (let m = 1; m <= mins; m++) g += T(width - 4, 26 + m * 62 + 4, `min ${m}`, { size: 12, anchor: 'end', fill: MIN[m] });
  g += T(root.x + 20, 10, first, { size: 12 });
  return svg(`0 0 ${width} ${H}`, g, `Phone tree over ${mins} minutes`, `style="max-width:${Math.min(width, 380)}px"`);
}
// A pile of sticks/sweets split into groups of k (for take-away games)
function pile(n, k, { first = 0, color = '#ff8fb1' } = {}) {
  let g = '', x = 10;
  const draw = (cnt, c, gap) => { for (let i = 0; i < cnt; i++) { g += `<rect x="${x}" y="14" width="7" height="34" rx="3" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`; x += 10; } x += gap; };
  if (first) draw(first, '#ffc94a', 10);
  for (let r = 0; r < (n - first) / k; r++) draw(k, r % 2 ? color : '#7fd4cf', 10);
  return svg(`0 0 ${x + 6} 62`, g + (first ? T(10 + first * 5, 60, 'first move', { size: 11 }) : ''), `${n} sticks in groups`, `style="max-width:${Math.min(380, x + 6)}px"`);
}
// Square tables in a row, each side seating `per` people
function tables(n, per = 2) {
  const s = 46, x0 = 30, y0 = 30; let g = '';
  for (let i = 0; i < n; i++) g += `<rect x="${x0 + i * s}" y="${y0}" width="${s}" height="${s}" fill="#ffe3b3" stroke="${INK}" stroke-width="2.5"/>`;
  const seat = (x, y) => `<circle cx="${x}" cy="${y}" r="6.5" fill="#0f9d94" stroke="${INK}" stroke-width="1.6"/>`;
  for (let i = 0; i < n; i++) for (let j = 0; j < per; j++) { const x = x0 + i * s + s * (j + 1) / (per + 1); g += seat(x, y0 - 12) + seat(x, y0 + s + 12); }
  for (let j = 0; j < per; j++) { const y = y0 + s * (j + 1) / (per + 1); g += seat(x0 - 12, y) + seat(x0 + n * s + 12, y); }
  return svg(`0 0 ${x0 * 2 + n * s} ${y0 * 2 + s}`, g, `${n} tables in a row`, `style="max-width:${Math.min(360, x0 * 2 + n * s + 20)}px"`);
}
// matchstick squares in a row
function stickSquares(n) {
  const s = 34, x0 = 10, y0 = 10; let g = '';
  const st = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e0794a" stroke-width="5" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="2.8" fill="#d6453a"/>`;
  for (let i = 0; i < n; i++) g += st(x0 + i * s + 4, y0, x0 + (i + 1) * s - 4, y0) + st(x0 + i * s + 4, y0 + s, x0 + (i + 1) * s - 4, y0 + s);
  for (let i = 0; i <= n; i++) g += st(x0 + i * s, y0 + 4, x0 + i * s, y0 + s - 4);
  return svg(`0 0 ${x0 * 2 + n * s} ${y0 * 2 + s}`, g, `${n} squares of matchsticks`, `style="max-width:${x0 * 2 + n * s + 10}px"`);
}
function stickHexes(n) {
  const r = 20, h = r * Math.sqrt(3) / 2; let g = '';
  const seg = (a, b) => `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="#e0794a" stroke-width="4.5" stroke-linecap="round"/>`;
  for (let i = 0; i < n; i++) {
    const cx = 10 + h + i * 2 * h, cy = 6 + r;   // pointy-top hexagons; neighbours share a vertical side
    const pts = [...Array(6)].map((_, k) => [cx + r * Math.cos(Math.PI / 6 + Math.PI / 3 * k), cy + r * Math.sin(Math.PI / 6 + Math.PI / 3 * k)]);
    pts.forEach((p, k) => { if (i > 0 && k === 2) return; g += seg(p, pts[(k + 1) % 6]); });
  }
  const W = 20 + 2 * h * n;
  return svg(`0 0 ${W.toFixed(0)} ${12 + 2 * r}`, g, `${n} hexagons in a row`, `style="max-width:${Math.min(360, W + 10).toFixed(0)}px"`);
}
function dotTriangle(n) {
  let g = '', s = 16;
  for (let r = 0; r < n; r++) for (let c = 0; c <= r; c++) g += `<circle cx="${12 + (n - 1 - r) * s / 2 + c * s}" cy="${12 + r * s * 0.9}" r="5" fill="#7b61ff"/>`;
  return `<g>${g}</g>`;
}
function tileFrame(n) {
  const s = 14; let g = '';
  for (let i = 0; i < n + 2; i++) for (let j = 0; j < n + 2; j++) { const edge = i === 0 || j === 0 || i === n + 1 || j === n + 1; g += `<rect x="${i * s}" y="${j * s}" width="${s}" height="${s}" fill="${edge ? '#9aa4b5' : '#fff'}" stroke="${INK}" stroke-width="1"/>`; }
  return `<g>${g}</g>`;
}
function oddDiamonds(n) { // L-shaped layers: 1, 3, 5, ... dots
  let g = ''; const s = 15;
  for (let k = 0; k < n; k++) { const c = MIN[k % 5]; for (let i = 0; i <= k; i++) g += `<circle cx="${10 + i * s}" cy="${10 + k * s}" r="4.6" fill="${c}"/>`; for (let j = 0; j < k; j++) g += `<circle cx="${10 + k * s}" cy="${10 + j * s}" r="4.6" fill="${c}"/>`; }
  return svg(`0 0 ${n * s + 10} ${n * s + 10}`, g, `Square of ${n} by ${n} dots made of L-shaped layers`, `style="max-width:${n * s + 30}px"`);
}
// balance scale picture with labels
const scale = (l, r, tilt = 0) => svg('-10 0 340 250', A.balance(l, r, tilt), `Balance: ${l} against ${r}`, 'style="max-width:300px"');

/* ===================== Topic 12: Spreading the News Fastest ===================== */
const t12 = {
  id: 'p5t12',
  title: 'Spreading the News Fastest',
  intro: 'When everyone who hears the news passes it on, the number who know <b>doubles</b> every round! Find out how fast news can spread, and how to work out the shortest time.',
  skills: ['Doubling', 'Rounds', 'Patterns in tables'],
  img: { src: 'img/p5/t12-banner.webp', alt: 'Ms Hạnh phones her pupils from her desk as typhoon winds bend the palm trees outside' },
  explore: {
    img: { src: 'img/p5/t12-explore.webp', alt: 'Ms Hạnh making a phone call in the staff room with a branching phone-tree chart on the wall' },
    setup: 'The school\'s Phù Đổng sports day has moved because a typhoon is coming! Ms Hạnh must tell <b>30 pupils</b> in her class. Each phone call takes <b>1 minute</b>, and nobody can make two calls at once. What is the <b>shortest</b> time needed for everyone to know?',
    steps: [
      { who: 'chloe', mood: 'think', text: 'If Ms Hạnh calls everyone herself, that takes 30 minutes. Too slow!' },
      { who: 'leo', text: 'Make everyone who already knows <b>help</b>. After each call, both people phone someone new. So the number who know <b>doubles</b> every minute:', art: () => phoneTree(3) },
      { who: 'arjun', text: 'Including Ms Hạnh, 2 people know after 1 minute, 4 after 2 minutes, 8 after 3 minutes…',
        art: () => `<table class="tbl"><thead><tr><th>Minute</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr></thead><tbody><tr><th>Newly told</th><td>1</td><td>2</td><td>4</td><td>8</td><td>16</td></tr><tr><th>People who know</th><td>2</td><td>4</td><td>8</td><td>16</td><td>32</td></tr><tr><th>Pupils told</th><td>1</td><td>3</td><td>7</td><td>15</td><td class="hl">31</td></tr></tbody></table>` },
      { who: 'weiming', text: 'After 4 minutes only 15 pupils know, but after 5 minutes 31 could know. That is more than 30, so <b>5 minutes</b> is enough!' },
      { who: 'leo', mood: 'think', text: 'The pattern: after n minutes, 1 × 2 × 2 × … (n twos) people know, and that includes the first person. If <b>k</b> people start, k times as many know.' },
    ],
  },
  keys: [
    { title: 'Everyone helps', text: 'The fastest way is for <b>everyone who knows</b> to pass the news on in every round.' },
    { title: 'Doubling', text: 'If one person starts and each person calls one other per round, the number who know is 2, 4, 8, 16, 32, … after 1, 2, 3, 4, 5 rounds.' },
    { title: 'Don\'t forget the starter', text: 'The people <b>told</b> = the people who know − the starter(s). After 5 rounds: 32 know, so 31 are told.' },
    { title: 'Many starters, longer rounds', text: 'With k starters, k times as many know after each round. If one round takes 3 minutes, multiply the number of rounds by 3.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mr Tuấn starts a phone tree. Each minute, everyone who knows calls one new person. How many <b>other</b> people know after 4 minutes, and after 6 minutes?',
      template: 'After 4 minutes: {0} people &nbsp; After 6 minutes: {1} people', blanks: [{ answer: 15, label: 'after 4 minutes' }, { answer: 63, label: 'after 6 minutes' }],
      hint: 'Including Mr Tuấn, the number who know doubles every minute: 2, 4, 8, … Then subtract Mr Tuấn.',
      solution: ['After 4 minutes: 16 people know, so 16 − 1 = <b>15</b> others.', 'After 6 minutes: 64 people know, so 64 − 1 = <b>63</b> others.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Coach Long must tell the <b>50</b> players in the school football club (a co-curricular activity) that training is cancelled. Each call takes 1 minute. What is the shortest time needed?',
      template: '{0} minutes', blanks: [{ answer: 6 }],
      hint: 'How many players are told after 5 minutes? After 6 minutes?',
      solution: ['After 5 minutes: 32 − 1 = 31 players told. Not enough.', 'After 6 minutes: 64 − 1 = 63 players could be told, which covers all 50.', 'Shortest time: <b>6 minutes</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which way tells the news <b>fastest</b>?',
      options: ['Only the teacher makes calls, one after another.', 'Everyone who knows calls one new person every minute.', 'The teacher calls 2 pupils, and they each call everyone else.'], answer: 1,
      hint: 'In which plan does the number of callers keep growing?',
      solution: 'When <b>everyone who knows</b> keeps calling, the number of callers doubles each minute, so the news spreads fastest.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Two teachers, Ms Lan and Mr Long, share the job of telling <b>60 pupils</b> about a change of venue. Each minute, everyone who knows calls one new person. What is the shortest time needed?',
      template: '{0} minutes', blanks: [{ answer: 5 }],
      hint: 'With 2 starters, the number who know is 4, 8, 16, 32, 64 after 1, 2, 3, 4, 5 minutes. Remember to take away the 2 teachers.',
      solution: ['People who know: 4, 8, 16, 32, 64 after 1 to 5 minutes.', 'Pupils told after 4 minutes: 32 − 2 = 30. After 5 minutes: 64 − 2 = 62.', '62 ≥ 60, so the shortest time is <b>5 minutes</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Auntie Hằng tells her relatives about the family\'s Tết reunion meal. Each phone call takes <b>3 minutes</b>, and everyone who knows keeps calling new relatives. How long does it take to tell <b>20</b> relatives?',
      template: '{0} minutes', blanks: [{ answer: 15 }],
      hint: 'First work out how many rounds of calls are needed. Each round takes 3 minutes.',
      solution: ['Relatives told after 4 rounds: 16 − 1 = 15. After 5 rounds: 32 − 1 = 31.', '5 rounds are needed.', '5 × 3 = <b>15 minutes</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At a science museum in Hà Nội, a demonstration starts with <b>1</b> cell. Every <b>30 minutes</b>, each cell splits into 2. How long does it take until there are <b>64</b> cells?',
      template: '{0} hours', blanks: [{ answer: 3 }],
      hint: 'After each split the number doubles: 2, 4, 8, … How many splits make 64?',
      solution: ['1 → 2 → 4 → 8 → 16 → 32 → 64: that is 6 splits.', '6 × 30 minutes = 180 minutes = <b>3 hours</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A school sends an app update to <b>100</b> tablets. It starts on <b>2</b> tablets. Every <b>2 minutes</b>, each tablet that has the update passes it to one new tablet. What is the shortest time for all 100 tablets to have it?',
      template: '{0} minutes', blanks: [{ answer: 12 }],
      hint: 'Tablets with the update: 4, 8, 16, 32, 64, 128 after 1 to 6 rounds. Each round takes 2 minutes.',
      solution: ['After 5 rounds: 64 tablets. After 6 rounds: 128 ≥ 100.', '6 rounds × 2 minutes = <b>12 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>3</b> volunteers start a beach clean-up group in Quy Nhơn. Every week, each member brings in <b>1</b> new member. After how many weeks does the group first reach at least <b>500</b> members?',
      template: '{0} weeks', blanks: [{ answer: 8 }],
      hint: 'The group doubles every week: 3, 6, 12, 24, … Keep doubling until you pass 500.',
      solution: ['Members: 3 → 6 → 12 → 24 → 48 → 96 → 192 → 384 → 768.', 'After 7 weeks there are 384 (not enough). After 8 weeks there are 768.', 'Answer: <b>8 weeks</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a pond at the Hà Nội Botanical Garden (Vườn Bách Thảo) there is <b>1</b> water lily plant in minute 1. Each minute, <b>every</b> plant grows <b>2</b> new plants. In which minute does the number of plants first reach at least <b>500</b>?',
      template: 'Minute {0}', blanks: [{ answer: 7 }],
      hint: 'Each plant plus its 2 new plants makes 3, so the number of plants triples every minute: 1, 3, 9, …',
      solution: ['Minute 1: 1. Minute 2: 3. Minute 3: 9. Minute 4: 27. Minute 5: 81. Minute 6: 243. Minute 7: 729.', 'The total first reaches 500 in <b>minute 7</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> multiplication of whole numbers and number patterns (Grades 3 to 5). Repeated doubling is a first look at <b>powers of 2</b>, which are taught in Grade 6 (lower secondary), so the topic is <b>Enrichment</b>.<br><b>Common mistakes:</b> forgetting to subtract the person who started; multiplying minutes by the number of people instead of counting rounds; stopping one round too early.<br><b>Tip:</b> act it out in class. One child "calls" another by tapping their shoulder, and everyone tapped joins in. Children are always surprised how quickly the whole class is reached.',
};

/* ===================== Topic 13: Winning Strategies ===================== */
const t13 = {
  id: 'p5t13',
  title: 'Winning Strategies',
  intro: 'Some games can be won <b>every single time</b>, if you know the secret! Learn to work backwards from the end of a game and always stay in control.',
  skills: ['Working backwards', 'Remainders', 'Key positions'],
  img: { src: 'img/p5/t13-banner.webp', alt: 'Two pupils play a game with a pile of ice-cream sticks at a school-fair stall raising money for flood-hit children' },
  explore: {
    img: { src: 'img/p5/t13-explore.webp', alt: 'Two children playing a take-away game with a pile of sweets at a school fair booth' },
    setup: 'At the school fair, Bảo runs a game stall to raise money for children in flood-hit areas. There are <b>30 ice-cream sticks</b>. Two players take turns removing <b>1, 2 or 3</b> sticks. Whoever takes the <b>last stick</b> wins a prize. Bảo always seems to win… what is his secret?',
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Let\'s work backwards. If it is my turn and there are 1, 2 or 3 sticks left, I take them all and win. But if <b>4</b> are left, whatever I take (1, 2 or 3), my opponent takes the rest. 4 is a <b>losing</b> number for whoever must move!' },
      { who: 'leo', text: 'Here\'s the trick. Whatever your opponent takes, you take enough to make the round add up to <b>4</b>: they take 1, you take 3; they take 2, you take 2; they take 3, you take 1. Each round removes exactly 4 sticks.' },
      { who: 'weiming', text: 'So I want to leave my opponent with 28, 24, 20, … 8, 4, 0, the multiples of 4. 30 ÷ 4 = 7 remainder <b>2</b>. If I go first and take <b>2</b>, 28 are left, and I stay in control!', art: () => pile(30, 4, { first: 2 }) },
      { who: 'leo', mood: 'think', text: 'The general rule: if you may take 1 to m each turn, make each round add up to <b>m + 1</b>. Divide the total by m + 1. If there is a <b>remainder</b>, go first and take the remainder. If there is <b>no remainder</b>, let your opponent go first.' },
      { who: 'chloe', text: 'And if the person who takes the last stick <b>loses</b>, you want your opponent to be left with exactly <b>1</b>. So set aside 1 stick first, then use the same trick on the rest!' },
    ],
  },
  keys: [
    { title: 'Work backwards', text: 'Start from the end of the game. Find the positions where the player to move must lose, then aim to leave your opponent there.' },
    { title: 'Make rounds of m + 1', text: 'If each player takes 1 to m, answer your opponent so that each round removes exactly m + 1.' },
    { title: 'First or second?', text: 'Total ÷ (m + 1): with a remainder, go first and take the remainder. With no remainder, go second.' },
    { title: 'Copy-cat for two piles', text: 'With two piles (take any number from one pile), make the piles <b>equal</b>, then copy your opponent\'s move on the other pile.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'There are <b>25</b> sweets. Players take turns taking <b>1, 2 or 3</b>. Whoever takes the last sweet wins. How can you be sure to win?',
      options: ['Go first and take 1.', 'Go first and take 3.', 'Go second.'], answer: 0,
      hint: 'Each round should remove 4. What is the remainder when 25 is divided by 4?',
      solution: ['25 ÷ 4 = 6 remainder 1.', 'Go first and take <b>1</b>, leaving 24, a multiple of 4.', 'After that, always make each round add up to 4.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'There are <b>40</b> marbles. Players take turns taking <b>1 to 4</b> marbles. Whoever takes the last marble wins. Should you go first or second?',
      options: ['Go first.', 'Go second.'], answer: 1,
      hint: 'Each round should remove 5. Is 40 a multiple of 5?',
      solution: ['40 ÷ 5 = 8 with no remainder.', 'Whatever the first player takes, the second player makes the round add up to 5. So <b>go second</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Two friends count from 1 to 30 in turn. Each turn, a player says <b>1, 2 or 3</b> numbers in a row (for example "1, 2", then "3, 4, 5", …). Whoever says <b>30</b> wins. If you go first, what is the last number you should say on your first turn?',
      template: 'Say up to {0}', blanks: [{ answer: 2 }],
      hint: 'Work backwards: to say 30, you want to have said 26 before, then 22, … Each round covers 4 numbers.',
      solution: ['The winning numbers go down in 4s from 30: 30, 26, 22, 18, 14, 10, 6, <b>2</b>.', 'So on your first turn, say "1, 2". Then always finish on the next winning number.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Now there are <b>21</b> sticks and players take <b>1, 2 or 3</b>. This time whoever takes the <b>last stick loses</b>. Should you go first or second to be sure of winning?',
      options: ['Go first.', 'Go second.'], answer: 1,
      hint: 'You want your opponent to face exactly 1 stick at the end. Put 1 stick aside: how many are left for the "rounds of 4" trick?',
      solution: ['You want to leave your opponent with 1, 5, 9, 13, 17, 21 sticks (1 more than a multiple of 4).', '21 is already one of these numbers, so the first player is in trouble.', '<b>Go second</b>, and always make each round add up to 4.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In a race to <b>50</b>, two players take turns adding a number from <b>1 to 6</b> to a running total (starting at 0). Whoever makes the total exactly 50 wins. If you go first, what number should you say first?',
      template: '{0}', blanks: [{ answer: 1 }],
      hint: 'Each round should add up to 7. Find the remainder when 50 is divided by 7.',
      solution: ['50 ÷ 7 = 7 remainder 1.', 'Say <b>1</b> first. Then the winning totals are 8, 15, 22, 29, 36, 43, 50.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'There are two piles of pebbles from an ô ăn quan game: <b>23</b> and <b>31</b>. Players take turns taking <b>any number</b> of pebbles from <b>one</b> pile. Whoever takes the last pebble wins. You go first. What should you do?',
      template: 'Take {0} pebbles from the pile of {1}.', blanks: [{ answer: 8, label: 'number of pebbles' }, { answer: 31, label: 'which pile' }],
      hint: 'Make the two piles equal. Then copy whatever your opponent does, on the other pile.',
      solution: ['Take 31 − 23 = <b>8</b> pebbles from the pile of <b>31</b>, leaving 23 and 23.', 'Whatever your opponent takes from one pile, take the same number from the other. You will always take the last pebble.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Two sisters take turns hopping along <b>50</b> paving stones at the park, starting before stone 1. Each turn, a player hops forward <b>1, 2 or 3</b> stones. Whoever has to land on <b>stone 50</b> loses. If you go first, how many stones should you hop on your first turn?',
      template: '{0} stones', blanks: [{ answer: 1 }],
      hint: 'You want to land on stone 49, so your sister must land on 50. Work backwards in 4s from 49.',
      solution: ['Safe stones: 49, 45, 41, …, 5, 1 (one more than a multiple of 4).', 'Hop <b>1</b> stone first to land on stone 1. Then always make each round add up to 4.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'There are <b>50</b> sweets. Players take turns taking <b>1 to 4</b> sweets. Whoever takes the <b>last</b> sweet <b>loses</b>. You go first. How many should you take?',
      template: '{0} sweets', blanks: [{ answer: 4 }],
      hint: 'Leave your opponent with 1 more than a multiple of 5 every time.',
      solution: ['You want to leave 1, 6, 11, …, 46 sweets (1 more than a multiple of 5).', '50 − 46 = 4, so take <b>4</b> sweets first.', 'Then make each round add up to 5. Your opponent ends up with the last sweet.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'A buffalo token starts at the bottom-left corner of a <b>5 × 5</b> board. Players take turns moving it <b>one square</b> up, right, or diagonally up-right. Whoever moves it onto the <b>top-right</b> corner wins. Should you go first or second?',
      options: ['Go first.', 'Go second.'], answer: 1,
      hint: 'Count how many steps up and right are left. Work backwards: squares where both counts are even are losing for the player to move.',
      solution: ['From the start, 4 steps up and 4 steps right are left.', 'If both numbers are even, every move makes at least one of them odd, and the other player can always make both even again.', 'The start (4, 4) is "even, even", so the first player is in trouble. <b>Go second</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> division with remainders (Grade 3) and working backwards (giải bài toán bằng cách tính ngược từ cuối). Strategy games are <b>Enrichment</b>; they appear in Vietnamese olympiad and "Toán nâng cao" practice and develop systematic reasoning (an early taste of game theory).<br><b>Common mistakes:</b> using m instead of m + 1; forgetting the "last one loses" adjustment; trying to "win quickly" instead of keeping control.<br><b>Tip:</b> play the games with real sticks or sweets before revealing the rule. Let children discover the losing positions (4, 8, 12, …) themselves.',
};

/* ===================== Topic 14: Number Patterns in Shapes ===================== */
const t14 = {
  id: 'p5t14',
  title: 'Number Patterns in Shapes',
  intro: 'Tables joined in a row, matchstick squares, dot triangles: growing shapes hide number patterns. Find the rule and predict any figure, even the 100th!',
  skills: ['Patterns', 'Rules with n', 'Working backwards'],
  img: { src: 'img/p5/t14-banner.webp', alt: 'Pupils building growing patterns of triangles and squares with ice-cream sticks on the classroom floor' },
  explore: {
    setup: 'For the village\'s year-end Tết party (tiệc tất niên) at the cultural house (nhà văn hóa), square tables are joined in a row. Each side of a table seats <b>2</b> people. How many guests can sit at <b>15</b> tables joined in a row?',
    img: { src: 'img/p5/t14-explore.webp', alt: 'Families sit along a long row of joined tables at a year-end Tết party in the village cultural house' },
    steps: [
      { who: 'chloe', text: 'Let me draw 1, 2 and 3 tables and count the seats.', art: () => `<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:end">${tables(1)}${tables(2)}${tables(3)}</div>` },
      { who: 'arjun', text: '1 table: 8 seats. 2 tables: 12 seats. 3 tables: 16 seats. Each extra table adds <b>4</b> seats.',
        art: () => `<table class="tbl"><thead><tr><th>Tables</th><th>1</th><th>2</th><th>3</th><th>4</th></tr></thead><tbody><tr><th>Seats</th><td>8</td><td>12</td><td>16</td><td>20</td></tr></tbody></table>` },
      { who: 'leo', mood: 'think', text: 'Why 4? When two tables join, two seats at the ends disappear, but each table always keeps its top and bottom seats: 2 + 2 = 4. The two <b>ends</b> of the whole row always have 2 + 2 = 4 more.' },
      { who: 'weiming', text: 'So for n tables: seats = 4 × n + 4. For 15 tables: 4 × 15 + 4 = <b>64 guests</b>!' },
      { who: 'aisyah', text: 'And backwards: for 100 guests, 4 × n + 4 = 100, so 4 × n = 96 and n = <b>24 tables</b>.' },
    ],
  },
  keys: [
    { title: 'Make a table', text: 'Count the first 3 or 4 figures and write the numbers in a table. Look at how much is added each time.' },
    { title: 'Find the rule', text: 'If the same amount d is added each time, the rule is: d × n + (a fixed extra). Check it with figure 1.' },
    { title: 'Explain it', text: 'Look at the picture to see <b>why</b> the rule works: which parts are added each time and which stay the same.' },
    { title: 'Work backwards', text: 'To find which figure uses a given number, undo the rule: subtract the fixed extra, then divide.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Squares are made from matchsticks in a row. How many matchsticks make <b>10</b> squares?',
      art: stickSquares(4),
      template: '{0} matchsticks', blanks: [{ answer: 31 }],
      hint: 'The first square needs 4 sticks. Each new square needs only 3 more.',
      solution: ['1 square: 4. Each extra square: +3.', 'Rule: 3 × n + 1.', '10 squares: 3 × 10 + 1 = <b>31</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Using the Tết party tables (2 people per side), how many guests can sit at <b>20</b> tables joined in a row?',
      art: tables(3),
      template: '{0} guests', blanks: [{ answer: 84 }],
      hint: 'Seats = 4 × number of tables + 4.',
      solution: ['4 × 20 + 4 = <b>84</b> guests.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Hexagons are made from ice-cream sticks in a row, sharing sides. How many sticks make <b>8</b> hexagons?',
      art: stickHexes(4),
      template: '{0} sticks', blanks: [{ answer: 41 }],
      hint: 'The first hexagon needs 6 sticks. Each new one shares a side, so it needs 5 more.',
      solution: ['Rule: 5 × n + 1.', '8 hexagons: 5 × 8 + 1 = <b>41</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The cultural house expects <b>60</b> guests. Using the same tables (2 per side, joined in one row), what is the smallest number of tables needed?',
      template: '{0} tables', blanks: [{ answer: 14 }],
      hint: 'Solve 4 × n + 4 = 60.',
      solution: ['4 × n + 4 = 60, so 4 × n = 56 and n = 14.', '<b>14 tables</b> seat exactly 60.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Dots are arranged in triangles: 1, 3, 6, 10, … How many dots are in the <b>10th</b> triangle?',
      art: svg('0 0 300 80', `<g transform="translate(0 6)">${dotTriangle(1)}</g><g transform="translate(40 6)">${dotTriangle(2)}</g><g transform="translate(90 6)">${dotTriangle(3)}</g><g transform="translate(160 6)">${dotTriangle(4)}</g>`, 'Triangles of 1, 3, 6 and 10 dots', 'style="max-width:300px"'),
      template: '{0} dots', blanks: [{ answer: 55 }],
      hint: 'Each new triangle adds a new bottom row: +2, +3, +4, … The 10th triangle has rows of 1, 2, …, 10 dots.',
      solution: ['10th triangle = 1 + 2 + 3 + … + 10.', 'Pair them: (1 + 10) + (2 + 9) + … = 5 × 11 = <b>55</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A square playground has a border of grey tiles around white tiles. Figure n has n × n white tiles in the middle. How many grey tiles are in figure <b>10</b>, and how many tiles are there altogether?',
      art: svg('0 0 280 90', `<g transform="translate(4 4)">${tileFrame(1)}</g><g transform="translate(60 4)">${tileFrame(2)}</g><g transform="translate(130 4)">${tileFrame(3)}</g>`, 'Tile patterns 1 to 3', 'style="max-width:280px"'),
      template: 'Grey tiles: {0} &nbsp; Total tiles: {1}', blanks: [{ answer: 44, label: 'grey tiles' }, { answer: 144, label: 'total tiles' }],
      hint: 'Figure n is a square of (n + 2) × (n + 2) tiles. Grey = total − white.',
      solution: ['Figure 10: (10 + 2) × (10 + 2) = 144 tiles altogether.', 'White: 10 × 10 = 100.', 'Grey: 144 − 100 = <b>44</b>. (Rule: 4 × n + 4.)'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Square layers of coloured dots are made from L-shapes: 1 dot, then 3 more, then 5 more, … (see the picture). If the last L-shape added has <b>15</b> dots, how many dots are there altogether?',
      art: oddDiamonds(5),
      template: '{0} dots', blanks: [{ answer: 64 }],
      hint: 'L-shapes of 1, 3, 5, 7, … dots build up a square. Which square has 15 dots in its last L?',
      solution: ['The L-shapes are 1, 3, 5, …, 15: that is 8 L-shapes.', 'Together they make an 8 by 8 square.', '8 × 8 = <b>64</b> dots.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A H\'Mông brocade (thổ cẩm) pattern grows like this: figure 1 has 4 diamonds, figure 2 has 7, figure 3 has 10, … How many diamonds are in figure <b>20</b>? Which figure has exactly <b>100</b> diamonds?',
      template: 'Figure 20: {0} diamonds &nbsp; Figure {1} has 100', blanks: [{ answer: 61, label: 'diamonds in figure 20' }, { answer: 33, label: 'figure number' }],
      hint: 'Each figure adds 3. Rule: 3 × n + 1.',
      solution: ['Rule: 3 × n + 1 (check: figure 1 has 3 + 1 = 4 ✓).', 'Figure 20: 3 × 20 + 1 = <b>61</b>.', '3 × n + 1 = 100, so 3 × n = 99 and n = <b>33</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A grid of n by n small squares is made from matchsticks. A 1 × 1 grid needs 4 sticks and a 2 × 2 grid needs 12 sticks. How many sticks are needed for a <b>5 × 5</b> grid?',
      template: '{0} sticks', blanks: [{ answer: 60 }],
      hint: 'Count the horizontal sticks and the vertical sticks separately. A 2 × 2 grid has 3 rows of 2 horizontal sticks and 3 columns of 2 vertical sticks.',
      solution: ['An n × n grid has (n + 1) rows of n horizontal sticks, and (n + 1) columns of n vertical sticks.', '5 × 5 grid: 6 × 5 = 30 horizontal and 30 vertical.', 'Total = <b>60</b> sticks.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> number patterns and sequences (dãy số, quy luật) appear across primary Grades 3 to 5. Writing a rule with n is <b>Enrichment</b>: algebraic expressions with letters come in Grade 7 (lower secondary).<br><b>Common mistakes:</b> multiplying by the figure number without the fixed extra (e.g. 4 × 15 = 60 instead of 64); assuming every pattern adds the same amount (triangle numbers do not).<br><b>Tip:</b> always ask children to explain the rule from the picture, not just from the numbers.',
};

/* ===================== Maths in Life 2: Find the Odd One Out ===================== */
const L2 = {
  id: 'p5L2',
  title: 'Maths in Life: Find the Odd One Out',
  intro: 'One packet in a crate is lighter than the rest, and all you have is a two-pan balance. How few weighings can you use? The secret is to split into <b>three</b> groups!',
  skills: ['Logical reasoning', 'Splitting into three', 'Fewest steps'],
  img: { src: 'img/p5/l2-banner.webp', alt: 'A grocer and two children checking packets of rice with a two-pan balance at a grocery shop' },
  explore: {
    img: { src: 'img/p5/l2-explore.webp', alt: 'A girl weighing gold-coloured tokens on a two-pan balance while a classmate takes notes' },
    setup: 'Uncle Ba at the grocery (tạp hóa) has <b>9</b> identical-looking packets of rice. One was not filled properly and is <b>lighter</b>. Using a two-pan balance (no weights), what is the fewest number of weighings that is <b>sure</b> to find it?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'Put 4 on each side? If one side goes up, the light packet is among those 4… then I need more weighings. Hmm.' },
      { who: 'leo', text: 'A balance has <b>three</b> results: left lighter, right lighter, or level. Use all three! Split the 9 packets into <b>3 groups of 3</b> and weigh two groups.', art: () => scale('A: 3', 'B: 3', 0) },
      { who: 'aisyah', text: 'If A goes up, the light one is in A. If B goes up, it is in B. If they balance, it is in the <b>third</b> group C. Either way, I am left with just 3 packets!' },
      { who: 'chloe', text: 'Second weighing: put 1 against 1 from those 3. The lighter side is the culprit; if they balance, it\'s the third packet. So <b>2 weighings</b> always work!' },
      { who: 'leo', mood: 'think', text: 'Each weighing cuts the suspects to a third: 1 weighing handles 3 items, 2 weighings handle 3 × 3 = 9, 3 weighings handle 27, 4 weighings handle 81.' },
    ],
  },
  keys: [
    { title: 'Three results', text: 'A balance can tip left, tip right, or stay level. Split the items into 3 groups so that every result tells you something.' },
    { title: 'Equal pans', text: 'The two groups on the pans must be the same size. The third group can be the same size or a little smaller.' },
    { title: 'Powers of 3', text: '1, 2, 3, 4 weighings can find the odd one among up to 3, 9, 27, 81 items (if you know it is lighter, or heavier).' },
    { title: 'Real life', text: 'Factories check packets, bottles and parts in the same way, saving time with as few checks as possible.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'There are <b>27</b> game tokens and one is lighter. What is the fewest number of weighings that is sure to find it?',
      template: '{0} weighings', blanks: [{ answer: 3 }],
      hint: '27 = 3 × 3 × 3. Each weighing cuts the suspects to a third.',
      solution: ['27 → 9 → 3 → 1: <b>3 weighings</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'With <b>2</b> weighings, what is the <b>largest</b> number of packets you can check (one is lighter)?',
      template: '{0} packets', blanks: [{ answer: 9 }],
      hint: 'Each weighing can handle 3 times as many.',
      solution: '3 × 3 = <b>9</b> packets.' },
    { id: 'c', level: 1, type: 'mcq', prompt: 'You have 9 packets with one lighter. Which first weighing is best?',
      options: ['4 against 4', '3 against 3', '1 against 1', '2 against 2'], answer: 1,
      hint: 'Which split leaves the fewest suspects in every possible case?',
      solution: '<b>3 against 3</b> leaves only 3 suspects whatever happens. 4 against 4 can leave 4 suspects, which needs 2 more weighings.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'There are <b>12</b> packets of noodles, one lighter. What is the fewest number of weighings that is <b>sure</b> to find it?',
      template: '{0} weighings', blanks: [{ answer: 3 }],
      hint: '2 weighings can handle up to 9 items. 12 is more than 9.',
      solution: ['2 weighings handle at most 9 items, so 2 are not enough.', '3 weighings handle up to 27. For example: 4 v 4 (4 left) → 2 v 2 (or the 4 left) → 1 v 1.', 'Answer: <b>3</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'There are <b>10</b> bags; one is lighter. The first weighing is 3 bags against 3 bags, and it balances. How many bags are still suspects? How many more weighings are needed, at least, to be sure?',
      template: 'Suspects: {0} &nbsp; More weighings: {1}', blanks: [{ answer: 4, label: 'suspects' }, { answer: 2, label: 'more weighings' }],
      hint: 'The 6 weighed bags are all fine. One more weighing can only handle 3 suspects.',
      solution: ['The light bag is among the 4 not weighed.', 'One weighing handles at most 3, so 4 suspects need <b>2</b> more weighings (for example 1 v 1, then the other 2).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A factory has <b>80</b> parts, one lighter. What is the fewest number of weighings that is sure to find it?',
      template: '{0} weighings', blanks: [{ answer: 4 }],
      hint: '3 weighings handle up to 27; 4 weighings handle up to 81.',
      solution: ['27 &lt; 80 ≤ 81, so <b>4</b> weighings are needed and enough.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'How many tokens can be checked with <b>4</b> weighings, at most, if one token is heavier?',
      template: '{0} tokens', blanks: [{ answer: 81 }],
      hint: 'Heavier or lighter, the method is the same.',
      solution: '3 × 3 × 3 × 3 = <b>81</b>.' },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A jeweller has <b>100</b> beads that look the same, and one is heavier. What is the fewest number of weighings that is sure to find it?',
      template: '{0} weighings', blanks: [{ answer: 5 }],
      hint: '4 weighings handle up to 81 and 5 weighings up to 243.',
      solution: ['81 &lt; 100 ≤ 243, so <b>5</b> weighings.', 'For example: 34 v 34 (32 aside) → up to 34 left → 12 v 12 (10 aside) → up to 12 → 4 v 4 → up to 4 → 2 v 2 (or 1 v 1) → 1 v 1.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Uncle Ba has <b>8</b> packets, one lighter. He says: "I can be sure in 2 weighings." Show how by choosing the first weighing.',
      template: 'Put {0} packets on each pan for the first weighing.', blanks: [{ answer: 3, size: 'sm' }],
      hint: 'You need at most 3 suspects after the first weighing, whatever happens.',
      solution: ['Put <b>3</b> against 3, leaving 2 aside.', 'If one side is lighter, 3 suspects remain: weigh 1 v 1.', 'If they balance, 2 suspects remain: weigh 1 v 1.', 'Either way, 2 weighings are enough. (2 against 2 would leave 4 aside, which might need 3 weighings.)'] },
  ],
  adult: '<b>About this page:</b> the "fake coin" puzzle is a classic of logical reasoning, and the same idea is used in quality control. <b>GDPT 2018 link:</b> multiplication and division of whole numbers (Grades 3 to 5); the powers of 3 (Grade 6) and the "three outcomes" reasoning are <b>Enrichment</b>.<br><b>Discussion:</b> ask why splitting into 2 groups is slower than 3: it throws away the information from the "level" result.',
};

export default { p5t12: t12, p5t13: t13, p5t14: t14, p5L2: L2 };
