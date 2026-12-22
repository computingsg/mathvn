// P3 Unit 6 · Maths Modelling — original content, Vietnamese context.
// Topics: meeting problems; catching up; overlapping lengths; Maths in Life: the counting-off game.
import { svg, T, INK } from './draw.js';

const CORAL = '#ff6b5b', BLUE = '#4aa8ff', GREEN = '#3dbb6b';

// A straight path with walkers. ends: [leftText, rightText]; walkers: [{ at: 0..1, dir: 1 | -1, text, color }];
// spans: [{ from, to, text, row }] braces under the path (fractions of the path length).
function path({ ends = ['', ''], walkers = [], spans = [], top = '', label = 'a path', W = 440 } = {}) {
  const x0 = 34, x1 = W - 34, y = 62, X = f => x0 + f * (x1 - x0);
  let g = top ? T(W / 2, 18, top, { size: 14 }) : '';
  g += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" stroke="${INK}" stroke-width="3"/>`;
  [x0, x1].forEach((x, i) => { g += `<circle cx="${x}" cy="${y}" r="6" fill="${INK}"/>` + T(x, y + 26, ends[i], { size: 13 }); });
  walkers.forEach(w => {
    const x = X(w.at), c = w.color || CORAL, d = w.dir;
    g += `<circle cx="${x}" cy="${y - 16}" r="9" fill="${c}"/>`;
    g += `<path d="M${x + d * 12} ${y - 16} l${d * 22} 0 m${-d * 8} -6 l${d * 8} 6 l${-d * 8} 6" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (w.text) g += T(x + d * 18, y - 34, w.text, { size: 13, fill: c });
  });
  spans.forEach(s => {
    const a = X(s.from), b = X(s.to), yy = y + 40 + 22 * (s.row || 0);
    g += `<path d="M${a} ${yy - 6} V${yy} H${b} V${yy - 6}" fill="none" stroke="${s.color || '#4a5670'}" stroke-width="2"/>` + T((a + b) / 2, yy + 16, s.text, { size: 13, fill: s.color || '#4a5670' });
  });
  const H = y + 40 + 22 * (Math.max(0, ...spans.map(s => s.row || 0)) + 1) + 8;
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}
// Strips laid end to end with overlaps. lens: lengths; ov: overlap(s); unit: px per cm
function strips(lens, ov, { unit = 3, label = 'overlapping strips', text = '', ring = false } = {}) {
  const ovs = Array.isArray(ov) ? ov : lens.slice(1).map(() => ov);
  let x = 12, g = '';
  const cols = ['#ffd27a', '#9fd8ff', '#ffb3a8', '#b8e6c4'];
  lens.forEach((L, i) => {
    const y = 22 + (i % 2) * 14;
    g += `<rect x="${x}" y="${y}" width="${L * unit}" height="20" rx="4" fill="${cols[i % 4]}" stroke="${INK}" stroke-width="2" opacity="0.92"/>`;
    if (i < lens.length - 1) x += (L - ovs[i]) * unit;
  });
  const W = x + lens[lens.length - 1] * unit + 12;
  if (text) g += T(W / 2, 82, text, { size: 13, fill: '#4a5670' });
  return svg(`0 0 ${W.toFixed(0)} ${text ? 92 : 66}`, g, label, `style="max-width:${Math.min(W, 460).toFixed(0)}px"`);
}
// children in a ring with numbers; out: numbers crossed out; win: highlighted
function ring(n, { out = [], win = null, label = '' } = {}) {
  const R = n > 12 ? 104 : 78, W = 2 * R + 64, c = W / 2;
  let g = `<circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="#cfd8e6" stroke-width="2" stroke-dasharray="4 5"/>`;
  for (let k = 1; k <= n; k++) {
    const a = -Math.PI / 2 + (k - 1) * 2 * Math.PI / n, x = c + R * Math.cos(a), y = c + R * Math.sin(a), o = out.includes(k), w = k === win;
    g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="15" fill="${w ? '#fff4d1' : o ? '#eef1f6' : '#fff'}" stroke="${w ? CORAL : o ? '#b9c3d4' : INK}" stroke-width="${w ? 3 : 2}"/>`;
    g += T(x, y + 5, String(k), { size: 13, fill: o ? '#9aa6ba' : w ? CORAL : INK });
    if (o) g += `<line x1="${(x - 9).toFixed(1)}" y1="${(y - 9).toFixed(1)}" x2="${(x + 9).toFixed(1)}" y2="${(y + 9).toFixed(1)}" stroke="${CORAL}" stroke-width="2"/>`;
  }
  return svg(`0 0 ${W} ${W}`, g, label || `${n} children in a ring, numbered 1 to ${n}`, `style="max-width:${Math.min(W, 280)}px"`);
}

// ---------- t14 · Meeting problems ----------
const t14 = {
  id: 'p3t14',
  title: 'Meeting Problems',
  intro: 'When two people walk <b>towards each other</b>, the gap between them shrinks by <b>both</b> their distances every minute. So: time to meet = distance apart ÷ (what they cover together each minute).',
  skills: ['Add the two distances per minute', 'Time to meet', 'How far each one walks'],
  img: { src: 'img/p3/t14-banner.webp', alt: 'The riverside path in Đà Nẵng with the Dragon Bridge behind, and two schoolchildren waving to each other from opposite ends while joggers and cyclists pass' },
  explore: {
    setup: 'Mai and Y Đăm stand at opposite ends of an <b>800 m</b> path in a riverside park beside the Hàn River in Đà Nẵng. They start walking towards each other at the same time. Mai walks <b>45 m</b> each minute and Y Đăm walks <b>55 m</b> each minute. When do they meet?',
    art: () => path({ ends: ['Mai', 'Y Đăm'], walkers: [{ at: 0.06, dir: 1, text: '45 m each min' }, { at: 0.94, dir: -1, text: '55 m each min', color: BLUE }], spans: [{ from: 0, to: 1, text: '800 m' }], label: 'An 800 m path with Mai at the left end walking right at 45 m a minute and Y Đăm at the right end walking left at 55 m a minute' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'We walk at different speeds. How can we work out when we meet?' },
      { who: 'leo', mood: 'teach', text: 'Look at the <b>gap</b> between you. In one minute, Mai closes 45 m and Y Đăm closes 55 m. Together the gap shrinks by <b>100 m</b> a minute.' },
      { who: 'aisyah', text: 'The gap is 800 m, so 800 ÷ 100 = <b>8 minutes</b>!' },
      { who: 'leo', mood: 'teach', text: 'And where do you meet? In 8 minutes Mai walks 45 × 8 = <b>360 m</b>, and Y Đăm walks 55 × 8 = 440 m. Check: 360 + 440 = 800 ✓' },
    ],
  },
  keys: [
    { title: 'Together each minute', text: 'Walking towards each other, add the two distances per minute.' },
    { title: 'Time to meet', text: 'Distance apart ÷ distance together each minute.' },
    { title: 'Distance apart', text: 'Distance together each minute × number of minutes.' },
    { title: 'Check', text: 'The two distances walked always add up to the distance apart.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two friends are <b>600 m</b> apart and walk towards each other. One walks 40 m and the other 60 m each minute. After how many minutes do they meet?',
      art: path({ ends: ['', ''], walkers: [{ at: 0.06, dir: 1, text: '40 m/min' }, { at: 0.94, dir: -1, text: '60 m/min', color: BLUE }], spans: [{ from: 0, to: 1, text: '600 m' }], label: 'A 600 m path with one walker at each end walking towards each other at 40 m and 60 m a minute' }),
      template: '{0} minutes', blanks: [{ answer: 6 }],
      hint: 'How much does the gap shrink each minute?', solution: ['Together: 40 + 60 = 100 m a minute.', '600 ÷ 100 = <b>6 minutes</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mỷ and Minh walk towards each other and meet after <b>5 minutes</b>. Mỷ walks 50 m and Minh 70 m each minute. How far apart were they at the start?',
      template: '{0} m', blanks: [{ answer: 600 }],
      hint: 'Together they cover 50 + 70 each minute.', solution: ['Together: 120 m a minute.', '120 × 5 = <b>600 m</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Two remote-control cars start <b>360 cm</b> apart and drive towards each other. One goes 25 cm and the other 20 cm each second. After how many seconds do they crash?',
      template: '{0} seconds', blanks: [{ answer: 8 }],
      hint: 'They close 25 + 20 cm each second.', solution: ['Together: 45 cm a second.', '360 ÷ 45 = <b>8 seconds</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Two cousins live <b>900 m</b> apart. They walk towards each other and meet after <b>4 minutes</b>. One walks 100 m each minute. How far does the other walk each minute?',
      template: '{0} m', blanks: [{ answer: 125 }],
      hint: 'First find how much they cover together each minute.', solution: ['Together: 900 ÷ 4 = 225 m a minute.', 'The other cousin: 225 − 100 = <b>125 m</b> a minute.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mai (70 m a minute) and Mỷ (50 m a minute) walk towards each other. When they meet, Mai has walked <b>240 m more</b> than Mỷ. How far apart were they at the start?',
      template: '{0} m', blanks: [{ answer: 1440 }],
      hint: 'Each minute, Mai walks 20 m more than Mỷ. How many minutes did they walk?', solution: ['Mai gets 20 m further each minute: 240 ÷ 20 = 12 minutes.', 'Together: (70 + 50) × 12 = <b>1440 m</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two runners start <b>1000 m</b> apart and run towards each other. They meet after <b>5 minutes</b>, at a spot <b>100 m</b> from the middle. How far does the <b>faster</b> runner go each minute?',
      art: path({ ends: ['', ''], walkers: [{ at: 0.6, dir: 1 }, { at: 0.6, dir: -1, color: BLUE }], spans: [{ from: 0, to: 0.5, text: '500 m' }, { from: 0.5, to: 0.6, text: '100 m', row: 1, color: CORAL }], label: 'A 1000 m path with the meeting point 100 m past the middle' }),
      template: '{0} m', blanks: [{ answer: 120 }],
      hint: 'The faster runner went past the middle: 500 + 100 m.', solution: ['The faster runner covered 500 + 100 = 600 m in 5 minutes.', '600 ÷ 5 = <b>120 m</b> a minute.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Minh and Mỷ are <b>920 m</b> apart. Minh sets off first, walking 60 m each minute. <b>2 minutes</b> later, Mỷ starts walking towards him at 40 m each minute. How many minutes after <b>Mỷ</b> starts do they meet?',
      template: '{0} minutes', blanks: [{ answer: 8 }],
      hint: 'How far apart are they when Mỷ starts?', solution: ['In 2 minutes, Minh walks 120 m. The gap is 920 − 120 = 800 m.', 'Then together: 100 m a minute. 800 ÷ 100 = <b>8 minutes</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Y Đăm and Mai are <b>600 m</b> apart and walk towards each other, each at 50 m a minute. Y Đăm\'s dog runs from Y Đăm to Mai, back to Y Đăm, and so on, at <b>150 m</b> a minute, until they meet. How far does the dog run?',
      template: '{0} m', blanks: [{ answer: 900 }],
      hint: 'Don\'t follow the dog! How long does the dog keep running?', solution: ['Y Đăm and Mai meet after 600 ÷ (50 + 50) = 6 minutes.', 'The dog runs for 6 minutes: 150 × 6 = <b>900 m</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Y Đăm walks 70 m and Mỷ 50 m each minute, towards each other. How far apart are they <b>2 minutes before</b> they meet?',
      template: '{0} m', blanks: [{ answer: 240 }],
      hint: 'You don\'t need to know where they started! Think backwards from the meeting.', solution: ['In the last 2 minutes they close the gap completely.', 'So the gap was (70 + 50) × 2 = <b>240 m</b>'] },
  ],
  adult: '<b>Programme link:</b> Enrichment: speed (vận tốc) and "two objects moving towards each other" (chuyển động ngược chiều) are taught in the GDPT 2018 <b>Grade 5</b> programme. Here the idea appears only as "metres each minute", using Grade 3 multiplication and division. The key idea, the gap shrinking by the sum of both distances, returns in Grade 5 and in classic enrichment books (Toán nâng cao, Violympic).<br><b>Common mistakes:</b> subtracting the speeds when the walkers move towards each other; forgetting a head start.<br><b>Tip:</b> walk it out in a corridor with your child, counting steps each second.',
};

// ---------- t15 · Catching up ----------
const t15 = {
  id: 'p3t15',
  title: 'Catching Up',
  intro: 'When a faster person <b>chases</b> a slower one in the same direction, the gap shrinks by the <b>difference</b> in their distances each minute. So: time to catch up = head start ÷ (difference each minute).',
  skills: ['Find the head start', 'Take away the two distances per minute', 'Time to catch up'],
  img: { src: 'img/p3/t15-banner.webp', alt: 'A boy in a yellow vest pulls ahead of a girl in blue on the school running track at the Phù Đổng sports festival, while classmates in red scarves cheer with pom-poms.' },
  explore: {
    setup: 'Minh leaves home for school, walking <b>60 m</b> each minute. <b>5 minutes</b> later, his sister sees his water bottle on the table. She cycles after him at <b>160 m</b> each minute. How long does she take to catch him?',
    img: { src: 'img/p3/t15-explore.webp', alt: 'Minh\'s sister cycling along a leafy lane of old houses, holding out his water bottle to Minh, who has his school bag on his back' },
    art: () => path({ ends: ['home', 'school'], walkers: [{ at: 0.04, dir: 1, text: 'sister 160 m/min', color: BLUE }, { at: 0.42, dir: 1, text: 'Minh 60 m/min' }], spans: [{ from: 0, to: 0.4, text: '300 m head start' }], label: 'A path from home to school: Minh is 300 m ahead walking at 60 m a minute, and his sister starts from home cycling at 160 m a minute' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I had a 5-minute head start. How far ahead was I?' },
      { who: 'leo', mood: 'teach', text: '60 × 5 = <b>300 m</b> ahead. Now each minute, your sister rides 160 m but you walk 60 m, so she gains <b>160 − 60 = 100 m</b>.' },
      { who: 'chloe', text: '300 ÷ 100 = <b>3 minutes</b> to catch up!' },
      { who: 'leo', mood: 'happy', text: 'Check: in 3 minutes she rides 480 m. Minh has walked 300 + 180 = 480 m. Same place ✓' },
    ],
  },
  keys: [
    { title: 'Head start', text: 'The gap at the start of the chase. Often: slower speed × minutes of head start.' },
    { title: 'Gain each minute', text: 'Same direction: take away the two distances per minute.' },
    { title: 'Time to catch up', text: 'Head start ÷ gain each minute.' },
    { title: 'Round a track', text: 'On a loop, the faster one laps the slower when she has gained one whole lap.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Y Đăm is <b>200 m</b> ahead of Mỷ. Mỷ walks 80 m and Y Đăm 60 m each minute, in the same direction. How long does Mỷ take to catch him?',
      art: path({ ends: ['', ''], walkers: [{ at: 0.05, dir: 1, text: 'Mỷ 80 m/min', color: BLUE }, { at: 0.5, dir: 1, text: 'Y Đăm 60 m/min' }], spans: [{ from: 0, to: 0.48, text: '200 m' }], label: 'Mỷ 200 m behind Y Đăm, both walking the same way' }),
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'Mỷ gains 80 − 60 each minute.', solution: ['Gain: 20 m a minute.', '200 ÷ 20 = <b>10 minutes</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A fast runner (90 m a minute) catches a slower one (70 m a minute) after <b>6 minutes</b>. How far ahead was the slower runner?',
      template: '{0} m', blanks: [{ answer: 120 }],
      hint: 'The fast runner gains 20 m each minute.', solution: ['Gain: 90 − 70 = 20 m a minute.', '20 × 6 = <b>120 m</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Y Đăm leaves <b>4 minutes</b> before Mai, walking 50 m each minute. Mai follows on the same path at 70 m each minute. How long does Mai take to catch up?',
      template: '{0} minutes', blanks: [{ answer: 10 }],
      hint: 'First find Y Đăm\'s head start in metres.', solution: ['Head start: 50 × 4 = 200 m.', 'Gain: 70 − 50 = 20 m a minute. 200 ÷ 20 = <b>10 minutes</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A tortoise is <b>30 m</b> ahead of a hare. The hare runs 11 m and the tortoise crawls 1 m each second. How many seconds does the hare take to catch the tortoise?',
      template: '{0} seconds', blanks: [{ answer: 3 }],
      hint: 'Gain each second?', solution: ['Gain: 11 − 1 = 10 m a second.', '30 ÷ 10 = <b>3 seconds</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ catches up with her friend <b>15 minutes</b> after starting <b>450 m</b> behind her. Her friend walks 40 m each minute. How far does Mỷ walk each minute?',
      template: '{0} m', blanks: [{ answer: 70 }],
      hint: 'Mỷ gains 450 ÷ 15 m each minute.', solution: ['Gain: 450 ÷ 15 = 30 m a minute.', 'Mỷ: 40 + 30 = <b>70 m</b> a minute.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'On a <b>400 m</b> running track, Mai runs 250 m and Minh 200 m each minute. They start together, in the same direction. After how many minutes does Mai first lap Minh?',
      template: '{0} minutes', blanks: [{ answer: 8 }],
      hint: 'To lap him, she must gain one whole lap: 400 m.', solution: ['Gain: 50 m a minute.', '400 ÷ 50 = <b>8 minutes</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Y Đăm leaves home at <b>7:00</b>, walking 60 m each minute. His father leaves home at <b>7:10</b>, cycling 260 m each minute along the same road. At what time does his father catch up?',
      template: '7:{0}', blanks: [{ answer: 13 }],
      hint: 'Head start: 10 minutes of walking.', solution: ['Head start: 60 × 10 = 600 m.', 'Gain: 260 − 60 = 200 m a minute. 600 ÷ 200 = 3 minutes.', '7:10 + 3 minutes = <b>7:13</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In question g, how far from home is Y Đăm when his father catches him?',
      template: '{0} m', blanks: [{ answer: 780 }],
      hint: 'His father cycles for 3 minutes.', solution: ['Father: 260 × 3 = <b>780 m</b>', 'Check: Y Đăm walks for 13 minutes: 60 × 13 = 780 m ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'On a <b>300 m</b> track, Mỷ runs 160 m and Y Đăm 100 m each minute, starting together in the same direction. How many times does Mỷ pass Y Đăm in the first <b>20 minutes</b>?',
      template: '{0} times', blanks: [{ answer: 4 }],
      hint: 'She passes him every time she gains another 300 m.', solution: ['Gain: 60 m a minute, so she gains 300 m every 5 minutes.', 'In 20 minutes: 20 ÷ 5 = <b>4 times</b>'] },
  ],
  adult: '<b>Programme link:</b> Enrichment: as with meeting problems, speed and "one object catching up with another" (chuyển động cùng chiều, đuổi kịp) are taught in the GDPT 2018 <b>Grade 5</b> programme; this uses only Grade 3 multiplication and division with "metres each minute".<br><b>Common mistakes:</b> adding the speeds instead of taking away; forgetting to turn a head start in minutes into metres; counting the start as a pass on a track.<br><b>Tip:</b> compare with meeting problems: towards each other, add; same direction, take away.',
};

// ---------- t16 · Overlapping lengths ----------
const t16 = {
  id: 'p3t16',
  title: 'Overlapping Lengths',
  intro: 'When strips, ropes or sticks are joined with an <b>overlap</b>, the total length is less than all the pieces added up. In a straight line, the number of overlaps is <b>one less</b> than the number of pieces.',
  skills: ['Overlaps = pieces − 1', 'Total = all pieces − all overlaps', 'Rings are different'],
  img: { src: 'img/p3/t16-banner.webp', alt: 'Pupils on a classroom floor gluing coloured paper strips end to end into a long banner, while their teacher measures it with a long ruler' },
  explore: {
    setup: 'For the class banner, Y Đăm glues <b>6</b> paper strips in a line. Each strip is <b>50 cm</b> long, and each join overlaps by <b>5 cm</b>. How long is the banner?',
    art: () => strips([50, 50, 50, 50, 50, 50], 5, { unit: 1.4, text: '6 strips of 50 cm, overlapping 5 cm at each join', label: 'Six 50 cm strips in a line, each overlapping the next by 5 cm' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '6 × 50 = 300 cm. Is the banner 300 cm long?' },
      { who: 'leo', mood: 'teach', text: 'Not quite! At every join, 5 cm is <b>counted twice</b>. How many joins are there?' },
      { who: 'aisyah', mood: 'think', text: '6 strips… 6 joins?' },
      { who: 'leo', mood: 'teach', text: 'Count the gaps between them: strips 1–2, 2–3, 3–4, 4–5, 5–6. That\'s <b>5 joins</b>: one less than the strips.' },
      { who: 'arjun', mood: 'happy', text: 'So the banner is 300 − 5 × 5 = <b>275 cm</b>.' },
      { who: 'chloe', mood: 'think', text: 'And if the strips made a ring?' },
      { who: 'leo', mood: 'teach', text: 'In a ring, the last strip joins back to the first, so there are as many joins as strips.' },
    ],
  },
  keys: [
    { title: 'Count the joins', text: 'Pieces in a line: joins = pieces − 1.' },
    { title: 'Total length', text: 'Total = (all pieces added) − (all overlaps added).' },
    { title: 'Find the overlap', text: 'All the overlaps = (all pieces added) − total length.' },
    { title: 'Rings', text: 'Pieces joined in a ring: joins = pieces.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'For a game of tug-of-war (<i>kéo co</i>), <b>5</b> ropes are tied together to make one long rope. How many knots are there?',
      art: strips([30, 30, 30, 30, 30], 4, { unit: 2.6, label: 'Five ropes joined in a line' }),
      template: '{0} knots', blanks: [{ answer: 4 }],
      hint: 'Count the joins between ropes.', solution: ['Knots = ropes − 1 = <b>4</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Two sticks, each <b>100 cm</b> long, are tied together with an overlap of <b>20 cm</b>. How long is the joined stick?',
      art: strips([100, 100], 20, { unit: 1.8, text: 'overlap 20 cm', label: 'Two 100 cm sticks overlapping by 20 cm' }),
      template: '{0} cm', blanks: [{ answer: 180 }],
      hint: '100 + 100 − 20', solution: ['200 − 20 = <b>180 cm</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>4</b> strips of dó paper from Bắc Ninh, each <b>30 cm</b> long, are taped in a line with <b>3 cm</b> overlaps. How long is the line?',
      template: '{0} cm', blanks: [{ answer: 111 }],
      hint: 'How many overlaps?', solution: ['Strips: 4 × 30 = 120 cm. Overlaps: 3 × 3 = 9 cm.', '120 − 9 = <b>111 cm</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A <b>40 cm</b> strip and a <b>45 cm</b> strip overlap to make a length of <b>70 cm</b>. How long is the overlap?',
      template: '{0} cm', blanks: [{ answer: 15 }],
      hint: '40 + 45 is more than 70. By how much?', solution: ['85 − 70 = <b>15 cm</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>10</b> paper strips, each <b>20 cm</b> long, are glued in a line. Each join overlaps by <b>2 cm</b>. How long is the line?',
      template: '{0} cm', blanks: [{ answer: 182 }],
      hint: 'Joins = 10 − 1.', solution: ['Strips: 200 cm. Overlaps: 9 × 2 = 18 cm.', '200 − 18 = <b>182 cm</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>6</b> strips, each <b>30 cm</b> long, make a line <b>150 cm</b> long. All the overlaps are the same. How long is each overlap?',
      template: '{0} cm', blanks: [{ answer: 6 }],
      hint: 'All the overlaps together = 180 − 150. How many overlaps are there?', solution: ['All overlaps: 6 × 30 − 150 = 30 cm.', 'There are 5 overlaps: 30 ÷ 5 = <b>6 cm</b> each.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mỷ joins strips, each <b>25 cm</b> long, with <b>5 cm</b> overlaps. Her line is exactly <b>185 cm</b> long. How many strips did she use?',
      template: '{0} strips', blanks: [{ answer: 9 }],
      hint: 'The first strip gives 25 cm. Each strip after that adds 25 − 5 = 20 cm.', solution: ['After the first strip: 185 − 25 = 160 cm more.', 'Each extra strip adds 20 cm: 160 ÷ 20 = 8 more strips.', '1 + 8 = <b>9 strips</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'To make the rim of a flat basket (<i>cái mẹt</i>), <b>8</b> bamboo strips, each <b>20 cm</b> long, are joined into a <b>ring</b> with <b>2 cm</b> overlaps. How long is the ring all the way round?',
      template: '{0} cm', blanks: [{ answer: 144 }],
      hint: 'In a ring, how many joins are there?', solution: ['A ring of 8 strips has 8 joins.', '8 × 20 − 8 × 2 = 160 − 16 = <b>144 cm</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Three bamboo poles, <b>60 cm</b>, <b>50 cm</b> and <b>40 cm</b> long, are tied in a line to make a fishing rod of <b>130 cm</b>. Both overlaps are the same. How long is each overlap?',
      template: '{0} cm', blanks: [{ answer: 10 }],
      hint: 'All the overlaps: 150 − 130.', solution: ['All overlaps: 60 + 50 + 40 − 130 = 20 cm.', 'Two overlaps: 20 ÷ 2 = <b>10 cm</b> each.'] },
  ],
  adult: '<b>Programme link:</b> builds on the GDPT 2018 <b>Grade 2 to Grade 3</b> measurement content (adding and subtracting lengths in cm and m); overlap counting is an enrichment extension. Counting joins (pieces − 1 in a line, pieces in a ring) is the same idea as the "gaps and intervals" problems in Unit 7 (bài toán trồng cây).<br><b>Common mistakes:</b> using as many overlaps as pieces in a straight line; forgetting the overlap altogether.<br><b>Tip:</b> try it with real paper strips and a ruler.',
};

// ---------- L3 · Maths in Life: the counting-off game ----------
const L3 = {
  id: 'p3L3',
  title: 'The Counting-Off Game',
  intro: 'Children sit in a ring and count off "1, 2, 1, 2, …" round and round. Whoever says <b>2</b> leaves the ring. The last one left wins. Where should you sit to win? Try small rings first and look for a pattern.',
  skills: ['Try small cases', 'Spot the pattern', 'Use the pattern for a big ring'],
  img: { src: 'img/p3/l3-banner.webp', alt: 'Children sitting in a ring on a play mat at a birthday party in an apartment, with balloons and a cake, as some children get up and leave the ring laughing' },
  explore: {
    setup: 'At Mỷ\'s birthday party, <b>10</b> children sit in a ring with name cards <b>1 to 10</b>. Starting from child 1, they count "1, 2, 1, 2, …" round and round. Everyone who says "2" leaves. Which card wins?',
    art: () => ring(10, { out: [2, 4, 6, 8, 10, 3, 7, 1, 9], win: 5, label: '10 children in a ring numbered 1 to 10. Children 1, 2, 3, 4, 6, 7, 8, 9 and 10 are crossed out and child 5 is the winner' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Round 1: 2, 4, 6, 8, 10 leave. Then 1 says "1", 3 says "2" and leaves…' },
      { who: 'leo', mood: 'teach', text: 'Keep going: 3, 7, 1, 9 leave in turn. <b>5</b> wins! But what about 40 children? Let\'s try small rings first.' },
      { who: 'weiming', text: '1 child: 1 wins. 2: 1. 3: 3. 4: 1. 5: 3. 6: 5. 7: 7. 8: 1!' },
      { who: 'aisyah', mood: 'think', text: 'Whenever the ring has 1, 2, 4 or 8 children, number <b>1</b> wins. After that, the winner goes up by 2 each time.' },
      { who: 'leo', mood: 'teach', text: 'So find the biggest of 1, 2, 4, 8, 16, 32, … that fits. For 10: 10 = 8 + 2, so the winner is 1 + 2 × 2 = <b>5</b> ✓' },
      { who: 'chloe', mood: 'happy', text: 'For 40 children: 40 = 32 + 8, so sit at 1 + 2 × 8 = <b>17</b>!' },
    ],
  },
  keys: [
    { title: 'Start small', text: 'Work out the winner for 1, 2, 3, 4, … children.' },
    { title: 'Doubling numbers', text: 'With 1, 2, 4, 8, 16, 32, … children, child 1 wins.' },
    { title: 'Count the extra', text: 'Children = doubling number + extra. Winner = 1 + 2 × extra.' },
    { title: 'Check', text: 'Act it out with a small ring to check the rule.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>5</b> children play the counting-off game ("2" leaves). Which number wins?',
      art: ring(5),
      template: '{0}', blanks: [{ answer: 3 }],
      hint: 'Act it out: 2 leaves, then 4, then …', solution: ['2 and 4 leave. Then 5 says "1", 1 says "2" and leaves. 3 says "1", 5 says "2" and leaves.', 'Winner: <b>3</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: '<b>6</b> children play. Which number wins?',
      art: ring(6),
      template: '{0}', blanks: [{ answer: 5 }],
      hint: '6 = 4 + 2', solution: ['6 = 4 + 2, so the winner is 1 + 2 × 2 = <b>5</b>', 'Act it out: 2, 4, 6, 3, 1 leave.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>8</b> children play. Which number wins?',
      template: '{0}', blanks: [{ answer: 1 }],
      hint: '8 is a doubling number.', solution: ['8 = 8 + 0. Winner: 1 + 2 × 0 = <b>1</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>12</b> children play. Which number wins?',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: '12 = 8 + 4', solution: ['Winner: 1 + 2 × 4 = <b>9</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>16</b> children play. Which number wins?',
      template: '{0}', blanks: [{ answer: 1 }],
      hint: 'Is 16 a doubling number?', solution: ['16 = 16 + 0. Winner: <b>1</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>25</b> children play. Which number wins?',
      template: '{0}', blanks: [{ answer: 19 }],
      hint: 'The biggest doubling number up to 25 is 16.', solution: ['25 = 16 + 9', 'Winner: 1 + 2 × 9 = <b>19</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>50</b> pupils play in the school hall. Which number wins?',
      template: '{0}', blanks: [{ answer: 37 }],
      hint: '50 = 32 + ?', solution: ['50 = 32 + 18', 'Winner: 1 + 2 × 18 = <b>37</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In a counting-off game, the winner was number <b>11</b>. Fewer than 16 children played. How many children played?',
      template: '{0}', blanks: [{ answer: 13 }],
      hint: 'Winner = 1 + 2 × extra, so extra = 5.', solution: ['11 = 1 + 2 × 5, so the extra is 5.', 'Under 16, the doubling number is 8: 8 + 5 = <b>13</b> children.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A new rule: <b>6</b> children count "1, 2, 3, 1, 2, 3, …" and whoever says <b>3</b> leaves. Which number wins?',
      art: ring(6),
      template: '{0}', blanks: [{ answer: 1 }],
      hint: 'The doubling rule doesn\'t work here. Act it out carefully.', solution: ['3 and 6 leave first. Then 1, 2 count "1, 2" and 4 says "3": 4 leaves.', 'Then 5, 1 count "1, 2" and 2 says "3": 2 leaves. Then 5 says "1", 1 says "2" and 5 says "3": 5 leaves.', 'Winner: <b>1</b>'] },
  ],
  adult: '<b>Programme link:</b> Enrichment: not in the GDPT 2018 content. It practises the problem-solving strategies "solve a simpler problem" and "look for a pattern" (tìm quy luật), which the programme encourages in every grade.<br><b>Where the idea comes from:</b> this is the "Josephus problem", named after the first-century historian Flavius Josephus, who described a version of it. Computer scientists still use it as a classic puzzle about circles and counting.<br><b>Common mistakes:</b> restarting the count at 1 after each person leaves; forgetting that the counting carries on round the ring.<br><b>Tip:</b> play it with family members or soft toys, then test the rule.',
};

export default { p3t14: t14, p3t15: t15, p3t16: t16, p3L3: L3 };
