// P6 Unit 5 · Maths Modelling — original content, Vietnamese context.
// Topics: clock hands as a chase on a circle; three kinds of work problem; Maths Story: the golden rectangle.
import { svg, T, INK } from './draw.js';

const rad = d => (d - 90) * Math.PI / 180;
// clock face at h:m; shade: draw the angle between the hands
function clock(h, m, { shade = false, label = '', size = 200, note = '' } = {}) {
  const c = 100, R = 84;
  let g = `<circle cx="${c}" cy="${c}" r="${R + 8}" fill="#e8f7ef" stroke="#2f8f5b" stroke-width="7"/><circle cx="${c}" cy="${c}" r="${R}" fill="#fff" stroke="${INK}" stroke-width="1.5"/>`;
  for (let i = 0; i < 60; i++) {
    const a = rad(i * 6), big = i % 5 === 0, r1 = big ? R - 10 : R - 5;
    g += `<line x1="${(c + r1 * Math.cos(a)).toFixed(1)}" y1="${(c + r1 * Math.sin(a)).toFixed(1)}" x2="${(c + R * Math.cos(a)).toFixed(1)}" y2="${(c + R * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="${big ? 2.5 : 1}"/>`;
  }
  for (let n = 1; n <= 12; n++) { const a = rad(n * 30); g += T(c + (R - 22) * Math.cos(a), c + (R - 22) * Math.sin(a) + 5, String(n), { size: 14 }); }
  const ha = (h % 12) * 30 + m * 0.5, ma = m * 6;
  if (shade) {
    let a1 = ha, a2 = ma; if (((a2 - a1) % 360 + 360) % 360 > 180) [a1, a2] = [a2, a1];
    const sweep = ((a2 - a1) % 360 + 360) % 360, r = 34;
    g += `<path d="M${c} ${c} L${(c + r * Math.cos(rad(a1))).toFixed(1)} ${(c + r * Math.sin(rad(a1))).toFixed(1)} A${r} ${r} 0 0 1 ${(c + r * Math.cos(rad(a2))).toFixed(1)} ${(c + r * Math.sin(rad(a2))).toFixed(1)} Z" fill="#ffc94a" opacity=".75"/>`;
    if (note) { const mid = rad(a1 + sweep / 2); g += T(c + 50 * Math.cos(mid), c + 50 * Math.sin(mid) + 5, note, { size: 13, fill: '#b06d00' }); }
  }
  g += `<line x1="${c}" y1="${c}" x2="${(c + 46 * Math.cos(rad(ha))).toFixed(1)}" y2="${(c + 46 * Math.sin(rad(ha))).toFixed(1)}" stroke="#ff6b5b" stroke-width="6" stroke-linecap="round"/>`;
  g += `<line x1="${c}" y1="${c}" x2="${(c + 70 * Math.cos(rad(ma))).toFixed(1)}" y2="${(c + 70 * Math.sin(rad(ma))).toFixed(1)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="${c}" cy="${c}" r="5" fill="${INK}"/>`;
  const mm = Math.floor(m), alt = label || `A clock showing about ${h}:${String(mm).padStart(2, '0')}; the short red hour hand and the long minute hand${shade ? ', with the angle between them shaded' : ''}`;
  return svg('0 0 200 200', g, alt, `style="max-width:${size}px"`);
}
// one bar = the whole job; segs: [{f: fraction width 0..1, label, sub, color}]
function workBar(segs, { top = 'whole job = 1', label = '', w = 380 } = {}) {
  const x0 = 10, y = 34, hgt = 34;
  let g = `<path d="M${x0} 24 V16 H${x0 + w} V24" fill="none" stroke="#4a5670" stroke-width="2"/>` + T(x0 + w / 2, 12, top, { size: 13, fill: '#4a5670' });
  let x = x0;
  segs.forEach(s => {
    const sw = s.f * w;
    g += `<rect x="${x.toFixed(1)}" y="${y}" width="${sw.toFixed(1)}" height="${hgt}" fill="${s.color || '#cdeffd'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (s.label) g += T(x + sw / 2, y + hgt / 2 + 5, s.label, { size: 13 });
    if (s.sub) g += T(x + sw / 2, y + hgt + 20, s.sub, { size: 12, fill: '#4a5670', weight: 700 });
    x += sw;
  });
  const alt = label || `A bar for the whole job split into parts: ${segs.map(s => (s.label || '') + (s.sub ? ' (' + s.sub + ')' : '')).join(', ')}`;
  return svg(`0 0 ${w + 20} ${segs.some(s => s.sub) ? 100 : 80}`, g, alt, `style="max-width:${w + 20}px"`);
}
// squares spiralling into a golden (Fibonacci) rectangle
function fibTiles(n = 6, { s = 24, label = '' } = {}) {
  const F = [1, 1]; while (F.length < n) F.push(F[F.length - 1] + F[F.length - 2]);
  const cols = ['#ffd3cc', '#cdeffd', '#fff4d1', '#d8f5e1', '#e5dcff', '#ffe0b3', '#c9f0ec', '#ffd6e5'];
  // place squares: rectangle grows right, down, left, up …
  let rx = 0, ry = 0, rw = 1, rh = 1; const sq = [{ x: 0, y: 0, a: 1 }];
  for (let i = 1; i < n; i++) {
    const a = F[i], d = i % 4;
    let q;
    if (d === 1) { q = { x: rx + rw, y: ry, a }; rw += a; }
    else if (d === 2) { q = { x: rx, y: ry + rh, a }; rh += a; }
    else if (d === 3) { q = { x: rx - a, y: ry, a }; rx -= a; rw += a; }
    else { q = { x: rx, y: ry - a, a }; ry -= a; rh += a; }
    sq.push(q);
  }
  let g = '';
  sq.forEach((q, i) => {
    const x = (q.x - rx) * s + 4, y = (q.y - ry) * s + 4;
    g += `<rect x="${x}" y="${y}" width="${q.a * s}" height="${q.a * s}" fill="${cols[i % cols.length]}" stroke="${INK}" stroke-width="2"/>`;
    if (q.a * s >= 22) g += T(x + q.a * s / 2, y + q.a * s / 2 + 5, String(q.a), { size: Math.min(18, 8 + q.a * s / 10) });
  });
  const W = rw * s + 8, H = rh * s + 8;
  return svg(`0 0 ${W} ${H}`, g, label || `Squares of sides ${F.slice(0, n).join(', ')} fitted together to make a ${Math.min(rw, rh)} by ${Math.max(rw, rh)} rectangle`, `style="max-width:${Math.min(W, 360)}px"`);
}

// ---------- t15 · Clock hands ----------
const t15 = {
  id: 'p6t15',
  title: 'Clock Hands on the Move',
  intro: 'The two hands of a clock are like two runners on a round track. The minute hand is faster, so it keeps <b>catching up</b> with the hour hand. Use speed, distance and time to find exactly when the hands meet, form a right angle or make a straight line.',
  skills: ['Speeds of the hands', 'Catching up', 'Overlap, right angle, straight line'],
  img: { src: 'img/p6/t15-banner.webp', alt: 'Pupils doing football drills with cones and balls on the school field while their coach blows a whistle' },
  art: () => clock(10, 10, { shade: true, label: 'A school clock at 10:10, with the angle between the hour hand and the minute hand shaded' }),
  explore: {
    setup: 'Y Đăm\'s football training starts at <b>3 o\'clock</b>. Mr Long, the coach, says, "We stop for a drink when the two hands of the clock <b>first overlap</b>." At exactly what time is the drink break?',
    img: { src: 'img/p6/t15-explore.webp', alt: 'Y Đăm and his football coach, Mr Long, look up at the clock in the sports pavilion; the hour hand points to 3 and the minute hand points straight up.' },
    art: () => clock(3, 0, { shade: true, note: '90°' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'At 3 o\'clock the hands are 90° apart. The minute hand has to catch up 90°. But the hour hand keeps moving too!' },
      { who: 'leo', mood: 'teach', text: 'Find their speeds. The minute hand goes round (360°) in 60 min: <b>6° per minute</b>. The hour hand moves 30° (one number) in 60 min: <b>0.5° per minute</b>.' },
      { who: 'aisyah', text: 'So every minute, the minute hand gains 6 − 0.5 = <b>5.5°</b> on the hour hand. That\'s like the difference in speed in a chase.' },
      { who: 'leo', mood: 'think', text: 'Time to catch up = distance to gain ÷ speed difference = 90 ÷ 5.5. Dividing by 5.5 (that is, 11/2) is the same as multiplying by 2/11: 90 × 2/11 = 180/11 = <b>16 4/11 minutes</b>.',
        art: () => clock(3, 180 / 11, { label: 'A clock at about 3:16, with the minute hand lying exactly on top of the hour hand' }) },
      { who: 'chloe', mood: 'happy', text: 'So the drink break is at <b>3:16 4/11</b>, about 16 minutes and 22 seconds past 3!' },
      { who: 'weiming', mood: 'think', text: 'When are the hands in a <b>straight line</b> after that? The minute hand must gain another 180°: 180 × 2/11 = 32 8/11 minutes later.' },
    ],
  },
  keys: [
    { title: 'Speeds of the hands', text: 'Minute hand: 6° per minute. Hour hand: 0.5° per minute. The minute hand gains <b>5.5°</b> every minute.' },
    { title: 'Where is the hour hand?', text: 'At h o\'clock the hour hand is at 30 × h degrees (from 12). After m more minutes it has moved another 0.5 × m degrees.' },
    { title: 'Catch-up time', text: 'Time = angle to gain ÷ 5.5 = angle to gain × 2/11 minutes.' },
    { title: 'What to gain', text: 'Overlap: gain the gap. Right angle: gain the gap + 90°. Straight line: gain the gap + 180°. (If the minute hand is ahead already, think carefully about which angle it needs.)' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many degrees does each hand turn?',
      template: 'Minute hand in 15 minutes: {0}°<br>Hour hand in 40 minutes: {1}°', blanks: [{ answer: 90, label: 'minute hand degrees' }, { answer: 20, label: 'hour hand degrees' }],
      hint: 'Minute hand: 6° per minute. Hour hand: 0.5° per minute.',
      solution: ['Minute hand: 15 × 6 = <b>90°</b>', 'Hour hand: 40 × 0.5 = <b>20°</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the smaller angle between the two hands at exactly <b>4 o\'clock</b>?',
      art: clock(4, 0, { shade: true }),
      template: '{0}°', blanks: [{ answer: 120 }],
      hint: 'The numbers on a clock are 30° apart.',
      solution: ['From 12 to 4 is 4 spaces of 30°: 4 × 30 = <b>120°</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'What is the angle between the two hands at <b>3:30</b>? (Careful: the hour hand is not on the 3!)',
      art: clock(3, 30, { shade: true }),
      template: '{0}°', blanks: [{ answer: 75 }],
      hint: 'Minute hand: 30 × 6 = 180°. Hour hand: 3 × 30 + 30 × 0.5.',
      solution: ['Minute hand: 30 × 6 = 180°', 'Hour hand: 3 × 30 + 30 × 0.5 = 90 + 15 = 105°', 'Angle: 180 − 105 = <b>75°</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Auntie Hằng opens her phở shop at 6 a.m. At what time <b>after 6 o\'clock</b> do the clock hands first overlap?',
      template: '6 : {m:0,1,2}', blanks: [{ answer: 32, label: 'whole minutes' }, { answer: 8, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'At 6 o\'clock the hands are 180° apart. Gain 180° at 5.5° per minute.',
      solution: ['Angle to gain: 180°', '180 ÷ 5.5 = 180 × 2/11 = 360/11 = 32 8/11 minutes', 'The hands overlap at <b>6:32 8/11</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'At what time <b>after 2 o\'clock</b> are the hands first at a <b>right angle</b>?',
      template: '2 : {m:0,1,2}', blanks: [{ answer: 27, label: 'whole minutes' }, { answer: 3, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'At 2 o\'clock the minute hand is 60° behind. It must catch up 60°, then get 90° ahead.',
      solution: ['Angle to gain: 60 + 90 = 150°', '150 × 2/11 = 300/11 = 27 3/11 minutes', 'Time: <b>2:27 3/11</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'At what time <b>after 7 o\'clock</b> do the hands first make a <b>straight line</b> (180°)?',
      template: '7 : {m:0,1,2}', blanks: [{ answer: 5, label: 'whole minutes' }, { answer: 5, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'At 7 o\'clock the hour hand is 210° ahead of the minute hand. For a straight line, it should be only 180° ahead.',
      solution: ['At 7:00 the hour hand is 7 × 30 = 210° ahead.', 'The minute hand gains 210 − 180 = 30°.', '30 × 2/11 = 60/11 = 5 5/11 minutes', 'Time: <b>7:05 5/11</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'The hands overlap at 12 o\'clock. How many minutes later do they <b>next</b> overlap?',
      template: '{m:0,1,2} minutes', blanks: [{ answer: 65, label: 'whole minutes' }, { answer: 5, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'To overlap again, the minute hand must lap the hour hand: gain a full 360°.',
      solution: ['360 × 2/11 = 720/11 = <b>65 5/11 minutes</b>', 'So the next overlap is a little after 1:05, not at 1:05 exactly.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ starts her khèn (H\'Mông pan-pipe) practice between 3 and 4 o\'clock, when the clock hands <b>overlap</b>. She stops, also before 4 o\'clock, when the hands are in a <b>straight line</b>. How long does she practise?',
      template: '{m:0,1,2} minutes', blanks: [{ answer: 32, label: 'whole minutes' }, { answer: 8, label: 'numerator' }, { answer: 11, label: 'denominator' }],
      hint: 'You don\'t need either clock time! From overlapping to a straight line, the minute hand gains exactly 180°.',
      solution: ['From overlap to straight line the minute hand gains 180°.', '180 × 2/11 = 360/11 = <b>32 8/11 minutes</b>', '(Check: overlap at 3:16 4/11, straight line at 3:49 1/11.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In <b>12 hours</b>, from 12 noon to 12 midnight, how many times are the hands at a <b>right angle</b>?',
      template: '{0} times', blanks: [{ answer: 22 }],
      hint: 'In 12 hours, how many times does the minute hand lap the hour hand? In each lap, how many times are they at 90°?',
      solution: ['In 12 hours the minute hand turns 12 rounds and the hour hand 1 round, so the minute hand laps it 12 − 1 = 11 times.', 'In each lap the angle between them passes 90° twice (once on the way out, once on the way back).', '11 × 2 = <b>22</b> times. (Not 24: you might expect 2 in every hour, but at exactly 3:00 and 9:00 one right angle is shared by two hours.)'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Enrichment: clock-hand angle problems are not in the programme, but they are a classic of Vietnamese enrichment books and olympiad practice. They combine angles in degrees (Grade 4, revisited in Grade 6) with time and speed (speed, distance and time, including catching up, is Grade 5): the hands are two "runners" on a circular track, and the catch-up rule time = distance gap ÷ speed difference applies exactly as in the Grade 5 "đuổi kịp" (catching-up) problems.<br><b>Common mistakes:</b> forgetting that the hour hand moves between the numbers (3:30 is not 90°); dividing by 6 instead of 5.5; writing 16.36 minutes instead of the exact 16 4/11.<br><b>Tip:</b> 5.5 = 11/2, so "÷ 5.5" is "× 2/11". Answers with elevenths are a good sign!',
};

// ---------- t16 · Work done separately, think together ----------
const t16 = {
  id: 'p6t16',
  title: 'Work Done Separately, Think Together',
  intro: 'In a work problem, call the whole job <b>1</b>. A team that takes 10 days does 1/10 of the job each day. When two teams take turns, a clever trick is to <b>pretend part of it was done together</b>, because you know how fast they are together.',
  skills: ['Whole job = 1', 'Rate = 1 ÷ time', 'Turn "one after the other" into "together"'],
  art: () => workBar(Array.from({ length: 12 }, (_, i) => ({ f: 1 / 12, label: String(i + 1), color: i % 2 ? '#cdeffd' : '#ffd3cc' })), { top: 'whole mural = 1: together, 1/12 of it a day for 12 days', label: 'A bar for the whole mural split into 12 equal parts: working together, the two teams paint 1/12 of it each day' }),
  explore: {
    setup: 'For a neighbourhood clean-up and decoration day, two teams of volunteers paint a big mural on the ground floor of their apartment block. <b>Working together</b>, they would finish in <b>12 days</b>. Instead, Team Blue paints alone for <b>8 days</b>, then Team Red takes over and finishes alone in <b>18 days</b>. How long would Team Red take on its own?',
    img: { src: 'img/p6/t16-explore.webp', alt: 'Volunteers in blue T-shirts have finished painting the left half of a river-and-otters mural on the ground floor of an apartment block, while volunteers in red T-shirts are still painting the lotus flowers on the right half.' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'We don\'t know either team\'s speed on its own. Where do we start?' },
      { who: 'leo', mood: 'teach', text: 'Call the whole mural <b>1</b>. Together they do 1/12 of it each day. Now split Red\'s 18 days into 8 + 10, and imagine Blue\'s 8 days and Red\'s first 8 days happened <b>at the same time</b>.',
        art: () => workBar([{ f: 8 / 20, label: 'Blue 8 days', color: '#cdeffd' }, { f: 12 / 20, label: 'Red 18 days', color: '#ffd3cc' }], { label: 'A bar for the whole mural: Blue\'s 8 days followed by Red\'s 18 days' }) },
      { who: 'aisyah', text: '8 days of Blue + 8 days of Red = 8 days together = 8 × 1/12 = <b>2/3</b> of the mural.',
        art: () => workBar([{ f: 2 / 3, label: 'together 8 days', sub: '8 × 1/12 = 2/3', color: '#d8f5e1' }, { f: 1 / 3, label: 'Red 10 days', sub: '1 − 2/3 = 1/3', color: '#ffd3cc' }], { label: 'The same bar redrawn: 8 days together make two thirds; Red alone for 10 more days makes the last third' }) },
      { who: 'leo', mood: 'think', text: 'That leaves 1 − 2/3 = <b>1/3</b>, done by Red alone in the other 18 − 8 = 10 days. So Red does 1/3 ÷ 10 = 1/30 of the mural a day.' },
      { who: 'chloe', mood: 'happy', text: 'Team Red alone would take <b>30 days</b>. And Blue does 1/12 − 1/30 = 1/20 a day, so Blue alone would take 20 days.' },
      { who: 'arjun', text: 'Check: Blue 8 days = 8/20 = 2/5. Red 18 days = 18/30 = 3/5. 2/5 + 3/5 = 1 ✓' },
    ],
  },
  keys: [
    { title: 'Whole job = 1', text: 'If a job takes 10 days, the rate is 1/10 of the job per day. If the rate is 1/10 per day, the time is 1 ÷ 1/10 = 10 days.' },
    { title: 'Rates add', text: 'Working together, add the rates: 1/12 + 1/6 = 3/12 = 1/4, so together they take 4 days.' },
    { title: 'Think together', text: 'When A works a days and then B works b days (b more than a), think of it as a days <b>together</b> plus (b − a) days of B alone.' },
    { title: 'Check at the end', text: 'Put your rates back into the story. The parts of the job must add up to exactly 1.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Tap A fills a fish tank in <b>6 hours</b>. Tap B fills it in <b>3 hours</b>. With both taps on, how long does it take?',
      template: '{0} hours', blanks: [{ answer: 2 }],
      hint: 'Each hour: A fills 1/6 and B fills 1/3 of the tank.',
      solution: ['Together per hour: 1/6 + 1/3 = 1/6 + 2/6 = 3/6 = 1/2', 'Time: 1 ÷ 1/2 = <b>2 hours</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mr Tuấn can tile a kitchen in <b>10 days</b>, and Mr Lò Văn Pọm in <b>15 days</b>. How long do they take working together?',
      template: '{0} days', blanks: [{ answer: 6 }],
      hint: 'Add the rates 1/10 and 1/15.',
      solution: ['1/10 + 1/15 = 3/30 + 2/30 = 5/30 = 1/6 per day', 'Together: <b>6 days</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Two printers together print the school magazine in <b>4 hours</b>. The older printer alone takes <b>12 hours</b>. How long does the newer printer take alone?',
      template: '{0} hours', blanks: [{ answer: 6 }],
      hint: 'Together rate minus the older printer\'s rate.',
      solution: ['1/4 − 1/12 = 3/12 − 1/12 = 2/12 = 1/6 per hour', 'Newer printer alone: <b>6 hours</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Team X and Team Y together repaint an apartment block in <b>24 days</b>. Instead, Team X works alone for <b>16 days</b>, then Team Y finishes alone in <b>36 days</b>. How long would Team X take on its own?',
      art: workBar([{ f: 0.4, label: 'X 16 days', color: '#cdeffd' }, { f: 0.6, label: 'Y 36 days', color: '#ffd3cc' }]),
      template: '{0} days', blanks: [{ answer: 40 }],
      hint: 'Think of 16 days together, then Y alone for 36 − 16 = 20 days. Find Y\'s rate first.',
      solution: ['16 days together: 16 × 1/24 = 2/3', 'Y alone for 20 days does 1/3, so Y\'s rate is 1/3 ÷ 20 = 1/60', 'X\'s rate: 1/24 − 1/60 = 5/120 − 2/120 = 3/120 = 1/40', 'Team X alone: <b>40 days</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A and B together finish a job in <b>20 days</b>. A works alone for <b>10 days</b>, and then B works alone for <b>40 days</b> to finish it. How long would each take alone?',
      template: 'A alone: {0} days &nbsp;&nbsp; B alone: {1} days', blanks: [{ answer: 30, label: 'A alone days' }, { answer: 60, label: 'B alone days' }],
      hint: '10 days together, then B alone for 30 days.',
      solution: ['10 days together: 10 × 1/20 = 1/2', 'B alone for 30 days does 1/2, so B\'s rate = 1/60 → B alone <b>60 days</b>', 'A\'s rate = 1/20 − 1/60 = 2/60 = 1/30 → A alone <b>30 days</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A tap fills a pond in <b>20 minutes</b>. A drain empties the full pond in <b>30 minutes</b>. If the tap and the drain are both open, how long does it take to fill the empty pond?',
      template: '{0} minutes', blanks: [{ answer: 60 }],
      hint: 'The drain works <b>against</b> the tap, so subtract its rate.',
      solution: ['Each minute: 1/20 − 1/30 = 3/60 − 2/60 = 1/60', 'Time: <b>60 minutes</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Cầm Thị Ánh can sew a set of Thái xòe dance costumes for the Teachers\' Day show (20 November) in <b>12 days</b>, and her aunt in <b>18 days</b>. How long would they take together?',
      template: '{m:0,1,2} days', blanks: [{ answer: 7, label: 'whole days' }, { answer: 1, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: '1/12 + 1/18. Then turn the rate upside down.',
      solution: ['1/12 + 1/18 = 3/36 + 2/36 = 5/36 per day', 'Time: 1 ÷ 5/36 = 36/5 = <b>7 1/5 days</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A and B together can do a job in <b>15 days</b>. A works alone for <b>6 days</b>, then B works alone for <b>10 days</b>, and now <b>half</b> the job is done. How long would A take on his own?',
      template: '{0} days', blanks: [{ answer: 24 }],
      hint: 'Think of 6 days together, then B alone for 4 days. The total is 1/2, not 1.',
      solution: ['6 days together: 6 × 1/15 = 2/5', 'B alone for 4 days: 1/2 − 2/5 = 1/10, so B\'s rate = 1/40', 'A\'s rate: 1/15 − 1/40 = 8/120 − 3/120 = 5/120 = 1/24', 'A alone: <b>24 days</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Three cleaning crews clean a food court in Đà Nẵng. Crews A and B together take <b>10 hours</b>; B and C together take <b>12 hours</b>; A and C together take <b>15 hours</b>.',
      template: 'All three together: {0} hours &nbsp;&nbsp; A alone: {1} hours', blanks: [{ answer: 8, label: 'all three hours' }, { answer: 24, label: 'A alone hours' }],
      hint: 'Add all three pair-rates. Every crew is counted twice!',
      solution: ['1/10 + 1/12 + 1/15 = 6/60 + 5/60 + 4/60 = 15/60 = 1/4', 'That is A + B + C counted twice, so all three: 1/8 per hour → <b>8 hours</b>', 'A alone: 1/8 − (B + C) = 1/8 − 1/12 = 3/24 − 2/24 = 1/24 → <b>24 hours</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Enrichment: work-rate problems (bài toán làm chung một công việc) are not in the programme, but they are very common in Vietnamese enrichment books and use only fraction skills from Grades 4–5, revised in Grade 6 (adding, subtracting and dividing fractions). Calling the whole job "1" is the key modelling step, and the bar diagrams are the bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks).<br><b>Common mistakes:</b> adding the <i>times</i> (10 days + 15 days) instead of the <i>rates</i>; forgetting to turn a rate back into a time at the end (rate 1/6 → 6 days).<br><b>Tip:</b> if the numbers allow, "give the job a size" instead of 1: for 10 days and 15 days, a job of 30 parts makes the rates 3 and 2 parts per day, with no fractions at all.',
};

// ---------- t17 · Work done together, think separately ----------
const t17 = {
  id: 'p6t17',
  title: 'Work Done Together, Think Separately',
  intro: 'Now the opposite trick. When someone joins partway through, split the "together" time back into <b>each person\'s own work</b>. Then add up how many days each person worked in total.',
  skills: ['Count each worker\'s days', 'Together → separately', 'What is left?'],
  img: { src: 'img/p6/t17-banner.webp', alt: 'Pupils in school uniform water vegetables, plant seedlings and paint a long garden fence green in the school eco garden.' },
  explore: {
    setup: 'For the school\'s Green Week, Y Đăm paints a long fence alone for <b>4 days</b>. Then Mỷ joins him, and together they finish in <b>6 more days</b>. Mỷ alone would need <b>12 days</b> for the whole fence. How long would Y Đăm need alone?',
    img: { src: 'img/p6/t17-explore.webp', alt: 'Y Đăm and Mỷ paint a wooden school garden fence green side by side; part of the fence is already green and the rest is bare wood.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'We know my rate (1/12 a day), but the together part mixes us up.' },
      { who: 'leo', mood: 'teach', text: 'Untangle it. Y Đăm painted on <b>all</b> the days: 4 + 6 = 10 days. Mỷ painted only on the last 6 days.',
        art: () => workBar([{ f: 0.5, label: 'Y Đăm 10 days', color: '#cdeffd' }, { f: 0.5, label: 'Mỷ 6 days', sub: '6 × 1/12 = 1/2', color: '#ffd3cc' }], { label: 'A bar for the whole fence split into Y Đăm\'s 10 days of work and Mỷ\'s 6 days of work, which is one half' }) },
      { who: 'aisyah', text: 'Mỷ\'s 6 days: 6 × 1/12 = <b>1/2</b> of the fence. So Y Đăm did the other <b>1/2</b>.' },
      { who: 'leo', mood: 'think', text: 'Y Đăm did 1/2 in 10 days, so his rate is 1/2 ÷ 10 = 1/20 of the fence a day.' },
      { who: 'arjun', mood: 'happy', text: 'I would need <b>20 days</b> on my own. Thanks for helping, Mỷ!' },
    ],
  },
  keys: [
    { title: 'Count each worker\'s days', text: 'Someone who starts first and stays to the end works for the whole time. Someone who joins later or leaves early works for fewer days.' },
    { title: 'Each part on its own', text: 'Work done by a worker = rate × number of days that worker worked. The parts add up to 1 (or to the fraction done).' },
    { title: 'What is left?', text: 'After a first stage, find the fraction left, then divide it by the rate for the next stage to find the time.' },
    { title: 'Mixed numbers are fine', text: 'Answers such as 3 1/3 days are common. Leave them as exact fractions.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A and B together finish a job in <b>6 days</b>. B alone would take <b>10 days</b>. What fraction of the job did <b>A</b> do?',
      template: '{f:0,1} of the job', blanks: [{ answer: 2, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: 'B worked all 6 days at 1/10 a day.',
      solution: ['B did 6 × 1/10 = 3/5', 'A did 1 − 3/5 = <b>2/5</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A can do a job in <b>15 days</b> and B in <b>10 days</b>. They work together for <b>3 days</b>. What fraction of the job is <b>left</b>?',
      template: '{f:0,1}', blanks: [{ answer: 1, label: 'numerator' }, { answer: 2, label: 'denominator' }],
      hint: 'Together each day: 1/15 + 1/10.',
      solution: ['1/15 + 1/10 = 2/30 + 3/30 = 1/6 per day', '3 days: 3 × 1/6 = 1/2', 'Left: 1 − 1/2 = <b>1/2</b>'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'Tap A fills a tank in <b>8 hours</b>, tap B in <b>12 hours</b>. Tap A runs alone for <b>2 hours</b>, then tap B is turned on too. How many <b>more</b> hours until the tank is full?',
      template: '{m:0,1,2} hours', blanks: [{ answer: 3, label: 'whole hours' }, { answer: 3, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: 'First find what is left after 2 hours. Then divide by the rate of both taps.',
      solution: ['A alone for 2 hours: 2/8 = 1/4. Left: 3/4', 'Both taps: 1/8 + 1/12 = 3/24 + 2/24 = 5/24 per hour', '3/4 ÷ 5/24 = 3/4 × 24/5 = 18/5 = <b>3 3/5 hours</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A can finish a job in <b>20 days</b> and B in <b>30 days</b>. They start together, then B leaves, and A finishes the last part alone in <b>5 days</b>. For how many days did they work together?',
      template: '{0} days', blanks: [{ answer: 9 }],
      hint: 'A\'s 5 days alone did 5/20 of the job. The rest was done together.',
      solution: ['A alone: 5 × 1/20 = 1/4', 'Together: 3/4 of the job at 1/20 + 1/30 = 5/60 = 1/12 per day', '3/4 ÷ 1/12 = <b>9 days</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Team A works alone for <b>5 days</b>. Then Team B joins, and together they finish in <b>10 more days</b>. Team B alone would take <b>25 days</b>. How long would Team A take alone?',
      art: workBar([{ f: 0.6, label: 'A 15 days', color: '#cdeffd' }, { f: 0.4, label: 'B 10 days', color: '#ffd3cc' }]),
      template: '{0} days', blanks: [{ answer: 25 }],
      hint: 'A worked 5 + 10 = 15 days in all. B worked 10 days.',
      solution: ['B did 10 × 1/25 = 2/5', 'A did 3/5 in 15 days, so A\'s rate = 3/5 ÷ 15 = 1/25', 'Team A alone: <b>25 days</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mr Hùng can tile a floor in <b>9 hours</b>, and his apprentice in <b>18 hours</b>. They start together, but the apprentice leaves after <b>2 hours</b>. How many hours does Mr Hùng work <b>in total</b>?',
      template: '{0} hours', blanks: [{ answer: 8 }],
      hint: 'Find what is done in the first 2 hours together, then how long Mr Hùng needs for the rest.',
      solution: ['Together for 2 hours: 2 × (1/9 + 1/18) = 2 × 3/18 = 1/3', 'Mr Hùng alone: 2/3 ÷ 1/9 = 6 hours', 'Total: 2 + 6 = <b>8 hours</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A and B work together for <b>4 days</b>; then A finishes alone in <b>6 days</b>. A alone would take <b>15 days</b>. How long would B take alone?',
      template: '{0} days', blanks: [{ answer: 12 }],
      hint: 'A worked 10 days in all. B worked only 4 days.',
      solution: ['A did 10 × 1/15 = 2/3', 'B did 1/3 in 4 days: rate 1/12', 'B alone: <b>12 days</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'In a village near Sa Pa, three uncles can each build a chicken coop alone: Uncle A in <b>10 hours</b>, Uncle B in <b>15 hours</b>, Uncle C in <b>30 hours</b>. A and B start; after <b>2 hours</b>, C joins them. How many <b>more</b> hours do the three need to finish?',
      template: '{m:0,1,2} hours', blanks: [{ answer: 3, label: 'whole hours' }, { answer: 1, label: 'numerator' }, { answer: 3, label: 'denominator' }],
      hint: 'A and B for 2 hours first. Then all three on what is left.',
      solution: ['A + B: 1/10 + 1/15 = 1/6 per hour; 2 hours → 1/3', 'Left: 2/3', 'All three: 1/6 + 1/30 = 5/30 + 1/30 = 1/5 per hour', '2/3 ÷ 1/5 = 10/3 = <b>3 1/3 hours</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A alone could finish a job in <b>15 days</b>. A and B start together, but during the job A takes <b>2 days</b> off and B takes <b>3 days</b> off. The job takes <b>12 days</b> altogether. How long would B take alone?',
      template: '{0} days', blanks: [{ answer: 27 }],
      hint: 'Count how many days each person really worked: A 12 − 2, B 12 − 3.',
      solution: ['A worked 10 days: 10/15 = 2/3', 'B worked 9 days and did 1/3: rate 1/3 ÷ 9 = 1/27', 'B alone: <b>27 days</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Enrichment: work-rate problems are not in the programme; they use multiplication and division of fractions (Grade 4, revised in Grade 6). These "joining" and "leaving" problems are a classic test of careful reading: the key question is always "how many days did <i>this</i> person actually work?"<br><b>Common mistakes:</b> giving the early starter only the "alone" days; mixing up "more days" with "total days"; using the together rate for a stage when only one worker was there.<br><b>Tip:</b> draw a simple timeline, one row for each worker, and shade the days each one worked.',
};

// ---------- t18 · Work with ratios ----------
const t18 = {
  id: 'p6t18',
  title: 'Work Problems with Ratios',
  intro: 'Sometimes we know how much faster one worker is than another: a <b>ratio</b> of their rates. Then we can give each worker a number of <b>units of work per day</b>, and count the whole job in units, often without any fractions.',
  skills: ['Rates as units', 'Total units of work', 'Time ratio is the rate ratio turned round'],
  img: { src: 'img/p6/t18-banner.webp', alt: 'A family bakery busy before the Mid-Autumn Festival, with trays of mooncakes, gift boxes and star lanterns' },
  art: () => workBar([{ f: 0.4, label: 'Mai 2 units', color: '#cdeffd' }, { f: 0.6, label: 'Bảo 3 units', color: '#ffd3cc' }], { top: 'one hour working together = 5 units', label: 'A bar for one hour of work together: Mai packs 2 units and Bảo packs 3 units, 5 units in all' }),
  explore: {
    setup: 'Mai and her older brother Bảo pack mooncakes into boxes for Mid-Autumn Festival orders at their family\'s bakery. Bảo packs at a rate of <b>3 boxes</b> for every <b>2</b> that Mai packs. Mai packs alone for <b>2 hours</b>, then Bảo joins, and after <b>4 more hours</b> together, <b>half</b> the order is packed. How long would Bảo take to pack the whole order alone?',
    img: { src: 'img/p6/t18-explore.webp', alt: 'Mai and her older brother Bảo pack mooncakes into boxes at their family\'s bakery' },
    art: () => workBar([{ f: 1 / 3, label: 'Mai alone 2 h', color: '#cdeffd' }, { f: 2 / 3, label: 'Mai + Bảo 4 h', color: '#d8f5e1' }], { top: 'first 6 hours: half the order packed', w: 360, label: 'A timeline of the first 6 hours: Mai packs alone for 2 hours, then Mai and Bảo pack together for 4 hours, and half the order is done' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'We don\'t know how many boxes there are. Can we still do it?' },
      { who: 'leo', mood: 'teach', text: 'Yes! Use the ratio. Say Mai packs <b>2 units</b> an hour and Bảo <b>3 units</b> an hour. Together: 2 + 3 = 5 units an hour.' },
      { who: 'weiming', text: 'Mai alone, 2 hours: 2 × 2 = 4 units. Together, 4 hours: 4 × 5 = 20 units. So far 4 + 20 = <b>24 units</b>.',
        art: () => workBar([{ f: 4 / 48, label: '4', sub: 'Mai', color: '#cdeffd' }, { f: 20 / 48, label: 'together 20', color: '#d8f5e1' }, { f: 0.5, label: 'still to pack', color: '#fff' }], { top: 'whole order', label: 'A bar for the whole order: 4 units by Mai alone, 20 units together, and the other half still to pack' }) },
      { who: 'leo', mood: 'think', text: '24 units is <b>half</b> the order, so the whole order is 48 units.' },
      { who: 'chloe', mood: 'happy', text: 'Bảo alone: 48 ÷ 3 = <b>16 hours</b>. And Mai alone: 48 ÷ 2 = 24 hours.' },
      { who: 'arjun', text: 'Look: their rates are 3 : 2, and their times are 16 : 24 = 2 : 3. The faster worker needs less time, so the time ratio is the rate ratio <b>turned round</b>.' },
    ],
  },
  keys: [
    { title: 'Rates as units', text: 'If A\'s and B\'s rates are in the ratio 2 : 3, let A do 2 units and B do 3 units per day.' },
    { title: 'Count the job in units', text: 'Units done = units per day × days. Add up the stages to find the size of the job.' },
    { title: 'Time is the opposite way round', text: 'For the same job, if the rates are 2 : 3, the times are 3 : 2. If A takes 12 days and B 18 days, their rates are 18 : 12 = 3 : 2.' },
    { title: 'Percentages to ratios', text: '"A is 25% faster than B": B = 100%, A = 125%, so A : B = 125 : 100 = 5 : 4.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A\'s and B\'s rates are in the ratio <b>3 : 2</b>. Together they finish a job in <b>6 days</b>. How long would each take alone?',
      template: 'A alone: {0} days &nbsp;&nbsp; B alone: {1} days', blanks: [{ answer: 10, label: 'A alone days' }, { answer: 15, label: 'B alone days' }],
      hint: 'Together: 3 + 2 = 5 units a day, for 6 days.',
      solution: ['Job: 6 × 5 = 30 units', 'A alone: 30 ÷ 3 = <b>10 days</b>', 'B alone: 30 ÷ 2 = <b>15 days</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A takes <b>12 days</b> and B takes <b>18 days</b> for the same job. Write the ratio of their <b>rates</b> in its simplest form.',
      template: 'A : B = {0} : {1}', blanks: [{ answer: 3, label: 'A part' }, { answer: 2, label: 'B part' }],
      hint: 'Turn the time ratio 12 : 18 round.',
      solution: ['Times 12 : 18 = 2 : 3', 'Rates are the other way round: <b>3 : 2</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Lan types <b>25% faster</b> than Danh Út. Write the ratio of their rates, Lan : Danh Út, in its simplest form.',
      template: '{0} : {1}', blanks: [{ answer: 5, label: 'Lan part' }, { answer: 4, label: 'Danh Út part' }],
      hint: 'Danh Út = 100%. Lan = 100% + 25%.',
      solution: ['125 : 100 = <b>5 : 4</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A takes <b>20 days</b> to finish a job alone. The ratio of A\'s rate to B\'s rate is <b>4 : 5</b>. How long would B take alone?',
      template: '{0} days', blanks: [{ answer: 16 }],
      hint: 'Give A 4 units a day. How big is the job?',
      solution: ['Job: 20 × 4 = 80 units', 'B alone: 80 ÷ 5 = <b>16 days</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The rates of A and B are in the ratio <b>1 : 2</b>. A works alone for <b>4 days</b>, then A and B together finish the job in <b>6 more days</b>. How long would B take to do the whole job alone?',
      template: '{0} days', blanks: [{ answer: 11 }],
      hint: 'A: 1 unit a day. B: 2 units a day. Count the units in both stages.',
      solution: ['A alone: 4 × 1 = 4 units', 'Together: 6 × 3 = 18 units', 'Job: 22 units. B alone: 22 ÷ 2 = <b>11 days</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two machines make face masks. Their rates are in the ratio <b>5 : 3</b>. Together they fill an order in <b>15 hours</b>. How long would the faster machine take alone?',
      template: '{0} hours', blanks: [{ answer: 24 }],
      hint: 'Together: 5 + 3 = 8 units an hour.',
      solution: ['Order: 15 × 8 = 120 units', 'Faster machine: 120 ÷ 5 = <b>24 hours</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Huy types <b>2/3</b> as fast as his sister. Together they type the class newsletter in <b>12 minutes</b>. How long would Huy take alone?',
      template: '{0} minutes', blanks: [{ answer: 30 }],
      hint: 'Huy : sister = 2 : 3.',
      solution: ['Rates 2 : 3, together 5 units a minute', 'Newsletter: 12 × 5 = 60 units', 'Huy alone: 60 ÷ 2 = <b>30 minutes</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A\'s and B\'s rates are in the ratio <b>3 : 2</b>. To finish a job, A works alone for <b>5 days</b> and then B works alone for <b>9 days</b>. How long would they take if they worked <b>together</b> from the start?',
      template: '{m:0,1,2} days', blanks: [{ answer: 6, label: 'whole days' }, { answer: 3, label: 'numerator' }, { answer: 5, label: 'denominator' }],
      hint: 'Job in units: 5 × 3 + 9 × 2. Together they do 5 units a day.',
      solution: ['Job: 5 × 3 + 9 × 2 = 15 + 18 = 33 units', 'Together: 3 + 2 = 5 units a day', '33 ÷ 5 = <b>6 3/5 days</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A and B work at rates in the ratio <b>2 : 3</b>. Together they would take <b>20 days</b> for a job. After <b>4 days</b> together, B gets a better tool and <b>doubles</b> his rate (A stays the same). How many days does the whole job take?',
      template: '{0} days', blanks: [{ answer: 14 }],
      hint: 'Job: 20 × (2 + 3) units. After the change, B does 6 units a day.',
      solution: ['Job: 20 × 5 = 100 units', 'First 4 days: 4 × 5 = 20 units. Left: 80 units', 'New rate together: 2 + 6 = 8 units a day; 80 ÷ 8 = 10 days', 'Total: 4 + 10 = <b>14 days</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Partly within the programme: ratio and percentages are Grade 5 content, revised in Grade 6 (tỉ số, tỉ số phần trăm), and the "units" method matches the line-segment diagram (sơ đồ đoạn thẳng) of Vietnamese textbooks; the work-rate setting itself is Enrichment. Giving rates as units avoids fractions altogether, which makes this a good bridge from ratio questions to enrichment work problems.<br><b>Common mistakes:</b> using the rate ratio as the time ratio (they are inverses); turning "25% faster" into 4 : 5 instead of 5 : 4; forgetting to double the units when only half the job was done.<br><b>Tip:</b> after finding the size of the job in units, every "how long" question is a single division.',
};

// ---------- S3 · Golden rectangle ----------
const S3 = {
  id: 'p6S3',
  title: 'The Golden Rectangle Poster',
  intro: 'Why do some rectangles just look "right"? Mỷ is designing a poster for the school art exhibition and finds a special shape, connected to a famous number pattern, that artists and architects have used for centuries.',
  skills: ['Fibonacci numbers', 'Ratios close to 1.618', 'Cut off a square'],
  img: { src: 'img/p6/s3-banner.webp', alt: 'Pupils and parents looking at posters and paintings at a school art exhibition in the hall' },
  art: () => fibTiles(7, { s: 10, label: 'Squares of sides 1, 1, 2, 3, 5, 8 and 13 fitted together into a 13 by 21 golden rectangle' }),
  explore: {
    setup: 'Mỷ has some sheets of card for her art-exhibition poster. Some look too long and thin, some too square. She asks Nghé which shape looks best.',
    img: { src: 'img/p6/s3-explore.webp', alt: 'Mỷ sits at an art-room table with a ruler, sheets of coloured card and coloured squares laid out together to make a rectangle.' },
    steps: [
      { who: 'chloe', mood: 'think', text: 'This card is 13 cm by 8 cm, and it looks really balanced. What\'s special about it?' },
      { who: 'leo', mood: 'teach', text: 'Cut off the biggest square you can: an 8 by 8 square. What is left is 8 by 5. Cut a square again: 5 by 3 is left. Then 3 by 2, then 2 by 1, then 1 by 1.',
        art: () => fibTiles(6, { label: 'A 13 by 8 rectangle made of squares with sides 1, 1, 2, 3, 5 and 8' }) },
      { who: 'arjun', text: 'The sides are 1, 1, 2, 3, 5, 8, 13… each number is the <b>sum of the two before it</b>!' },
      { who: 'leo', mood: 'happy', text: 'That is the <b>Fibonacci sequence</b>. Now divide each number by the one before: 8 ÷ 5 = 1.6, 13 ÷ 8 = 1.625, 21 ÷ 13 ≈ 1.615, 34 ÷ 21 ≈ 1.619… They home in on about <b>1.618</b>, the <b>golden ratio</b>.' },
      { who: 'aisyah', mood: 'think', text: 'So a golden rectangle has its length about 1.618 times its width. And when you cut off a square, the piece left is the same shape again, just smaller!' },
      { who: 'weiming', text: 'My poster is 50 cm wide, so it should be about 50 × 1.618 ≈ 81 cm long.' },
    ],
  },
  keys: [
    { title: 'Fibonacci numbers', text: '1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, … Each number is the sum of the two before it.' },
    { title: 'The golden ratio', text: 'Divide a Fibonacci number by the one before it. The answers get closer and closer to about <b>1.618</b>.' },
    { title: 'Golden rectangle', text: 'Its length ÷ its width ≈ 1.618. Cut off a square and the rectangle left over has the same shape.' },
    { title: 'Squares add up neatly', text: '1² + 1² + 2² + 3² + 5² + 8² = 8 × 13. The squares fit together exactly into a rectangle.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write the next two Fibonacci numbers.<br>1, 1, 2, 3, 5, 8, 13, 21, 34, ___, ___',
      template: '{0}, {1}', blanks: [{ answer: 55, label: 'next number' }, { answer: 89, label: 'number after that' }],
      hint: 'Add the last two numbers each time.',
      solution: ['21 + 34 = <b>55</b>', '34 + 55 = <b>89</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Work out 21 ÷ 13, correct to <b>2 decimal places</b>.',
      template: '{0}', blanks: [{ answer: 1.62 }],
      hint: '21 ÷ 13 = 1.615…',
      solution: ['21 ÷ 13 = 1.6153…', 'Correct to 2 decimal places: <b>1.62</b>, close to the golden ratio 1.618'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Squares with sides 1, 1, 2, 3, 5 and 8 cm fit together exactly to make a rectangle, like Mỷ\'s card. What is its size?',
      art: fibTiles(6, { s: 22 }),
      template: '{0} cm by {1} cm', blanks: [{ answer: 13, label: 'length' }, { answer: 8, label: 'width' }],
      hint: 'The longest side is made of the two biggest squares side by side.',
      solution: ['Width = 8 cm (the biggest square)', 'Length = 8 + 5 = <b>13 cm</b>, so the rectangle is <b>13 cm by 8 cm</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Use the pattern to find the total without adding every square:<br>1² + 1² + 2² + 3² + 5² + 8² + 13²',
      template: '{0}', blanks: [{ answer: 273 }],
      hint: 'The squares up to 13² fit into a 13 by 21 rectangle.',
      solution: ['The squares fit together into a 13 by 21 rectangle.', '13 × 21 = <b>273</b>', 'Check: 1 + 1 + 4 + 9 + 25 + 64 + 169 = 273 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Minh\'s poster is <b>50 cm</b> wide. For a golden rectangle, how long should it be? Use 1.618 and give the answer correct to 1 decimal place.',
      template: '{0} cm', blanks: [{ answer: 80.9 }],
      hint: 'Length = width × 1.618.',
      solution: ['50 × 1.618 = 80.9', 'Length ≈ <b>80.9 cm</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'From a <b>34 cm by 21 cm</b> card, cut off the largest square possible. What size is the piece left over?',
      template: '{0} cm by {1} cm', blanks: [{ answer: 21, label: 'longer side' }, { answer: 13, label: 'shorter side' }],
      hint: 'The largest square is 21 cm by 21 cm.',
      solution: ['Cut off a 21 by 21 square.', '34 − 21 = 13, so the piece left is <b>21 cm by 13 cm</b>: the next Fibonacci rectangle!'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Which card is <b>closest</b> to a golden rectangle (length ÷ width ≈ 1.618)?',
      options: ['10 cm by 6 cm', '16 cm by 10 cm', '13 cm by 8 cm', '20 cm by 15 cm', '30 cm by 10 cm'], answer: [2],
      hint: 'Work out length ÷ width for each.',
      solution: ['10 ÷ 6 ≈ 1.667; 16 ÷ 10 = 1.6; 13 ÷ 8 = 1.625; 20 ÷ 15 ≈ 1.333; 30 ÷ 10 = 3', '1.625 is closest to 1.618, so the answer is <b>13 cm by 8 cm</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ has an <b>89 cm by 55 cm</b> sheet. She keeps cutting off the largest square possible from what is left, until the last piece is itself a square. How many squares does she get?',
      template: '{0} squares', blanks: [{ answer: 10 }],
      hint: '89 and 55 are Fibonacci numbers. Each cut leaves the next smaller Fibonacci rectangle.',
      solution: ['Squares of side 55, 34, 21, 13, 8, 5, 3, 2 and 1 are cut off in turn.', 'The very last piece left is a 1 by 1 square too.', 'That makes 9 + 1 = <b>10 squares</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A golden-rectangle banner for the school Phù Đổng sports festival is <b>100 cm</b> long. Use 1.618 to find its width, correct to the nearest cm. Then a square is cut off. Give the size of the piece left, in whole cm.',
      template: 'Width: {0} cm &nbsp;&nbsp; Piece left: {1} cm by {2} cm', blanks: [{ answer: 62, label: 'width' }, { answer: 62, label: 'piece longer side' }, { answer: 38, label: 'piece shorter side' }],
      hint: 'Width = 100 ÷ 1.618. The square cut off has side equal to the width.',
      solution: ['Width = 100 ÷ 1.618 ≈ 61.8 → <b>62 cm</b>', 'Cut off a 62 by 62 square: 100 − 62 = 38', 'Piece left: <b>62 cm by 38 cm</b>. And 62 ÷ 38 ≈ 1.63: golden again!'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Enrichment. Uses ratio (Grade 5, revised in Grade 6), rounding decimals (Grades 5–6) and area. The Fibonacci sequence is named after Leonardo of Pisa (about 1200), and the same numbers were described even earlier by Indian mathematicians; the golden ratio is (1 + √5) ÷ 2 ≈ 1.618, which pupils meet properly once square roots are taught (Grade 7 onwards).<br><b>A note on claims:</b> the golden ratio does appear in maths and in some designs, but many popular claims (that it is hidden in every famous building or face) are exaggerated. Encourage pupils to measure and check for themselves.<br><b>Tip:</b> draw the Fibonacci squares on grid paper and add a quarter-circle in each square to make the famous spiral.',
};

export default { p6t15: t15, p6t16: t16, p6t17: t17, p6t18: t18, p6S3: S3 };
