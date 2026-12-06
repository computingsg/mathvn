// P5 Unit 7 · Make a Supposition — original content, Vietnamese context.
import { T, INK, svg } from './draw.js';
import { frac } from '../../format.js';

// bar showing a job split into equal parts, with shaded parts per worker per day
function jobBar(parts, segs, { w = 330, label = 'Whole job' } = {}) {
  const u = (w - 20) / parts; let g = '', x = 10;
  segs.forEach(([n, c, l]) => { for (let i = 0; i < n; i++) { g += `<rect x="${x}" y="22" width="${u}" height="34" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`; x += u; } if (l) g += T(x - n * u / 2, 74, l, { size: 12 }); });
  for (; x < w - 10 - 0.1; x += u) g += `<rect x="${x}" y="22" width="${u}" height="34" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
  g += T(w / 2, 15, label, { size: 13 });
  return svg(`0 0 ${w} 82`, g, label, `style="max-width:${w + 10}px"`);
}
// grass model: two bars (original + growth)
function grassBars(rows, { unit = 1.6 } = {}) {
  let g = '', y = 26;
  rows.forEach(([lab, orig, grow]) => {
    g += T(10, y - 6, lab, { size: 12, anchor: 'start' });
    g += `<rect x="10" y="${y}" width="${orig * unit}" height="22" fill="#8edb9f" stroke="${INK}" stroke-width="1.8"/>`;
    g += `<rect x="${10 + orig * unit}" y="${y}" width="${grow * unit}" height="22" fill="#ffc94a" stroke="${INK}" stroke-width="1.8"/>`;
    g += T(10 + orig * unit / 2, y + 16, 'grass at the start', { size: 11 }) + T(10 + orig * unit + grow * unit / 2, y + 16, `grew ${grow}`, { size: 11 });
    y += 52;
  });
  return svg(`0 0 340 ${y - 8}`, g, 'Bar model of grass at the start and grass that grew', 'style="max-width:360px"');
}

/* ===================== Topic 18: Taking the Whole Job as 1 ===================== */
const t18 = {
  id: 'p5t18',
  title: 'Taking the Whole Job as 1',
  intro: 'One painter takes 6 days, another takes 3 days. How long if they work together? We don\'t know how big the wall is… and we don\'t need to! Call the whole job <b>1</b>.',
  skills: ['Fractions of a job', 'Working together', 'Rates per day'],
  img: { src: 'img/p5/t18-banner.webp', alt: 'Two pupils filling the school fish pond with two hoses of different sizes' },
  explore: {
    img: { src: 'img/p5/t18-explore.webp', alt: 'Two workers painting the ground-floor wall of an apartment block from opposite ends while two children watch' },
    setup: 'The building managers are repainting the wall on the ground floor of Mai\'s apartment block in Đà Nẵng. Mr Hùng alone would take <b>6 days</b>. Mrs Lan alone would take <b>3 days</b>. Mai and Minh bring them cups of iced tea (trà đá). If they work together, how many days will it take?',
    steps: [
      { who: 'weiming', mood: 'think', text: 'We don\'t know how long the wall is. How can we work anything out?' },
      { who: 'leo', text: 'Call the whole wall <b>1</b>. Mr Hùng paints ' + frac(1, 6) + ' of the wall each day, and Mrs Lan paints ' + frac(1, 3) + ' of the wall each day.' },
      { who: 'aisyah', text: 'Together they paint ' + frac(1, 6) + ' + ' + frac(1, 3) + ' = ' + frac(1, 6) + ' + ' + frac(2, 6) + ' = ' + frac(3, 6) + ' = <b>' + frac(1, 2) + '</b> of the wall each day.', art: () => jobBar(6, [[1, '#7fd4cf', 'Mr Hùng'], [2, '#ff8fb1', 'Mrs Lan']], { label: 'Work done in one day (the wall = 6 equal parts)' }) },
      { who: 'chloe', text: 'Half a wall a day, so the whole wall takes 1 ÷ ' + frac(1, 2) + ' = <b>2 days</b>!' },
      { who: 'leo', mood: 'think', text: 'Check with a real number: imagine the wall is 6 m long. He paints 1 m a day, she paints 2 m a day, so together 3 m a day and 6 ÷ 3 = 2 days ✓. Whatever size we choose, the answer is the same. That is why we can call the whole job "1".' },
    ],
  },
  keys: [
    { title: 'The whole job is 1', text: 'If someone takes n days for a job, they do ' + frac(1, 'n') + ' of it each day.' },
    { title: 'Working together', text: 'Add the fractions done each day. Time together = 1 ÷ (fraction done together per day).' },
    { title: 'Working against', text: 'A tap that fills and a drain that empties: subtract the drain\'s fraction from the tap\'s.' },
    { title: 'Check with a number', text: 'Choose a whole job size that every time divides into (a common multiple) and check with whole numbers.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Tap A fills a school fish pond in <b>10</b> hours. Tap B fills it in <b>15</b> hours. How long do they take together?',
      template: '{0} hours', blanks: [{ answer: 6 }],
      hint: 'Each hour: ' + frac(1, 10) + ' + ' + frac(1, 15) + ' of the pond.',
      solution: [frac(1, 10) + ' + ' + frac(1, 15) + ' = ' + frac(3, 30) + ' + ' + frac(2, 30) + ' = ' + frac(1, 6) + ' per hour.', '1 ÷ ' + frac(1, 6) + ' = <b>6 hours</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A printer prints ' + frac(3, 5) + ' of the school newsletters in <b>6 minutes</b>. How long does it take to print all of them?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'How long does ' + frac(1, 5) + ' of the job take?',
      solution: [frac(1, 5) + ' takes 6 ÷ 3 = 2 minutes.', 'The whole job (' + frac(5, 5) + ') takes 5 × 2 = <b>10 minutes</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Auntie Hằng and Auntie Thảo together wrap all the bánh chưng for the family\'s Tết in <b>8 hours</b>. Auntie Hằng alone would take <b>12 hours</b>. How long would Auntie Thảo take alone?',
      template: '{0} hours', blanks: [{ answer: 24 }],
      hint: 'Together they do ' + frac(1, 8) + ' per hour. Take away Auntie Hằng\'s ' + frac(1, 12) + '.',
      solution: [frac(1, 8) + ' − ' + frac(1, 12) + ' = ' + frac(3, 24) + ' − ' + frac(2, 24) + ' = ' + frac(1, 24) + ' per hour.', 'Auntie Thảo alone: <b>24 hours</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Three Young Pioneer volunteers clean a beach in Quy Nhơn on a clean-up day. Alone, they would take <b>10</b>, <b>15</b> and <b>30</b> hours. How long do they take together?',
      template: '{0} hours', blanks: [{ answer: 5 }],
      hint: 'Add three fractions: use 30 as the common denominator.',
      solution: [frac(1, 10) + ' + ' + frac(1, 15) + ' + ' + frac(1, 30) + ' = ' + frac(3, 30) + ' + ' + frac(2, 30) + ' + ' + frac(1, 30) + ' = ' + frac(6, 30) + ' = ' + frac(1, 5) + '.', 'Together: <b>5 hours</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Team A can build a garden path in <b>20</b> days and Team B in <b>30</b> days. Team A works alone for <b>5</b> days, then both teams finish it together. How many days does the whole job take?',
      template: '{0} days', blanks: [{ answer: 14 }],
      hint: 'In 5 days Team A does 5 × ' + frac(1, 20) + ' of the path. Then the rest is done at ' + frac(1, 20) + ' + ' + frac(1, 30) + ' per day.',
      solution: ['Team A in 5 days: ' + frac(5, 20) + ' = ' + frac(1, 4) + '. Left: ' + frac(3, 4) + '.', 'Together: ' + frac(3, 60) + ' + ' + frac(2, 60) + ' = ' + frac(1, 12) + ' per day.', frac(3, 4) + ' ÷ ' + frac(1, 12) + ' = 9 days.', 'Total: 5 + 9 = <b>14 days</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A tap fills a tank in <b>6 hours</b>. A leak empties a full tank in <b>10 hours</b>. If the tap is on and the leak is open, how long does it take to fill the empty tank?',
      template: '{0} hours', blanks: [{ answer: 15 }],
      hint: 'Each hour the tank gains ' + frac(1, 6) + ' and loses ' + frac(1, 10) + '.',
      solution: [frac(1, 6) + ' − ' + frac(1, 10) + ' = ' + frac(5, 30) + ' − ' + frac(3, 30) + ' = ' + frac(1, 15) + ' per hour.', 'It takes <b>15 hours</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Khang and H\'Linh together can paint a mural in <b>10</b> days. Khang paints alone for <b>5</b> days, then H\'Linh finishes it alone in <b>20</b> more days. How long would H\'Linh take on her own?',
      template: '{0} days', blanks: [{ answer: 30 }],
      hint: 'Think of it as: both worked 5 days together (' + frac(5, 10) + ' of the job), then H\'Linh worked 15 more days alone.',
      solution: ['Imagine H\'Linh had also worked the first 5 days: then both worked 5 days, doing ' + frac(1, 2) + ' of the job.', 'So H\'Linh\'s other 15 days did the other ' + frac(1, 2) + '.', 'H\'Linh alone: 15 × 2 = <b>30 days</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Contractor A can build a playground in <b>75</b> days, and Contractor B in <b>50</b> days. They start together, but A takes a break for some days, and the playground is finished in <b>40</b> days. How many days was A on break?',
      template: '{0} days', blanks: [{ answer: 25 }],
      hint: 'B worked all 40 days. How much of the job did B do? The rest was done by A.',
      solution: ['B: 40 × ' + frac(1, 50) + ' = ' + frac(4, 5) + ' of the job.', 'A did ' + frac(1, 5) + ', which takes A ' + frac(1, 5) + ' × 75 = 15 days.', 'A\'s break: 40 − 15 = <b>25 days</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Machine A takes <b>12 hours</b> to pack a delivery and Machine B takes <b>18 hours</b>. They take turns: A works 1 hour, then B works 1 hour, then A, and so on. How long does the packing take?',
      template: '{0} hours', blanks: [{ answer: 14.5 }],
      hint: 'In every 2 hours they do ' + frac(1, 12) + ' + ' + frac(1, 18) + ' = ' + frac(5, 36) + ' of the job. How many full rounds fit, and what is left?',
      solution: ['Every 2-hour round does ' + frac(5, 36) + '. 6 rounds (12 h) do ' + frac(30, 36) + '; ' + frac(6, 36) + ' is left.', 'A works hour 13: ' + frac(3, 36) + ' done, ' + frac(3, 36) + ' left.', 'B needs ' + frac(3, 36) + ' ÷ ' + frac(2, 36) + ' = 1.5 hours.', 'Total: 12 + 1 + 1.5 = <b>14.5 hours</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> uses fraction operations from the Grade 4 programme (adding, subtracting, multiplying and dividing fractions). "Work" problems (làm chung một công việc) are <b>Enrichment</b>: not in the GDPT 2018 primary programme, but a classic of Vietnamese enrichment books (Toán nâng cao) and Violympic papers.<br><b>Common mistakes:</b> adding the times (6 + 3 days) instead of the rates; forgetting to subtract a leak; in turn-taking problems, assuming the last turn is a full hour.<br><b>Tip:</b> the "choose a real job size" check (the LCM of the times) turns every fraction problem into whole numbers and builds confidence.',
};

/* ===================== Topic 19: Grass That Keeps Growing ===================== */
const t19 = {
  id: 'p5t19',
  title: 'Grass That Keeps Growing',
  intro: 'Goats eat the grass, but the grass keeps growing! A queue shrinks at the metro fare gates, but people keep joining. These "growing" problems look impossible until you find the hidden growth.',
  skills: ['Supposition', 'Growth per day', 'Comparing two cases'],
  img: { src: 'img/p5/t19-banner.webp', alt: 'Passengers tapping through metro fare gates in Hồ Chí Minh City while more people join the queue' },
  explore: {
    img: { src: 'img/p5/t19-explore.webp', alt: 'Goats grazing in a field while a farmer and two children watch from the fence' },
    setup: 'At a goat farm in Ninh Bình, a field of grass grows at a steady rate. <b>10 goats</b> would finish it in <b>20 days</b>. <b>15 goats</b> would finish it in <b>10 days</b>. How long would <b>25 goats</b> take?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'More goats should finish faster… but the grass grows while they eat. How do we deal with that?' },
      { who: 'leo', text: 'Suppose one goat eats <b>1 share</b> of grass a day. 10 goats × 20 days = <b>200 shares</b> eaten. 15 goats × 10 days = <b>150 shares</b> eaten.' },
      { who: 'aisyah', text: 'Both started with the same grass. The first case ate 50 more because the grass grew for <b>10 extra days</b>. So the grass grows 50 ÷ 10 = <b>5 shares a day</b>.', art: () => grassBars([['10 goats, 20 days: 200 shares', 100, 100], ['15 goats, 10 days: 150 shares', 100, 50]]) },
      { who: 'weiming', text: 'Grass at the start: 200 − 20 × 5 = <b>100 shares</b>. (Check: 150 − 10 × 5 = 100 ✓.)' },
      { who: 'chloe', text: 'With 25 goats: 5 of them just eat the new growth each day. The other 20 eat the 100 shares at the start: 100 ÷ 20 = <b>5 days</b>!' },
      { who: 'leo', mood: 'think', text: 'Queues at metro fare gates work the same way: people keep joining (the "growth") while the gates let people through (the "goats").' },
    ],
  },
  keys: [
    { title: 'Use shares', text: 'Suppose one goat (or one gate, one pump) handles 1 share per day (or minute, or hour).' },
    { title: 'Find the growth', text: 'Growth per day = (difference in shares eaten) ÷ (difference in days).' },
    { title: 'Find the start', text: 'Shares at the start = shares eaten − growth × days.' },
    { title: 'Share the work', text: 'Some goats just keep up with the growth; the rest eat the starting grass. Time = start ÷ (goats − growth).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A field feeds <b>10</b> goats for <b>12</b> days, or <b>8</b> goats for <b>16</b> days. The grass grows steadily. How many shares does it grow each day, and how long would it feed <b>6</b> goats?',
      template: 'Growth: {0} shares a day &nbsp; 6 goats: {1} days', blanks: [{ answer: 2, label: 'growth per day' }, { answer: 24, label: 'days for 6 goats' }],
      hint: '10 × 12 = 120 shares and 8 × 16 = 128 shares. The extra 8 shares grew in the extra 4 days.',
      solution: ['Growth: (128 − 120) ÷ (16 − 12) = <b>2</b> shares a day.', 'Start: 120 − 12 × 2 = 96 shares.', '6 goats: 2 keep up with growth, 4 eat the 96: 96 ÷ 4 = <b>24 days</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'In a growing-grass problem, why do <b>more</b> goats finish the field in <b>fewer</b> days but eat <b>fewer</b> shares altogether?',
      options: ['Because each goat eats less.', 'Because the grass has fewer days to grow.', 'Because the field gets smaller.'], answer: 1,
      hint: 'Total eaten = grass at the start + grass that grew. Which part changes?',
      solution: 'The grass at the start is the same. With fewer days, <b>less new grass grows</b>, so fewer shares are eaten in total.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'At Bến Thành metro station in Hồ Chí Minh City in the morning, people join the queue at a steady rate. With <b>5</b> fare gates open the queue clears in <b>30</b> minutes; with <b>6</b> gates it clears in <b>20</b> minutes. To clear it in <b>12</b> minutes, how many gates are needed?',
      template: '{0} gates', blanks: [{ answer: 8 }],
      hint: '5 × 30 = 150 and 6 × 20 = 120 people pass through. Find how many join per minute and how many were waiting at the start.',
      solution: ['Joining rate: (150 − 120) ÷ (30 − 20) = 3 people a minute.', 'Waiting at the start: 150 − 30 × 3 = 60.', 'In 12 minutes: 60 + 12 × 3 = 96 people must pass. 96 ÷ 12 = <b>8 gates</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'During a long dry spell, the grass in a field <b>dies off</b> at a steady rate. The field would feed <b>30</b> goats for <b>15</b> days, or <b>42</b> goats for <b>12</b> days. How long would it feed <b>12</b> goats?',
      template: '{0} days', blanks: [{ answer: 24 }],
      hint: 'This time the grass shrinks, so the longer case eats <b>less</b> in total. 30 × 15 = 450 and 42 × 12 = 504.',
      solution: ['Grass lost per day: (504 − 450) ÷ (15 − 12) = 18 shares.', 'Start: 450 + 15 × 18 = 720 shares.', 'Each day 12 goats eat 12 and 18 die off: 720 ÷ (12 + 18) = <b>24 days</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A pond has a spring that adds water steadily. <b>8</b> pumps can empty it in <b>6</b> hours; <b>5</b> pumps can empty it in <b>12</b> hours. How long would <b>3</b> pumps take?',
      template: '{0} hours', blanks: [{ answer: 36 }],
      hint: '8 × 6 = 48 and 5 × 12 = 60 shares of water pumped.',
      solution: ['Spring: (60 − 48) ÷ (12 − 6) = 2 shares an hour.', 'Start: 48 − 6 × 2 = 36 shares.', '3 pumps: 36 ÷ (3 − 2) = <b>36 hours</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A field feeds <b>12</b> goats for <b>16</b> days or <b>9</b> goats for <b>24</b> days. How many goats could graze there <b>forever</b> without the grass running out?',
      template: '{0} goats', blanks: [{ answer: 3 }],
      hint: 'Goats can graze forever if they eat exactly what grows each day.',
      solution: ['12 × 16 = 192 and 9 × 24 = 216.', 'Growth: (216 − 192) ÷ (24 − 16) = 3 shares a day.', '<b>3</b> goats eat only the new growth, so the field never runs out.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'At a concert at Mỹ Đình National Stadium in Hà Nội, people join the entrance queue steadily. With <b>4</b> gates open the queue clears in <b>40</b> minutes; with <b>6</b> gates it clears in <b>20</b> minutes. How long with <b>10</b> gates?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: '4 × 40 = 160 and 6 × 20 = 120 shares. Then think: how many gates just keep up with the new arrivals?',
      solution: ['Joining: (160 − 120) ÷ (40 − 20) = 2 gate-shares a minute.', 'Waiting at the start: 160 − 40 × 2 = 80.', '2 gates keep up with new arrivals; the other 8 clear the 80: 80 ÷ 8 = <b>10 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'One cow eats as much as <b>4</b> goats. A field feeds <b>20</b> cows for <b>15</b> days, or <b>50</b> goats for <b>30</b> days. How long would it feed <b>7</b> cows and <b>28</b> goats together?',
      template: '{0} days', blanks: [{ answer: 25 }],
      hint: 'Change everything into goat-shares: 20 cows eat like 80 goats.',
      solution: ['80 × 15 = 1200 and 50 × 30 = 1500 goat-shares.', 'Growth: 300 ÷ 15 = 20 a day. Start: 1200 − 15 × 20 = 900.', '7 cows + 28 goats = 28 + 28 = 56 goat-shares a day.', '900 ÷ (56 − 20) = <b>25 days</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> these "Newton\'s cows" problems (bài toán "cỏ mọc") are classic <b>Enrichment</b>, not in the GDPT 2018 programme. They use the supposition method (giả thiết tạm) and the bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks), with only Grade 4–5 whole-number operations.<br><b>Common mistakes:</b> ignoring the growth and dividing directly; using the number of goats instead of goat-days; forgetting that grass can also shrink (dry spell).<br><b>Tip:</b> the two bar models (start + growth) make the method visible. Real queues at metro fare gates, or at the school canteen at recess (giờ ra chơi), are a great discussion starter.',
};

export default { p5t18: t18, p5t19: t19 };
