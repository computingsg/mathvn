// P2 (Grade 2) Unit 7 · Maths Modelling — original content, Vietnamese context.
// Topics: planting trees in a row (gaps and trees); climbing stairs (floors and flights); cutting logs (cuts and pieces);
// Maths Story: counting oranges in 3s, 5s and 7s (remainders).
import { svg, T, INK } from './draw.js';

// a path of length L with trees every d; ends: 'both' | 'none' | 'one'
export function treeRow(n, { ends = 'both', label = '', gapText = '' } = {}) {
  const gaps = ends === 'both' ? n - 1 : ends === 'none' ? n + 1 : n, gw = Math.min(56, 360 / gaps), W = gaps * gw + 40;
  let g = `<line x1="20" y1="70" x2="${20 + gaps * gw}" y2="70" stroke="#c98b4a" stroke-width="5" stroke-linecap="round"/>`;
  g += `<line x1="20" y1="60" x2="20" y2="80" stroke="${INK}" stroke-width="2"/><line x1="${20 + gaps * gw}" y1="60" x2="${20 + gaps * gw}" y2="80" stroke="${INK}" stroke-width="2"/>`;
  const start = ends === 'none' ? 1 : 0;
  for (let i = 0; i < n; i++) {
    const x = 20 + (start + i) * gw;
    g += `<rect x="${x - 2}" y="46" width="4" height="22" fill="#8a5a2b"/><circle cx="${x}" cy="38" r="${Math.min(13, gw / 2 - 2)}" fill="#3dbb6b" stroke="${INK}" stroke-width="1.6"/>`;
  }
  if (gapText) for (let i = 0; i < gaps; i++) g += T(20 + (i + 0.5) * gw, 94, gapText, { size: 11, fill: '#4a5670' });
  return svg(`0 0 ${W} 102`, g, label || `${n} trees along a path, ${gaps} gaps`, `style="max-width:${Math.min(W, 420)}px"`);
}
// a staircase between floors: floors from 1 to n, with flights between
function floors(n, { label = '', mark = [] } = {}) {
  const fh = 30, W = 220, H = n * fh + 16;
  let g = '';
  for (let f = 1; f <= n; f++) {
    const y = H - 8 - (f - 1) * fh;
    g += `<line x1="20" y1="${y}" x2="110" y2="${y}" stroke="${INK}" stroke-width="2.4"/>` + T(130, y + 5, `Level ${f}`, { size: 13, anchor: 'start', fill: mark.includes(f) ? '#ff6b5b' : INK });
    if (f < n) g += `<path d="M30 ${y} l12 -7 l12 -7 l12 -7 l12 -7" fill="none" stroke="#4aa8ff" stroke-width="2.4"/>`;
  }
  return svg(`0 0 ${W} ${H}`, g, label || `A building with levels 1 to ${n} and a flight of stairs between each pair of levels`, 'style="max-width:220px"');
}
// a log with k cuts
function logCuts(k, { label = '' } = {}) {
  const W = 340, L = 300;
  let g = `<rect x="20" y="20" width="${L}" height="36" rx="18" fill="#c98b4a" stroke="${INK}" stroke-width="2"/><ellipse cx="${20 + L - 6}" cy="38" rx="10" ry="18" fill="#e7b57a" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 1; i <= k; i++) { const x = 20 + (L * i) / (k + 1); g += `<line x1="${x}" y1="12" x2="${x}" y2="64" stroke="#ff6b5b" stroke-width="3" stroke-dasharray="5 4"/>`; }
  return svg(`0 0 ${W} 72`, g, label || `A log with ${k} cuts marked, making ${k + 1} pieces`, 'style="max-width:340px"');
}
// oranges in groups of g with r left over
function groupsOf(n, gsize, { label = '' } = {}) {
  const full = Math.floor(n / gsize), left = n % gsize, r = 6;
  let g = '', x = 8;
  for (let k = 0; k < full; k++) {
    const w = Math.min(gsize, 4) * 14 + 8, rows = Math.ceil(gsize / 4);
    g += `<rect x="${x}" y="6" width="${w}" height="${rows * 14 + 8}" rx="8" fill="#fff7e8" stroke="#c9a96b" stroke-width="1.4"/>`;
    for (let i = 0; i < gsize; i++) g += `<circle cx="${x + 11 + (i % 4) * 14}" cy="${17 + Math.floor(i / 4) * 14}" r="${r}" fill="#ffb347" stroke="${INK}" stroke-width="1.2"/>`;
    x += w + 6;
  }
  for (let i = 0; i < left; i++) g += `<circle cx="${x + 10 + i * 15}" cy="17" r="${r}" fill="#ff6b5b" stroke="${INK}" stroke-width="1.2"/>`;
  x += left * 15 + 16;
  return svg(`0 0 ${x} ${Math.ceil(gsize / 4) * 14 + 20}`, g, label || `${n} oranges in groups of ${gsize}, with ${left} left over`, `style="max-width:${Math.min(x, 420)}px"`);
}

// ---------- t17 · Planting trees in a row ----------
const t17 = {
  id: 'p2t17',
  title: 'Planting Trees in a Row',
  intro: 'When things are placed along a line at equal distances, count the <b>gaps</b> first: gaps = length ÷ distance. If there is a tree at <b>both ends</b>, trees = gaps + 1. If there are <b>no</b> trees at the ends, trees = gaps − 1. Around a <b>circle</b>, trees = gaps.',
  skills: ['Count the gaps', 'Both ends: + 1', 'No ends: − 1'],
  img: { src: 'img/p2/t17-banner.webp', alt: 'Park workers in green shirts and conical hats plant a row of young trees beside the Hàn River in Đà Nẵng, with the Dragon Bridge behind.' },
  explore: {
    setup: 'Park workers plant trees along one side of a <b>20 m</b> path in a park in Đà Nẵng. There is a tree at <b>both ends</b>, and the trees are <b>5 m</b> apart. How many trees do they plant?',
    img: { src: 'img/p2/t17-explore.webp', alt: 'A park worker digs a hole for a young tree while Y Đăm and Mỷ watch beside a measuring tape laid along the path, with three trees waiting to be planted.' },
    art: () => treeRow(5, { ends: 'both', gapText: '5 m', label: '5 trees along a 20 m path with a tree at both ends and 4 gaps of 5 m' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '20 ÷ 5 = 4, so 4 trees?' },
      { who: 'leo', mood: 'teach', text: 'Careful! 20 ÷ 5 = 4 counts the <b>gaps</b>, not the trees. Let\'s draw it.' },
      { who: 'chloe', text: 'Tree, gap, tree, gap, tree, gap, tree, gap, tree. There\'s an extra tree at the end: <b>5 trees</b>.' },
      { who: 'leo', mood: 'teach', text: 'With trees at both ends, trees = gaps + 1. With no trees at the ends, trees = gaps − 1 = 3.' },
      { who: 'aisyah', mood: 'happy', text: 'Just like my fingers: 5 fingers have 4 gaps between them!' },
    ],
  },
  keys: [
    { title: 'Gaps first', text: 'Number of gaps = length ÷ distance between trees.' },
    { title: 'Both ends', text: 'Trees = gaps + 1.' },
    { title: 'No ends', text: 'Trees = gaps − 1.' },
    { title: 'Round a circle', text: 'The start and end are the same place, so trees = gaps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'For National Day (2 September), flags are placed along a <b>30 m</b> village road, <b>10 m</b> apart, with a flag at both ends. How many flags?',
      template: '{0} flags', blanks: [{ answer: 4 }], hint: '30 ÷ 10 = 3 gaps.', solution: ['3 gaps, flags at both ends: 3 + 1 = <b>4</b> flags.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'There are <b>6</b> lamp posts in a row, with <b>5 m</b> between each pair. How far is it from the first to the last lamp post?',
      art: treeRow(6, { ends: 'both', label: '6 posts in a row with 5 gaps' }),
      template: '{0} m', blanks: [{ answer: 25 }], hint: '6 posts have 5 gaps.', solution: ['5 gaps × 5 m = <b>25 m</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Trees are planted between two buildings <b>24 m</b> apart, every <b>4 m</b>. There are <b>no</b> trees next to the buildings. How many trees?',
      art: treeRow(5, { ends: 'none', label: 'Trees between two end posts, with no trees at the ends' }),
      template: '{0} trees', blanks: [{ answer: 5 }], hint: '24 ÷ 4 = 6 gaps.', solution: ['6 gaps, no trees at the ends: 6 − 1 = <b>5</b> trees.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>8</b> pupils in áo dài stand in a line for a Tết photo, <b>1 m</b> apart. How long is the line from the first pupil to the last?',
      template: '{0} m', blanks: [{ answer: 7 }], hint: '8 pupils, 7 gaps.', solution: ['7 gaps × 1 m = <b>7 m</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Pots of kumquat trees are placed around a round fountain <b>36 m</b> around, every <b>3 m</b>. How many pots?',
      template: '{0} pots', blanks: [{ answer: 12 }], hint: 'Around a circle, pots = gaps.', solution: ['36 ÷ 3 = 12 gaps, so <b>12</b> pots.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Flame trees (<i>phượng</i>) are planted on <b>both sides</b> of a <b>40 m</b> school road, every <b>10 m</b>, with trees at both ends. How many trees altogether?',
      template: '{0} trees', blanks: [{ answer: 10 }], hint: 'Work out one side first.', solution: ['One side: 40 ÷ 10 = 4 gaps, 4 + 1 = 5 trees.', 'Both sides: 5 × 2 = <b>10</b> trees.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A row of <b>10</b> areca palms (<i>cau</i>) has a tree at both ends. The trees are <b>3 m</b> apart. How long is the row?',
      template: '{0} m', blanks: [{ answer: 27 }], hint: 'How many gaps do 10 trees have?', solution: ['10 trees, 9 gaps.', '9 × 3 m = <b>27 m</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ walks along a row of trees. It takes her <b>8</b> seconds to walk from the 1st tree to the 5th tree. At the same speed, how long does it take from the 1st tree to the 9th tree?',
      template: '{0} seconds', blanks: [{ answer: 16 }], hint: '1st to 5th is 4 gaps.', solution: ['4 gaps take 8 seconds, so 1 gap takes 2 seconds.', '1st to 9th is 8 gaps: 8 × 2 = <b>16</b> seconds.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A <b>20 m</b> path already has a tree at both ends, <b>10 m</b> apart. The workers want trees every <b>5 m</b> instead. How many <b>more</b> trees must they plant?',
      template: '{0} more', blanks: [{ answer: 2 }], hint: 'Count the trees needed every 5 m, then take away the trees already there.', solution: ['Every 10 m: 20 ÷ 10 + 1 = 3 trees.', 'Every 5 m: 20 ÷ 5 + 1 = 5 trees.', '5 − 3 = <b>2</b> more.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not named in the GDPT 2018 programme; it uses Grade 2 multiplication and division and the strategy "draw a diagram". It is the classic Vietnamese enrichment "bài toán trồng cây" (tree-planting problem). The "fence-post problem" is a classic source of off-by-one mistakes, even for adults.<br><b>Common mistakes:</b> answering with the number of gaps instead of trees; forgetting that a circle has no ends.<br><b>Tip:</b> draw a small version first (for example, 10 m with trees every 5 m) and count.',
};

// ---------- t18 · Climbing stairs ----------
const t18 = {
  id: 'p2t18',
  title: 'Climbing Stairs',
  intro: 'From level 1 to level 3, you climb <b>2</b> flights of stairs, not 3! The number of flights = top level − bottom level. Like the gaps between trees, the <b>flights</b> are what take time and steps.',
  skills: ['Flights = top − bottom', 'Time per flight', 'Work it out for any level'],
  img: { src: 'img/p2/t18-banner.webp', alt: 'A cut-away apartment block (chung cư): the lift on the ground floor is closed off with a barrier and cones, so residents climb the stairs carrying shopping and a pot of orchids.' },
  explore: {
    setup: 'The lift in Minh\'s apartment block in Hà Nội is being repaired. He walks up from level <b>1</b> to level <b>4</b> in <b>6</b> minutes. He is bringing Grandma, who lives on level 7, a packet of xôi (sticky rice) for lunch. At the same speed, how long will it take him to walk from level 1 to level <b>7</b>?',
    img: { src: 'img/p2/t18-explore.webp', alt: 'Minh, hot and tired in his school uniform, checks his watch on the stair landing of his apartment block while sparrows sit on the ledge.' },
    art: () => floors(7, { mark: [1, 4, 7], label: 'A staircase from level 1 to level 7: 3 flights to level 4 and 6 flights to level 7' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Level 4 in 6 minutes… so each level takes 6 ÷ 4 minutes?' },
      { who: 'leo', mood: 'teach', text: 'From level 1 to level 4, how many <b>flights</b> did you climb? You started on level 1, so it\'s 4 − 1 = <b>3</b> flights.' },
      { who: 'chloe', text: '3 flights in 6 minutes means <b>2 minutes</b> per flight.' },
      { who: 'leo', mood: 'teach', text: 'Level 1 to level 7 is 7 − 1 = <b>6</b> flights. 6 × 2 = <b>12 minutes</b>.' },
      { who: 'weiming', mood: 'happy', text: 'Not 6 ÷ 4 × 7. The ground floor doesn\'t need climbing!' },
    ],
  },
  keys: [
    { title: 'Count flights', text: 'Level 1 to level n has n − 1 flights.' },
    { title: 'Per flight', text: 'Time for one flight = time ÷ number of flights.' },
    { title: 'Between two levels', text: 'Level 3 to level 8: 8 − 3 = 5 flights.' },
    { title: 'Steps', text: 'Total steps = steps per flight × number of flights.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many flights of stairs are there from level 1 to level 5?',
      template: '{0} flights', blanks: [{ answer: 4 }], hint: '5 − 1.', solution: ['5 − 1 = <b>4</b> flights.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Each flight has <b>10</b> steps. How many steps from level 1 to level 4?',
      template: '{0} steps', blanks: [{ answer: 30 }], hint: 'Level 1 to level 4 is 3 flights.', solution: ['3 × 10 = <b>30</b> steps.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Mai climbs <b>1</b> flight in <b>2</b> minutes. How long from level 1 to level 6?',
      template: '{0} minutes', blanks: [{ answer: 10 }], hint: '5 flights.', solution: ['6 − 1 = 5 flights; 5 × 2 = <b>10</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Y Đăm walks from level 1 to level 3 in <b>4</b> minutes. How long will he take from level 1 to level 9?',
      template: '{0} minutes', blanks: [{ answer: 16 }], hint: 'Level 1 to 3 is 2 flights.', solution: ['2 flights in 4 minutes: 2 minutes per flight.', 'Level 1 to 9 is 8 flights: 8 × 2 = <b>16</b> minutes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ lives on level <b>8</b>. Her friend lives on level <b>3</b>. Each flight has <b>12</b> steps. How many steps does Mỷ walk down to visit her friend?',
      template: '{0} steps', blanks: [{ answer: 60 }], hint: '8 − 3 = 5 flights.', solution: ['5 × 12 = <b>60</b> steps.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'From level 1, Minh climbs <b>45</b> steps. Each flight has <b>15</b> steps. Which level is he on now?',
      template: 'level {0}', blanks: [{ answer: 4 }], hint: '45 ÷ 15 = 3 flights. Start counting from level 1.', solution: ['3 flights up from level 1 is level 1 + 3 = <b>level 4</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The lift takes <b>3</b> seconds per level. Going from level 2 to level 10 takes how long?',
      template: '{0} seconds', blanks: [{ answer: 24 }], hint: '10 − 2 = 8 levels to pass.', solution: ['8 × 3 = <b>24</b> seconds.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mai climbs from level 1 to level 5 in <b>8</b> minutes. Her brother is twice as fast. How long does he take from level 1 to level 9?',
      template: '{0} minutes', blanks: [{ answer: 8 }], hint: 'First, how long does one flight take Mai?', solution: ['Mai: 4 flights in 8 minutes, 2 minutes per flight.', 'Her brother: 1 minute per flight.', 'Level 1 to 9 is 8 flights: <b>8</b> minutes.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'The old clock in the school hall strikes <b>4</b> times at 4 o\'clock, and it takes <b>6</b> seconds from the first strike to the last. How long does it take to strike <b>7</b> times at 7 o\'clock?',
      template: '{0} seconds', blanks: [{ answer: 12 }], hint: 'Count the gaps between strikes, like flights between levels.', solution: ['4 strikes have 3 gaps: 6 ÷ 3 = 2 seconds per gap.', '7 strikes have 6 gaps: 6 × 2 = <b>12</b> seconds.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not named in the GDPT 2018 programme; it is the same "gaps" idea as Planting Trees in a Row, using Grade 2 multiplication and division (tables of 2 and 5) and Grade 3 tables.<br><b>Common mistakes:</b> dividing by the level number (4) instead of the number of flights (3).<br><b>Tip:</b> draw the levels as lines and the flights as the spaces between them.',
};

// ---------- t19 · Cutting logs ----------
const t19 = {
  id: 'p2t19',
  title: 'Cutting Logs',
  intro: 'Cutting a log <b>once</b> makes <b>2</b> pieces. Each extra cut adds one more piece, so <b>pieces = cuts + 1</b> and <b>cuts = pieces − 1</b>. If each cut takes the same time, the total time depends on the number of <b>cuts</b>.',
  skills: ['Pieces = cuts + 1', 'Time per cut', 'Draw the log'],
  img: { src: 'img/p2/t19-banner.webp', alt: 'Children at a Young Pioneer camp (trại Đội) set up tents in a green park: one hammers in a tent peg, one carries firewood to a stone fire ring, and a stack of logs waits nearby.' },
  explore: {
    img: { src: 'img/p2/t19-explore.webp', alt: 'At the Young Pioneers\' camp, a camp leader saws a log on a sawhorse while Mai, Y Đăm and Mỷ, in red scarves, watch.' },
    setup: 'For the Young Pioneers\' (Đội Thiếu niên) campfire night, a camp leader saws a log into <b>4</b> pieces. Each cut takes <b>3</b> minutes. How long does she spend sawing?',
    art: () => logCuts(3, { label: 'A log with 3 cut lines, making 4 pieces' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '4 pieces × 3 minutes = 12 minutes?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s look at the picture. To get 4 pieces, how many <b>cuts</b> do you need?' },
      { who: 'arjun', text: 'One, two, three cuts! The last piece doesn\'t need a cut.' },
      { who: 'leo', mood: 'teach', text: 'Yes: cuts = pieces − 1 = <b>3</b>. So the time is 3 × 3 = <b>9 minutes</b>.' },
      { who: 'chloe', mood: 'happy', text: 'It\'s the trees-and-gaps idea again: the cuts are like the gaps!' },
    ],
  },
  keys: [
    { title: 'One cut, two pieces', text: 'Each cut adds one piece.' },
    { title: 'Pieces = cuts + 1', text: '5 cuts make 6 pieces.' },
    { title: 'Cuts = pieces − 1', text: 'For 8 pieces, make 7 cuts.' },
    { title: 'Time', text: 'Total time = number of cuts × time for one cut.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A bamboo pole is cut <b>5</b> times. How many pieces are there?',
      template: '{0} pieces', blanks: [{ answer: 6 }], hint: 'Pieces = cuts + 1.', solution: ['5 + 1 = <b>6</b> pieces.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'To cut a stick of sugar cane into <b>7</b> pieces, how many cuts are needed?',
      template: '{0} cuts', blanks: [{ answer: 6 }], hint: 'Cuts = pieces − 1.', solution: ['7 − 1 = <b>6</b> cuts.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Each cut takes <b>2</b> minutes. How long does it take to cut a log into <b>5</b> pieces?',
      template: '{0} minutes', blanks: [{ answer: 8 }], hint: '5 pieces need 4 cuts.', solution: ['4 cuts × 2 minutes = <b>8</b> minutes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A <b>12 m</b> bamboo pole is cut into pieces that are each <b>2 m</b> long, to mend a monkey bridge (<i>cầu khỉ</i>). How many cuts are needed?',
      template: '{0} cuts', blanks: [{ answer: 5 }], hint: 'First, how many pieces?', solution: ['12 ÷ 2 = 6 pieces.', '6 − 1 = <b>5</b> cuts.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Uncle Ba cuts a log into <b>3</b> pieces in <b>10</b> minutes. How long will it take him to cut another log into <b>6</b> pieces?',
      template: '{0} minutes', blanks: [{ answer: 25 }], hint: '3 pieces is 2 cuts.', solution: ['2 cuts take 10 minutes, so 1 cut takes 5 minutes.', '6 pieces need 5 cuts: 5 × 5 = <b>25</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mỷ cuts a long strip of paper <b>4</b> times. Then she cuts <b>every</b> piece once more. How many pieces does she have now?',
      template: '{0} pieces', blanks: [{ answer: 10 }], hint: 'After 4 cuts she has 5 pieces. Each of those becomes 2.', solution: ['4 cuts: 5 pieces.', 'Cutting each piece once: 5 × 2 = <b>10</b> pieces.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'It took <b>24</b> minutes to cut a log into pieces. Each cut takes <b>4</b> minutes. How many pieces are there?',
      template: '{0} pieces', blanks: [{ answer: 7 }], hint: 'Number of cuts first: 24 ÷ 4.', solution: ['24 ÷ 4 = 6 cuts.', '6 + 1 = <b>7</b> pieces.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A <b>round</b> mooncake is cut from the centre to the edge <b>6</b> times. How many slices are there?',
      template: '{0} slices', blanks: [{ answer: 6 }], hint: 'Like trees round a circle: the start joins up with the end.', solution: ['Around a circle, slices = cuts: <b>6</b> slices.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two workers saw logs. Mr Tuấn cuts a log into <b>4</b> pieces in <b>9</b> minutes. Lò Văn Pọm cuts a log into <b>3</b> pieces in <b>8</b> minutes. Who is faster, and how many minutes does a cut take him?',
      template: 'the faster one takes {0} minutes per cut', blanks: [{ answer: 3 }], hint: 'Mr Tuấn makes 3 cuts. Pọm makes 2 cuts.', solution: ['Mr Tuấn: 9 ÷ 3 = 3 minutes per cut.', 'Pọm: 8 ÷ 2 = 4 minutes per cut.', 'Mr Tuấn is faster: <b>3</b> minutes per cut.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not named in the GDPT 2018 programme; it is the third "gaps" model after trees and stairs (Vietnamese enrichment books call it "bài toán cưa gỗ"), using Grade 2 × and ÷.<br><b>Common mistakes:</b> using the number of pieces instead of the number of cuts.<br><b>Tip:</b> cut a strip of paper and count the cuts and pieces together.',
};

// ---------- S2 · Maths Story: counting oranges in 3s, 5s and 7s ----------
const S2 = {
  id: 'p2S2',
  title: 'Counting Oranges in 3s, 5s and 7s',
  intro: 'Nearly 1700 years ago, a Chinese maths book asked: "There are some things. Counting in 3s leaves 2. Counting in 5s leaves 3. Counting in 7s leaves 2. How many things?" You can solve it by <b>listing</b> the numbers that fit each clue and finding the <b>first</b> number on every list.',
  skills: ['Left over when grouping', 'List the numbers that fit', 'Find the number on every list'],
  img: { src: 'img/p2/s2-banner.webp', alt: 'Lâm Gia Hào\'s family visits the grandparents at Tết in TP. Hồ Chí Minh: the children offer mandarin oranges while the grandparents hold lì xì (red envelopes), beside yellow apricot blossom and a kumquat tree, with bánh chưng and oranges on the table.' },
  explore: {
    setup: 'Before Tết, Minh\'s grandmother packs mandarin oranges. "If I pack them in <b>3s</b>, <b>2</b> are left over. In <b>5s</b>, <b>3</b> are left over. In <b>7s</b>, <b>2</b> are left over. I have fewer than 50." How many oranges does she have?',
    img: { src: 'img/p2/s2-explore.webp', alt: 'Minh and his grandmother pack mandarin oranges from a big basket into red net bags, with small groups of oranges left on the table.' },
    art: () => groupsOf(23, 5, { label: '23 oranges in groups of 5: 4 groups with 3 left over' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Three clues at once! Where do I start?' },
      { who: 'leo', mood: 'teach', text: 'Start with the <b>7s</b>, because there are fewer numbers to try. In 7s with 2 left over: 2, 9, 16, 23, 30, 37, 44.' },
      { who: 'aisyah', text: 'Now check the 5s clue: which of them leave 3? 23 (4 fives and 3) and… 44? No, 44 leaves 4. Only 23!' },
      { who: 'leo', mood: 'teach', text: 'Check the 3s: 23 = 7 threes and <b>2</b> left over ✓. So grandmother has <b>23</b> oranges.' },
      { who: 'chloe', mood: 'happy', text: 'The next answer would be 23 + 105 = 128, because 3 × 5 × 7 = 105. But she has fewer than 50!' },
    ],
  },
  keys: [
    { title: 'Left over', text: '23 in 5s is 4 fives and 3 left over.' },
    { title: 'List one clue', text: 'Write the numbers that fit the biggest group size first.' },
    { title: 'Test the others', text: 'Cross out the numbers that break a clue.' },
    { title: 'Repeats', text: 'Answers repeat every 3 × 5 × 7 = 105.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>17</b> oranges are packed in <b>5s</b>. How many bags, and how many are left over?',
      art: groupsOf(17, 5, { label: '17 oranges in groups of 5: 3 groups with 2 left over' }),
      template: '{0} bags and {1} left over', blanks: [{ answer: 3, label: 'bags' }, { answer: 2, label: 'left over' }], hint: '5, 10, 15…', solution: ['3 fives = 15, and 17 − 15 = <b>2</b> left over.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Which number <b>less than 20</b> leaves <b>1</b> when grouped in <b>3s</b> and <b>1</b> when grouped in <b>5s</b>? (Not 1.)',
      template: '{0}', blanks: [{ answer: 16 }], hint: 'In 5s leaving 1: 6, 11, 16.', solution: ['6 in 3s leaves 0. 11 in 3s leaves 2. 16 in 3s leaves 1 ✓', 'The answer is <b>16</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A number less than 15 leaves <b>2</b> in 3s and <b>2</b> in 4s. What is it? (Not 2.)',
      template: '{0}', blanks: [{ answer: 14 }], hint: 'Numbers that leave 2 in 4s: 2, 6, 10, 14.', solution: ['6 and 10 in 3s leave 0 and 1. 14 in 3s leaves 2 ✓', 'The answer is <b>14</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mỷ\'s class lines up. In rows of <b>2</b>, <b>1</b> pupil is left. In rows of <b>5</b>, none are left. There are between 20 and 30 pupils. How many?',
      template: '{0} pupils', blanks: [{ answer: 25 }], hint: 'Multiples of 5 between 20 and 30: 20, 25, 30. Which is odd?', solution: ['20 and 30 are even. <b>25</b> is odd, so rows of 2 leave 1 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A number leaves <b>3</b> in 4s and <b>3</b> in 5s. It is between 20 and 30. What is it?',
      template: '{0}', blanks: [{ answer: 23 }], hint: 'If both leave 3, then the number − 3 is in both the 4 and 5 times tables.', solution: ['Number − 3 must be a multiple of 4 and of 5: 20.', 'So the number is 20 + 3 = <b>23</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Lychees are shared among <b>3</b> friends, and <b>1</b> is left. Shared among <b>4</b> friends, <b>1</b> is left. What is the smallest number of lychees, if there are more than 10?',
      template: '{0}', blanks: [{ answer: 13 }], hint: 'Number − 1 is in both the 3 and 4 times tables.', solution: ['Number − 1 = 12 (in both tables).', 'The number is <b>13</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'In the story, what is the <b>second</b> smallest number of oranges that fits all three clues?',
      template: '{0}', blanks: [{ answer: 128 }], hint: 'Answers repeat every 3 × 5 × 7.', solution: ['3 × 5 × 7 = 105.', '23 + 105 = <b>128</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A number leaves <b>1</b> in 2s, <b>2</b> in 3s and <b>3</b> in 4s. What is the smallest such number?',
      template: '{0}', blanks: [{ answer: 11 }], hint: 'Each time, it is 1 less than a full group. So number + 1 fits 2s, 3s and 4s exactly.', solution: ['Number + 1 is in the 2, 3 and 4 times tables: 12.', 'Number = <b>11</b>. Check: 11 = 5 twos + 1, 3 threes + 2, 2 fours + 3 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Auntie Hằng bakes fewer than 40 mooncakes for the Mid-Autumn Festival. In boxes of <b>6</b>, <b>4</b> are left. In boxes of <b>5</b>, <b>3</b> are left. How many mooncakes?',
      template: '{0} mooncakes', blanks: [{ answer: 28 }], hint: 'Boxes of 6 with 4 left: 4, 10, 16, 22, 28, 34.', solution: ['Check boxes of 5: 4 (left 4), 10 (0), 16 (1), 22 (2), 28 (3 ✓), 34 (4).', 'Auntie Hằng has <b>28</b> mooncakes.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: not a GDPT 2018 topic. It practises the times tables and the idea of a remainder (division with a remainder, phép chia có dư, is <b>Grade 3</b> in the GDPT 2018 programme).<br><b>Where the idea comes from:</b> the problem is from the <i>Sunzi Suanjing</i> (about the 3rd–5th century). Its method became the Chinese Remainder Theorem, still used in computer science today.<br><b>Common mistakes:</b> stopping after checking only two clues.<br><b>Tip:</b> use counters and actually make the groups.',
};

export default { p2t17: t17, p2t18: t18, p2t19: t19, p2S2: S2 };
