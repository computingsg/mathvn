// P5 Unit 8 · Use Equations — original content, Vietnamese context.
import { T, INK, svg } from './draw.js';
import { frac } from '../../format.js';

// simple bar model: rows of [label, [[width, colour, text], ...]]
function bars(rows, { u = 26, w = 340, label = 'Bar model' } = {}) {
  let g = '', y = 8;
  rows.forEach(([lab, segs]) => {
    g += T(4, y + 19, lab, { size: 12, anchor: 'start' });
    let x = 86;
    segs.forEach(([n, c, t]) => { g += `<rect x="${x}" y="${y}" width="${n * u}" height="28" fill="${c}" stroke="${INK}" stroke-width="1.8"/>`; if (t) g += T(x + n * u / 2, y + 19, t, { size: 12 }); x += n * u; });
    y += 40;
  });
  return svg(`0 0 ${w} ${y}`, g, label, `style="max-width:${w + 10}px"`);
}
// a straight road with two travellers and a meeting point
function road(len, la, lb, { mid = 'meet', w = 340 } = {}) {
  const g = `<line x1="20" y1="40" x2="${w - 20}" y2="40" stroke="${INK}" stroke-width="3"/>`
    + `<circle cx="20" cy="40" r="8" fill="#ff8fb1" stroke="${INK}" stroke-width="2"/><circle cx="${w - 20}" cy="40" r="8" fill="#7fd4cf" stroke="${INK}" stroke-width="2"/>`
    + T(20, 24, la, { size: 12, anchor: 'start' }) + T(w - 20, 24, lb, { size: 12, anchor: 'end' })
    + `<path d="M40 56 L120 56" stroke="#e5537a" stroke-width="2.5" marker-end="url(#ah)"/><path d="M${w - 40} 56 L${w - 120} 56" stroke="#0f9d94" stroke-width="2.5" marker-end="url(#ah)"/>`
    + `<defs><marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="${INK}"/></marker></defs>`
    + T(w / 2, 80, len, { size: 13 }) + T(w / 2, 34, mid, { size: 11, fill: '#7a6a00' });
  return svg(`0 0 ${w} 90`, g, 'Two travellers on a straight road moving towards each other', `style="max-width:${w + 10}px"`);
}
const Y = '#ffc94a', P = '#ff8fb1', G = '#7fd4cf', V = '#c3b5ff';

/* ===================== Topic 20: Journey Problems with Equations ===================== */
const t20 = {
  id: 'p5t20',
  title: 'Journey Problems with Equations',
  intro: 'When a journey problem has an unknown distance or time, give it a name: a box ▢ or a letter. Then write what you know as an equation and solve it step by step.',
  skills: ['Distance = speed × time', 'Writing an equation', 'Two-part journeys'],
  img: { src: 'img/p5/t20-banner.webp', alt: 'An excursion bus of waving pupils driving along a winding road towards a farm' },
  explore: {
    img: { src: 'img/p5/t20-explore.webp', alt: 'A boy cycling past his grandmother\'s house as she waves from the balcony, then walking his bicycle home' },
    setup: 'Minh cycles to Grandma Tư\'s apartment at <b>12 km/h</b> to bring her some groceries. When he is ready to leave, his tyre is flat, but he does not fuss: he walks his bicycle home along the same route at <b>4 km/h</b>. The whole trip takes <b>2 hours</b>. How far is Grandma Tư\'s apartment?',
    steps: [
      { who: 'chloe', mood: 'think', text: 'We know the speeds and the total time, but not the distance or each part\'s time.' },
      { who: 'leo', text: 'Call the distance <b>d km</b>. Time = distance ÷ speed. Going takes <b>d ÷ 12</b> hours and coming back takes <b>d ÷ 4</b> hours.' },
      { who: 'aisyah', text: 'The two times add up to 2 hours: <b>d ÷ 12 + d ÷ 4 = 2</b>.' },
      { who: 'arjun', text: 'd ÷ 4 is the same as 3 lots of d ÷ 12. So 4 lots of (d ÷ 12) make 2 hours, and d ÷ 12 = ' + frac(1, 2) + ' hour. That means d = 12 × ' + frac(1, 2) + ' = <b>6 km</b>!' },
      { who: 'leo', mood: 'think', text: 'Check: 6 km at 12 km/h takes ' + frac(1, 2) + ' h, and 6 km at 4 km/h takes 1' + frac(1, 2) + ' h. Together: 2 h ✓. Naming the unknown turned a puzzle into an equation.' },
    ],
  },
  keys: [
    { title: 'Name the unknown', text: 'Choose what you don\'t know (a distance or a time) and call it ▢ or a letter.' },
    { title: 'Speed, distance, time', text: 'Distance = speed × time. Time = distance ÷ speed. Write each part of the journey this way.' },
    { title: 'Find what is equal', text: 'Look for two things that must be equal: the same distance, the same total time, or the same meeting time.' },
    { title: 'Check in the story', text: 'Put your answer back into every sentence of the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mai and Mỷ stand <b>900 m</b> apart on a straight path in Thống Nhất Park in Hà Nội. They walk towards each other, Mai at <b>40 m/min</b> and Mỷ at <b>60 m/min</b>. After how many minutes do they meet?',
      template: '{0} minutes', blanks: [{ answer: 9 }],
      art: road('900 m', 'Mai 40 m/min', 'Mỷ 60 m/min'),
      hint: 'Let the time be t minutes. Together they cover 40t + 60t metres.',
      solution: ['40 × t + 60 × t = 900, so 100 × t = 900.', 't = <b>9 minutes</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A bus leaves the depot at <b>600 m/min</b>. <b>10 minutes</b> later a car leaves the same depot on the same road at <b>900 m/min</b>. How many minutes after it sets off does the car catch up?',
      template: '{0} minutes', blanks: [{ answer: 20 }],
      hint: 'Let the car drive for t minutes. The bus has then driven for t + 10 minutes. Both have gone the same distance.',
      solution: ['900 × t = 600 × (t + 10) = 600 × t + 6000.', '300 × t = 6000, so t = <b>20 minutes</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Y Đăm cycles up a long ramp at <b>10 km/h</b> and back down the same ramp at <b>15 km/h</b>. What is his <b>average speed</b> for the whole up-and-down trip?',
      template: '{0} km/h', blanks: [{ answer: 12 }],
      hint: 'It is not (10 + 15) ÷ 2! Choose a length for the ramp, say 30 km, and find the total time.',
      solution: ['Suppose the ramp is 30 km (any length works).', 'Up: 30 ÷ 10 = 3 h. Down: 30 ÷ 15 = 2 h.', 'Average speed = total distance ÷ total time = 60 ÷ 5 = <b>12 km/h</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Tuấn jogs from home to Hoàn Kiếm Lake at <b>10 km/h</b> and walks back along the same path at <b>5 km/h</b>. The round trip takes <b>1' + frac(1, 2) + ' hours</b>. How far is the lake from his home?',
      template: '{0} km', blanks: [{ answer: 5 }],
      hint: 'd ÷ 10 + d ÷ 5 = 1' + frac(1, 2) + '. The walk back takes twice as long as the jog.',
      solution: ['The walk takes twice as long as the jog, so the jog is ' + frac(1, 3) + ' of 1' + frac(1, 2) + ' h = ' + frac(1, 2) + ' h.', 'd = 10 × ' + frac(1, 2) + ' = <b>5 km</b>.', 'Check: 5 ÷ 5 = 1 h back; ' + frac(1, 2) + ' + 1 = 1' + frac(1, 2) + ' h ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'If Minh walks to school at <b>80 m/min</b>, he arrives exactly on time. If he walks at <b>60 m/min</b>, he is <b>5 minutes late</b>. How far is his school?',
      template: '{0} m', blanks: [{ answer: 1200 }],
      hint: 'Let the on-time journey take t minutes. Then 80 × t = 60 × (t + 5).',
      solution: ['80 × t = 60 × t + 300, so 20 × t = 300 and t = 15 minutes.', 'Distance = 80 × 15 = <b>1200 m</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Nam and Siu H\'Nhi cycle towards each other from the two ends of a <b>4 km</b> path beside the Hương River in Huế, at <b>5 km/h</b> and <b>7 km/h</b>. Nam\'s dog Mực runs at <b>15 km/h</b>, back and forth between them, until they meet. When do they meet, and how far does Mực run altogether?',
      template: 'They meet after {0} minutes. Mực runs {1} km.', blanks: [{ answer: 20, label: 'minutes' }, { answer: 5, label: 'km run by Mực' }],
      hint: 'Don\'t follow Mực back and forth! First find how long the cycling lasts. Mực runs for exactly that long.',
      solution: ['Together they close 5 + 7 = 12 km every hour. 4 ÷ 12 = ' + frac(1, 3) + ' h = <b>20 minutes</b>.', 'Mực runs for ' + frac(1, 3) + ' h at 15 km/h: 15 × ' + frac(1, 3) + ' = <b>5 km</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A tourist boat on the Sài Gòn River goes downstream at <b>80 m/min</b> and upstream at <b>60 m/min</b>. What is its speed in still water, and how fast is the current?',
      template: 'Still water: {0} m/min &nbsp; Current: {1} m/min', blanks: [{ answer: 70, label: 'still-water speed' }, { answer: 10, label: 'current' }],
      hint: 'Downstream = boat + current. Upstream = boat − current.',
      solution: ['Boat + current = 80 and boat − current = 60.', 'Adding: 2 × boat = 140, so boat = <b>70 m/min</b> and current = <b>10 m/min</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'On a windy day, Thạch Sa Ri cycles <b>against</b> the wind at <b>12 km/h</b> from her village in Trà Vinh to Ba Động beach, then rides back <b>with</b> the wind at <b>20 km/h</b>. The round trip takes <b>2 hours</b>. How far is the beach from her home?',
      template: '{0} km', blanks: [{ answer: 15 }],
      hint: 'd ÷ 12 + d ÷ 20 = 2. Use 60 as a common multiple: d ÷ 12 is 5 sixtieths of d.',
      solution: ['d ÷ 12 + d ÷ 20 = 5d ÷ 60 + 3d ÷ 60 = 8d ÷ 60 = 2.', '8d = 120, so d = <b>15 km</b>.', 'Check: 15 ÷ 12 = 1¼ h, 15 ÷ 20 = ¾ h, total 2 h ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'An excursion coach drives to a farm. At <b>60 km/h</b> it arrives <b>10 minutes late</b>. At <b>80 km/h</b> it arrives <b>5 minutes early</b>. How far is the farm?',
      template: '{0} km', blanks: [{ answer: 60 }],
      hint: 'The two journeys differ by 15 minutes = ' + frac(1, 4) + ' hour. So d ÷ 60 − d ÷ 80 = ' + frac(1, 4) + '.',
      solution: ['d ÷ 60 − d ÷ 80 = 4d ÷ 240 − 3d ÷ 240 = d ÷ 240.', 'd ÷ 240 = ' + frac(1, 4) + ', so d = <b>60 km</b>.', 'Check: 60 km takes 1 h at 60 km/h and 45 min at 80 km/h: 15 min apart ✓'] },
  ],
  adult: '<b>GDPT 2018 link:</b> speed, distance and time, including two objects moving towards each other or one catching up, are in the <b>Grade 5</b> programme. Equations with letters are formally Grade 7 algebra; primary pupils only find simple unknowns (tìm x). This page is therefore partly <b>Enrichment</b>: children name an unknown (a box or a letter) and solve simple linear equations by reasoning ("4 lots of ▢ make 2"). They can also solve every question with the bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks).<br><b>Common mistakes:</b> averaging two speeds directly (question c); forgetting the head start in time (b, e); following the dog back and forth (f).<br><b>Tip:</b> ask your child to say each equation as a sentence: "time going plus time coming back equals two hours".',
};

/* ===================== Topic 21: Heads and Legs with Equations ===================== */
const t21 = {
  id: 'p5t21',
  title: 'Heads and Legs with Equations',
  intro: 'Chickens and rabbits, cars and motorcycles, right and wrong answers: two kinds of things mixed together. Name one unknown, write the total, and the equation does the rest.',
  skills: ['Supposition', 'One unknown', 'Checking both totals'],
  img: { src: 'img/p5/t21-banner.webp', alt: 'A car park with a few cars on one side and a long row of motorbikes on the other' },
  explore: {
    setup: 'At a farm in Đà Lạt, a pen holds chickens and rabbits. Mai counts <b>20 heads</b>. Y Đăm counts <b>56 legs</b>. How many of each animal are there?',
    img: { src: 'img/p5/t21-explore.webp', alt: 'Mai, Y Đăm and Minh lean on a fence to count the chickens and rabbits in a farm pen in Đà Lạt' },
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Every animal has one head, but chickens have 2 legs and rabbits have 4.' },
      { who: 'leo', text: 'Way 1, suppose: if all 20 were chickens, there would be 40 legs. We have 16 more. Each rabbit adds 2 legs, so 16 ÷ 2 = <b>8 rabbits</b>.', art: () => bars([['20 chickens?', [[10, Y, '40 legs']]], ['real pen', [[10, Y, '40 legs'], [4, P, '+16']]]], { u: 16, label: 'Comparing 40 legs with 56 legs' }) },
      { who: 'weiming', text: 'Way 2, equation: call the number of rabbits <b>r</b>. Then there are 20 − r chickens. Legs: 4 × r + 2 × (20 − r) = 56.' },
      { who: 'chloe', text: 'That is 4r + 40 − 2r = 56, so 2r = 16 and r = 8. Rabbits: <b>8</b>. Chickens: 20 − 8 = <b>12</b>.' },
      { who: 'leo', mood: 'think', text: 'Check both totals: 8 + 12 = 20 heads ✓ and 32 + 24 = 56 legs ✓. Both ways give the same answer; the equation is just the supposition written down.' },
    ],
  },
  keys: [
    { title: 'Suppose all the same', text: 'Pretend everything is the first kind. The difference in the total tells you how many of the second kind.' },
    { title: 'Or name one unknown', text: 'Call one kind ▢ or a letter. The other kind is (total − ▢).' },
    { title: 'Penalties count too', text: 'For marks with penalties, each wrong answer loses the marks you would have got and the penalty.' },
    { title: 'Check both totals', text: 'Your answer must fit the number of heads (or items) and the number of legs (or marks).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A pet shop has chickens and rabbits: <b>15</b> heads and <b>48</b> legs. How many of each?',
      template: '{0} chickens, {1} rabbits', blanks: [{ answer: 6, label: 'chickens' }, { answer: 9, label: 'rabbits' }],
      hint: 'If all 15 were chickens: 30 legs. How many legs short?',
      solution: ['All chickens: 30 legs. Short by 48 − 30 = 18.', 'Each rabbit adds 2: 18 ÷ 2 = 9 rabbits, 15 − 9 = 6 chickens.', 'Check: 9 × 4 + 6 × 2 = 36 + 12 = 48 legs ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'In the carpark of an apartment block there are <b>30</b> cars and motorcycles with <b>100</b> wheels altogether. How many of each?',
      template: '{0} cars, {1} motorcycles', blanks: [{ answer: 20, label: 'cars' }, { answer: 10, label: 'motorcycles' }],
      hint: 'Call the number of cars c: 4 × c + 2 × (30 − c) = 100.',
      solution: ['4c + 60 − 2c = 100, so 2c = 40.', 'c = <b>20</b> cars and 30 − 20 = <b>10</b> motorcycles.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'The science corner has spiders (8 legs) and beetles (6 legs): <b>18</b> minibeasts with <b>124</b> legs. How many of each?',
      template: '{0} spiders, {1} beetles', blanks: [{ answer: 8, label: 'spiders' }, { answer: 10, label: 'beetles' }],
      hint: 'If all were beetles: 18 × 6 = 108 legs.',
      solution: ['All beetles: 108 legs. Extra: 124 − 108 = 16.', 'Each spider adds 2: 16 ÷ 2 = <b>8 spiders</b>, 18 − 8 = <b>10 beetles</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A maths quiz has <b>20</b> questions. Each correct answer earns <b>5</b> marks and each wrong answer <b>loses 2</b> marks. Lan answers all of them and scores <b>72</b>. How many did she get right?',
      template: '{0} correct', blanks: [{ answer: 16 }],
      hint: 'All correct would be 100 marks. Each wrong answer costs 5 + 2 = 7 marks.',
      solution: ['All right: 100. Lost: 100 − 72 = 28.', 'Each wrong answer costs 7, so 28 ÷ 7 = 4 wrong.', 'Correct: 20 − 4 = <b>16</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ buys <b>25</b> stickers at the bookshop. Some cost <b>3,000 đồng</b> and the rest cost <b>5,000 đồng</b>. She pays <b>105,000 đồng</b>. How many 5,000-đồng stickers did she buy?',
      template: '{0} stickers at 5,000 đồng', blanks: [{ answer: 15 }],
      hint: 'If all 25 cost 3,000 đồng, she would pay 75,000 đồng. How much more did she pay?',
      solution: ['All at 3,000 đồng: 25 × 3,000 = 75,000 đồng. Extra: 105,000 − 75,000 = 30,000 đồng.', 'Each 5,000-đồng sticker costs 2,000 đồng more: 30,000 ÷ 2,000 = <b>15</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A delivery rider carries <b>100</b> glass jars. She earns <b>30,000 đồng</b> for each jar delivered safely but pays <b>90,000 đồng</b> for each jar broken. She earns <b>2,160,000 đồng</b>. How many jars broke?',
      template: '{0} jars', blanks: [{ answer: 7 }],
      hint: 'With no breakages she would earn 3,000,000 đồng. Each broken jar costs her 30,000 + 90,000 = 120,000 đồng.',
      solution: ['3,000,000 − 2,160,000 = 840,000 đồng less.', '840,000 ÷ 120,000 = <b>7</b> broken jars.', 'Check: 93 × 30,000 − 7 × 90,000 = 2,790,000 − 630,000 = 2,160,000 ✓'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A bicycle rental kiosk at Tuyền Lâm Lake in Đà Lạt has <b>30</b> bicycles and tricycles with <b>72</b> wheels. How many of each?',
      template: '{0} tricycles, {1} bicycles', blanks: [{ answer: 12, label: 'tricycles' }, { answer: 18, label: 'bicycles' }],
      hint: 'If all were bicycles: 60 wheels.',
      solution: ['All bicycles: 60 wheels. Extra: 12.', 'Each tricycle adds 1: <b>12</b> tricycles and <b>18</b> bicycles.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A carpark has <b>18</b> vehicles: cars (4 wheels), bicycles (2 wheels) and tricycles (3 wheels), with <b>52</b> wheels. There is <b>one more bicycle than tricycles</b>. How many of each?',
      template: '{0} cars, {1} bicycles, {2} tricycles', blanks: [{ answer: 5, label: 'cars' }, { answer: 7, label: 'bicycles' }, { answer: 6, label: 'tricycles' }],
      hint: 'Call the tricycles t. Then there are t + 1 bicycles and 18 − t − (t + 1) cars. Write the wheel total.',
      solution: ['Tricycles t, bicycles t + 1, cars 17 − 2t.', 'Wheels: 3t + 2(t + 1) + 4(17 − 2t) = 3t + 2t + 2 + 68 − 8t = 70 − 3t.', '70 − 3t = 52, so t = 6: <b>6</b> tricycles, <b>7</b> bicycles, <b>5</b> cars.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A farm pen has <b>15</b> chickens and rabbits. The rabbits have <b>6 more legs</b> than the chickens. How many rabbits are there?',
      template: '{0} rabbits', blanks: [{ answer: 6 }],
      hint: 'Call the rabbits r. Rabbit legs: 4r. Chicken legs: 2 × (15 − r).',
      solution: ['4r = 2(15 − r) + 6 = 36 − 2r.', '6r = 36, so r = <b>6</b> rabbits (and 9 chickens).', 'Check: 24 rabbit legs, 18 chicken legs, difference 6 ✓'] },
  ],
  adult: '<b>GDPT 2018 link:</b> "chickens and rabbits" problems are a classic <b>Enrichment</b> heuristic, the supposition method (<b>phương pháp giả thiết tạm</b>), beyond the GDPT 2018 Grade 5 content; Vietnamese children may know the old rhyme "Vừa gà vừa chó, bó lại cho tròn, ba mươi sáu con, một trăm chân chẵn". The arithmetic is Grade 4–5 whole numbers and money. Writing them as equations is <b>Grade 7 algebra / enrichment</b>.<br><b>Common mistakes:</b> forgetting that a wrong answer loses both the marks it could have earned <i>and</i> the penalty (d, f); checking only one total.<br><b>Tip:</b> let your child solve one question both ways and notice that the steps match.',
};

/* ===================== Maths Story 3: Counting Across the Canal ===================== */
const s3 = {
  id: 'p5S3',
  title: 'Maths Story: Counting Across the River',
  intro: 'Two groups of friends at a park in Hà Nội shout to each other across the river. "Send one over and we\'ll be equal!" Can you find how many are in each group?',
  skills: ['Giving and taking', 'Ages', 'Two unknowns'],
  img: { src: 'img/p5/s3-banner.webp', alt: 'A footbridge over the river in a city park in Hà Nội with children walking across' },
  explore: {
    img: { src: 'img/p5/s3-explore.webp', alt: 'Two groups of children waving to each other from opposite banks of a park river, with a footbridge behind' },
    setup: 'Sùng\'s group and Ngọc\'s group are on opposite banks. Sùng calls: "If one of you crosses the bridge to us, our groups will be <b>equal</b>!" Ngọc replies: "If one of <i>you</i> crosses to us, we\'ll have <b>twice as many</b> as you!" How many are in each group?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'Two unknowns again. Where do we start?' },
      { who: 'leo', text: 'If one child moving from Ngọc\'s group makes them equal, Ngọc\'s group has <b>2 more</b> than Sùng\'s (she loses 1 and he gains 1).' },
      { who: 'chloe', text: 'Now one moves the other way. Sùng\'s group loses 1, Ngọc\'s gains 1, so the gap becomes 2 + 2 = <b>4</b>. And then Ngọc\'s group is twice Sùng\'s.', art: () => bars([['Sùng − 1', [[4, G, '1 part']]], ['Ngọc + 1', [[4, G, '1 part'], [4, P, '4']]]], { u: 22, label: 'After one child crosses to Ngọc: her group is twice Sùng\'s, and 4 more' }) },
      { who: 'weiming', text: 'Twice as many and 4 more means one part is 4. Sùng\'s group then has 4, so before it had <b>5</b>. Ngọc\'s had 4 + 4 − 1 = <b>7</b>.' },
      { who: 'leo', mood: 'think', text: 'Check: 7 − 1 = 6 and 5 + 1 = 6, equal ✓. 5 − 1 = 4 and 7 + 1 = 8 = 2 × 4 ✓. Puzzles like this have been told for hundreds of years, often about shepherds and sheep; ours happens across a river in a Hà Nội park.' },
    ],
  },
  keys: [
    { title: 'Moving one changes the gap by two', text: 'When 1 moves from one group to the other, one loses 1 and the other gains 1, so the difference changes by 2.' },
    { title: 'Find the difference first', text: '"Equal after moving" tells you the difference before moving.' },
    { title: 'Ages keep the gap', text: 'Two people\'s age difference never changes. Use it as the known part of a bar model.' },
    { title: 'Check every sentence', text: 'Test your answer in each condition of the story.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'If <b>2</b> pupils move from Group B to Group A, the two groups are equal. How many more pupils does Group B have than Group A?',
      template: '{0} more', blanks: [{ answer: 4 }],
      hint: 'Group B loses 2 and Group A gains 2.',
      solution: 'Moving 2 closes a gap of 2 + 2 = <b>4</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mỷ is <b>11</b> and her mum is <b>39</b>. In how many years will Mum be exactly <b>3 times</b> as old as Mỷ?',
      template: '{0} years', blanks: [{ answer: 3 }],
      hint: 'The difference stays 28. When Mum is 3 times as old, the difference is 2 times Mỷ\'s age.',
      solution: ['Difference: 39 − 11 = 28 years, always.', 'Mum = 3 parts, Mỷ = 1 part, so 2 parts = 28 and Mỷ will be 14.', '14 − 11 = <b>3 years</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'If Sùng gives Ngọc <b>2</b> marbles, they have the same number. If Ngọc gives Sùng <b>2</b> marbles, Sùng has <b>3 times</b> as many as she does. How many marbles does each have?',
      template: 'Ngọc: {0} &nbsp; Sùng: {1}', blanks: [{ answer: 6, label: 'Ngọc' }, { answer: 10, label: 'Sùng' }],
      hint: 'Sùng has 4 more. After Ngọc gives 2, the gap is 8.',
      solution: ['Sùng has 4 more than Ngọc.', 'After Ngọc gives 2, the gap is 8, and Sùng has 3 parts to her 1 part: 2 parts = 8, 1 part = 4.', 'Ngọc had 4 + 2 = <b>6</b>; Sùng had <b>10</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Uncle Ba is <b>24</b> years older than his son. He is also <b>4 times</b> as old as his son. How old are they?',
      template: 'Son: {0} &nbsp; Uncle Ba: {1}', blanks: [{ answer: 8, label: 'son' }, { answer: 32, label: 'father' }],
      hint: 'Father = 4 parts, son = 1 part. The 3 extra parts are 24 years.',
      solution: ['3 parts = 24, so 1 part = 8.', 'Son <b>8</b>, father <b>32</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Basket A has <b>3 times</b> as many rambutans as Basket B. After <b>20</b> are moved from A to B, the baskets have the same number. How many were in each at first?',
      template: 'A: {0} &nbsp; B: {1}', blanks: [{ answer: 60, label: 'Basket A' }, { answer: 20, label: 'Basket B' }],
      hint: 'Moving 20 makes them equal, so A had 40 more than B.',
      solution: ['A − B = 40, and A is 3 parts, B is 1 part, so 2 parts = 40.', 'B = <b>20</b>, A = <b>60</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two buses carry <b>100</b> pupils altogether to a science museum in Hà Nội. If <b>26</b> pupils move from Bus B to Bus A, both buses have the same number. How many are in each bus at first?',
      template: 'Bus A: {0} &nbsp; Bus B: {1}', blanks: [{ answer: 24, label: 'Bus A' }, { answer: 76, label: 'Bus B' }],
      hint: 'When they are equal, each bus has 50.',
      solution: ['After moving, each has 50.', 'Bus A had 50 − 26 = <b>24</b>; Bus B had 50 + 26 = <b>76</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Three friends share <b>120</b> stickers. Mai and Minh get the same number, and Y Đăm gets <b>15 more</b> than each of them. How many does each get?',
      template: 'Mai: {0} &nbsp; Minh: {1} &nbsp; Y Đăm: {2}', blanks: [{ answer: 35, label: 'Mai' }, { answer: 35, label: 'Minh' }, { answer: 50, label: 'Y Đăm' }],
      hint: 'Take away Y Đăm\'s extra 15 first; then the rest splits into 3 equal shares.',
      solution: ['120 − 15 = 105, and 105 ÷ 3 = 35.', 'Mai <b>35</b>, Minh <b>35</b>, Y Đăm 35 + 15 = <b>50</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Back at the river: "If <b>3</b> of you cross to us, we\'ll be equal," says Sùng. "If <b>3</b> of you cross to us, we\'ll have <b>twice</b> as many as you," says Ngọc. How many are in each group now?',
      template: 'Sùng\'s group: {0} &nbsp; Ngọc\'s group: {1}', blanks: [{ answer: 15, label: 'Sùng' }, { answer: 21, label: 'Ngọc' }],
      hint: 'Ngọc\'s group has 6 more. After 3 cross the other way, the gap is 12.',
      solution: ['Ngọc\'s group has 3 + 3 = 6 more.', 'After 3 cross from Sùng\'s group, the gap is 6 + 6 = 12 and Ngọc has 2 parts to his 1 part. So 1 part = 12.', 'Sùng had 12 + 3 = <b>15</b>; Ngọc had 24 − 3 = <b>21</b>.', 'Check: 21 − 3 = 18 = 15 + 3 ✓'] },
  ],
  adult: '<b>About this story:</b> "If you give me one, we\'ll be equal" puzzles are very old, often told about shepherds and their sheep. This page retells the idea with two groups of friends at a park in Hà Nội.<br><b>GDPT 2018 link:</b> bar models with "before and after" and age problems (bài toán tính tuổi) use the Grade 4 "sum and difference" and Grade 5 "difference and ratio" problems; as multi-step puzzles they are <b>Enrichment</b>. Writing equations for them is Grade 7 algebra.<br><b>Common mistakes:</b> thinking moving 1 item changes the gap by 1 (it changes by 2); in age problems, forgetting that both people get older.',
};

export default { p5t20: t20, p5t21: t21, p5S3: s3 };
