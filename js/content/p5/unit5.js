// P5 Unit 5 · Maths Modelling — original content, Vietnamese context.
// Journey graphs are drawn from the same point lists that tools/verify/p5/unit5.py checks.
import { T, INK, svg } from './draw.js';

// Line graph: series = [{ pts: [[t, d], ...], color, label }], axes in units
export function graph(series, { xmax, ymax, xstep, ystep, xlab = 'Time (min)', ylab = 'Distance (m)', w = 360, h = 240, marks = [], label = 'Journey graph' } = {}) {
  const L = 58, B = 40, R = 16, Tp = 18, W = w, H = h;
  const X = t => L + t / xmax * (W - L - R), Y = d => H - B - d / ymax * (H - B - Tp);
  let g = '';
  for (let t = 0; t <= xmax + 1e-9; t += xstep) g += `<line x1="${X(t)}" y1="${Y(0)}" x2="${X(t)}" y2="${Y(ymax)}" stroke="#e3e9f2" stroke-width="1"/>` + T(X(t), H - B + 16, +t.toFixed(2), { size: 11, weight: 700, fill: '#56627a' });
  for (let d = 0; d <= ymax + 1e-9; d += ystep) g += `<line x1="${X(0)}" y1="${Y(d)}" x2="${X(xmax)}" y2="${Y(d)}" stroke="#e3e9f2" stroke-width="1"/>` + T(L - 6, Y(d) + 4, +d.toFixed(2), { size: 11, weight: 700, fill: '#56627a', anchor: 'end' });
  g += `<line x1="${X(0)}" y1="${Y(0)}" x2="${X(xmax)}" y2="${Y(0)}" stroke="${INK}" stroke-width="2.5"/><line x1="${X(0)}" y1="${Y(0)}" x2="${X(0)}" y2="${Y(ymax)}" stroke="${INK}" stroke-width="2.5"/>`;
  g += T((L + W - R) / 2, H - 6, xlab, { size: 12 }) + `<text x="14" y="${(Tp + H - B) / 2}" transform="rotate(-90 14 ${(Tp + H - B) / 2})" text-anchor="middle" font-family="Signika, sans-serif" font-weight="800" font-size="12" fill="${INK}">${ylab}</text>`;
  series.forEach((s, i) => {
    g += `<polyline points="${s.pts.map(([t, d]) => `${X(t).toFixed(1)},${Y(d).toFixed(1)}`).join(' ')}" fill="none" stroke="${s.color}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`;
    if (s.label) { const [t, d] = s.pts[s.lp ?? 1]; g += T(X(t) + (s.dx ?? 8), Y(d) + (s.dy ?? -8), s.label, { size: 12, fill: s.color, anchor: 'start' }); }
  });
  marks.forEach(([t, d, txt]) => { g += `<circle cx="${X(t)}" cy="${Y(d)}" r="5" fill="#fff" stroke="${INK}" stroke-width="2"/>` + (txt ? T(X(t) + 8, Y(d) - 8, txt, { size: 11, anchor: 'start' }) : ''); });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W + 20}px"`);
}
// Circular track picture with two runners
function track(a, b, la, lb) {
  return svg('0 0 320 170', `<rect x="20" y="20" width="280" height="130" rx="65" fill="#ff8a7a" stroke="${INK}" stroke-width="3"/><rect x="52" y="48" width="216" height="74" rx="37" fill="#8edb9f" stroke="${INK}" stroke-width="3"/>
    <line x1="160" y1="20" x2="160" y2="48" stroke="#fff" stroke-width="4"/>${T(160, 92, '400 m track', { size: 14 })}
    <circle cx="${a[0]}" cy="${a[1]}" r="9" fill="#0f9d94" stroke="${INK}" stroke-width="2"/><circle cx="${b[0]}" cy="${b[1]}" r="9" fill="#7b61ff" stroke="${INK}" stroke-width="2"/>
    ${T(a[0], a[1] - 14, la, { size: 12, fill: '#0b7a73' })}${T(b[0], b[1] + 24, lb, { size: 12, fill: '#5b45d6' })}`, 'Running track with two runners', 'style="max-width:320px"');
}

const HAFIZ = [[0, 0], [12, 2400], [18, 2400], [34, 0]];
const LEO = [[0, 0], [20, 1600], [30, 1600], [40, 0]];
const BUS = [[0, 0], [10, 8], [15, 8], [30, 14]];
const WM = [[0, 0], [20, 1200]], SIS = [[8, 0], [12, 720], [14.67, 1200]];
const COUS = [[0, 1500], [10, 0], [14, 600]];
const RAVI = [[0, 0], [30, 4500]], DAD = [[10, 0], [20, 4500]];
const hGraph = () => graph([{ pts: HAFIZ, color: '#0f9d94', label: 'Huy', lp: 1 }], { xmax: 36, ymax: 2800, xstep: 6, ystep: 400, label: 'Graph of Huy\'s distance from home' });

/* ===================== Topic 15: Reading Journey Graphs ===================== */
const t15 = {
  id: 'p5t15',
  title: 'Reading Journey Graphs',
  intro: 'A journey graph tells a whole story: when you set off, how fast you went, when you stopped and when you came home. Learn to read it like a pro!',
  skills: ['Line graphs', 'Speed from a graph', 'Two journeys'],
  img: { src: 'img/p5/t15-banner.webp', alt: 'A boy cycling along the riverside path by the Hàn River in Đà Nẵng, with the Dragon Bridge behind' },
  explore: {
    img: { src: 'img/p5/t15-explore.webp', alt: 'Huy cycling along the riverside path in Đà Nẵng with his father jogging behind and the Dragon Bridge in the distance' },
    setup: 'Huy cycles along the riverside park path by the Hàn River in Đà Nẵng from home to the city library to return a book, then cycles home. The graph shows his <b>distance from home</b> during the trip.',
    steps: [
      { who: 'arjun', mood: 'think', text: 'The line goes up, then flat, then down. What does each part mean?', art: hGraph },
      { who: 'leo', text: '<b>Going up</b> (0 to 12 min): he moves away from home and reaches <b>2400 m</b> after 12 minutes. His speed is 2400 ÷ 12 = <b>200 m per minute</b>.' },
      { who: 'aisyah', text: '<b>Flat</b> (12 to 18 min): the distance stays at 2400 m, so he has <b>stopped</b> at the library for 6 minutes.' },
      { who: 'chloe', text: '<b>Going down</b> (18 to 34 min): he is coming home. 2400 m in 16 minutes is 2400 ÷ 16 = <b>150 m per minute</b>, slower than before. That part of the line is less steep, too!' },
      { who: 'leo', mood: 'think', text: 'A steeper line means a faster speed. A flat line means no movement. When two journeys share one graph, a <b>crossing point</b> means they are at the same place at the same time.' },
    ],
  },
  keys: [
    { title: 'Read the axes', text: 'The across axis shows <b>time</b>; the up axis shows <b>distance from the start</b>. Always check the units.' },
    { title: 'Flat means stopped', text: 'A flat part means the distance is not changing: the person has stopped.' },
    { title: 'Steeper is faster', text: 'Speed = distance ÷ time for each part. The steeper the line, the faster the movement.' },
    { title: 'Where lines cross', text: 'When two journeys are drawn on one graph, a crossing point means they are at the same place at the same time.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Look at the graph of Huy\'s trip. How long did he stay at the library, and how long was the whole trip?',
      art: hGraph(),
      template: 'At the library: {0} min &nbsp; Whole trip: {1} min', blanks: [{ answer: 6, label: 'time at library' }, { answer: 34, label: 'whole trip' }],
      hint: 'The flat part shows the stop. The trip ends when the line comes back down to 0.',
      solution: ['The flat part runs from 12 to 18 min: <b>6 minutes</b>.', 'He is home again at <b>34 minutes</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Use the same graph. What was Huy\'s speed on the way <b>to</b> the library and on the way <b>back</b>?',
      template: 'To the library: {0} m/min &nbsp; Back home: {1} m/min', blanks: [{ answer: 200, label: 'speed there' }, { answer: 150, label: 'speed back' }],
      hint: 'Speed = distance ÷ time. Read the distance and the time for each part.',
      solution: ['There: 2400 m in 12 min → 2400 ÷ 12 = <b>200 m/min</b>.', 'Back: 2400 m in 34 − 18 = 16 min → <b>150 m/min</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A bus goes from the bus terminal to the town centre. Its journey graph is shown. During which part was the bus <b>fastest</b>?',
      art: graph([{ pts: BUS, color: '#7b61ff', label: 'Bus', lp: 3, dx: -40 }], { xmax: 30, ymax: 16, xstep: 5, ystep: 2, ylab: 'Distance (km)', label: 'Graph of the bus journey' }),
      options: ['0 to 10 min', '10 to 15 min', '15 to 30 min'], answer: 0,
      hint: 'Find the steepest part, or work out each speed in km per minute.',
      solution: ['0 to 10 min: 8 km in 10 min = 0.8 km/min (steepest).', '10 to 15 min: flat, so the bus stopped.', '15 to 30 min: 6 km in 15 min = 0.4 km/min.', 'Fastest: <b>0 to 10 min</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Using the bus graph, what was the bus\'s <b>average speed</b> for the whole 30-minute trip, in km per hour?',
      template: '{0} km/h', blanks: [{ answer: 28 }],
      hint: 'Average speed = total distance ÷ total time (including the stop). 30 minutes is half an hour.',
      solution: ['Total distance: 14 km. Total time: 30 min = ½ h.', '14 ÷ ½ = <b>28 km/h</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Minh walks from school towards the metro station (Cát Linh–Hà Đông line) at 60 m/min. His sister leaves school <b>8 minutes later</b> on her bicycle at 180 m/min along the same path. The graph shows both journeys. When and where does she catch up with him?',
      art: graph([{ pts: WM, color: '#0f9d94', label: 'Minh', lp: 1, dx: -70, dy: -10 }, { pts: SIS, color: '#ff6b5b', label: 'Sister', lp: 2, dx: -50, dy: -8 }], { xmax: 20, ymax: 1200, xstep: 4, ystep: 200, marks: [[12, 720, '']], label: 'Graph of Minh and his sister' }),
      template: 'After {0} minutes (from when Minh left), {1} m from school', blanks: [{ answer: 12, label: 'time' }, { answer: 720, label: 'distance' }],
      hint: 'When she starts, Minh is already 8 × 60 m ahead. She gains 180 − 60 m every minute.',
      solution: ['At 8 min Minh is 480 m ahead.', 'She gains 120 m per minute: 480 ÷ 120 = 4 min.', 'She catches him at 8 + 4 = <b>12 minutes</b>, at 12 × 60 = <b>720 m</b> from school (where the lines cross).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two cousins live <b>1500 m</b> apart and walk towards each other along the same road, then carry on walking. The graph shows the <b>distance between them</b>. When do they meet, and what is their total speed?',
      art: graph([{ pts: COUS, color: '#7b61ff' }], { xmax: 14, ymax: 1600, xstep: 2, ystep: 200, ylab: 'Distance apart (m)', label: 'Graph of the distance between the cousins' }),
      template: 'They meet after {0} minutes. Total speed: {1} m/min', blanks: [{ answer: 10, label: 'meeting time' }, { answer: 150, label: 'total speed' }],
      hint: 'They meet when the distance between them is 0. Each minute they close the gap by both speeds added together.',
      solution: ['The distance reaches 0 at <b>10 minutes</b>: that is when they meet.', '1500 m closed in 10 min: 1500 ÷ 10 = <b>150 m/min</b> together.', '(After that the gap grows again at the same rate: 600 m after 4 more minutes.)'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Nghé walks to the Hà Nội Botanical Garden, rests, then walks home. The graph shows his distance from home. At which two times was he exactly <b>800 m</b> from home?',
      art: graph([{ pts: LEO, color: '#f2a516', label: 'Nghé', lp: 1 }], { xmax: 40, ymax: 1800, xstep: 5, ystep: 200, label: 'Graph of Nghé\'s walk' }),
      template: 'At {0} minutes and at {1} minutes', blanks: [{ answer: 10, label: 'first time' }, { answer: 35, label: 'second time' }],
      hint: 'On the way out he walks 1600 m in 20 min. On the way back he walks 1600 m in 10 min. 800 m is half of 1600 m.',
      solution: ['Going: 800 m is halfway, so halfway through 0–20 min: <b>10 minutes</b>.', 'Returning (30 to 40 min): he is halfway home at <b>35 minutes</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Khang cycles from home to the science museum, <b>4500 m</b> away, at 150 m/min. <b>10 minutes</b> later his dad drives the same route at 450 m/min. When and where does Dad catch up?',
      art: graph([{ pts: RAVI, color: '#0f9d94', label: 'Khang', lp: 1, dx: -50, dy: -10 }, { pts: DAD, color: '#ff6b5b', label: 'Dad', lp: 1, dx: 6, dy: 12 }], { xmax: 30, ymax: 4500, xstep: 5, ystep: 500, label: 'Graph of Khang and his dad' }),
      template: '{0} minutes after Khang leaves, {1} m from home', blanks: [{ answer: 15, label: 'time' }, { answer: 2250, label: 'distance' }],
      hint: 'When Dad starts, Khang is 10 × 150 m ahead. Dad gains 450 − 150 m per minute.',
      solution: ['Head start: 10 × 150 = 1500 m.', 'Dad gains 300 m/min: 1500 ÷ 300 = 5 min.', 'Catch-up at 10 + 5 = <b>15 minutes</b>, at 15 × 150 = <b>2250 m</b> from home.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mai and Mỷ walk back and forth along a <b>60 m</b> covered walkway at school, starting at <b>opposite ends</b> at the same time. Mai walks at <b>1.5 m/s</b> and Mỷ at <b>1 m/s</b>, and they turn around instantly at each end. How many times do they meet <b>face to face</b> (walking towards each other) in the first <b>100 seconds</b>?',
      template: '{0} times', blanks: [{ answer: 2 }],
      hint: 'Together they close 2.5 m every second, so the first meeting is at 60 ÷ 2.5 seconds. Then draw a time-line: where is each girl every 20 seconds?',
      solution: ['First meeting: 60 ÷ 2.5 = <b>24 s</b> (Mai has walked 36 m).', 'Mai reaches the far end at 40 s and turns; Mỷ reaches the other end at 60 s and turns. They now walk towards each other again.', 'Second meeting at <b>72 s</b> (12 m from Mai\'s starting end).', 'Next, both reach the same end at 120 s, which is after 100 s.', 'So they meet face to face <b>2</b> times.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> speed, distance and time, including two objects moving towards each other or one catching up, are within the GDPT 2018 Grade 5 programme. Reading a <b>distance–time line graph</b> goes beyond primary (primary pupils meet pictographs, bar charts and pie charts; line graphs come in lower secondary), so the graph-reading is <b>Enrichment</b>. Metres per minute keep the numbers friendly.<br><b>Common mistakes:</b> reading a flat part as "slow" instead of "stopped"; forgetting to include stopping time in average speed; mixing up "distance from home" with "distance travelled".<br><b>Tip:</b> ask children to tell the story of a graph in words before doing any calculation.',
};

/* ===================== Topic 16: Catching Up ===================== */
const t16 = {
  id: 'p5t16',
  title: 'Catching Up',
  intro: 'Someone has a head start, but you are faster. When will you catch up? On a running track, how often will a fast runner lap a slower one? One simple idea solves them all.',
  skills: ['Head start', 'Difference in speed', 'Laps on a track'],
  img: { src: 'img/p5/t16-banner.webp', alt: 'A boy on a bicycle catching up with his sister as she walks to school beside a lotus pond' },
  explore: {
    img: { src: 'img/p5/t16-explore.webp', alt: 'Y Đăm\'s father running ahead of him on a stadium track, with green hills and a longhouse behind' },
    setup: 'Y Đăm and his dad run on the <b>400 m</b> track at the stadium in Buôn Ma Thuột. They start together at the same spot, running the same way. Dad runs at <b>250 m/min</b> and Y Đăm at <b>200 m/min</b>. When does Dad first lap Y Đăm (catch him from behind)?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'We start together… so how can he "catch" me?' },
      { who: 'leo', text: 'Dad pulls ahead by 250 − 200 = <b>50 m every minute</b>. To lap you, he must get a whole lap, <b>400 m</b>, ahead. 400 ÷ 50 = <b>8 minutes</b>.', art: () => track([210, 24], [110, 146], 'Dad', 'Y Đăm') },
      { who: 'chloe', text: 'So the rule is: <b>time to catch up = distance to make up ÷ difference in speed</b>. The second time he laps you, he is 800 m ahead: 800 ÷ 50 = 16 minutes.' },
      { who: 'weiming', text: 'On a straight path it\'s the same idea. If my sister walks 300 m ahead at 60 m/min and I cycle at 160 m/min, I gain 100 m every minute: 300 ÷ 100 = <b>3 minutes</b>.' },
      { who: 'leo', mood: 'think', text: 'Catching up uses the <b>difference</b> of the speeds. Meeting someone coming towards you uses the <b>sum</b> of the speeds. Draw a quick diagram to decide which!' },
    ],
  },
  keys: [
    { title: 'The catch-up rule', text: 'Time to catch up = head start (distance) ÷ (faster speed − slower speed).' },
    { title: 'Head start in time', text: 'If the slower person left earlier, head start = their speed × the extra time.' },
    { title: 'Laps on a track', text: 'Starting together, the faster runner laps the slower one each time they gain one more full lap: 1 lap, 2 laps, 3 laps, …' },
    { title: 'Sum or difference?', text: 'Same direction → use the <b>difference</b> of speeds. Towards each other → use the <b>sum</b>.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Mỷ walks to school at 60 m/min. Her brother leaves home <b>5 minutes later</b> on his bicycle at 160 m/min. How long after he sets off does he catch up?',
      template: '{0} minutes', blanks: [{ answer: 3 }],
      hint: 'How far ahead is Mỷ after 5 minutes? How much does he gain each minute?',
      solution: ['Head start: 5 × 60 = 300 m.', 'He gains 160 − 60 = 100 m per minute.', '300 ÷ 100 = <b>3 minutes</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Two people walk in the <b>same direction</b>, one ahead of the other. Which do you use to find when the faster one catches up?',
      options: ['The sum of their speeds', 'The difference of their speeds', 'The faster speed only'], answer: 1,
      hint: 'How much closer does the faster person get each minute?',
      solution: 'Each minute the gap shrinks by (faster speed − slower speed), so use the <b>difference</b>.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Lan and Vy start together on a <b>400 m</b> track, running the same way at 220 m/min and 180 m/min. When does Lan first lap Vy?',
      template: 'After {0} minutes', blanks: [{ answer: 10 }],
      hint: 'Lan must gain a full 400 m. How much does she gain each minute?',
      solution: ['Lan gains 220 − 180 = 40 m per minute.', '400 ÷ 40 = <b>10 minutes</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Two runners start together on a <b>400 m</b> track at 250 m/min and 210 m/min, running the same way. When does the faster runner catch the slower one for the <b>third</b> time?',
      template: 'After {0} minutes', blanks: [{ answer: 30 }],
      hint: 'The third catch means the faster runner has gained 3 full laps.',
      solution: ['Gain per minute: 40 m.', 'Three laps: 3 × 400 = 1200 m.', '1200 ÷ 40 = <b>30 minutes</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On a straight path at Thảo Cầm Viên (the Saigon Zoo and Botanical Garden), Huy is <b>120 m behind</b> Nam. Huy jogs at 90 m/min and Nam walks at 70 m/min. How long does Huy take to catch up, and how far does Huy jog in that time?',
      template: '{0} minutes, {1} m', blanks: [{ answer: 6, label: 'time' }, { answer: 540, label: 'distance Huy jogs' }],
      hint: 'Gap ÷ difference in speed gives the time. Then Huy\'s distance = his speed × time.',
      solution: ['120 ÷ (90 − 70) = <b>6 minutes</b>.', 'Huy jogs 90 × 6 = <b>540 m</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'On a <b>600 m</b> track, Vy runs at 160 m/min. Lan runs at 190 m/min, starting <b>150 m behind</b> Vy (they run the same way). When does Lan catch her for the first time, and for the third time?',
      template: 'First: {0} min &nbsp; Third: {1} min', blanks: [{ answer: 5, label: 'first catch' }, { answer: 45, label: 'third catch' }],
      hint: 'First catch: make up 150 m. Each later catch: one more full lap of 600 m.',
      solution: ['Lan gains 30 m per minute.', 'First catch: 150 ÷ 30 = <b>5 min</b>.', 'Third catch: (150 + 600 + 600) ÷ 30 = 1350 ÷ 30 = <b>45 min</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Nghé walks along the riverside park path at 80 m/min. <b>15 minutes</b> later Mai sets off from the same place on her bicycle at 200 m/min. How long does she take to catch up, and how far from the start are they then?',
      template: '{0} minutes, {1} m from the start', blanks: [{ answer: 10, label: 'time' }, { answer: 2000, label: 'distance' }],
      hint: 'Nghé\'s head start is 15 × 80 m.',
      solution: ['Head start: 15 × 80 = 1200 m.', 'Mai gains 120 m/min: 1200 ÷ 120 = <b>10 min</b>.', 'Distance: 10 × 200 = <b>2000 m</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Three delivery vans leave a depot at the same time and chase a motorcyclist who is ahead on the same road. Van A catches him after <b>6 min</b>, van B after <b>8 min</b>, van C after <b>10 min</b>. Van A travels at <b>1000 m/min</b> and van C at <b>800 m/min</b>. What is van B\'s speed?',
      template: '{0} m/min', blanks: [{ answer: 875 }],
      hint: 'Van A goes 6000 m and van C goes 8000 m. The extra 2000 m is how far the motorcyclist rode in the extra 4 minutes. Find his speed and his head start first.',
      solution: ['Van A: 6 × 1000 = 6000 m. Van C: 10 × 800 = 8000 m.', 'In the 4 extra minutes the motorcyclist rode 2000 m, so his speed is 500 m/min.', 'Head start: 6000 − 6 × 500 = 3000 m.', 'Van B must gain 3000 m in 8 min: 3000 ÷ 8 = 375 m/min faster than 500.', 'Van B: 500 + 375 = <b>875 m/min</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A father and son start together on a <b>400 m</b> track at 240 m/min and 200 m/min, running the same way. In the first <b>45 minutes</b>, how many times does the father overtake the son?',
      template: '{0} times', blanks: [{ answer: 4 }],
      hint: 'How many metres does the father gain in 45 minutes? How many full laps is that?',
      solution: ['Gain: 40 m per minute × 45 = 1800 m.', '1800 ÷ 400 = 4 remainder 200.', 'He overtakes the son <b>4</b> times (at 10, 20, 30 and 40 minutes).'] },
    { id: 'j', level: 3, type: 'blanks', prompt: 'Minh walks along a straight road. Buses run both ways at the same steady speed, leaving each end at equal intervals. A bus from behind passes him every <b>12</b> minutes, and a bus coming towards him passes every <b>4</b> minutes. Every how many minutes does a bus leave each end?',
      template: 'every {0} minutes', blanks: [{ answer: 6 }],
      hint: 'Call the gap between two buses 12 units. A bus from behind closes that gap on Minh at 12 ÷ 12 = 1 unit a minute; a bus from the front closes it at 12 ÷ 4 = 3 units a minute.',
      solution: ['Gap between buses: 12 units.', 'Bus − Minh = 1 unit a minute (catching up). Bus + Minh = 3 units a minute (meeting).', 'So the bus covers (1 + 3) ÷ 2 = 2 units a minute, and Minh 1 unit a minute.', 'A bus covers the 12-unit gap in 12 ÷ 2 = <b>6 minutes</b>: that is the interval.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> speed, distance and time, including "catching up" (chuyển động cùng chiều, đuổi kịp) and "meeting" (chuyển động ngược chiều, gặp nhau) problems, are within the GDPT 2018 Grade 5 programme. Laps on a circular track and the bus-interval puzzle (question j) are <b>Enrichment</b>.<br><b>Common mistakes:</b> adding speeds instead of subtracting; forgetting the head start; on tracks, using the time to catch up once and forgetting to multiply for later laps.<br><b>Tip:</b> act it out in the school hall: two children walking at different paces show the gap shrinking.',
};

export default { p5t15: t15, p5t16: t16 };
