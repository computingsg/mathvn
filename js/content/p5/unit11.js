// P5 Unit 11 · Overlapping (inclusion and exclusion) — original content, Vietnamese context.
import { fig, T, INK, svg } from './draw.js';

const A_ = 'rgba(127,212,207,0.55)', B_ = 'rgba(255,143,177,0.55)', C_ = 'rgba(255,201,74,0.55)';
// overlapping rectangles: [x, y, w, h, colour, label]
function cards(rs, { scale = 22, maxw = 300, label = 'overlapping cards', dims = false } = {}) {
  const F = fig({ scale, pad: 30, maxw, label });
  for (const [x, y, w, h, c, l] of rs) { F.rect(x, y, w, h, { fill: c, sw: 2.2 }); if (l) F.text([x + 0.6, y + h - 0.6], l, { size: 13, anchor: 'start' }); if (dims) { F.len([x, y], [x + w, y], `${w} cm`, { off: -14, size: 12 }); F.len([x, y + h], [x, y], `${h} cm`, { off: -16, size: 12 }); } }
  return F.render();
}
function slidTriangles() {
  const F = fig({ scale: 18, pad: 42, maxw: 340, label: 'Two identical right-angled triangles, the second slid 3 cm to the right' });
  F.poly([[3, 8], [3, 6], [12, 0], [15, 0]], { fill: 'rgba(255,201,74,0.8)', sw: 0.1 });
  F.poly([[0, 0], [0, 8], [12, 0]], { fill: 'none', sw: 2.4 }).poly([[3, 0], [3, 8], [15, 0]], { fill: 'none', sw: 2.4 });
  F.text([0, 8], 'A', { dx: -12, dy: -4 }).text([0, 0], 'B', { dx: -12, dy: 10 }).text([3, 0], 'E', { dx: 0, dy: 16 }).text([12, 0], 'C', { dx: 0, dy: 16 }).text([15, 0], 'F', { dx: 10, dy: 10 }).text([3, 8], 'D', { dx: 10, dy: -6 }).text([3, 6], 'G', { dx: -12, dy: 2 });
  F.len([0, 0], [3, 0], '3 cm', { off: -26, size: 12 }).len([0, 0], [0, 8], '8 cm', { off: 18, size: 12 });
  F.right([0, 0], [0, 8], [3, 0], 8);
  return F.render();
}
function rectTriangles() {
  const F = fig({ scale: 24, pad: 30, maxw: 320, label: 'A 10 by 6 rectangle with two triangles: one standing on the bottom side, one hanging from the top side, both with tips at the same point across' });
  F.rect(0, 0, 10, 6, { fill: '#fff', sw: 2.5 });
  F.poly([[0, 0], [10, 0], [4, 6]], { fill: A_, sw: 2 }).poly([[0, 6], [10, 6], [4, 0]], { fill: B_, sw: 2 });
  F.len([0, 0], [10, 0], '10 cm', { off: -16, size: 12 }).len([10, 0], [10, 6], '6 cm', { off: -18, size: 12 });
  return F.render();
}

/* ===================== Topic 25: Overlapping Shapes ===================== */
const t25 = {
  id: 'p5t25',
  title: 'Overlapping Shapes',
  intro: 'When shapes overlap, adding their areas counts the overlap <b>twice</b>. The rule "add everything, then take away what was counted too many times" is called the <b>inclusion–exclusion principle</b>.',
  skills: ['Inclusion–exclusion', 'Covered area', 'Equal-area tricks'],
  img: { src: 'img/p5/t25-banner.webp', alt: 'See-through coloured paper shapes overlapping on a table, with a ruler and scissors' },
  explore: {
    img: { src: 'img/p5/t25-explore.webp', alt: 'A boy placing overlapping paper cards while a girl measures with a ruler' },
    setup: 'Y Đăm puts two cards on the table: one is <b>8 cm by 5 cm</b>, the other is a <b>6 cm by 6 cm</b> square. They overlap in a <b>3 cm by 2 cm</b> rectangle. How much of the table do the cards cover?',
    art: () => cards([[0, 0, 8, 5, A_, ''], [5, 3, 6, 6, B_, '']]),
    steps: [
      { who: 'arjun', mood: 'think', text: '8 × 5 = 40 and 6 × 6 = 36, so 76 cm²?' },
      { who: 'leo', text: 'Look at the overlap. It is part of the first card AND part of the second card, so 76 counts it <b>twice</b>.' },
      { who: 'aisyah', text: 'The overlap is 3 × 2 = 6 cm². Take it away once: 76 − 6 = <b>70 cm²</b>.' },
      { who: 'chloe', text: 'With three shapes: add all three, take away the three overlaps of two… but then the middle part (in all three) has been added 3 times and taken away 3 times, so add it back once!' },
      { who: 'leo', mood: 'think', text: '<b>Covered = A + B − (A and B)</b>. For three shapes: A + B + C − (each pair) + (all three).' },
    ],
  },
  keys: [
    { title: 'Two shapes', text: 'Covered area = first + second − overlap.' },
    { title: 'Not overlapping parts', text: 'Area NOT overlapping = first + second − 2 × overlap.' },
    { title: 'Three shapes', text: 'Covered = A + B + C − (A∩B + B∩C + A∩C) + (A∩B∩C).' },
    { title: 'Equal triangles', text: 'A triangle with its base on one side of a rectangle and its tip on the opposite side is half the rectangle.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two square cards, of sides <b>5 cm</b> and <b>4 cm</b>, overlap in a <b>2 cm</b> square. What area do they cover?',
      art: cards([[0, 0, 5, 5, A_, ''], [3, 3, 4, 4, B_, '']], { maxw: 240 }), template: '{0} cm²', blanks: [{ answer: 37 }],
      hint: 'Add the two areas, then take away the overlap once.',
      solution: '25 + 16 − 4 = <b>37 cm²</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A trapezium of area <b>42 m²</b> and a rectangle of area <b>30 m²</b> overlap in a square of side <b>2 m</b>. What is the total area of the parts that do <b>not</b> overlap?',
      template: '{0} m²', blanks: [{ answer: 64 }],
      hint: 'The overlap must be taken away from BOTH shapes.',
      solution: ['Overlap: 2 × 2 = 4 m².', '(42 − 4) + (30 − 4) = 42 + 30 − 2 × 4 = <b>64 m²</b>.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'At a school in Đà Lạt, the marigold bed covers <b>50 m²</b> and its orchid bed covers <b>40 m²</b>. Where they overlap, both flowers grow together. The two beds cover <b>75 m²</b> of ground altogether. How big is the overlap?',
      template: '{0} m²', blanks: [{ answer: 15 }],
      hint: 'Covered = first + second − overlap.',
      solution: '50 + 40 − overlap = 75, so overlap = <b>15 m²</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Squares of side <b>7 cm</b> and <b>6 cm</b> overlap. Together they cover <b>79 cm²</b>. What is the area of the overlap?',
      template: '{0} cm²', blanks: [{ answer: 6 }],
      hint: '49 + 36 is more than 79. Why?',
      solution: '49 + 36 = 85. The overlap was counted twice, so it is 85 − 79 = <b>6 cm²</b>.' },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Five photos, each <b>10 cm by 10 cm</b>, are pinned in a row on the class noticeboard. Each photo overlaps the next one by a strip <b>2 cm</b> wide. What area of the board do they cover?',
      art: cards([[0, 0, 10, 10, A_, ''], [8, 0, 10, 10, B_, ''], [16, 0, 10, 10, C_, ''], [24, 0, 10, 10, A_, ''], [32, 0, 10, 10, B_, '']], { scale: 7, dims: false, maxw: 330 }), template: '{0} cm²', blanks: [{ answer: 420 }],
      hint: 'There are 4 overlapping strips, each 2 cm by 10 cm.',
      solution: ['5 × 100 = 500 cm².', '4 overlaps × 20 cm² = 80 cm² counted twice.', '500 − 80 = <b>420 cm²</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A rectangle is <b>10 cm by 6 cm</b>. One triangle stands on its bottom side and one hangs from its top side, with their tips on the opposite sides. The two triangles overlap in a region of <b>15 cm²</b>. What area do the triangles cover, and what area of the rectangle is left uncovered?',
      art: rectTriangles(), template: 'Covered: {0} cm² &nbsp; Uncovered: {1} cm²', blanks: [{ answer: 45, label: 'covered' }, { answer: 15, label: 'uncovered' }],
      hint: 'Each triangle has base 10 cm and height 6 cm. What fraction of the rectangle is each?',
      solution: ['Each triangle: 10 × 6 ÷ 2 = 30 cm², half the rectangle.', 'Covered: 30 + 30 − 15 = <b>45 cm²</b>. Uncovered: 60 − 45 = <b>15 cm²</b>.', 'Notice: the uncovered area always equals the overlap!'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Three stickers (a hexagon, a square and a rectangle) each have area <b>50 cm²</b>. Stuck on a book, they cover <b>120 cm²</b>. The parts where <b>exactly two</b> stickers overlap add up to <b>20 cm²</b>. What is the area covered by all three stickers?',
      template: '{0} cm²', blanks: [{ answer: 5 }],
      hint: 'In 50 + 50 + 50, parts under exactly 2 stickers are counted twice, and the part under all 3 is counted three times.',
      solution: ['150 = (covered once) + 2 × (exactly two) + 3 × (all three).', 'Covered = (covered once) + (exactly two) + (all three) = 120.', 'Subtract: 30 = (exactly two) + 2 × (all three) = 20 + 2 × (all three).', 'All three: <b>5 cm²</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two identical right-angled triangles ABC and DEF overlap as shown: DEF is ABC slid <b>3 cm</b> to the right. AB = <b>8 cm</b>, and GE = <b>6 cm</b>. What is the area of the yellow part DGCF?',
      art: slidTriangles(), template: '{0} cm²', blanks: [{ answer: 21 }],
      hint: 'Yellow = triangle DEF − the shared part GEC. And triangle ABC − GEC is the trapezium ABEG. The two triangles are the same size!',
      solution: ['Yellow = DEF − GEC = ABC − GEC = trapezium ABEG.', 'Trapezium ABEG: parallel sides AB = 8 and GE = 6, height BE = 3.', '(8 + 6) × 3 ÷ 2 = <b>21 cm²</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Three square cards have sides 4 cm, 4 cm and 6 cm. Card A and card B overlap by 4 cm², B and C by 6 cm², A and C by 2 cm², and there is a 1 cm² spot where all three overlap. What area do the cards cover?',
      template: '{0} cm²', blanks: [{ answer: 57 }],
      hint: 'A + B + C − (the three pair overlaps) + (the triple overlap).',
      solution: ['16 + 16 + 36 = 68.', '68 − (4 + 6 + 2) = 56.', 'The triple spot was added 3 times and taken away 3 times, so add it back: 56 + 1 = <b>57 cm²</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> uses area from the GDPT 2018 programme: rectangles and squares (Grade 3), triangles and trapeziums (Grade 5), and composite shapes. Inclusion–exclusion itself is Enrichment; it leads to sets (Grade 6) and to union and intersection of sets with Venn diagrams (sơ đồ Ven) in upper secondary (Grade 10).<br><b>Common mistakes:</b> forgetting the overlap is counted twice; for "parts that don\'t overlap", taking the overlap away only once; with three shapes, forgetting to add the triple overlap back.<br><b>Tip:</b> cut overlapping paper shapes and let your child count squares on grid paper to see why the overlap is counted twice.',
};

/* ===================== Maths in Life 3: How Many Kinds of Train Tickets? ===================== */
function line(stations, { w = 340 } = {}) {
  const n = stations.length, gap = (w - 60) / (n - 1); let g = `<line x1="30" y1="40" x2="${w - 30}" y2="40" stroke="#e5537a" stroke-width="6" stroke-linecap="round"/>`;
  stations.forEach((s, i) => { const x = 30 + i * gap; g += `<circle cx="${x}" cy="40" r="9" fill="#fff" stroke="${INK}" stroke-width="2.5"/>` + T(x, 18, s, { size: 12 }) + T(x, 70, String.fromCharCode(65 + i), { size: 14 }); });
  return svg(`0 0 ${w} 80`, g, `A train line with ${n} stations`, `style="max-width:${w}px"`);
}
const STNS = ['Harbour', 'Bay', 'Garden', 'Forest'];
const l3 = {
  id: 'p5L3',
  title: 'Maths in Life: How Many Kinds of Train Tickets?',
  intro: 'A train line needs a ticket for every pair of stations. How many kinds is that? And how does the booking system know if a seat is still free? It uses counting and the overlapping idea from the last topic.',
  skills: ['Counting pairs', 'Overlapping trips', 'Real-life systems'],
  img: { src: 'img/p5/l3-banner.webp', alt: 'A train running along the coast past a city skyline' },
  explore: {
    setup: 'The (make-believe) <b>Coastal Scenic Train</b> runs one way from <b>A</b> Harbour to <b>D</b> Forest, stopping at <b>B</b> Bay and <b>C</b> Garden. A ticket shows where you get on and where you get off. How many kinds of ticket are there?',
    img: { src: 'img/p5/l3-explore.webp', alt: 'A family buys tickets at a seaside station counter while a little scenic train waits by the bay' },
    art: () => line(STNS),
    steps: [
      { who: 'weiming', text: 'From A there are 3 tickets: A→B, A→C, A→D. From B: B→C, B→D. From C: C→D. That is 3 + 2 + 1 = <b>6</b> kinds.' },
      { who: 'leo', text: 'Another way: choose 2 of the 4 stations. The earlier one is where you get on. 4 × 3 ÷ 2 = <b>6</b> pairs.' },
      { who: 'aisyah', mood: 'think', text: 'Mrs Hoa buys A→B and Mr Tuấn buys B→D. Can they have the <b>same seat</b>?' },
      { who: 'chloe', text: 'Yes! Their trips don\'t overlap: Mrs Hoa gets off at B just as Mr Tuấn gets on. But a ticket A→C overlaps both of them.' },
      { who: 'leo', mood: 'think', text: 'Real booking systems check which trips <b>overlap</b>. A seat is free for your trip only if nobody\'s trip on that seat overlaps yours. That\'s inclusion and exclusion at work!' },
    ],
  },
  keys: [
    { title: 'One direction', text: 'n stations → (n − 1) + (n − 2) + … + 1 = n × (n − 1) ÷ 2 kinds of ticket.' },
    { title: 'Both directions', text: 'Double it: n × (n − 1) kinds.' },
    { title: 'Overlapping trips', text: 'Two trips overlap if they share at least one stretch of track between neighbouring stations.' },
    { title: 'Free seats', text: 'Free seats for a trip = all seats − tickets whose trips overlap it (when each ticket uses its own seat).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A train runs one way through <b>5</b> stations. How many kinds of one-way ticket are needed?',
      art: line(['', '', '', '', '']), template: '{0} kinds', blanks: [{ answer: 10 }],
      hint: 'From the first station: 4 tickets. From the second: 3…',
      solution: '4 + 3 + 2 + 1 = <b>10</b> kinds.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The same 5-station line now runs in <b>both</b> directions. How many kinds of ticket now?',
      template: '{0} kinds', blanks: [{ answer: 20 }],
      hint: 'Every one-way ticket has a return partner (A→C and C→A).',
      solution: '10 × 2 = <b>20</b> kinds.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A longer line runs one way through <b>8</b> stations. How many kinds of ticket?',
      template: '{0} kinds', blanks: [{ answer: 28 }],
      hint: '7 + 6 + 5 + … + 1, or 8 × 7 ÷ 2.',
      solution: '8 × 7 ÷ 2 = <b>28</b> kinds.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A one-way line has <b>6</b> stations. A new station is added at the end. How many <b>new</b> kinds of ticket are needed?',
      template: '{0} new kinds', blanks: [{ answer: 6 }],
      hint: 'Which new trips are possible? They all end at the new station.',
      solution: ['Every old station gets one new ticket to the new station: 6 new kinds.', '(Check: 7 × 6 ÷ 2 − 6 × 5 ÷ 2 = 21 − 15 = 6.)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'On a one-way line, <b>6</b> stations are exactly <b>2 km</b> apart. The fare depends only on how far you travel. How many <b>different fares</b> are there?',
      template: '{0} fares', blanks: [{ answer: 5 }],
      hint: 'There are 15 kinds of ticket, but many trips have the same length.',
      solution: 'Trips can be 2, 4, 6, 8 or 10 km long: <b>5</b> different fares.' },
    { id: 'f', level: 3, type: 'blanks', prompt: 'The Coastal Scenic Train (A → B → C → D) has <b>40</b> seats. Tickets sold so far: A→B 6, A→C 5, B→C 4, C→D 7, B→D 3. Each ticket is on its own seat. How many seats are still free for a trip <b>A→B</b>, and for a trip <b>A→D</b>?',
      art: line(STNS), template: 'A→B: {0} free &nbsp; A→D: {1} free', blanks: [{ answer: 29, label: 'free for A→B' }, { answer: 15, label: 'free for A→D' }],
      hint: 'Which tickets use the track between A and B? For A→D, every ticket overlaps.',
      solution: ['Tickets using the A–B stretch: A→B (6) and A→C (5): 11. Free: 40 − 11 = <b>29</b>.', 'Every ticket overlaps A→D: 6 + 5 + 4 + 7 + 3 = 25. Free: 40 − 25 = <b>15</b>.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Which pair of passengers could share one seat on the A → B → C → D train?',
      options: ['A→C and B→D', 'A→B and C→D', 'A→D and B→C', 'B→C and A→C'], answer: 1,
      hint: 'Their trips must not share any stretch of track.',
      solution: 'A→B ends at B and C→D starts at C. No shared track, so <b>A→B and C→D</b> can share a seat.' },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A one-way line needs <b>45</b> kinds of ticket. How many stations does it have?',
      template: '{0} stations', blanks: [{ answer: 10 }],
      hint: 'n × (n − 1) ÷ 2 = 45. Try some numbers.',
      solution: ['n × (n − 1) = 90 = 10 × 9.', 'The line has <b>10</b> stations.'] },
  ],
  adult: '<b>About this page:</b> the train is make-believe, but real seat-booking systems (for the North–South Thống Nhất trains, long-distance coaches and flights) really do track which parts of a journey each seat is booked for, so one seat can be sold several times on one trip.<br><b>Syllabus link:</b> systematic listing and counting; the pairs formula n(n − 1) ÷ 2 is Enrichment, beyond the GDPT 2018 Grade 5 programme (combinations come in upper secondary, Grade 10).<br><b>Common mistakes:</b> counting A→B and B→A as one kind on a two-way line; thinking a seat is taken for the whole journey.',
};

export default { p5t25: t25, p5L3: l3 };
