// Data and chance (thống kê và xác suất), one page each for Grades 1, 2, 4, 5 and 6. The Grade 3 page is p3L5 in vietnam.js.
// All survey numbers are made up for the lessons. Answers are recomputed in tools/verify/data_chance.py.
import { T, INK, svg } from './p5/draw.js';
import { dataTable } from '../datatable.js';
import { tally, columns, wide } from './vietnam.js';

const S = `stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const S2 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;

/* ---------- drawings ---------- */
const ICON = {
  mango: `<path d="M-11 3 C-12 -9 2 -14 10 -7 C15 2 6 13 -3 12 C-8 11 -11 8 -11 3 Z" fill="#ffc94a" ${S2}/>`,
  guava: `<circle r="11" fill="#a8d86a" ${S2}/><path d="M-3 -10 l3 4 l3 -4" fill="none" ${S2}/>`,
  dragon: `<ellipse rx="10" ry="12" fill="#ff5c8a" ${S2}/><path d="M-4 -11 l4 -5 l4 5 M-10 0 l-4 -5 M10 0 l4 -5" fill="none" stroke="#2f9e5b" stroke-width="3" stroke-linecap="round"/>`,
  lime: `<circle r="8" fill="#3dbb6b" ${S2}/>`,
  sun: `<circle r="8" fill="#ffc94a" ${S2}/><path d="M0 -13 V-11 M0 11 V13 M-13 0 H-11 M11 0 H13 M-9 -9 l1 1 M8 8 l1 1 M-9 9 l1 -1 M8 -8 l1 -1" ${S2}/>`,
  cloud: `<path d="M-10 8 A6 6 0 0 1 -9 -3 A8 8 0 0 1 6 -6 A7 7 0 0 1 9 8 Z" fill="#dbe4ee" ${S2}/>`,
  rain: `<path d="M-10 2 A6 6 0 0 1 -8 -7 A8 8 0 0 1 6 -9 A6 6 0 0 1 10 2 Z" fill="#9db4cc" ${S2}/><path d="M-6 6 l-2 6 M1 6 l-2 6 M8 6 l-2 6" stroke="#2f7fd6" stroke-width="3" stroke-linecap="round"/>`,
};
// Picture chart. rows: [name, icon, how many pictures]. key: the line under the chart, e.g. "1 picture = 2 days".
function pictures(rows, key) {
  const n = Math.max(...rows.map(r => r[2])), W = Math.max(130 + n * 32, 260);
  const g = rows.map(([name, icon, k], r) => `<g transform="translate(0 ${24 + r * 36})">${T(100, 6, name, { size: 15, anchor: 'end' })}${Array.from({ length: k }, (_, i) => `<g transform="translate(${126 + i * 32} 0)">${ICON[icon]}</g>`).join('')}</g>`).join('')
    + (key ? `<path d="M20 ${8 + rows.length * 36} H${W - 12}" stroke="#c9d2de" stroke-width="2"/>${T(114, 36 + rows.length * 36, key, { size: 15, anchor: 'start' })}` : '');
  return svg(`0 0 ${W} ${rows.length * 36 + (key ? 54 : 10)}`, g, `Picture chart: ${rows.map(([name, , k]) => `${name} ${k}`).join(', ')} pictures`, wide(W))
    + (key ? dataTable(['', 'Pictures'], rows.map(([name, , k]) => [name, k]), key) : ''); // without a key, counting the pictures is the task
}
// Pie chart with a legend. parts: [name, percent, colour, text shown in the sector].
function pie(parts) {
  let at = 0, g = '';
  const pt = (p, r) => { const t = p / 100 * 2 * Math.PI - Math.PI / 2; return `${(120 + r * Math.cos(t)).toFixed(1)} ${(120 + r * Math.sin(t)).toFixed(1)}`; };
  for (const [, v, c] of parts) { g += `<path d="M120 120 L${pt(at, 105)} A105 105 0 ${v > 50 ? 1 : 0} 1 ${pt(at + v, 105)} Z" fill="${c}" ${S}/>`; at += v; }
  at = 0;
  parts.forEach(([name, v, c, show = `${v}%`], i) => {
    const [x, y] = pt(at + v / 2, v < 8 ? 84 : 68).split(' ').map(Number); at += v;
    g += T(x, y + 6, show, { size: v < 8 ? 14 : 18 }) + `<rect x="250" y="${50 + i * 36}" width="22" height="22" rx="5" fill="${c}" ${S2}/>${T(282, 67 + i * 36, name, { size: 15, anchor: 'start' })}`;
  });
  return svg('0 0 400 240', g, `Pie chart: ${parts.map(([name, v, , show = `${v}%`]) => `${name} ${show}`).join(', ')}`, wide(420))
    + dataTable(['', 'Percentage'], parts.map(([name, v, , show = `${v}%`]) => [name, show]));
}
// Double column chart: two columns side by side for each round.
function doubles(rows, names, colors, max, step) {
  const y = v => 180 - v / max * 150, w = 78; let g = '';
  for (let v = 0; v <= max; v += step) g += `<path d="M40 ${y(v)} H${50 + rows.length * w}" stroke="#c9d2de" stroke-width="1.5"/>${T(34, y(v) + 5, v, { size: 13, anchor: 'end' })}`;
  rows.forEach(([a, b], i) => {
    [a, b].forEach((v, k) => { const x = 56 + i * w + k * 27; g += `<rect x="${x}" y="${y(v)}" width="27" height="${180 - y(v)}" fill="${colors[k]}" ${S2}/>${T(x + 13.5, y(v) - 5, v, { size: 12 })}`; });
    g += T(83 + i * w, 199, `Round ${i + 1}`, { size: 13 });
  });
  names.forEach((n, k) => { g += `<rect x="${90 + k * 110}" y="214" width="16" height="16" rx="4" fill="${colors[k]}" ${S2}/>${T(112 + k * 110, 227, n, { size: 14, anchor: 'start' })}`; });
  return svg(`0 0 ${60 + rows.length * w} 238`, g + `<path d="M40 180 H${50 + rows.length * w}" ${S}/>`, `Double column chart of hits: ${rows.map(([a, b], i) => `round ${i + 1}, ${names[0]} ${a}, ${names[1]} ${b}`).join('; ')}`, wide(440))
    + dataTable(['', ...names], rows.map((r, i) => [`Round ${i + 1}`, ...r]));
}
// Results of rolling a dice: a small two-row table.
function diceTable(ns) {
  const w = 52, x0 = 92;
  const cell = (x, y, ww, t, fill) => `<rect x="${x}" y="${y}" width="${ww}" height="38" fill="${fill}" ${S2}/>${T(x + ww / 2, y + 25, t, { size: 16 })}`;
  const g = cell(4, 4, x0 - 4, 'Number', '#ffe9b3') + cell(4, 42, x0 - 4, 'Times', '#ffe9b3') + ns.map((n, i) => cell(x0 + i * w, 4, w, i + 1, '#fff3d6') + cell(x0 + i * w, 42, w, n, '#fff')).join('');
  return svg(`0 0 ${x0 + 6 * w + 4} 84`, g, `Dice results: ${ns.map((n, i) => `${i + 1} came up ${n} times`).join(', ')}`, wide(420));
}

/* ---------- Grade 1 · Sorting fruit ---------- */
const FRUIT = [['mangoes', 'mango', 6], ['guavas', 'guava', 4], ['dragon fruit', 'dragon', 3], ['limes', 'lime', 7]];
const p1L6 = {
  id: 'p1L6',
  title: 'Maths in Life: Sorting Fruit from the Market',
  intro: 'Mai and her mother come home from the market with a full basket. How many of each fruit are there? A jumble is hard to count. <b>Sort</b> first, then <b>count</b>, and line everything up so that you can <b>compare</b>.',
  skills: ['Sort into groups', 'Count with marks', 'Compare rows'],
  img: { src: 'img/p1/l6-banner.webp', alt: 'A girl and her mother choose fruit at a sunny market stall with baskets of mangoes, guavas, dragon fruit and limes.' },
  explore: {
    setup: 'Mai tips the basket onto the mat. The fruit rolls everywhere! Her brother asks, "Which fruit do we have the most of?" How can they find out quickly?',
    img: { src: 'img/p1/l6-explore.webp', alt: 'A girl and a boy sit on a mat and sort mangoes, guavas, dragon fruit and limes into groups.' },
    art: () => pictures(FRUIT),
    steps: [
      { who: 'aisyah', text: 'First I <b>sort</b>. Mangoes go with mangoes, and limes go with limes.' },
      { who: 'aisyah', text: 'Then I put each kind in a <b>straight row</b>, starting from the same line.' },
      { who: 'leo', mood: 'teach', text: 'Now just look! The <b>longest</b> row has the most: <b>7 limes</b>. The <b>shortest</b> row has the fewest: 3 dragon fruit.' },
      { who: 'weiming', mood: 'happy', text: 'And altogether: 6 + 4 = 10 and 3 + 7 = 10. That makes <b>20</b> pieces of fruit!' },
    ],
  },
  keys: [
    { title: 'Sort first', text: 'Put things that are the same together.' },
    { title: 'Line up', text: 'Start every row at the same line.' },
    { title: 'Compare', text: 'The longest row has the most.' },
    { title: 'Tally', text: 'One mark for each thing. Cross every 5th mark.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mỷ makes one mark for each egg in the basket. How many eggs are there?', art: tally(12),
      template: '{0} eggs', blanks: [{ answer: 12 }], hint: 'Each bundle is 5.', solution: ['2 bundles of 5 make 10, and 2 more.', '10 + 2 = <b>12</b> eggs.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Look at the rows. Which fruit does Mai have the <b>fewest</b> of?', art: pictures(FRUIT),
      options: ['guavas', 'dragon fruit', 'mangoes'], answer: 1, hint: 'Find the shortest row.', solution: ['Guavas: 4. Dragon fruit: 3. Mangoes: 6.', 'The shortest row is <b>dragon fruit</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many <b>more</b> limes than guavas are there?', art: pictures(FRUIT),
      template: '{0} more', blanks: [{ answer: 3 }], hint: 'Match one lime with one guava. How many limes are left over?', solution: ['7 limes and 4 guavas.', '7 − 4 = <b>3</b> more.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mai\'s mother uses <b>2 limes</b> and <b>1 mango</b>. How many pieces of fruit are left from the <b>20</b>?',
      template: '{0} pieces', blanks: [{ answer: 17 }], hint: 'How many pieces did she use altogether?', solution: ['She used 2 + 1 = 3 pieces.', '20 − 3 = <b>17</b> pieces.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A basket has <b>only guavas</b> in it. Mai closes her eyes and takes one piece of fruit. What does she get?',
      options: ['a mango', 'a guava', 'We cannot know.'], answer: 1, hint: 'What is in the basket?', solution: ['Every piece of fruit in the basket is a guava.', 'So she is <b>certain</b> to get <b>a guava</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'There are <b>9</b> hats on the rack. <b>5</b> are conical hats (<i>nón lá</i>). The others are caps. <b>2</b> of the caps are red. How many caps are <b>not</b> red?',
      template: '{0} caps', blanks: [{ answer: 2 }], hint: 'Sort the hats first: how many are caps?', solution: ['Caps: 9 − 5 = 4.', 'Not red: 4 − 2 = <b>2</b> caps.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Y Đăm sorts <b>10</b> buttons. <b>6</b> are round and the others are square. <b>7</b> are blue and the others are white. All the <b>square</b> buttons are blue. How many <b>round</b> buttons are blue?',
      template: '{0} buttons', blanks: [{ answer: 3 }], hint: 'How many square buttons are there? They are all blue.', solution: ['Square: 10 − 6 = 4, and all 4 are blue.', 'Round and blue: 7 − 4 = <b>3</b> buttons.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A plate has <b>12</b> pieces of fruit: mangoes, guavas and limes. There are <b>5</b> mangoes. There is <b>1 more</b> guava than limes. How many are there?',
      template: 'guavas {0}, limes {1}', blanks: [{ answer: 4 }, { answer: 3 }], hint: 'Take away the mangoes. Then share what is left into two parts, one bigger by 1.', solution: ['Guavas and limes: 12 − 5 = 7.', '7 = 4 + 3, so there are <b>4</b> guavas and <b>3</b> limes.'] },
  ],
  adult: '<b>Syllabus link:</b> sorting and counting within 20 suits Grade 1. In GDPT 2018 the strand "Một số yếu tố thống kê và xác suất" starts in <b>Grade 2</b>, so this page is a gentle first step.<br><b>Try it:</b> sort real things at home, such as fruit, socks or chopsticks, and line them up in rows.<br><b>Tip:</b> ask "How else could we sort these?" By colour, by size and by kind are all good answers.',
};

/* ---------- Grade 2 · Weather in Huế ---------- */
const HUE = [['sunny', 'sun', 4], ['cloudy', 'cloud', 3], ['rainy', 'rain', 8]];
const HANOI = [['sunny', 'sun', 5], ['cloudy', 'cloud', 6], ['rainy', 'rain', 4]];
const p2L7 = {
  id: 'p2L7',
  title: 'Maths in Life: Rain or Shine in Huế?',
  intro: 'In Huế, the end of the year is the rainy season. Is it raining <b>every</b> day, or does it only feel that way? Write down the weather each day, and you will have <b>data</b>. A <b>picture chart</b> shows it at a glance.',
  skills: ['Read a picture chart', 'Use the key', 'Certain, possible, impossible'],
  img: { src: 'img/p2/l7-banner.webp', alt: 'Children in bright raincoats walk past the old citadel gate in Huế on a rainy day.' },
  explore: {
    setup: 'Mai\'s cousin lives in Huế. She draws the weather every day in November, which has <b>30</b> days. Then she makes a picture chart. One picture stands for <b>2 days</b>.',
    img: { src: 'img/p2/l7-explore.webp', alt: 'A girl sits by a rainy window and draws the weather in her notebook, with a cat beside her.' },
    art: () => pictures(HUE, '1 picture = 2 days'),
    steps: [
      { who: 'aisyah', text: 'I read the <b>key</b> first. One picture is 2 days, so I count in twos.' },
      { who: 'weiming', text: 'Rainy: 8 pictures. 2 × 8 = <b>16</b> days. Sunny: 2 × 4 = 8 days. Cloudy: 2 × 3 = 6 days.' },
      { who: 'leo', mood: 'teach', text: 'Check: 16 + 8 + 6 = <b>30</b>. That is every day in November!' },
      { who: 'chloe', mood: 'think', text: 'So will it rain tomorrow? It is <b>possible</b>, but it is <b>not certain</b>. There were dry days too.' },
    ],
  },
  keys: [
    { title: 'Read the key', text: 'One picture can stand for 2, 5 or 10.' },
    { title: 'Check the total', text: 'Add the rows. Do you have all the days?' },
    { title: 'Certain', text: 'It must happen.' },
    { title: 'Possible or impossible', text: 'It may happen, or it can never happen.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mai\'s cousin makes one mark for each umbrella at the school gate. How many umbrellas are there?', art: tally(17),
      template: '{0} umbrellas', blanks: [{ answer: 17 }], hint: 'Count the bundles in fives.', solution: ['3 bundles of 5 make 15, and 2 more.', '15 + 2 = <b>17</b> umbrellas.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Minh makes a chart for <b>April</b> in Hà Nội. One picture stands for 2 days. How many days were <b>cloudy</b>?', art: pictures(HANOI, '1 picture = 2 days'),
      template: '{0} days', blanks: [{ answer: 12 }], hint: 'Count the clouds, then count in twos.', solution: ['There are 6 clouds.', '2 × 6 = <b>12</b> days.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Today is <b>Monday</b>. Minh says, "Tomorrow is Tuesday." What is the right word?',
      options: ['certain', 'possible, but not certain', 'impossible'], answer: 0, hint: 'Can the day after Monday be anything else?', solution: ['Tuesday always comes after Monday.', 'So it is <b>certain</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Look at the chart for April. How many <b>more</b> sunny days than rainy days were there?', art: pictures(HANOI, '1 picture = 2 days'),
      template: '{0} more', blanks: [{ answer: 2, unit: 'days' }], hint: 'One picture is 2 days, not 1.', solution: ['Sunny: 2 × 5 = 10 days. Rainy: 2 × 4 = 8 days.', '10 − 8 = <b>2</b> more.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A box has <b>5 red</b> and <b>2 yellow</b> lucky-money envelopes. Y Đăm takes one without looking. Which is <b>impossible</b>?',
      options: ['He takes a yellow one.', 'He takes a red one.', 'He takes a blue one.'], answer: 2, hint: 'Which colour is not in the box?', solution: ['Red and yellow are both in the box, so both are possible.', 'There is no blue envelope, so <b>a blue one</b> is impossible.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In a new chart, one umbrella stands for <b>5 days</b>. How many umbrellas show <b>20</b> rainy days?',
      template: '{0} umbrellas', blanks: [{ answer: 4 }], hint: 'Count in fives up to 20.', solution: ['5, 10, 15, 20: that is 4 fives.', '20 ÷ 5 = <b>4</b> umbrellas.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In one week (<b>7</b> days) there were <b>3 more</b> rainy days than dry days. How many of each were there?',
      template: 'rainy {0}, dry {1}', blanks: [{ answer: 5 }, { answer: 2 }], hint: 'Take away the 3 extra days, then share equally.', solution: ['7 − 3 = 4, and 4 ÷ 2 = 2 dry days.', '2 + 3 = 5, so <b>5</b> rainy and <b>2</b> dry.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The box has <b>5 red</b> and <b>2 yellow</b> envelopes. Y Đăm does not look. How many must he take to be <b>certain</b> of getting a red one?',
      template: '{0} envelopes', blanks: [{ answer: 3 }], hint: 'Think of the worst luck. Which ones could come first?', solution: ['With the worst luck, the first 2 are both yellow.', 'Then only red ones are left, so the next is red: 2 + 1 = <b>3</b> envelopes.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 2, "Một số yếu tố thống kê và xác suất": collecting, sorting and counting data, reading picture charts (biểu đồ tranh), and the words chắc chắn, có thể, không thể. The last two questions are enrichment.<br><b>The weather numbers</b> are made up for the lesson. Keep a real weather diary for two weeks and compare.<br><b>Tip:</b> "possible" is not the same as "probably". Ask your child for something that is possible but does not happen often.',
};

/* ---------- Grade 4 · Lantern stall ---------- */
const LANTERNS = [['Mon', 20, '#ffc94a'], ['Tue', 35, '#ff6b5b'], ['Wed', 25, '#3dbb6b'], ['Thu', 40, '#4aa8ff'], ['Fri', 60, '#b18cff']];
const TOYS = [['Mon', 25, '#ffc94a'], ['Tue', 35, '#ff6b5b'], ['Wed', 50, '#3dbb6b'], ['Thu', 30, '#4aa8ff']];
const L5 = {
  id: 'L5',
  title: 'Maths in Life: The Mid-Autumn Lantern Stall',
  intro: 'Before <b>Trung thu</b>, the Mid-Autumn Festival, Class 4A makes star lanterns and sells them for the class fund. How many should they make next year? A guess is risky. A <b>column chart</b> and an <b>average</b> make a better plan.',
  skills: ['Read a column chart', 'Find the average', 'Record repeated trials'],
  img: { src: 'img/p4/l5-banner.webp', alt: 'Children sell colourful star lanterns at a stall on a festive evening under a full moon.' },
  explore: {
    setup: 'The stall is open for <b>5 evenings</b>. The chart shows how many lanterns were sold each evening. How many is that on average?',
    img: { src: 'img/p4/l5-explore.webp', alt: 'Three children sit on the floor making star lanterns from bamboo and red paper.' },
    art: () => columns(LANTERNS, 60, 10),
    steps: [
      { who: 'weiming', text: 'I read the top of each column: 20, <b>35</b>, 25, 40 and 60. Tuesday stops halfway between 30 and 40.' },
      { who: 'aisyah', text: 'Total: 20 + 35 + 25 + 40 + 60 = <b>180</b> lanterns.' },
      { who: 'leo', mood: 'teach', text: 'Average: 180 ÷ 5 = <b>36</b>. Imagine levelling all five columns to the same height.' },
      { who: 'chloe', mood: 'think', text: 'But no evening sold exactly 36, and Friday sold 60! If we bring only 36 on the last evening, we will <b>run out</b>.' },
      { who: 'arjun', mood: 'happy', text: 'So we use both: the <b>average</b> for the total, and the <b>chart</b> to see which evening is busiest.' },
    ],
  },
  keys: [
    { title: 'Read the scale', text: 'Check what one step on the side is worth.' },
    { title: 'Average', text: 'Total ÷ how many numbers.' },
    { title: 'Start at 0', text: 'If the scale does not start at 0, columns can mislead you.' },
    { title: 'Repeat and count', text: 'Toss, tally, and check that the counts add up.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Six pupils write down their heights in cm: <b>132, 128, 140, 135, 129, 137</b>. How much taller is the tallest than the shortest?',
      template: '{0} cm', blanks: [{ answer: 12 }], hint: 'Find the greatest and the smallest number in the list.', solution: ['Tallest: 140 cm. Shortest: 128 cm.', '140 − 128 = <b>12</b> cm.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Next to the lanterns, a craftsman makes <i>tò he</i> (toy figures of coloured rice dough). The chart shows how many he sold. How many did he sell in <b>all 4 evenings</b>?', art: columns(TOYS, 50, 10),
      template: '{0} figures', blanks: [{ answer: 140 }], hint: 'Two columns stop halfway between two lines.', solution: ['The columns show 25, 35, 50 and 30.', '25 + 35 + 50 + 30 = <b>140</b> figures.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Minh tosses a coin <b>20</b> times and makes a mark for each <b>head</b>. How many <b>tails</b> were there?', art: tally(11),
      template: '{0} tails', blanks: [{ answer: 9 }], hint: 'Every toss is a head or a tail.', solution: ['The marks show 11 heads.', '20 − 11 = <b>9</b> tails.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The craftsman sold <b>25, 35, 50</b> and <b>30</b> figures. What is the <b>average</b> for one evening?',
      template: '{0} figures', blanks: [{ answer: 35 }], hint: 'Add, then divide by the number of evenings.', solution: ['Total: 140 figures in 4 evenings.', '140 ÷ 4 = <b>35</b> figures.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'One <i>tò he</i> costs <b>15,000 đồng</b>. How much more money did he take on <b>Wednesday</b> (50 figures) than on <b>Thursday</b> (30 figures)?',
      template: '{0} đồng', blanks: [{ answer: 300000 }], hint: 'How many more figures did he sell?', solution: ['50 − 30 = 20 more figures.', '15,000 × 20 = <b>300,000</b> đồng.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Y Đăm makes a chart with a scale that <b>starts at 40</b>. The columns are Thursday <b>42</b> and Friday <b>48</b>. Friday looks <b>4 times</b> as tall! How many more were <b>really</b> sold on Friday?',
      template: '{0} more', blanks: [{ answer: 6 }], hint: 'Use the numbers, not the heights.', solution: ['Above 40, the columns are 2 and 8 tall, so one looks 4 times the other.', 'Really: 48 − 42 = only <b>6</b> more.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'After <b>4</b> evenings the average is <b>35</b> figures. How many must he sell on the <b>5th</b> evening to make the average <b>40</b>?',
      template: '{0} figures', blanks: [{ answer: 60 }], hint: 'What total does he need for 5 evenings?', solution: ['He needs 40 × 5 = 200. He has 35 × 4 = 140.', '200 − 140 = <b>60</b> figures.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The average of <b>5</b> evenings is <b>36</b> lanterns. Then the class finds a mistake: Wednesday was <b>35</b>, not <b>25</b>. What is the correct average?',
      template: '{0} lanterns', blanks: [{ answer: 38 }], hint: 'How much does the total change? Share that over 5 evenings.', solution: ['The total grows by 35 − 25 = 10.', '10 ÷ 5 = 2, so the average is 36 + 2 = <b>38</b> lanterns.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 4: a series of data (dãy số liệu), column charts (biểu đồ cột), the average (số trung bình cộng), and counting how often a result happens in repeated trials.<br><b>The sales numbers</b> are made up for the lesson.<br><b>Tip:</b> look for charts in the news and check where the scale starts. A cut scale is not always wrong, but it makes small differences look big.',
};

/* ---------- Grade 5 · Breakfast survey ---------- */
const FOOD = [['phở', 40, '#ff8a5b'], ['bánh mì', 25, '#ffc94a'], ['xôi', 20, '#7ed08f'], ['cháo', 15, '#8cc4ff']];
const SCHOOL = [['motorbike', 45, '#ff8a5b'], ['bicycle', 30, '#7ed08f'], ['walking', 20, '#8cc4ff'], ['bus', 5, '#ffc94a']];
const p5L5 = {
  id: 'p5L5',
  title: 'Maths in Life: What Did You Have for Breakfast?',
  intro: 'Phở, bánh mì, <i>xôi</i> (sticky rice) or <i>cháo</i> (rice porridge)? In Vietnam, breakfast often comes from a stall on the way to school. A <b>pie chart</b> shows how a whole class is shared out, using <b>percentages</b>.',
  skills: ['Read a pie chart', 'Find a percentage of a total', 'Compare how often'],
  img: { src: 'img/p5/l5-banner.webp', alt: 'Early morning at a street food stall, where a cook ladles steaming noodle soup and pupils eat on low plastic stools.' },
  explore: {
    setup: 'Class 5A has <b>40</b> pupils. Each one names one breakfast. Mỷ draws the pie chart. How many pupils had each breakfast?',
    img: { src: 'img/p5/l5-explore.webp', alt: 'A wooden table with a bowl of phở, a bánh mì, sticky rice in a banana leaf and a bowl of rice porridge.' },
    art: () => pie(FOOD),
    steps: [
      { who: 'chloe', text: 'The whole circle is the whole class: <b>100%</b>. Check: 40 + 25 + 20 + 15 = 100.' },
      { who: 'weiming', text: 'Phở: 40% of 40 = 40 × 40 ÷ 100 = <b>16</b> pupils.' },
      { who: 'aisyah', text: 'Bánh mì is 25%, a quarter of the circle: 40 ÷ 4 = <b>10</b>. Xôi: <b>8</b>. Cháo: <b>6</b>.' },
      { who: 'leo', mood: 'teach', text: '16 + 10 + 8 + 6 = <b>40</b>. Everyone is counted once.' },
      { who: 'arjun', mood: 'think', text: 'Careful! The chart gives <b>parts</b>, not numbers. 40% of a small class can be fewer pupils than 20% of a big school.' },
    ],
  },
  keys: [
    { title: 'Whole circle', text: 'All the sectors add up to 100%.' },
    { title: 'From % to number', text: 'Total × percent ÷ 100.' },
    { title: 'Know the total', text: 'You cannot compare numbers until you know each total.' },
    { title: 'How often?', text: 'Times it happened ÷ number of tries.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The chart shows how the pupils of one school travel. One label is missing. What percentage come by <b>bus</b>?', art: pie([...SCHOOL.slice(0, 3), ['bus', 5, '#ffc94a', '?']]),
      template: '{0}%', blanks: [{ answer: 5 }], hint: 'The whole circle is 100%.', solution: ['45 + 30 + 20 = 95.', '100 − 95 = <b>5</b>%.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The school has <b>600</b> pupils. How many come by <b>bicycle</b>?', art: pie(SCHOOL),
      template: '{0} pupils', blanks: [{ answer: 180 }], hint: 'Find 30% of 600.', solution: ['600 × 30 ÷ 100 = <b>180</b> pupils.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Look at the travel chart. Which two groups together make exactly <b>half</b> of the school?', art: pie(SCHOOL),
      options: ['bicycle and bus', 'bicycle and walking', 'motorbike and walking'], answer: 1, hint: 'Half of the circle is 50%.', solution: ['Bicycle and bus: 35%. Motorbike and walking: 65%.', '<b>Bicycle and walking</b>: 30% + 20% = 50%.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the same school of <b>600</b>, how many <b>more</b> pupils walk (20%) than come by bus (5%)?',
      template: '{0} pupils', blanks: [{ answer: 90 }], hint: 'What is the difference in percent?', solution: ['20% − 5% = 15%.', '600 × 15 ÷ 100 = <b>90</b> pupils.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ rolls a dice <b>50</b> times. A six comes up <b>9</b> times. In what <b>percentage</b> of the rolls did she get a six?',
      template: '{0}%', blanks: [{ answer: 18 }], hint: 'Write 9 out of 50 as a number out of 100.', solution: ['Sixes ÷ rolls: 9 ÷ 50 = 0.18.', 'As a percentage, 0.18 is <b>18</b>%.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In Class 5B, <b>12</b> pupils had <i>xôi</i>. They are <b>30%</b> of the class. How many pupils are in Class 5B?',
      template: '{0} pupils', blanks: [{ answer: 40 }], hint: 'If 30% is 12 pupils, how many is 10%?', solution: ['10% is 12 ÷ 3 = 4 pupils.', '100% is 4 × 10 = <b>40</b> pupils.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>40%</b> of the <b>45</b> pupils in 5C and <b>20%</b> of the <b>30</b> pupils in 5D had phở. What percentage is that of the <b>two classes together</b>?',
      template: '{0}%', blanks: [{ answer: 32 }], hint: 'Find the numbers of pupils first. Do not just average 40 and 20.', solution: ['5C: 45 × 40 ÷ 100 = 18. 5D: 30 × 20 ÷ 100 = 6.', '18 + 6 = 24 out of 75 pupils.', '24 ÷ 75 = 0.32 = <b>32</b>%. It is not 30%, because 5C is bigger.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On Monday all <b>40</b> pupils of 5A are at school and <b>25%</b> have bánh mì. On Tuesday <b>4</b> pupils are away, but again <b>25%</b> of those at school have bánh mì. How many pupils is that on <b>Tuesday</b>?',
      template: '{0} pupils', blanks: [{ answer: 9 }], hint: 'The percentage is the same, but the total is not.', solution: ['On Tuesday 40 − 4 = 36 pupils are at school.', '25% is a quarter: 36 ÷ 4 = <b>9</b> pupils. On Monday it was 10.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 5: pie charts (biểu đồ hình quạt tròn), percentages, and using a ratio to say how often a result happened in repeated trials.<br><b>The survey</b> is made up for the lesson. Run a real one in class, and let pupils who skipped breakfast answer "nothing yet" without comment.<br><b>Tip:</b> the last two questions show the classic trap: percentages of <b>different totals</b> cannot simply be added or averaged.',
};

/* ---------- Grade 6 · Throwing the còn ---------- */
const HITS = [[3, 5], [4, 5], [6, 6], [7, 8]];
const throws = () => doubles(HITS, ['Minh', 'Mỷ'], ['#4aa8ff', '#ff8a5b'], 10, 2);
const p6L5 = {
  id: 'p6L5',
  title: 'Maths in Life: Throwing the Còn Ball',
  intro: 'At spring festivals in the northern mountains, Tày, Thái and Mường people play <b>ném còn</b>. Players throw a cloth ball with colourful tails through a ring on top of a tall bamboo pole. Who has the best chance? <b>Experimental probability</b> can tell us: hits ÷ throws.',
  skills: ['Read a double column chart', 'Find experimental probability', 'Use it to predict'],
  img: { src: 'img/p6/l5-banner.webp', alt: 'At a spring festival in the mountains, a player throws a cloth ball with colourful tails at a ring on a tall bamboo pole.' },
  explore: {
    setup: 'The school puts up a low pole for practice. Minh and Mỷ each play <b>4 rounds of 10 throws</b>. The chart shows their hits. Who should throw for the team?',
    img: { src: 'img/p6/l5-explore.webp', alt: 'Two pupils practise in a school yard, one swinging a cloth ball with colourful tails and the other keeping score.' },
    art: throws,
    steps: [
      { who: 'weiming', text: 'My hits: 3 + 4 + 6 + 7 = 20 out of 40 throws. My experimental probability is 20 ÷ 40 = <b>0.5</b>.' },
      { who: 'chloe', text: 'Mine: 5 + 5 + 6 + 8 = 24 out of 40. That is 24 ÷ 40 = <b>0.6</b>.' },
      { who: 'aisyah', mood: 'think', text: 'So Mỷ is ahead. But look at the chart: Minh gets <b>better every round</b>.' },
      { who: 'leo', mood: 'teach', text: 'Both facts matter. The probability uses <b>all</b> the throws, and the chart shows the <b>change</b>. With only 40 throws, luck still plays a part. More throws give a better estimate.' },
    ],
  },
  keys: [
    { title: 'Experimental probability', text: 'Times it happened ÷ number of trials.' },
    { title: 'Between 0 and 1', text: '0 means it never happened. 1 means it happened every time.' },
    { title: 'Double columns', text: 'Compare two sets side by side. Check the colours.' },
    { title: 'More trials', text: 'The more trials, the better the estimate.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Y Đăm throws <b>25</b> times and hits <b>10</b> times. What is his experimental probability of a hit, as a <b>decimal</b>?',
      template: '{0}', blanks: [{ answer: 0.4 }], hint: 'Hits ÷ throws.', solution: ['Hits ÷ throws: 10 ÷ 25 = <b>0.4</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Look at the chart. By how many hits did Mỷ beat Minh <b>in Round 1</b>?', art: throws(),
      template: '{0} hits', blanks: [{ answer: 2 }], hint: 'Check which colour is Mỷ.', solution: ['Round 1: Mỷ 5, Minh 3.', '5 − 3 = <b>2</b> hits.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Mai tosses a coin <b>50</b> times and gets <b>28</b> heads. What is the experimental probability of a <b>tail</b>, as a decimal?',
      template: '{0}', blanks: [{ answer: 0.44 }], hint: 'How many tails were there?', solution: ['Tails: 50 − 28 = 22.', 'Probability: 22 ÷ 50 = <b>0.44</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Minh rolls a dice <b>60</b> times. What is the experimental probability of an <b>even</b> number, as a decimal?', art: diceTable([8, 11, 9, 12, 10, 10]),
      template: '{0}', blanks: [{ answer: 0.55 }], hint: 'Add the times for 2, 4 and 6.', solution: ['Even numbers: 11 + 12 + 10 = 33 times.', 'Probability: 33 ÷ 60 = <b>0.55</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'In <b>20</b> throws, Mai\'s experimental probability of a hit is <b>0.35</b>. How many times did she <b>miss</b>?',
      template: '{0} times', blanks: [{ answer: 13 }], hint: 'Find the hits first.', solution: ['Hits: 0.35 × 20 = 7.', 'Misses: 20 − 7 = <b>13</b> times.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Three pupils estimate the chance that a bottle cap lands the right way up. Whose estimate is the <b>most reliable</b>?',
      options: ['Lan: 3 out of 5 tosses', 'Hùng: 11 out of 20 tosses', 'Hoa: 92 out of 200 tosses'], answer: 2, hint: 'Who has the most trials?', solution: ['With few tosses, luck changes the result a lot.', '<b>Hoa</b> tossed 200 times, so her estimate is the most reliable.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mỷ has <b>24</b> hits in <b>40</b> throws. She throws <b>10</b> more times. How many of them must be hits to raise her experimental probability to <b>0.64</b>?',
      template: '{0} hits', blanks: [{ answer: 8 }], hint: 'She will have 50 throws in all.', solution: ['0.64 × 50 = 32 hits in all.', '32 − 24 = <b>8</b> hits.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A bag holds <b>40</b> beads, some red and some blue. Hùng takes one, writes down the colour and puts it back. After <b>100</b> turns he has seen red <b>75</b> times. About how many beads are <b>red</b>?',
      template: 'about {0} beads', blanks: [{ answer: 30 }], hint: 'Use the experimental probability as an estimate.', solution: ['The experimental probability of red is 75 ÷ 100 = 0.75.', '0.75 × 40 = <b>30</b>, so about 30 beads are red. It is an estimate, not a proof.'] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 Grade 6 (THCS): double column charts (biểu đồ cột kép) and experimental probability (xác suất thực nghiệm).<br><b>The game:</b> ném còn is played at festivals such as Lồng tồng. Poles, rings and rules differ from place to place, and the scores here are made up.<br><b>Tip:</b> toss a bottle cap 20 times, then 100 times, and compare the two estimates.',
};

export default { p1L6, p2L7, L5, p5L5, p6L5 };
