// Unit 8 · Make a Supposition (t21, t22) and the Maths Story S3 — original content, Vietnamese context.
import * as A from '../art.js';
const { svg, kid, leo } = A;
const INK = A.ink, S = A.stroke;
const HF = 'font-family="Signika, sans-serif" font-weight="800"';
const NF = 'font-family="Signika, sans-serif" font-weight="800"';

/* ===================== shared helpers ===================== */
function tbl(head, rows, caption = '', compact = false) {
  const pad = compact ? ' style="padding:5px 8px"' : '';
  const cell = (c, tag) => (c && typeof c === 'object') ? `<${tag} class="${c.cls || ''}"${pad}>${c.v}</${tag}>` : `<${tag}${pad}>${c}</${tag}>`;
  return `<table class="tbl"${compact ? ' style="font-size:15px"' : ''}>${head ? `<thead><tr>${head.map(h => cell(h, 'th')).join('')}</tr></thead>` : ''}<tbody>${rows.map(r => `<tr>${r.map((c, i) => cell(c, i === 0 ? 'th' : 'td')).join('')}</tr>`).join('')}</tbody></table>${caption ? `<small>${caption}</small>` : ''}`;
}
const H = v => ({ v, cls: 'hl' });
// Step pictures must not widen the speech bubble on phones: this wrapper adds no width of its own.
const fit = html => `<div style="width:0;min-width:100%;overflow-x:auto">${html}</div>`;

/* ---------- t21 helpers: chickens and rabbits ---------- */
function chicken(x, y, s = 1, flip = false) {
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    <path d="M-6 18 v16 m-6 4 l6 -4 l6 4 M8 18 v16 m-6 4 l6 -4 l6 4" fill="none" stroke="#e08a1e" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M-18 -2 q-16 -16 -10 -30 q8 10 18 16z" fill="#fff" ${S}/>
    <ellipse cx="0" cy="4" rx="24" ry="18" fill="#fff" ${S}/>
    <path d="M-12 0 q10 16 22 2" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
    <path d="M12 -26 q2 -10 7 -4 q3 -9 7 -2 q6 -5 5 5z" fill="#ff6b5b" ${S} stroke-width="2"/>
    <circle cx="20" cy="-16" r="11" fill="#fff" ${S}/>
    <path d="M30 -19 l10 3 l-10 4z" fill="#ffc94a" ${S} stroke-width="2"/>
    <path d="M30 -11 q3 9 -4 7z" fill="#ff6b5b"/>
    <circle cx="23" cy="-18" r="2.4" fill="${INK}"/></g>`;
}
function rabbit(x, y, s = 1, flip = false) {
  const fur = '#e9e4f2', dk = '#d3cce3';
  return `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})">
    ${[-18, -8, 6, 15].map(lx => `<rect x="${lx - 4}" y="14" width="9" height="22" rx="4" fill="${dk}" ${S} stroke-width="2.4"/>`).join('')}
    <circle cx="-24" cy="2" r="7" fill="#fff" ${S} stroke-width="2.4"/>
    <ellipse cx="0" cy="6" rx="25" ry="16" fill="${fur}" ${S}/>
    <ellipse cx="13" cy="-36" rx="5.5" ry="16" transform="rotate(-14 13 -36)" fill="${fur}" ${S} stroke-width="2.4"/>
    <ellipse cx="13" cy="-36" rx="2.2" ry="10" transform="rotate(-14 13 -36)" fill="#ffb3c4"/>
    <ellipse cx="26" cy="-34" rx="5.5" ry="16" transform="rotate(14 26 -34)" fill="${fur}" ${S} stroke-width="2.4"/>
    <ellipse cx="26" cy="-34" rx="2.2" ry="10" transform="rotate(14 26 -34)" fill="#ffb3c4"/>
    <circle cx="20" cy="-10" r="12" fill="${fur}" ${S}/>
    <circle cx="24" cy="-12" r="2.4" fill="${INK}"/><circle cx="31" cy="-7" r="2.6" fill="#ff8fa3"/>
    <path d="M30 -4 l9 -2 M30 -3 l9 3" stroke="${INK}" stroke-width="1.4"/></g>`;
}
// A row of heads. The first r animals get 2 extra (coral) legs: the "swap" picture of the supposition method.
function legsPic(n, r = 0, label = '') {
  const w = 31, W = n * w + 12;
  let g = '';
  for (let i = 0; i < n; i++) {
    const x = 6 + w * i + w / 2, rab = i < r;
    g += `<path d="M${x - 4} 28 L${x - 5} 58 M${x + 4} 28 L${x + 5} 58" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`;
    if (rab) g += `<path d="M${x - 8} 26 L${x - 11} 58 M${x + 8} 26 L${x + 11} 58" stroke="#ff6b5b" stroke-width="3.5" stroke-linecap="round"/>
      <text x="${x}" y="76" text-anchor="middle" ${NF} font-size="13" fill="#d6453a">+2</text>`;
    g += rab ? `<ellipse cx="${x - 4}" cy="4" rx="3" ry="8" fill="#e9e4f2" ${S} stroke-width="2"/><ellipse cx="${x + 4}" cy="4" rx="3" ry="8" fill="#e9e4f2" ${S} stroke-width="2"/>`
      : `<path d="M${x - 5} 10 q2 -8 5 -3 q3 -7 6 1z" fill="#ff6b5b" ${S} stroke-width="1.8"/>`;
    g += `<circle cx="${x}" cy="19" r="10" fill="${rab ? '#e9e4f2' : '#fff3b0'}" ${S} stroke-width="2.4"/>`;
  }
  return svg(`0 -6 ${W} ${r ? 90 : 72}`, g, label, `style="max-width:${Math.round(W * 1.05)}px"`);
}
function fence(x, y, w, h = 56) {
  let g = `<rect x="${x}" y="${y + 10}" width="${w}" height="9" rx="3" fill="#d9a36b" ${S} stroke-width="2.4"/><rect x="${x}" y="${y + h - 22}" width="${w}" height="9" rx="3" fill="#d9a36b" ${S} stroke-width="2.4"/>`;
  for (let px = x + 6; px <= x + w - 6; px += 38) g += `<rect x="${px - 5}" y="${y}" width="10" height="${h}" rx="3" fill="#c98b55" ${S} stroke-width="2.4"/>`;
  return g;
}
function bike(x, y, s = 1, three = false, c = '#4aa8ff') {
  const wh = (cx, cy, r) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="3" fill="${INK}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${three ? `${wh(-30, 0, 15)}<circle cx="-38" cy="-2" r="14" fill="none" stroke="#5d6b88" stroke-width="3.5"/>` : wh(-30, 0, 15)}${wh(30, 0, 15)}
    <path d="M-30 0 L-6 0 L14 -26 L-14 -26 Z M-6 0 L-18 -34 M30 0 L18 -36" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M-26 -36 h16 M12 -38 l12 -4" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/></g>`;
}

/* ===================== Topic 21 ===================== */
const t21 = {
  id: 't21',
  title: 'Chickens and Rabbits',
  intro: 'Count the heads, count the legs… then work out how many of each animal there are! The <b>supposition method</b> cracks these puzzles without endless guessing.',
  skills: ['Supposition', 'Reasoning', 'Checking'],
  img: { src: 'img/p4/t21-banner.webp', alt: 'Chickens and rabbits around a hay bale on a farm near Đà Lạt' },
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff6e4"/>
    <path d="M0 168 q180 -22 360 0 v32 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#bde6a8"/>
    <rect x="66" y="14" width="228" height="50" rx="12" fill="#fff" ${S}/>
    <text x="180" y="47" text-anchor="middle" ${HF} font-size="23" fill="${INK}">10 heads · 28 legs</text>
    ${chicken(88, 140, 1.35)}${rabbit(262, 140, 1.35, true)}
    <text x="180" y="150" text-anchor="middle" ${HF} font-size="56" fill="#7b61ff">?</text>
    <text x="180" y="206" text-anchor="middle" ${NF} font-size="15" fill="#2c7a3e">How many of each?</text>`, 'A chicken and a rabbit under a sign saying 10 heads and 28 legs'),
  explore: {
    setup: 'On a school trip to a farm near <b>Đà Lạt</b>, the class stops at a pen of chickens and rabbits. Y Đăm counts <b>10 heads</b>. Mỷ crouches down and counts <b>28 legs</b>.',
    img: { src: 'img/p4/t21-explore.webp', alt: 'Y Đăm and Mỷ crouching beside a pen of chickens and rabbits on a farm visit near Đà Lạt' },
    svgArt: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#e8f6ff"/>
      ${A.cloud(14, 16, .7)}${A.cloud(236, 30, .6)}
      <path d="M0 150 q170 -18 340 0 v130 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#bde6a8"/>
      ${A.tree(170, 150, .5)}
      ${kid('arjun', { x: 70, y: 92, s: .74, pose: 'think', mood: 'think' })}${kid('chloe', { x: 270, y: 92, s: .74, pose: 'wave', flip: true })}
      ${fence(12, 146, 316, 60)}
      ${chicken(52, 262, .62)}${rabbit(118, 258, .62)}${chicken(178, 266, .62, true)}${rabbit(236, 262, .62, true)}${chicken(296, 258, .62, true)}
      <rect x="124" y="26" width="92" height="34" rx="8" fill="#fff" ${S} stroke-width="2.4"/>
      <text x="170" y="49" text-anchor="middle" ${HF} font-size="15" fill="#2c7a3e">Farm visit</text>`, 'Y Đăm and Mỷ at a farm pen with chickens and rabbits'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'How many chickens and how many rabbits are there? I could guess and check… but that might take ages.' },
      { who: 'leo', text: 'Let\'s make a <b>supposition</b>. Suppose all 10 animals were chickens. Each chicken has 2 legs, so there would be 10 × 2 = <b>20 legs</b>.', art: () => legsPic(10, 0, 'Ten heads, each with 2 legs: 20 legs') },
      { who: 'chloe', text: 'But I counted <b>28</b> legs. Our supposition is 28 − 20 = <b>8 legs short</b>!' },
      { who: 'leo', text: 'Now swap one chicken for a rabbit. The number of heads stays at 10, but we <b>gain 2 legs</b>, because a rabbit has 4 − 2 = 2 more legs than a chicken.',
        art: () => tbl(['Rabbits', 'Chickens', 'Legs'], [['0', '10', '20'], ['1', '9', '22'], ['2', '8', '24'], ['3', '7', '26'], [H('4'), H('6'), H('<b>28</b>')]], 'Every swap adds 2 legs.', true) },
      { who: 'weiming', text: 'We are 8 legs short, and each swap adds 2 legs. 8 ÷ 2 = 4 swaps. So there are <b>4 rabbits</b> and 10 − 4 = <b>6 chickens</b>!', art: () => legsPic(10, 4, 'Four of the animals get 2 extra legs each: 28 legs') },
      { who: 'aisyah', text: 'Check: 6 × 2 + 4 × 4 = 12 + 16 = 28 legs ✓. We can also suppose they were <b>all rabbits</b>: 10 × 4 = 40 legs. That is 12 legs too many. 12 ÷ 2 = 6 chickens. Same answer!' },
      { who: 'leo', text: 'The supposition method works whenever two kinds of things are counted together: 20,000 đồng and 50,000 đồng gifts, bicycles and tricycles, 2-point and 3-point baskets… <b>Suppose</b> they are all one kind, find the <b>difference</b>, then <b>divide</b> by the change for each swap.' },
    ],
  },
  keys: [
    { title: 'Suppose they are all the same', text: 'Pretend every item is the same kind, e.g. all chickens. Work out the total you would get.' },
    { title: 'Find the difference', text: 'Compare with the real total. All chickens: 20 legs. Real: 28 legs. Difference: 8 legs.' },
    { title: 'Divide by the change per swap', text: 'One swap changes the total by 4 − 2 = 2 legs. 8 ÷ 2 = 4 swaps, so there are <b>4 of the other kind</b> (rabbits).' },
    { title: 'Check both facts', text: 'Your answer must give the right number of heads <b>and</b> the right number of legs. Careful: supposing "all chickens" finds the <b>rabbits</b> first.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Another pen at the Đà Lạt farm has chickens and rabbits. There are <b>12 heads</b> and <b>32 legs</b>. Fill in the steps.',
      template: 'If all 12 animals were chickens, there would be {0} legs.<br>That is {1} legs fewer than the real number.<br>So there are {2} rabbits and {3} chickens.',
      blanks: [{ answer: 24, size: 'sm' }, { answer: 8, size: 'sm' }, { answer: 4, size: 'sm' }, { answer: 8, size: 'sm' }],
      hint: 'All chickens: 12 × 2 legs. Each rabbit has 2 more legs than a chicken.',
      solution: ['Suppose all were chickens: 12 × 2 = 24 legs.', 'Legs short: 32 − 24 = 8.', 'Each swap from a chicken to a rabbit adds 2 legs: 8 ÷ 2 = <b>4 rabbits</b>.', 'Chickens: 12 − 4 = <b>8</b>. Check: 8 × 2 + 4 × 4 = 16 + 16 = 32 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A bicycle rental kiosk by the beach in <b>Nha Trang</b> has 20 bicycles and tricycles. Altogether they have <b>47 wheels</b>. How many of each are there?',
      art: svg('0 0 340 104', `${bike(84, 62, 1.05, false, '#4aa8ff')}${bike(250, 62, 1.05, true, '#ff6b5b')}<text x="84" y="98" text-anchor="middle" ${NF} font-size="15" fill="${INK}">bicycle: 2 wheels</text><text x="250" y="98" text-anchor="middle" ${NF} font-size="15" fill="${INK}">tricycle: 3 wheels</text>`, 'A bicycle with 2 wheels and a tricycle with 3 wheels', 'style="max-width:340px"'),
      template: '{0} bicycles and {1} tricycles', blanks: [{ answer: 13, size: 'sm' }, { answer: 7, size: 'sm' }],
      hint: 'Suppose all 20 were bicycles. How many wheels would that be? Each tricycle has 1 more wheel than a bicycle.',
      solution: ['Suppose all 20 were bicycles: 20 × 2 = 40 wheels.', 'Wheels short: 47 − 40 = 7.', 'Each tricycle has 3 − 2 = 1 more wheel, so there are 7 ÷ 1 = <b>7 tricycles</b>.', 'Bicycles: 20 − 7 = <b>13</b>. Check: 13 × 2 + 7 × 3 = 26 + 21 = 47 ✓'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'At the Tết flower market, Grandma Tư buys <b>15</b> small gifts for her grandchildren. Some gifts cost <b>20,000 đồng</b> each and the rest cost <b>50,000 đồng</b> each. She pays <b>510,000 đồng</b> altogether. How many of each gift does she buy?',
      template: '{0} gifts at 20,000 đồng and {1} gifts at 50,000 đồng', blanks: [{ answer: 8, size: 'sm' }, { answer: 7, size: 'sm' }],
      hint: 'Suppose all 15 gifts cost 20,000 đồng. How much money is missing? Each 50,000 đồng gift costs 30,000 đồng more than a 20,000 đồng gift.',
      solution: ['Suppose all 15 gifts cost 20,000 đồng: 15 × 20,000 = 300,000 đồng.', 'Missing: 510,000 − 300,000 = 210,000 đồng.', 'Swapping a 20,000 đồng gift for a 50,000 đồng gift adds 30,000 đồng: 210,000 ÷ 30,000 = <b>7</b> gifts at 50,000 đồng.', 'Gifts at 20,000 đồng: 15 − 7 = <b>8</b>. Check: 8 × 20,000 + 7 × 50,000 = 160,000 + 350,000 = 510,000 đồng ✓'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'On a school camp at <b>Cúc Phương National Park</b> in Ninh Bình, 72 pupils sleep in 15 tents. Some tents sleep <b>4</b> pupils and the rest sleep <b>6</b> pupils. Every tent is full. How many 6-person tents are there?',
      template: '{0} tents for 6 pupils', blanks: [{ answer: 6, size: 'sm' }],
      hint: 'Suppose all 15 tents were 4-person tents. How many pupils would have no place to sleep?',
      solution: ['Suppose all 15 tents were 4-person tents: 15 × 4 = 60 places.', 'Pupils without a place: 72 − 60 = 12.', 'Changing a 4-person tent into a 6-person tent gives 2 more places: 12 ÷ 2 = <b>6</b> tents for 6 pupils.', 'Check: 9 tents × 4 + 6 tents × 6 = 36 + 36 = 72 ✓'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'In an inter-class basketball match at the school\'s Phù Đổng sports festival, Hùng scores <b>33 points</b> from <b>14 baskets</b>. Each basket is worth either 2 points or 3 points. How many <b>3-point</b> baskets does he score?',
      options: ['5', '7', '9', '11'], answer: 0,
      hint: 'Suppose all 14 baskets were 2-pointers. How many points short is that?',
      solution: ['Suppose all 14 baskets were 2-pointers: 14 × 2 = 28 points.', 'Points short: 33 − 28 = 5.', 'Each 3-pointer is worth 1 point more, so there are 5 ÷ 1 = <b>5</b> three-point baskets (and 9 two-point baskets).', 'Check: 9 × 2 + 5 × 3 = 18 + 15 = 33 ✓ (9 is the number of 2-point baskets, a common slip!)'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A <b>National Day quiz</b> (2 September) at the ward cultural house has 20 questions. A correct answer earns <b>5 points</b>. A wrong answer <b>loses 2 points</b>. Linh answers every question and scores <b>72 points</b>. How many questions does she get right?',
      template: '{0} correct answers', blanks: [{ answer: 16, size: 'sm' }],
      hint: 'Suppose she got all 20 right. Each wrong answer does not just miss 5 points; it also takes away 2. How much does one wrong answer cost her?',
      solution: ['Suppose all 20 answers were correct: 20 × 5 = 100 points.', 'Points short: 100 − 72 = 28.', 'Each wrong answer loses the 5 points <b>and</b> takes away 2 more: it costs 5 + 2 = 7 points.', 'Wrong answers: 28 ÷ 7 = 4. Correct answers: 20 − 4 = <b>16</b>.', 'Check: 16 × 5 − 4 × 2 = 80 − 8 = 72 ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Uncle Ba delivers <b>300</b> glass bottles of soy milk to a breakfast stall in Hà Nội. He is paid <b>2,000 đồng</b> for each bottle delivered safely, but he must pay <b>10,000 đồng</b> for each bottle that breaks. He receives <b>540,000 đồng</b> altogether. How many bottles broke?',
      template: '{0} bottles broke', blanks: [{ answer: 5, size: 'sm' }],
      hint: 'Suppose no bottles broke. How much would he get? One broken bottle loses the 2,000 đồng and costs another 10,000 đồng.',
      solution: ['Suppose all 300 bottles arrived safely: 300 × 2,000 = 600,000 đồng.', 'He is short by 600,000 − 540,000 = 60,000 đồng.', 'Each broken bottle: he misses 2,000 đồng and pays 10,000 đồng, so it costs him 12,000 đồng.', 'Broken bottles: 60,000 ÷ 12,000 = <b>5</b>.', 'Check: 295 × 2,000 = 590,000 đồng, and 590,000 − 5 × 10,000 = 540,000 đồng ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The Nha Trang kiosk now rents out <b>bicycles</b> (2 wheels), <b>tricycles</b> (3 wheels) and <b>family bikes</b> (4 wheels). There are 30 of them with <b>78 wheels</b> altogether. There are as many tricycles as family bikes. How many <b>bicycles</b> are there?',
      template: '{0} bicycles', blanks: [{ answer: 18, size: 'sm' }],
      hint: 'Group one tricycle with one family bike: that pair is 2 vehicles with 7 wheels. Suppose all 30 were bicycles, then swap 2 bicycles for one pair at a time.',
      solution: ['Tricycles and family bikes come in pairs: 1 tricycle + 1 family bike = 2 vehicles with 3 + 4 = 7 wheels.', 'Suppose all 30 were bicycles: 30 × 2 = 60 wheels. Short: 78 − 60 = 18 wheels.', 'Swapping 2 bicycles (4 wheels) for one pair (7 wheels) adds 3 wheels.', 'Number of pairs: 18 ÷ 3 = 6. So 6 tricycles and 6 family bikes.', 'Bicycles: 30 − 6 − 6 = <b>18</b>. Check: 18 × 2 + 6 × 3 + 6 × 4 = 36 + 18 + 24 = 78 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A Maths Olympiad practice round at school has 15 questions. A correct answer earns <b>6 points</b>, a wrong answer <b>loses 2 points</b> and a blank earns <b>0 points</b>. H\'Linh scores <b>62 points</b>. She left exactly as many questions blank as she got wrong. How many did she get right?',
      template: '{0} correct answers', blanks: [{ answer: 11, size: 'sm' }],
      hint: 'Wrong answers and blanks come in pairs. Suppose all 15 were correct. How many points does it cost to change 2 correct answers into 1 wrong answer and 1 blank?',
      solution: ['Suppose all 15 answers were correct: 15 × 6 = 90 points. Short: 90 − 62 = 28 points.', 'Change 2 correct answers (12 points) into 1 wrong (−2) and 1 blank (0). That costs 12 + 2 = 14 points.', 'Number of such pairs: 28 ÷ 14 = 2. So 2 wrong answers and 2 blanks.', 'Correct answers: 15 − 2 − 2 = <b>11</b>.', 'Check: 11 × 6 − 2 × 2 = 66 − 4 = 62 ✓'] },
  ],
  adult: 'Links to school work: the GDPT 2018 Grade 4 programme (the four operations with whole numbers; money in đồng from Grade 3). The supposition method (phương pháp giả thiết tạm) is a classic Vietnamese enrichment strategy, and chickens-and-rabbits problems ("vừa gà vừa chó / gà và thỏ") are a staple of "Toán nâng cao" books and Violympic-style contests, but they are not in the GDPT 2018 programme, so this topic is <b>Enrichment: uses Grade 3–4 content in a non-routine problem</b>. Common mistakes: dividing the difference by 4 (legs per rabbit) instead of by 2 (the <i>difference</i> per swap); forgetting that supposing "all chickens" finds the number of <b>rabbits</b> first; in marks-deduction problems, using 2 instead of 5 + 2 = 7 for the cost of one wrong answer. Tip: if your child is stuck, build a small swap table (0, 1, 2, … swaps) until the pattern is clear, then let them jump straight to the answer by dividing.',
};

/* ---------- t22 helpers ---------- */
function star(x, y, r, c = '#ffc94a', rot = 0) {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * .45 : r; d += `${i ? 'L' : 'M'}${(x + rr * Math.cos(a)).toFixed(1)} ${(y + rr * Math.sin(a)).toFixed(1)}`; }
  return `<path d="${d}Z" fill="${c}" ${S} stroke-width="2" transform="rotate(${rot} ${x} ${y})"/>`;
}
// n equal unit squares, split into coloured segments: segs [{k, c, t}]
function unitBar(n, segs, { u = 25, label = '' } = {}) {
  let g = '', i = 0;
  const x0 = 6, W = n * u + 12;
  for (const sg of segs) {
    for (let j = 0; j < sg.k; j++) g += `<rect x="${x0 + (i + j) * u}" y="6" width="${u}" height="30" fill="${sg.c}" ${S} stroke-width="2.2"/>`;
    const a = x0 + i * u, b = x0 + (i + sg.k) * u;
    if (sg.t) g += `<path d="M${a + 2} 44 v6 h${b - a - 4} v-6" fill="none" stroke="${INK}" stroke-width="2"/><text x="${(a + b) / 2}" y="70" text-anchor="middle" ${NF} font-size="17" fill="${INK}">${sg.t}</text>`;
    i += sg.k;
  }
  return svg(`0 0 ${W} 78`, g, label, `style="max-width:${W + 20}px"`);
}

/* ===================== Topic 22 ===================== */
const t22 = {
  id: 't22',
  title: 'Trying Out Specific Numbers',
  intro: 'Some problems never tell you the total: "a tank", "a batch", "her money". The trick? <b>Suppose</b> a friendly number for it, and the problem becomes easy!',
  skills: ['Supposition', 'Common multiples', 'Rates'],
  img: { src: 'img/p4/t22-banner.webp', alt: 'Neighbours folding red and yellow paper stars together on the ground floor of an apartment block for National Day' },
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e9f7ff"/>
    <rect x="14" y="34" width="132" height="12" rx="5" fill="#b9c3d6" ${S} stroke-width="2.4"/><rect x="128" y="34" width="14" height="30" rx="4" fill="#b9c3d6" ${S} stroke-width="2.4"/>
    <rect x="216" y="34" width="54" height="12" rx="5" fill="#b9c3d6" ${S} stroke-width="2.4"/><rect x="216" y="34" width="14" height="30" rx="4" fill="#b9c3d6" ${S} stroke-width="2.4"/>
    <path d="M135 66 v50 M223 66 v70" stroke="#4aa8ff" stroke-width="5" stroke-linecap="round" stroke-dasharray="7 6"/>
    <rect x="110" y="80" width="140" height="122" rx="10" fill="#fff" ${S}/>
    <rect x="112" y="138" width="136" height="62" rx="8" fill="#8cc9ff"/>
    <path d="M112 140 q17 -7 34 0 t34 0 t34 0 t34 0" fill="none" stroke="#fff" stroke-width="3"/>
    <rect x="110" y="80" width="140" height="122" rx="10" fill="none" ${S}/>
    <text x="180" y="122" text-anchor="middle" ${HF} font-size="26" fill="${INK}">? L</text>
    <text x="22" y="26" ${NF} font-size="15" fill="${INK}">Tap A: 4 h</text><text x="206" y="26" ${NF} font-size="15" fill="${INK}">Tap B: 12 h</text>
    <g transform="rotate(6 312 132)"><rect x="268" y="92" width="88" height="82" rx="4" fill="#fff3b0" ${S} stroke-width="2.4"/>
      <text x="312" y="120" text-anchor="middle" ${HF} font-size="16" fill="#7b61ff">Suppose</text><text x="312" y="140" text-anchor="middle" ${HF} font-size="16" fill="#7b61ff">it holds</text><text x="312" y="162" text-anchor="middle" ${HF} font-size="20" fill="#d6453a">12 L!</text></g>`, 'Two taps filling a tank of unknown size, with a note saying suppose it holds 12 litres'),
  explore: {
    setup: 'For National Day (2 September), the residents\' group of an apartment block (chung cư) in TP. Hồ Chí Minh needs a batch of paper stars to decorate the ground floor. <b>Mai</b> can fold the whole batch by herself in <b>3 hours</b>. <b>Y Đăm</b> needs <b>6 hours</b>. Nobody has said how many stars are in the batch!',
    img: { src: 'img/p4/t22-explore.webp', alt: 'Mai and Y Đăm folding red paper stars at a table on the ground floor of their apartment block' },
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eef4fb"/>
      <rect x="0" y="0" width="340" height="40" rx="20" fill="#d9e3f2"/>
      <rect x="18" y="40" width="26" height="250" fill="#f3e3c8" ${S} stroke-width="2.4"/><rect x="296" y="40" width="26" height="250" fill="#f3e3c8" ${S} stroke-width="2.4"/>
      <path d="M44 52 q126 40 252 0" fill="none" stroke="${INK}" stroke-width="2"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7].map(i => { const x = 62 + i * 29, y = 52 + 40 * (1 - Math.pow((x - 170) / 126, 2)) * .5; return `<path d="M${x - 10} ${y} h20 l-10 18z" fill="${i % 2 ? '#ffc94a' : '#e1484b'}" ${S} stroke-width="2"/>`; }).join('')}
      ${kid('aisyah', { x: 100, y: 112, s: .8, pose: 'wave' })}${kid('arjun', { x: 242, y: 112, s: .8, pose: 'think', mood: 'think', flip: true })}
      ${A.table(40, 184, 260)}
      <path d="M44 196 h252 v44 q-126 10 -252 0z" fill="#fff" ${S}/><path d="M44 196 h252 v14 h-252z" fill="#e1484b" ${S} stroke-width="2.4"/>
      ${star(96, 174, 11, '#ffc94a', 10)}${star(124, 176, 9, '#ff6b5b', -8)}${star(150, 173, 11, '#7b61ff', 4)}${star(212, 175, 10, '#3dbb6b', -12)}${star(240, 173, 11, '#4aa8ff', 6)}
      <text x="170" y="282" text-anchor="middle" ${HF} font-size="18" fill="${INK}">How many stars?</text>`, 'Mai and Y Đăm folding paper stars on the ground floor of an apartment block'),
    steps: [
      { who: 'arjun', mood: 'think', text: 'If we fold together, how long will it take? We don\'t even know how many stars there are!' },
      { who: 'leo', text: 'When a number is missing, <b>suppose</b> one! Choose a number that divides nicely by both 3 and 6. Let\'s suppose the batch has <b>12 stars</b>.' },
      { who: 'aisyah', text: 'Then in 1 hour I fold 12 ÷ 3 = <b>4 stars</b>, and Y Đăm folds 12 ÷ 6 = <b>2 stars</b>. Together we fold 4 + 2 = <b>6 stars</b> every hour.' },
      { who: 'weiming', text: '12 stars ÷ 6 stars per hour = <b>2 hours</b>. Done!' },
      { who: 'chloe', mood: 'think', text: 'But what if the real batch has 60 stars, or 300? Does the answer change? Let\'s test a few:',
        art: () => tbl(['Stars in the batch', '12', '60', '300'], [['Mai in 1&nbsp;h', '4', '20', '100'], ['Y Đăm in 1&nbsp;h', '2', '10', '50'], ['Together in 1&nbsp;h', '6', '30', '150'], ['Time together', H('2&nbsp;h'), H('2&nbsp;h'), H('2&nbsp;h')]], '', true) },
      { who: 'leo', text: 'It is <b>always 2 hours</b>! The size of the batch does not matter, so we may suppose any number we like. The smartest choice is a <b>common multiple</b> of the numbers in the problem, so that everything divides exactly.' },
      { who: 'arjun', text: 'It works for fractions too. To compare [[f:1/3]] and [[f:1/4]] of something, suppose there are 12 of them: [[f:1/3]] of 12 is 4 and [[f:1/4]] of 12 is 3.',
        art: () => unitBar(12, [{ k: 4, c: '#c9bdff', t: '⅓ → 4' }, { k: 3, c: '#ffd2cc', t: '¼ → 3' }, { k: 5, c: '#fff', t: '5 left' }], { label: 'A bar of 12 units: 4, 3 and 5 units' }) },
    ],
  },
  keys: [
    { title: 'No total? Suppose one!', text: 'If a problem only gives times, fractions or "times as much", choose a number for the unknown amount.' },
    { title: 'Pick a common multiple', text: '3 hours and 6 hours: suppose 6 or 12. [[f:1/3]] and [[f:1/4]]: suppose 12. Then everything divides exactly.' },
    { title: 'How much in 1 hour?', text: 'Total ÷ time = amount done in 1 hour. When people or taps work together, <b>add</b> the amounts for 1 hour.' },
    { title: 'Same answer every time', text: 'The answer does not depend on the number you chose. Try a second number to check!' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mrs Lan spends [[f:1/3]] of her money at the market and [[f:1/4]] of her money at the bánh mì bakery. What fraction of her money is left? Give your answer in its simplest form.',
      template: '{f:0,1} of her money is left', blanks: [{ answer: 5, label: 'numerator' }, { answer: 12, label: 'denominator' }],
      hint: 'Suppose she has 120,000 đồng (12 can be divided by 3 and by 4). How much money does she spend at each place?',
      solution: ['Suppose Mrs Lan has 120,000 đồng.', 'Market: [[f:1/3]] of 120,000 = 40,000 đồng. Bakery: [[f:1/4]] of 120,000 = 30,000 đồng.',
        unitBar(12, [{ k: 4, c: '#c9bdff', t: '40,000đ' }, { k: 3, c: '#ffd2cc', t: '30,000đ' }, { k: 5, c: '#fff', t: '50,000đ left' }], { label: 'A bar of 120,000 đồng split into 40,000, 30,000 and 50,000 đồng' }),
        'Left: 120,000 − 40,000 − 30,000 = 50,000 đồng, which is [[f:5/12]] of 120,000 đồng.', 'So <b>[[f:5/12]]</b> of her money is left. (Try supposing 240,000 đồng: 80,000 + 60,000 spent, 100,000 left, and [[f:10/24]] = [[f:5/12]] ✓)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At the school stationery shop, a file costs <b>3 times</b> as much as a pencil. A school bag costs <b>5 times</b> as much as a file. With the money for <b>2 school bags</b>, how many pencils can you buy?',
      template: '{0} pencils', blanks: [{ answer: 30 }],
      hint: 'No prices are given, so suppose a pencil costs 10,000 đồng. Then work out the file and the school bag.',
      solution: ['Suppose a pencil costs 10,000 đồng.', 'A file costs 3 × 10,000 = 30,000 đồng. A school bag costs 5 × 30,000 = 150,000 đồng.', '2 school bags cost 2 × 150,000 = 300,000 đồng.', '300,000 đồng buys 300,000 ÷ 10,000 = <b>30 pencils</b>. (Supposing the pencil costs 5,000 đồng gives the same answer!)'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Huy walks the whole length of the riverside path along the <b>Hàn River</b> in Đà Nẵng in <b>12 minutes</b>. H\'Hen cycles the same path in <b>4 minutes</b>. They start from opposite ends at the same time. After how many minutes do they meet?',
      template: 'They meet after {0} minutes', blanks: [{ answer: 3, size: 'sm' }],
      hint: 'Suppose the path is 1200 m long. How many metres does each of them cover in 1 minute? How much of the gap closes every minute?',
      solution: ['Suppose the path is 1200 m long.', 'In 1 minute, Huy walks 1200 ÷ 12 = 100 m and H\'Hen cycles 1200 ÷ 4 = 300 m.', 'Together they close 100 + 300 = 400 m of the gap every minute.', 'Time to meet: 1200 ÷ 400 = <b>3 minutes</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The school garden has a water tank. <b>Tap A</b> alone fills it in <b>4 hours</b>. <b>Tap B</b> alone fills it in <b>12 hours</b>. How long do the two taps take to fill the empty tank together?',
      template: '{0} hours', blanks: [{ answer: 3, size: 'sm' }],
      hint: 'Suppose the tank holds 12 litres. How many litres does each tap pour in 1 hour?',
      solution: ['Suppose the tank holds 12 L (a multiple of both 4 and 12).', 'In 1 hour: Tap A pours 12 ÷ 4 = 3 L and Tap B pours 12 ÷ 12 = 1 L.', 'Together: 3 + 1 = 4 L every hour.', 'Time: 12 ÷ 4 = <b>3 hours</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: `For Tết, Thảo\'s mother fills three jars, A, B and C, with the <b>same number</b> of coconut candies (kẹo dừa). Then Thảo moves <b>12</b> pieces from Jar A to Jar B, then <b>7</b> pieces from Jar B to Jar C, and then <b>10</b> pieces from Jar C to Jar A. Which jar now has the most, which has the fewest, and how many more does the fullest jar have than the emptiest?`,
      template: 'Most: Jar {0} &nbsp; Fewest: Jar {1} &nbsp; Difference: {2} pieces', blanks: [{ answer: ['B', 'Jar B', 'Hũ B', 'Hu B', 'Lọ B', 'Lo B'], kind: 'text', size: 'sm' }, { answer: ['C', 'Jar C', 'Hũ C', 'Hu C', 'Lọ C', 'Lo C'], kind: 'text', size: 'sm' }, { answer: 8, size: 'sm' }],
      hint: 'We are not told how many pieces each jar had. Suppose each jar started with 50 pieces, then follow the moves one by one.',
      solution: ['Suppose each jar started with 50 pieces.',
        tbl(['', 'Jar A', 'Jar B', 'Jar C'], [['Start', '50', '50', '50'], ['A→B&nbsp;12', '38', '62', '50'], ['B→C&nbsp;7', '38', '55', '57'], ['C→A&nbsp;10', H('48'), H('55'), H('47')]], '', true),
        'Jar B has the most (55) and Jar C has the fewest (47).', 'Difference: 55 − 47 = <b>8 pieces</b>. Supposing a different starting number changes every jar by the same amount, so the answer stays the same.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Ngọc, her brother and her sister save up in their piggy banks (heo đất) for a family trip to Hạ Long Bay. Her brother saves <b>half</b> as much as Ngọc. Her sister saves <b>3 times</b> as much as Ngọc. On average, the three of them save <b>300,000 đồng</b> each. How much does her sister save?',
      template: '{0} đồng', blanks: [{ answer: 600000 }],
      hint: 'Suppose her brother saves 10,000 đồng (so there are no halves). Find what the others save and their average. How many times bigger is the real average?',
      solution: ['Suppose her brother saves 10,000 đồng. Then Ngọc saves 20,000 đồng and her sister saves 3 × 20,000 = 60,000 đồng.', 'Total: 10,000 + 20,000 + 60,000 = 90,000 đồng. Average: 90,000 ÷ 3 = 30,000 đồng.', 'The real average is 300,000 đồng, which is 10 times as much as 30,000 đồng.', 'So everything is 10 times as much: her sister saves 10 × 60,000 = <b>600,000 đồng</b>.', 'Check: 100,000 + 200,000 + 600,000 = 900,000 đồng, and 900,000 ÷ 3 = 300,000 đồng ✓'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Before Tết, a shop <b>raises</b> the price of a box of Tết candied fruit (mứt Tết) by [[f:1/5]]. After the festival, the shop <b>lowers</b> the new price by [[f:1/5]]. Compared with the original price, the final price is…',
      options: ['the same as the original price', 'higher by [[f:1/25]] of the original price', 'lower by [[f:1/25]] of the original price', 'lower by [[f:1/5]] of the original price'], answer: 2,
      hint: 'Suppose the original price is 250,000 đồng (25 is divisible by 5, and the new price will be too). Work out the price after each change.',
      solution: ['Suppose the original price is 250,000 đồng.', 'Raise by [[f:1/5]]: [[f:1/5]] of 250,000 = 50,000, so the new price is 300,000 đồng.', 'Lower by [[f:1/5]]: [[f:1/5]] of 300,000 = 60,000, so the final price is 240,000 đồng.', 'The final price is 10,000 đồng lower, and 10,000 is [[f:1/25]] of 250,000.', 'So it is <b>lower by [[f:1/25]] of the original price</b>. It is not the same, because the second [[f:1/5]] is taken from a <i>bigger</i> price.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Khang and Vy paint a mural beside the playground of their apartment block for Children\'s Day (1 June). Khang alone would take <b>6 days</b>. Vy alone would take <b>9 days</b>. They take turns: Khang paints on Day 1, Vy on Day 2, Khang on Day 3, and so on. On which day is the mural finished?',
      template: 'On Day {0}', blanks: [{ answer: 7, size: 'sm' }],
      hint: 'Suppose the mural has 18 equal parts (18 is a multiple of 6 and 9). How many parts does each of them paint in a day?',
      solution: ['Suppose the mural has 18 parts. Khang paints 18 ÷ 6 = 3 parts a day; Vy paints 18 ÷ 9 = 2 parts a day.', 'Every 2 days (Khang + Vy), 3 + 2 = 5 parts are painted.',
        tbl(['Day', 'Painter', 'Parts done'], [['1', 'Khang', '3'], ['2', 'Vy', '5'], ['3', 'Khang', '8'], ['4', 'Vy', '10'], ['5', 'Khang', '13'], ['6', 'Vy', '15'], [H('7'), H('Khang'), H('<b>18</b>')]], '', true),
        'After Day 6, 15 parts are done and 3 are left. Khang paints exactly 3 parts on Day 7.', 'The mural is finished on <b>Day 7</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Uncle Ba can paint the corridor of an apartment block by himself in <b>6 hours</b>. When Uncle Ba and Uncle Sùng work together, they take <b>4 hours</b>. How long would <b>Uncle Sùng</b> take to paint the corridor by himself?',
      template: '{0} hours', blanks: [{ answer: 12 }],
      hint: 'Suppose the corridor has 12 sections. How many sections does Uncle Ba paint in 1 hour? How many do the two of them paint in 1 hour?',
      solution: ['Suppose the corridor has 12 sections (12 is a multiple of 6 and 4).', 'Uncle Ba paints 12 ÷ 6 = 2 sections an hour.', 'Together they paint 12 ÷ 4 = 3 sections an hour.', 'So Uncle Sùng paints 3 − 2 = 1 section an hour.', 'By himself he needs 12 ÷ 1 = <b>12 hours</b>.'] },
  ],
  adult: 'Links to school work: the GDPT 2018 Grade 4 programme (the four operations; fractions, including a fraction of a quantity; average). Choosing a convenient number is a classic heuristic that pupils use again in Grade 5 percentage, ratio and "two objects moving towards each other" problems. Work-rate problems ("làm chung một công việc") are not in the GDPT 2018 programme; they are common in Vietnamese enrichment books ("Toán nâng cao"), so this topic is <b>Enrichment: uses Grade 4 content in non-routine problems</b>. Note that question 1 needs [[f:1/3]] + [[f:1/4]], which Grade 4 pupils can add using a common denominator; supposing 120,000 đồng lets them solve it with whole numbers instead. Common mistakes: adding the times (3 h + 6 h) instead of the amounts done per hour; thinking "up by [[f:1/5]] then down by [[f:1/5]]" returns to the same price. Tip: ask your child to solve the problem twice with two different supposed numbers. Getting the same answer is a powerful check.',
};

/* ---------- S3 helpers: apartment block faces and grid maps ---------- */
const pad2 = n => String(n).padStart(2, '0');
// The face of a pretend apartment block (chung cư): floors fl[0]..fl[1] above an open ground floor (level 1), units un[0]..un[1] from left to right.
// hi: [{f, u, c, lc}] highlighted flats (fill c, floor/unit labels in colour lc). zone: {f0, f1, u0, u1, c, flag} a shaded rectangle of flats.
function blockFace({ x = 0, y = 0, fl = [2, 8], un = [9, 13], cw = 32, ch = 19, vd = 22, hi = [], zone = null, fs = 14, body = '#ffe3b3', caps = true } = {}) {
  const nF = fl[1] - fl[0] + 1, nU = un[1] - un[0] + 1, W = nU * cw, Hb = nF * ch;
  const cx = u => x + (u - un[0]) * cw, cy = f => y + (fl[1] - f) * ch;
  const inZone = (f, u) => zone && f >= zone.f0 && f <= zone.f1 && u >= zone.u0 && u <= zone.u1;
  let g = `<rect x="${x - 6}" y="${y - 10}" width="${W + 12}" height="12" rx="4" fill="#fff" ${S}/>
    <rect x="${x}" y="${y}" width="${W}" height="${Hb}" fill="${body}"/>`;
  for (let f = fl[0]; f <= fl[1]; f++) for (let u = un[0]; u <= un[1]; u++) {
    const X0 = cx(u), Y0 = cy(f), h = hi.find(p => p.f === f && p.u === u), z = inZone(f, u);
    if (h || z) g += `<rect x="${X0 + 1.5}" y="${Y0 + 1.5}" width="${cw - 3}" height="${ch - 3}" rx="3" fill="${h ? h.c : zone.c}"/>`;
    if (z && zone.flag) { const fw = cw * .5, fh = ch - 8, fx = X0 + 4, fy = Y0 + 3.5; // national flag: red with a yellow star
      const sx = fx + fw / 2, sy = fy + fh / 2, sr = fh * .36;
      const st = Array.from({ length: 10 }, (_, k) => { const a = -Math.PI / 2 + k * Math.PI / 5, rr = k % 2 ? sr * .4 : sr; return `${(sx + rr * Math.cos(a)).toFixed(1)},${(sy + rr * Math.sin(a)).toFixed(1)}`; }).join(' ');
      g += `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="#da251d"/><polygon points="${st}" fill="#ffd21f"/><rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" fill="none" stroke="${INK}" stroke-width="1"/>`; }
    else g += `<rect x="${X0 + 4}" y="${Y0 + 4}" width="${cw * .36}" height="${ch - 9}" rx="1.5" fill="${h ? '#fff' : '#cfe9ff'}"/>`;
    g += `<rect x="${X0 + cw * .6}" y="${Y0 + 3}" width="${cw * .26}" height="${ch - 3}" rx="1.5" fill="#a86f3f"/>`;
  }
  for (let f = fl[0]; f < fl[1]; f++) g += `<line x1="${x}" y1="${cy(f)}" x2="${x + W}" y2="${cy(f)}" stroke="#c9a25e" stroke-width="2"/>`;
  for (let u = un[0] + 1; u <= un[1]; u++) g += `<line x1="${cx(u)}" y1="${y}" x2="${cx(u)}" y2="${y + Hb}" stroke="#d9b77a" stroke-width="1.4"/>`;
  if (zone) g += `<rect x="${cx(zone.u0) - 2}" y="${cy(zone.f1) - 2}" width="${(zone.u1 - zone.u0 + 1) * cw + 4}" height="${(zone.f1 - zone.f0 + 1) * ch + 4}" rx="4" fill="none" stroke="#7b61ff" stroke-width="2.6" stroke-dasharray="7 4"/>`;
  for (const p of hi) g += `<rect x="${cx(p.u) + 1}" y="${cy(p.f) + 1}" width="${cw - 2}" height="${ch - 2}" rx="3" fill="none" stroke="${p.lc}" stroke-width="3"/>`;
  g += `<rect x="${x}" y="${y}" width="${W}" height="${Hb}" fill="none" ${S}/>`;
  // open ground floor with pillars
  g += `<rect x="${x}" y="${y + Hb}" width="${W}" height="${vd}" fill="#9aa7c2" ${S}/>`;
  for (let i = 0; i <= nU; i += 1) { const px = Math.min(Math.max(x + i * cw - 4, x), x + W - 8); g += `<rect x="${px}" y="${y + Hb}" width="8" height="${vd}" fill="#f4f6fb" ${S} stroke-width="2"/>`; }
  // labels
  const lab = (tx, ty, t, anc, col) => {
    const w = fs * 1.4;
    const bx = anc === 'end' ? tx - w + 2 : tx - w / 2;
    return `${col ? `<rect x="${bx - 3}" y="${ty - fs + 1}" width="${w + 4}" height="${fs + 5}" rx="7" fill="${col}" opacity=".18"/>` : ''}<text x="${tx}" y="${ty}" text-anchor="${anc}" ${NF} font-size="${fs}" fill="${col || INK}">${t}</text>`;
  };
  for (let f = fl[0]; f <= fl[1]; f++) { const h = hi.find(p => p.f === f); g += lab(x - 8, cy(f) + ch / 2 + fs * .36, pad2(f), 'end', h && h.lc); }
  for (let u = un[0]; u <= un[1]; u++) { const h = hi.find(p => p.u === u); g += lab(cx(u) + cw / 2, y + Hb + vd + fs + 6, pad2(u), 'middle', h && h.lc); }
  if (caps) g += `<text x="${x - 8}" y="${y - 14}" text-anchor="end" ${NF} font-size="${fs - 1}" fill="#5d6b88">floor</text>
    <text x="${x - 8}" y="${y + Hb + vd + fs + 6}" text-anchor="end" ${NF} font-size="${fs - 1}" fill="#5d6b88">unit</text>`;
  return g;
}

// W×H grid, first quadrant. pts: [{x, y, t, c, at:'r'|'l'|'t'|'b', mark:'dot'|'x'}]
function grid(W, Hh, { u = 38, pts = [], rects = [], path = null, guides = [], label = 'A coordinate grid', maxw, bg = '#fff', extra = '' } = {}) {
  const L = 38, T = 28, R = 34, B = 34;
  const X = i => L + i * u, Y = j => T + (Hh - j) * u;
  let g = `<rect x="${X(0)}" y="${Y(Hh)}" width="${W * u}" height="${Hh * u}" fill="${bg}"/>`;
  for (let i = 0; i <= W; i++) g += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(Hh)}" stroke="#c9d3e6" stroke-width="1.6"/>`;
  for (let j = 0; j <= Hh; j++) g += `<line x1="${X(0)}" y1="${Y(j)}" x2="${X(W)}" y2="${Y(j)}" stroke="#c9d3e6" stroke-width="1.6"/>`;
  if (typeof extra === 'function') g += extra(X, Y);
  for (const r of rects) g += `<polygon points="${r.p.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')}" fill="${r.c}" fill-opacity="${r.o ?? .55}" stroke="${r.s || INK}" stroke-width="3" stroke-linejoin="round"/>`;
  // axes
  g += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(W) + 16}" y2="${Y(0)}" stroke="${INK}" stroke-width="3"/><path d="M${X(W) + 24} ${Y(0)} l-11 -6 v12z" fill="${INK}"/>
    <line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(Hh) - 16}" stroke="${INK}" stroke-width="3"/><path d="M${X(0)} ${Y(Hh) - 24} l-6 11 h12z" fill="${INK}"/>
    <text x="${X(W) + 22}" y="${Y(0) + 24}" text-anchor="middle" font-family="Signika, sans-serif" font-style="italic" font-weight="800" font-size="17" fill="${INK}">x</text>
    <text x="${X(0) + 16}" y="${Y(Hh) - 12}" text-anchor="middle" font-family="Signika, sans-serif" font-style="italic" font-weight="800" font-size="17" fill="${INK}">y</text>`;
  for (let i = 0; i <= W; i++) g += `<text x="${X(i)}" y="${Y(0) + 22}" text-anchor="middle" ${NF} font-size="15" fill="${INK}">${i}</text>`;
  for (let j = 1; j <= Hh; j++) g += `<text x="${X(0) - 12}" y="${Y(j) + 5}" text-anchor="end" ${NF} font-size="15" fill="${INK}">${j}</text>`;
  for (const [a, b] of guides) g += `<path d="M${X(a)} ${Y(0)} V${Y(b)} H${X(0)}" fill="none" stroke="#d6453a" stroke-width="2.4" stroke-dasharray="6 5"/>`;
  if (path) {
    g += `<polyline points="${path.map(([a, b]) => `${X(a)},${Y(b)}`).join(' ')}" fill="none" stroke="#7b61ff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/>`;
    path.slice(1, -1).forEach(([a, b]) => { g += `<circle cx="${X(a)}" cy="${Y(b)}" r="3.5" fill="#7b61ff"/>`; });
  }
  for (const p of pts) {
    const x = X(p.x), y = Y(p.y), c = p.c || '#ff6b5b';
    if (p.mark === 'x') g += `<path d="M${x - 8} ${y - 8} l16 16 M${x + 8} ${y - 8} l-16 16" stroke="#d6453a" stroke-width="5" stroke-linecap="round"/>`;
    else g += `<circle cx="${x}" cy="${y}" r="7" fill="${c}" ${S} stroke-width="2.4"/>`;
    if (p.t) {
      const at = p.at || 'r', fs = p.fs || 15;
      const [tx, ty, anc] = at === 'r' ? [x + 12, y + 5, 'start'] : at === 'l' ? [x - 12, y + 5, 'end'] : at === 't' ? [x, y - 13, 'middle'] : [x, y + 24, 'middle'];
      g += `<text x="${tx + (p.dx || 0)}" y="${ty + (p.dy || 0)}" text-anchor="${anc}" ${NF} font-size="${fs}" fill="${INK}" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${p.t}</text>`;
    }
  }
  const VW = L + W * u + R, VH = T + Hh * u + B;
  return svg(`0 0 ${VW} ${VH}`, g, label, `style="max-width:${maxw || VW}px"`);
}
const ZOO = [{ x: 2, y: 5, t: 'Monkeys', c: '#f2a516' }, { x: 3, y: 6, t: 'Tigers', c: '#ff6b5b' }, { x: 6, y: 3, t: 'Elephants', c: '#9aa7c2', at: 't' }, { x: 5, y: 1, t: 'Giraffes', c: '#ffc94a' }, { x: 1, y: 2, t: 'Kiosk', c: '#3dbb6b' }];
const zooMap = () => grid(8, 6, { pts: ZOO, bg: '#f2fbef', label: 'Saigon Zoo map: Monkeys (2, 5), Tigers (3, 6), Elephants (6, 3), Giraffes (5, 1), Kiosk (1, 2)', maxw: 420 });
// Hanoi Botanical Garden (Vườn Bách Thảo), Hà Nội: a simplified, not-to-scale grid map
const PARK = [{ x: 1, y: 1, t: 'Main Gate', c: '#7b61ff' }, { x: 1, y: 6, t: 'Bird Park', c: '#a86f3f' }, { x: 4, y: 4, t: 'Deer Park', c: '#ff6b5b', at: 't' }, { x: 6, y: 6, t: 'Butterfly Park', c: '#4aa8ff' }, { x: 5, y: 1, t: 'Orchid Garden', c: '#ffc94a', at: 'b' }, { x: 8, y: 2, t: 'Hibiscus Garden', c: '#3dbb6b', at: 'l' }];
const parkMap = (opts = {}) => grid(9, 7, { u: 38, pts: PARK, bg: '#eef9ff', label: 'Grid map of Hanoi Botanical Garden: Main Gate (1, 1), Bird Park (1, 6), Deer Park (4, 4), Butterfly Park (6, 6), Orchid Garden (5, 1), Hibiscus Garden (8, 2)', maxw: 460, ...opts });
// Our estate map in the explore: Block B (1, 1), playground (4, 3), food court (3, 4)
const ESTATE = [{ x: 1, y: 1, t: 'Block B', c: '#ffc94a', at: 't' }, { x: 4, y: 3, t: 'Playground', c: '#ff6b5b' }, { x: 3, y: 4, t: 'Food court', c: '#4aa8ff', at: 't' }];
const estateMap = (opts = {}) => grid(6, 5, { pts: ESTATE, bg: '#f2fbef', label: 'Map of the apartment estate: Block B (1, 1), playground (4, 3), food court (3, 4)', maxw: 320, ...opts });

const COUSIN = { name: 'H\'Linh', skin: '#9c6a4c', hair: 'ponytail', hairC: '#1d1716', shirt: '#7b61ff', bottom: '#ff8fb1' };
// Explore scene: Y Đăm's cousin H'Linh on floor 12, outside B-12.05 instead of B-05.12
function corridorScene() {
  const bars = [0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${50 + i * 11}" y1="112" x2="${50 + i * 11}" y2="240" stroke="#5d6b88" stroke-width="3"/>`).join('');
  return svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fbf1de"/>
    <path d="M0 20 q0 -20 20 -20 h300 q20 0 20 20 v18 h-340z" fill="#e6d6b8"/>
    <rect x="150" y="14" width="40" height="10" rx="4" fill="#fff" ${S} stroke-width="2"/>
    <path d="M0 240 h340 v40 q0 20 -20 20 h-300 q-20 0 -20 -20z" fill="#d9dee8"/>
    <path d="M0 240 h340" stroke="${INK}" stroke-width="3"/>
    ${[60, 140, 220, 300].map(x => `<path d="M${x} 240 l-14 60" stroke="#c3cad8" stroke-width="2"/>`).join('')}
    <rect x="40" y="104" width="86" height="136" rx="4" fill="#a86f3f" ${S}/>
    <circle cx="112" cy="176" r="4" fill="#ffc94a" ${S} stroke-width="1.6"/>
    ${bars}<rect x="44" y="108" width="78" height="132" fill="none" stroke="#5d6b88" stroke-width="3"/><path d="M44 150 h78 M44 196 h78" stroke="#5d6b88" stroke-width="3"/>
    <rect x="41" y="66" width="84" height="28" rx="6" fill="#fff" ${S}/>
    <text x="83" y="86" text-anchor="middle" ${HF} font-size="18" fill="${INK}">B-12.05</text>
    <rect x="252" y="72" width="64" height="58" rx="10" fill="#0f9d94" ${S}/>
    <text x="284" y="89" text-anchor="middle" ${NF} font-size="12" fill="#fff">FLOOR</text>
    <text x="284" y="122" text-anchor="middle" ${HF} font-size="32" fill="#fff">12</text>
    <rect x="248" y="150" width="72" height="90" rx="4" fill="#c9cfdc" ${S}/><path d="M284 152 v88" stroke="${INK}" stroke-width="2.4"/>
    <text x="284" y="144" text-anchor="middle" ${NF} font-size="11" fill="#5d6b88">LIFT</text>
    ${kid(COUSIN, { x: 184, y: 132, s: .8, pose: 'think', mood: 'think', flip: true })}
    <rect x="206" y="214" width="30" height="24" rx="3" fill="#ff6b5b" ${S} stroke-width="2.4"/><path d="M221 214 v24 M206 224 h30" stroke="#ffc94a" stroke-width="3.5"/>
    <g>
      <path d="M106 10 h160 q12 0 12 12 v30 q0 12 -12 12 h-160 q-12 0 -12 -12 v-30 q0 -12 12 -12z" fill="#fff" ${S}/>
      <circle cx="176" cy="76" r="5" fill="#fff" ${S} stroke-width="2"/><circle cx="182" cy="88" r="3" fill="#fff" ${S} stroke-width="2"/>
      <text x="186" y="33" text-anchor="middle" ${NF} font-size="13" fill="${INK}">Y Đăm said 5 and 12…</text>
      <text x="186" y="54" text-anchor="middle" ${HF} font-size="15" fill="#7b61ff">so this must be it!</text>
    </g>`, 'Y Đăm\'s cousin H\'Linh outside flat B-12.05 on floor 12, holding a Tết gift and looking puzzled');
}

/* ===================== Maths Story: Two Numbers, One Place ===================== */
const TEAL = { c: '#8fdcd3', lc: '#0f7a73' }, CORAL = { c: '#ffb0a6', lc: '#d6453a' };
const S3 = {
  id: 'S3',
  title: 'Two Numbers, One Place',
  intro: 'Y Đăm\'s family lives in an apartment block in Buôn Ma Thuột: Block B, flat <b>B-05.12</b>. His cousin went to <b>B-12.05</b> instead and knocked on a stranger\'s door! Find out why one place needs <b>two numbers</b>, and why their <b>order</b> matters so much.',
  skills: ['Order matters', 'Grids and coordinates', 'Area on a grid'],
  img: { src: 'img/p4/s3-banner.webp', alt: 'A tall apartment block with many floors of balconies and a playground at sunset' },
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#dff1ff"/>
    ${A.cloud(250, 70, .55)}${A.cloud(150, 2, .45)}
    <path d="M0 196 h360 v4 q0 20 -20 20 h-320 q-20 0 -20 -20z" fill="#9edcaa"/>
    ${blockFace({ x: 52, y: 34, fl: [2, 8], un: [9, 13], cw: 32, ch: 19, vd: 20, body: '#cdeee0', hi: [{ f: 5, u: 12, ...CORAL }], fs: 13, caps: false })}
    <rect x="220" y="12" width="132" height="34" rx="12" fill="#fff" ${S}/>
    <text x="286" y="35" text-anchor="middle" ${HF} font-size="16" fill="#d6453a">Flat B-05.12</text>
    <path d="M240 48 q-12 32 -52 46" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M240 48 q-12 32 -52 46" fill="none" stroke="#d6453a" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M184 96 l14 -1 l-6 -10z" fill="#d6453a" stroke="#d6453a" stroke-width="2" stroke-linejoin="round"/>
    <text x="30" y="24" text-anchor="middle" ${NF} font-size="12" fill="#5d6b88">floor</text><text x="28" y="206" text-anchor="middle" ${NF} font-size="12" fill="#5d6b88">unit</text>
    ${leo({ x: 300, y: 122, s: .58, pose: 'wave' })}`, 'The face of Block B with numbered floors and units; flat B-05.12 (floor 5, unit 12) is highlighted'),
  explore: {
    title: 'The Story: The Wrong Door',
    setup: 'Y Đăm\'s cousin <b>H\'Linh</b> comes to wish the family a happy Tết for the first time. Y Đăm texts her the address: Block B, flat <b>B-05.12</b>. A few minutes later, she calls him… from <b>floor 12</b>!',
    img: { src: 'img/p4/s3-explore.webp', alt: 'H\'Linh in a pink áo dài holds a Tết gift, looking puzzled, as a kind neighbour with a phone opens the door' },
    art: corridorScene,
    steps: [
      { who: 'arjun', mood: 'think', text: 'H\'Linh remembered the numbers 5 and 12, but she went to <b>B-12.05</b> and rang a stranger\'s doorbell! The auntie there was very kind and sent her down to floor 5.' },
      { who: 'leo', text: 'Same two numbers, but a <b>different flat</b>! In a flat code like B-05.12, the letter is the <b>block</b> (tòa), the first number is the <b>floor</b> (tầng) and the second is the <b>unit</b> (căn). B-05.12 means Block B, floor 5, unit 12. B-12.05 means Block B, floor 12, unit 5.',
        art: () => svg('0 0 300 296', `${blockFace({ x: 50, y: 28, fl: [2, 12], un: [5, 12], cw: 30, ch: 16, vd: 18, hi: [{ f: 5, u: 12, ...TEAL }, { f: 12, u: 5, ...CORAL }] })}
          <rect x="22" y="258" width="16" height="12" rx="3" fill="${TEAL.c}" stroke="${TEAL.lc}" stroke-width="2.4"/><text x="44" y="269" ${NF} font-size="13" fill="${INK}"><tspan fill="${TEAL.lc}">B-05.12</tspan> floor 5, unit 12: Y Đăm ✓</text>
          <rect x="22" y="278" width="16" height="12" rx="3" fill="${CORAL.c}" stroke="${CORAL.lc}" stroke-width="2.4"/><text x="44" y="289" ${NF} font-size="13" fill="${INK}"><tspan fill="${CORAL.lc}">B-12.05</tspan> floor 12, unit 5: a stranger!</text>`,
        'A block face with floors 2 to 12 and units 5 to 12. Unit B-05.12 (floor 5, unit 12) and unit B-12.05 (floor 12, unit 5) are in different places', 'style="max-width:300px"') },
      { who: 'chloe', text: 'So <b>one place needs two numbers</b>, and everybody must agree which number comes <b>first</b>. Swap them and you end up somewhere else. It\'s like Row E, Seat 12 at the cinema: Row 12, Seat E is not even a seat!' },
      { who: 'leo', text: 'On a <b>grid map</b>, maths has one fixed rule: <b>ACROSS first, then UP</b>. Careful! A flat code is written the other way round: after the block letter, it gives the floor (the <b>up</b> number) first.',
        art: () => tbl(['', '1st', '2nd'], [['Flat<br>B&#8209;05.12', 'floor&nbsp;5<br>(up)', 'unit&nbsp;12<br>(along)'], ['Grid<br>(4,&nbsp;3)', H('4<br>across'), H('3<br>up')]], 'On a maths grid, always say across first, then up.', true) },
      { who: 'weiming', text: 'Here\'s a grid map of Y Đăm\'s apartment estate (khu chung cư). Start at the corner <b>(0, 0)</b>. Go <b>4 squares across</b>, then <b>3 squares up</b>: that\'s the playground, at <b>(4, 3)</b>. The food court is at <b>(3, 4)</b>. Same numbers swapped, different place, just like H\'Linh\'s mix-up!',
        art: () => estateMap({ guides: [[4, 3]] }) },
      { who: 'aisyah', text: 'To walk from Block B at (1, 1) to the playground at (4, 3) along the paths, H\'Linh goes 4 − 1 = <b>3 squares across</b> and 3 − 1 = <b>2 squares up</b>. The shortest walk is 3 + 2 = <b>5 squares</b>. Any route that never turns back is just as short.',
        art: () => estateMap({ path: [[1, 1], [4, 1], [4, 3]] }) },
      { who: 'leo', mood: 'teach', text: 'Grids help with shapes too. A new fitness corner from (2, 1) to (5, 3) is 5 − 2 = 3 squares long and 3 − 1 = 2 squares wide, so it covers 3 × 2 = <b>6 squares</b>. Pairs of numbers like (4, 3) are called <b>coordinates</b>. You will meet them again in lower secondary maths!',
        art: () => grid(6, 4, { rects: [{ p: [[2, 1], [5, 1], [5, 3], [2, 3]], c: '#ffc94a' }], pts: [{ x: 2, y: 1, t: '(2, 1)', at: 'b', c: INK }, { x: 5, y: 3, t: '(5, 3)', at: 't', c: INK }], bg: '#f2fbef', label: 'A rectangle from (2, 1) to (5, 3) covering 6 squares', maxw: 320 }) },
    ],
  },
  keys: [
    { title: 'Two numbers, one place', text: 'One place needs <b>two</b> numbers, and the <b>order</b> matters. B-05.12 and B-12.05 are different flats; (4, 3) and (3, 4) are different points.' },
    { title: 'Across first, then up', text: 'On a grid, (5, 2) means go 5 squares <b>across</b> from (0, 0), then 2 squares <b>up</b>. (A flat code is different: block-floor.unit, so the floor comes before the unit.)' },
    { title: 'Moving on a grid', text: 'Moving right adds to the first number; moving up adds to the second. Left and down take away. Shortest grid distance = squares across + squares up or down.' },
    { title: 'Rectangles on a grid', text: 'Length = difference of the across numbers. Width = difference of the up numbers. Area = length × width; perimeter = 2 × (length + width).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Here is one side of <b>Block C</b>. In this block, the floors are numbered upwards and the units are numbered from left to right. Mr Tuấn lives in flat <b>C-04.16</b> (marked). Uncle Ba lives in the flat <b>directly above</b> Mr Tuấn\'s. What is Uncle Ba\'s flat code?',
      art: svg('0 0 250 230', blockFace({ x: 58, y: 28, fl: [2, 8], un: [14, 18], cw: 34, ch: 20, vd: 22, hi: [{ f: 4, u: 16, ...CORAL }] }), 'Block C: floors 2 to 8, units 14 to 18, with unit C-04.16 marked', 'style="max-width:320px"'),
      options: ['C-05.16', 'C-04.17', 'C-16.05', 'C-03.16'], answer: 0,
      hint: 'Directly above means one floor higher, in the same unit. Which number in C-04.16 is the floor?',
      solution: ['In C-04.16, C is the block, the first number is the <b>floor</b> (4) and the second is the <b>unit</b> (16).', 'Directly above: go up one floor and keep the same unit. Floor 4 + 1 = 5, unit 16.', 'Uncle Ba lives in <b>C-05.16</b>.', 'C-04.17 is next door on the same floor, C-03.16 is directly below, and C-16.05 swaps the numbers (floor 16 is not even in this block!).'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Here is a simple grid map of some animals at <b>Saigon Zoo</b> (Thảo Cầm Viên). What is at <b>(6, 3)</b>?',
      art: zooMap(),
      options: ['Tigers', 'Elephants', 'Giraffes', 'Monkeys'], answer: 1,
      hint: 'Start at (0, 0). Go 6 squares across first, then 3 squares up.',
      solution: ['(6, 3) means 6 across, then 3 up.', 'That point is the <b>Elephants</b>.', 'The Tigers are at (3, 6): 3 across and 6 up. Mixing up the order sends you to the wrong animal!'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Use the same zoo map. What are the coordinates of the <b>Giraffes</b>?',
      art: zooMap(),
      template: 'Giraffes: ( {0} , {1} )', blanks: [{ answer: 5, size: 'sm' }, { answer: 1, size: 'sm' }],
      hint: 'From the Giraffes, look straight down to read the across number, then straight left to read the up number.',
      solution: ['Straight down from the Giraffes, the across number is 5.', 'Straight left, the up number is 1.', 'The Giraffes are at <b>(5, 1)</b>. Across first, then up.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Here is a simple grid map of <b>Hanoi Botanical Garden</b> (Vườn Bách Thảo, not to scale). Lan starts at the <b>Main Gate</b>. She moves <b>3 squares right</b> and then <b>3 squares up</b>. What are the coordinates of the place she reaches?',
      art: parkMap(),
      template: 'She reaches ( {0} , {1} )', blanks: [{ answer: 4, size: 'sm' }, { answer: 4, size: 'sm' }],
      hint: 'The Main Gate is at (1, 1). Moving right adds to the first number; moving up adds to the second.',
      solution: ['The Main Gate is at (1, 1).', '3 squares right: 1 + 3 = 4. 3 squares up: 1 + 3 = 4.', 'She reaches <b>(4, 4)</b>, which is the Deer Park.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On the Hanoi Botanical Garden grid map, each square is <b>100 m</b> wide. Paths run only along the grid lines. What is the <b>shortest</b> walking distance from the <b>Bird Park</b> to the <b>Hibiscus Garden</b>?',
      art: parkMap(),
      template: '{0} m', blanks: [{ answer: 1100 }],
      hint: 'Find the coordinates of both places. How many squares across and how many squares down?',
      solution: ['The Bird Park is at (1, 6) and the Hibiscus Garden is at (8, 2).', 'Across: 8 − 1 = 7 squares. Down: 6 − 2 = 4 squares.', 'Any shortest path along the grid lines has 7 + 4 = 11 squares (the purple path is one of them).', parkMap({ path: [[1, 6], [1, 3], [8, 3], [8, 2]] }), '11 × 100 m = <b>1100 m</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A new vegetable plot at a community garden is the rectangle PQRS on this grid. Each square is <b>1 m</b> by <b>1 m</b>. Find the <b>area</b> and the <b>perimeter</b> of the plot.',
      art: grid(8, 5, { rects: [{ p: [[2, 1], [7, 1], [7, 4], [2, 4]], c: '#9edcaa' }], pts: [{ x: 2, y: 1, t: 'P (2, 1)', at: 'b', c: INK }, { x: 7, y: 1, t: 'Q (7, 1)', at: 'b', c: INK }, { x: 7, y: 4, t: 'R (7, 4)', at: 't', c: INK }, { x: 2, y: 4, t: 'S (2, 4)', at: 't', c: INK }], label: 'Rectangle P (2, 1), Q (7, 1), R (7, 4), S (2, 4)', maxw: 400 }),
      template: 'Area = {0} m² &nbsp;&nbsp; Perimeter = {1} m', blanks: [{ answer: 15, size: 'sm' }, { answer: 16, size: 'sm' }],
      hint: 'Length = difference of the across numbers of P and Q. Width = difference of the up numbers of Q and R.',
      solution: ['Length PQ: 7 − 2 = 5 m. Width QR: 4 − 1 = 3 m.', 'Area = 5 × 3 = <b>15 m²</b> (count the squares to check!).', 'Perimeter = 5 + 3 + 5 + 3 = <b>16 m</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>Block D</b> has flats on floors 02 to 12, above the ground floor. On every floor, the units are numbered <b>41 to 46</b> from left to right. For <b>National Day</b> (2 September), the residents\' group gives a national flag (red with a yellow star) to every flat in a rectangle on the side of the block. One corner of the rectangle is <b>D-03.42</b>, and the opposite corner is <b>D-10.45</b>. How many floors and how many units on each floor does the rectangle cover? How many flags are needed?',
      template: '{0} floors &nbsp;&nbsp; {1} units on each floor &nbsp;&nbsp; {2} flags', blanks: [{ answer: 8, size: 'sm' }, { answer: 4, size: 'sm' }, { answer: 32 }],
      hint: 'Write out the floors from 3 to 10 and count them. Do the same for the units from 42 to 45. Careful: 10 − 3 does not count the floors!',
      solution: ['In D-03.42 and D-10.45, the first numbers are floors and the second numbers are units.', 'Floors: 3, 4, 5, 6, 7, 8, 9, 10. That is 10 − 3 + 1 = <b>8 floors</b>. (10 − 3 = 7 only counts the steps <i>between</i> floor 3 and floor 10.)', 'Units: 42, 43, 44, 45. That is 45 − 42 + 1 = <b>4 units</b> on each floor.',
        svg('0 0 300 254', blockFace({ x: 50, y: 28, fl: [2, 12], un: [41, 46], cw: 34, ch: 16, vd: 18, zone: { f0: 3, f1: 10, u0: 42, u1: 45, c: '#ffe08a', flag: true }, hi: [{ f: 3, u: 42, ...CORAL }, { f: 10, u: 45, ...CORAL }] }), 'Block D: the flats from D-03.42 to D-10.45 form a rectangle 4 units wide and 8 floors high, each with a flag', 'style="max-width:300px"'),
        'Flags: 8 × 4 = <b>32</b>.', 'On a block face, every flat has its own number, so we count the numbers from one end to the other, including both ends.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A cleaning robot at <b>Nội Bài airport</b> starts at (0, 0) on the floor grid. It moves <b>3 right</b>, <b>4 up</b>, <b>2 right</b>, <b>1 down</b> and then <b>4 left</b>. Where does it stop? Then it must go back to (0, 0) along the grid lines. What is the shortest distance back, in squares?',
      art: grid(6, 5, { pts: [{ x: 0, y: 0, t: 'Start', at: 'r', dy: -14, c: '#3dbb6b' }], bg: '#f4f6fb', label: 'A floor grid with the robot starting at (0, 0)', maxw: 320 }),
      template: 'It stops at ( {0} , {1} ). Shortest way back: {2} squares.', blanks: [{ answer: 1, size: 'sm' }, { answer: 3, size: 'sm' }, { answer: 4, size: 'sm' }],
      hint: 'Keep track of both numbers after each move. Right and left change the first number; up and down change the second.',
      solution: ['(0, 0) → 3 right → (3, 0) → 4 up → (3, 4) → 2 right → (5, 4) → 1 down → (5, 3) → 4 left → <b>(1, 3)</b>.',
        grid(6, 5, { path: [[0, 0], [3, 0], [3, 4], [5, 4], [5, 3], [1, 3]], pts: [{ x: 0, y: 0, t: 'Start', at: 'r', dy: -14, c: '#3dbb6b' }, { x: 1, y: 3, t: 'Stop (1, 3)', at: 't', c: '#ff6b5b' }], bg: '#f4f6fb', label: 'The robot\'s path ends at (1, 3)', maxw: 320 }),
        'To get back from (1, 3): 1 square left and 3 squares down.', 'Shortest distance back = 1 + 3 = <b>4 squares</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a park in <b>Đà Nẵng</b>, a rectangular lawn (green) has opposite corners at (1, 1) and (7, 5). A square pond (blue) with corners (3, 2), (5, 2), (5, 4) and (3, 4) sits inside the lawn. Each square is <b>10 m</b> by <b>10 m</b>. What is the area of the <b>grass</b> (the lawn without the pond)?',
      art: grid(8, 6, { rects: [{ p: [[1, 1], [7, 1], [7, 5], [1, 5]], c: '#9edcaa' }, { p: [[3, 2], [5, 2], [5, 4], [3, 4]], c: '#8cc9ff', o: 1 }], label: 'A lawn from (1, 1) to (7, 5) with a square pond from (3, 2) to (5, 4)', maxw: 400 }),
      template: '{0} m²', blanks: [{ answer: 2000 }],
      hint: 'First count the grid squares: lawn squares minus pond squares. Then remember each square is 10 m × 10 m = 100 m².',
      solution: ['Lawn: (7 − 1) × (5 − 1) = 6 × 4 = 24 squares.', 'Pond: (5 − 3) × (4 − 2) = 2 × 2 = 4 squares.', 'Grass: 24 − 4 = 20 squares.', 'Each square is 10 m × 10 m = 100 m², so the grass covers 20 × 100 = <b>2000 m²</b>.'] },
  ],
  adult: 'This Maths Story is an original Vietnamese story built on something many children here already see: the code of a flat in an apartment block (chung cư) such as <b>B-05.12</b> (block B, floor 05, flat 12; some blocks simply write "căn hộ 512"). After the block letter comes a pair of numbers in a fixed order (floor, then unit), and swapping them gives a different flat. The story then moves to grid maps, where the fixed order is <b>across first, then up</b>. These number pairs are called <b>coordinates</b>. In the GDPT 2018 programme the coordinate plane is taught in Grade 7, so the grid-map part is <b>Enrichment</b> for Grade 4 (it only needs counting squares); the <b>area and perimeter</b> of rectangles (questions f and i) are within the Grade 3–4 programme (cm², dm², m²). The shortest-path and robot questions (e and h) and the counting in question g are stretch questions. Please point out the one trap on purpose: a flat code names the floor (the <i>up</i> number) first, while a maths grid always names the <i>across</i> number first. In real blocks unit numbers do not always run neatly from left to right (and some blocks skip floors such as 13), so the questions use tidy pretend blocks. Common mistakes: writing the up number first, e.g. (3, 6) for (6, 3); counting dots instead of squares when finding lengths; and in question g, using 10 − 3 = 7 for the number of floors from 3 to 10 (there are 8, because both ends count, as in the "bài toán trồng cây" problems). Tip: in the lift or on a walk around an apartment block, ask your child to read the flat codes and say which number is the floor and which is the unit. Then sketch the block as a grid together.',
};

// Keep apartment codes such as "B-05.12" and points such as (4, 3) on one line in S3's text (SVG pictures and MCQ options are left alone).
{
  const nw = x => typeof x === 'string' && !/^\s*<svg/.test(x) ? x.replace(/\b[A-Z]-\d\d\.\d\d\b|\(\d+, \d+\)/g, m => `<span style="white-space:nowrap">${m}</span>`) : x;
  S3.intro = nw(S3.intro); S3.explore.setup = nw(S3.explore.setup); S3.adult = nw(S3.adult);
  for (const st of S3.explore.steps) st.text = nw(st.text);
  for (const k of S3.keys) k.text = nw(k.text);
  for (const q of S3.practice) { q.prompt = nw(q.prompt); q.hint = nw(q.hint); q.solution = Array.isArray(q.solution) ? q.solution.map(nw) : nw(q.solution); }
}
for (const t of [t21, t22, S3]) for (const st of t.explore.steps) if (st.art) { const f = st.art; st.art = () => fit(f()); }
for (const t of [t21, t22, S3]) for (const q of t.practice) if (Array.isArray(q.solution))
  q.solution = q.solution.reduce((acc, x) => { if (/^\s*<(svg|table|div)/.test(x) && acc.length) acc[acc.length - 1] += fit(x); else acc.push(x); return acc; }, []);

export default { t21, t22, S3 };
