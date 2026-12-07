// P5 Unit 9 · Addition Principle (counting shortest routes) — original content, Vietnamese context.
import { fig, T, INK, svg } from './draw.js';

const rect = (w, h, holes = []) => { const out = []; for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) if (!holes.some(([a, b]) => a === x && b === y)) out.push([x, y]); return out; };
const key = p => p.join(',');

// Edges of a map made of unit cells (plus optional diagonals), minus cut edges.
function edgesOf(cells, { diag = [], cuts = [] } = {}) {
  const E = new Map();
  const add = (a, b) => E.set(key(a) + '>' + key(b), [a, b]);
  for (const [x, y] of cells) { add([x, y], [x + 1, y]); add([x, y], [x, y + 1]); add([x, y + 1], [x + 1, y + 1]); add([x + 1, y], [x + 1, y + 1]); }
  for (const [x, y] of diag) add([x, y], [x + 1, y + 1]);
  for (const [a, b] of cuts) E.delete(key(a) + '>' + key(b));
  return [...E.values()];
}
// Number of shortest routes from `from` to every point (moving right / up / along given diagonals).
function countAll(edges, from, blocked = []) {
  const memo = new Map(), bl = new Set(blocked.map(key));
  const f = p => { const k = key(p); if (memo.has(k)) return memo.get(k); let v = 0;
    if (bl.has(k)) v = 0; else if (k === key(from)) v = 1; else for (const [a, b] of edges) if (key(b) === k) v += f(a);
    memo.set(k, v); return v; };
  return f;
}
// Draw a route map. Counts (if asked) are computed, not typed in, so they always match the picture.
function routeMap(cells, { from = [0, 0], to, diag = [], cuts = [], blocked = [], marks = {}, counts = false, holes = [], scale = 46, maxw = 330, label = 'route map', fromLab = 'A', toLab = 'B' } = {}) {
  const F = fig({ scale, pad: 30, maxw, label });
  for (const [x, y] of holes) F.rect(x, y, 1, 1, { fill: '#9fd3ff', stroke: 'none', sw: 0 });
  const edges = edgesOf(cells, { diag, cuts });
  for (const [a, b] of edges) F.line(a, b, { sw: 2.2 });
  for (const [a, b] of cuts) { const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; F.line(a, b, { stroke: '#ffffff', sw: 4 }); F.line(a, b, { stroke: '#e5537a', sw: 2.5, dash: '5 4' }); F.text(m, '✖', { size: 14, fill: '#e5537a', dy: -1 }); }
  for (const p of blocked) F.text(p, '✖', { size: 18, fill: '#e5537a', dy: -1 });
  if (counts) { const f = countAll(edges, from, blocked); const pts = new Map(); edges.forEach(([a, b]) => { pts.set(key(a), a); pts.set(key(b), b); });
    for (const p of pts.values()) F.text(p, String(f(p)), { size: 12, dx: 9, dy: -9, fill: '#0b7a73' }); }
  F.dot(from, { r: 6, fill: '#ff8fb1' }).text(from, fromLab, { dx: -16, dy: 6, size: 14 });
  F.dot(to, { r: 6, fill: '#7fd4cf' }).text(to, toLab, { dx: 17, dy: 6, size: 14 });
  for (const [k, lab] of Object.entries(marks)) { const p = k.split(',').map(Number); F.dot(p, { r: 5, fill: '#ffc94a' }).text(p, lab, { dx: 11, dy: 12, size: 13 }); }
  return F.render();
}
// letters in a triangle: row i has i+1 copies of word[i]
function letterTriangle(word) {
  const n = word.length, dx = 34, dy = 34; let g = '';
  for (let r = 0; r < n; r++) for (let i = 0; i <= r; i++) {
    const x = 20 + (n - 1) * dx / 2 + (i - r / 2) * dx, y = 26 + r * dy;
    if (r < n - 1) { g += `<line x1="${x}" y1="${y + 6}" x2="${x - dx / 2}" y2="${y + dy - 12}" stroke="#c9c9c9" stroke-width="2"/><line x1="${x}" y1="${y + 6}" x2="${x + dx / 2}" y2="${y + dy - 12}" stroke="#c9c9c9" stroke-width="2"/>`; }
    g += `<circle cx="${x}" cy="${y}" r="12" fill="#fff6e4" stroke="${INK}" stroke-width="1.5"/>` + T(x, y + 5, word[r], { size: 13 });
  }
  const W = 40 + (n - 1) * dx;
  return svg(`0 0 ${W} ${20 + n * dy}`, g, `Letters of ${word} arranged in a triangle`, `style="max-width:${Math.min(320, W + 20)}px"`);
}
// a 2x2x2 block of cubes with corners A and B
function cubeBlock() {
  const s = 46, ox = 30, oy = 120, dx = 26, dy = -20; let g = '';
  const P = (x, y, z) => [ox + x * s + z * dx, oy - y * s + z * dy];
  const L = (a, b, c = INK, w = 2) => `<line x1="${P(...a)[0]}" y1="${P(...a)[1]}" x2="${P(...b)[0]}" y2="${P(...b)[1]}" stroke="${c}" stroke-width="${w}"/>`;
  for (let i = 0; i <= 2; i++) for (let j = 0; j <= 2; j++) { g += L([0, i, j], [2, i, j], '#999', 1.5) + L([i, 0, j], [i, 2, j], '#999', 1.5) + L([i, j, 0], [i, j, 2], '#999', 1.5); }
  const A = P(0, 0, 0), B = P(2, 2, 2);
  g += `<circle cx="${A[0]}" cy="${A[1]}" r="6" fill="#ff8fb1" stroke="${INK}"/><circle cx="${B[0]}" cy="${B[1]}" r="6" fill="#7fd4cf" stroke="${INK}"/>` + T(A[0] - 10, A[1] + 16, 'A', { size: 14 }) + T(B[0] + 12, B[1] - 6, 'B', { size: 14 });
  return svg('0 0 230 150', g, 'A 2 by 2 by 2 block of cubes with corner A at the front bottom left and B at the back top right', 'style="max-width:240px"');
}

/* ===================== Topic 22: Counting Shortest Routes ===================== */
const t22 = {
  id: 'p5t22',
  title: 'Counting Shortest Routes',
  intro: 'How many different shortest ways are there to walk from home to school on a grid of streets? Too many to draw one by one, but a clever <b>adding trick</b> counts them all.',
  skills: ['Addition principle', 'Labelling points', 'Grids'],
  img: { src: 'img/p5/t22-banner.webp', alt: 'A grid of streets between colourful apartment blocks, a school and small parks in a city neighbourhood, seen from above' },
  explore: {
    setup: 'Mai walks from her apartment block <b>A</b> to the metro station <b>B</b> in Hồ Chí Minh City. The paths make a grid, 4 blocks across and 2 blocks up. She always walks <b>right</b> or <b>up</b>, so every route is a shortest route. How many different shortest routes are there?',
    img: { src: 'img/p5/t22-explore.webp', alt: 'Mai walks along tree-lined streets from her apartment block towards a metro station in Ho Chi Minh City' },
    art: () => routeMap(rect(4, 2), { to: [4, 2] }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'I tried drawing them all and lost count after 9!' },
      { who: 'leo', text: 'Let\'s count for every corner instead. Along the bottom edge and the left edge there is only <b>1</b> way to reach each corner: go straight.' },
      { who: 'weiming', text: 'To reach any other corner, the last step comes either from the <b>left</b> or from <b>below</b>. So the number there is the <b>sum</b> of those two numbers.' },
      { who: 'chloe', text: 'Fill in the numbers row by row… the corner at B gets <b>15</b>!', art: () => routeMap(rect(4, 2), { to: [4, 2], counts: true }) },
      { who: 'leo', mood: 'think', text: 'This is the <b>addition principle</b>: if a job can be done in one group of ways OR another group of ways (and they don\'t overlap), add them.' },
    ],
  },
  keys: [
    { title: 'Edges get 1', text: 'Every corner on the starting edges can be reached in exactly 1 way.' },
    { title: 'Add left + below', text: 'Every other corner = (number at the corner to its left) + (number at the corner below it).' },
    { title: 'Must pass through C', text: 'Count A to C, then C to B, and multiply. Or label C\'s "neighbours" as 0 except the routes through C.' },
    { title: 'Cannot pass through', text: 'Mark a blocked corner as 0 and keep adding.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many shortest routes are there from A to B on this 2 by 2 grid?',
      art: routeMap(rect(2, 2), { to: [2, 2], maxw: 200 }), template: '{0} routes', blanks: [{ answer: 6 }],
      hint: 'Write 1 along the bottom and left edges, then add.',
      solution: ['Bottom row: 1, 1, 1. Next row: 1, 2, 3. Top row: 1, 3, <b>6</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many shortest routes are there from A to B on this 3 by 3 grid?',
      art: routeMap(rect(3, 3), { to: [3, 3], maxw: 240 }), template: '{0} routes', blanks: [{ answer: 20 }],
      hint: 'Rows of numbers: 1 1 1 1, then 1 2 3 4, then 1 3 6 10…',
      solution: ['Rows: 1 1 1 1 → 1 2 3 4 → 1 3 6 10 → 1 4 10 <b>20</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'On a grid where you may only go right or up, a corner has the number 6 on its left and 4 below it. What number goes on this corner?',
      options: ['6', '10', '24'], answer: 1,
      hint: 'Every route into this corner arrives from the left OR from below.',
      solution: 'Routes from the left (6) plus routes from below (4): <b>10</b>. We add because each route comes one way or the other, never both.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A grid of paths is <b>5</b> blocks across and <b>3</b> blocks up. How many shortest routes from the bottom-left corner to the top-right corner?',
      art: routeMap(rect(5, 3), { to: [5, 3], maxw: 300 }), template: '{0} routes', blanks: [{ answer: 56 }],
      hint: 'Keep adding row by row. The top row ends with the answer.',
      solution: ['Rows: 1 1 1 1 1 1 → 1 2 3 4 5 6 → 1 3 6 10 15 21 → 1 4 10 20 35 <b>56</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Y Đăm walks from A to B on this grid but must stop at the bubble tea shop <b>C</b> on the way. How many shortest routes pass through C?',
      art: routeMap(rect(4, 3), { to: [4, 3], marks: { '2,1': 'C' }, maxw: 280 }), template: '{0} routes', blanks: [{ answer: 18 }],
      hint: 'Count A to C, then C to B. For each way to C there are the same number of ways on to B.',
      solution: ['A to C (2 across, 1 up): 3 routes.', 'C to B (2 across, 2 up): 6 routes.', '3 × 6 = <b>18</b> routes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Now corner <b>C</b> is closed for road works, so routes must <b>not</b> pass through it. How many shortest routes from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], blocked: [[2, 1]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 17 }],
      hint: 'Either label C as 0 and keep adding, or take all routes and subtract the ones through C.',
      solution: ['All routes on a 4 by 3 grid: 35.', 'Routes through C: 18 (from the last question).', '35 − 18 = <b>17</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Two corners are closed (marked ✖). How many shortest routes from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], blocked: [[1, 1], [3, 2]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 7 }],
      hint: 'Write 0 at each closed corner, then add as usual.',
      solution: ['Row 0: 1 1 1 1 1. Row 1: 1 0 1 2 3. Row 2: 1 1 2 0 3. Row 3: 1 2 4 4 <b>7</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Eight small cubes make a 2 × 2 × 2 block. An ant walks along the edges from corner A to the opposite corner B, always moving <b>right</b>, <b>up</b> or <b>backwards</b> (never turning back). How many shortest routes are there?',
      art: cubeBlock(), template: '{0} routes', blanks: [{ answer: 90 }],
      hint: 'Every shortest route has 2 steps right, 2 up and 2 back: 6 steps. Choose where the 2 right steps go, then the 2 up steps.',
      solution: ['Choose 2 of the 6 steps to be "right": 15 ways.', 'Choose 2 of the remaining 4 to be "up": 6 ways. The rest are "back".', '15 × 6 = <b>90</b> routes.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A chess king starts at the bottom-left corner of a 4 by 4 board of squares. Each move goes one square <b>right</b>, <b>up</b>, or <b>diagonally up-right</b>. In how many ways can it reach the top-right square?',
      template: '{0} ways', blanks: [{ answer: 63 }],
      hint: 'Now each square adds THREE numbers: from the left, from below and from the bottom-left diagonal.',
      solution: ['Row 1: 1 1 1 1. Row 2: 1 3 5 7. Row 3: 1 5 13 25. Row 4: 1 7 25 <b>63</b>.', '(Each square = left + below + diagonal below-left.)'] },
  ],
  adult: '<b>GDPT 2018 link:</b> systematic counting and number patterns appear across Grades 1–5, but the <b>addition and multiplication principles</b> (quy tắc cộng, quy tắc nhân) are <b>Enrichment</b>, not in the GDPT 2018 primary programme (they are formally taught in upper secondary, and appear in olympiad combinatorics).<br><b>Common mistakes:</b> drawing routes one by one and missing some; multiplying instead of adding at a corner; forgetting a blocked corner counts as 0.<br><b>Tip:</b> after your child fills in a grid, ask them to check the diagonal pattern 1, 2, 6, 20… (these are Pascal\'s triangle numbers).',
};

/* ===================== Topic 23: Shortest Routes on Tricky Maps ===================== */
const stairCells = []; for (let y = 0; y < 4; y++) for (let x = y; x < 5; x++) stairCells.push([x, y]);
const L2 = []; for (let x = 0; x < 5; x++) for (let y = 0; y < 4; y++) if (!(x <= 1 && y >= 2)) L2.push([x, y]);
const t23 = {
  id: 'p5t23',
  title: 'Shortest Routes on Tricky Maps',
  intro: 'Real maps are not perfect rectangles. There are ponds, staircases, closed roads and shortcuts. The adding trick still works: you just have to be careful at the tricky corners.',
  skills: ['Irregular grids', 'Closed roads', 'Shortcuts'],
  img: { src: 'img/p5/t23-banner.webp', alt: 'Children walking along a path around a park pond with a wooden bridge and apartment blocks behind' },
  explore: {
    img: { src: 'img/p5/t23-explore.webp', alt: 'A boy climbing wide stone steps in a park' },
    setup: 'The wide stone steps in the park have tiles that make a grid shaped like a staircase. Minh starts at the bottom-left corner <b>A</b> and climbs to the top-right corner <b>B</b>, always moving <b>right</b> or <b>up</b> along the lines. How many shortest routes are there?',
    art: () => routeMap(stairCells, { to: [5, 4], maxw: 320 }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The grid is not a rectangle. Some corners are missing!' },
      { who: 'leo', text: 'Same rule: each corner = routes from the left + routes from below. But only use a line that <b>is really there</b>. A missing line gives 0.' },
      { who: 'arjun', text: 'At the left end of each step, there is no line coming in from the left. So those corners only get the number from <b>below</b>.' },
      { who: 'chloe', text: 'Row by row: 1 1 1 1 1 1, then 1 2 3 4 5 6, then 2 5 9 14 20, then 5 14 28 48, and the top row 14 42 <b>90</b>. There are 90 shortest routes!', art: () => routeMap(stairCells, { to: [5, 4], counts: true, maxw: 320 }) },
      { who: 'leo', mood: 'think', text: 'On tricky maps, write a number at <b>every</b> corner and look at which lines lead into it. Don\'t trust a formula; trust the map.' },
    ],
  },
  keys: [
    { title: 'Follow the real lines', text: 'Only add a neighbour\'s number if there is a line from it to this corner.' },
    { title: 'Ponds and buildings', text: 'A missing block removes the lines inside it. Corners inside get nothing.' },
    { title: 'Closed road', text: 'A closed road (one line) is just a line you must not add along.' },
    { title: 'Shortcuts', text: 'A diagonal shortcut is one more way in: add that neighbour\'s number too.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A building (blue) sits in the middle of the street grid. How many shortest routes from A to B?',
      art: routeMap(rect(4, 3, [[1, 1], [2, 1]]), { to: [4, 3], holes: [[1, 1], [2, 1]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 26 }],
      hint: 'The line through the middle of the building is missing. The corner just above it can only be reached from the left.',
      solution: ['Row 0: 1 1 1 1 1. Row 1: 1 2 3 4 5.', 'Row 2: 1, 3, then the corner above the middle of the building has no line from below, so it gets only 3 from the left: 3. Then 7, 12.', 'Row 3: 1, 4, 7, 14, <b>26</b>.'] },
    { id: 'b', level: 2, type: 'blanks', prompt: 'A 2 by 2 pond sits in the middle of a 4 by 4 grid of paths. How many shortest routes from A to B?',
      art: routeMap(rect(4, 4, [[1, 1], [2, 1], [1, 2], [2, 2]]), { to: [4, 4], holes: [[1, 1], [2, 1], [1, 2], [2, 2]], maxw: 290 }), template: '{0} routes', blanks: [{ answer: 34 }],
      hint: 'The centre corner of the pond has no lines at all. Write 0 there.',
      solution: ['The only corner that loses its lines is the centre of the pond.', 'All routes on a 4 by 4 grid: 70. Routes through the centre: 6 × 6 = 36.', '70 − 36 = <b>34</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Start at the <b>T</b> at the top. Each step goes to one of the two letters just below. In how many ways can you read the word <b>TOÁN</b> ("maths")?',
      art: letterTriangle('TOÁN'), template: '{0} ways', blanks: [{ answer: 8 }],
      hint: 'Write how many ways reach each letter. The top T gets 1.',
      solution: ['Row O: 1, 1. Row Á: 1, 2, 1. Row N: 1, 3, 3, 1.', 'Add the bottom row: 1 + 3 + 3 + 1 = <b>8</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'One short road (dashed, ✖) is closed for repairs. How many shortest routes from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], cuts: [[[1, 1], [2, 1]]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 23 }],
      hint: 'At the corner just right of the closed road, only add the number from below.',
      solution: ['Row 0: 1 1 1 1 1.', 'Row 1: 1, 2, (closed from the left) 1, 2, 3.', 'Row 2: 1, 3, 4, 6, 9. Row 3: 1, 4, 8, 14, <b>23</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mỷ must collect a parcel at <b>C</b> but must avoid the closed corner ✖. How many shortest routes from A to B?',
      art: routeMap(rect(4, 3), { to: [4, 3], marks: { '1,1': 'C' }, blocked: [[3, 2]], maxw: 280 }), template: '{0} routes', blanks: [{ answer: 8 }],
      hint: 'A to C: count. Then C to B without the ✖ corner: count. Multiply.',
      solution: ['A to C: 2 routes.', 'C to B avoiding ✖ (label from C): row of C: 1 1 1 1; next row: 1 2 0 1; top row: 1 3 3 4. So 4 routes.', '2 × 4 = <b>8</b> routes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two blocks have a diagonal footpath (a shortcut). You may move right, up, or along a diagonal. How many routes from A to B?',
      art: routeMap(rect(3, 2), { to: [3, 2], diag: [[1, 0], [2, 1]], maxw: 240 }), template: '{0} routes', blanks: [{ answer: 16 }],
      hint: 'At the top-right corner of each shortcut block, add three numbers: left, below and the diagonal.',
      solution: ['Row 0: 1 1 1 1.', 'Row 1: 1, 2, then 2 + 1 + 1 (shortcut) = 4, then 4 + 1 = 5.', 'Row 2: 1, 3, 3 + 4 = 7, then 7 + 5 + 4 (shortcut) = <b>16</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Letters are arranged in a triangle with 7 rows: <b>H</b> on top, then Ọ, C, S, I, N, H. Moving down to one of the two letters just below each time, in how many ways can you read <b>HỌCSINH</b> ("học sinh", Vietnamese for "pupil")?',
      template: '{0} ways', blanks: [{ answer: 64 }],
      hint: 'Each step has 2 choices. How many steps are there?',
      solution: ['There are 6 steps down, each with 2 choices.', '2 × 2 × 2 × 2 × 2 × 2 = <b>64</b>. (Or add the bottom row of Pascal\'s triangle: 1 + 6 + 15 + 20 + 15 + 6 + 1 = 64.)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A park is shaped like this: the top-left corner is a fenced garden with no paths. How many shortest routes from A to B?',
      art: routeMap(L2, { to: [5, 4], maxw: 300 }), template: '{0} routes', blanks: [{ answer: 105 }],
      hint: 'The corners on the left edge above the garden can\'t be reached at all. Write the numbers carefully along the garden\'s edge.',
      solution: ['Rows 0–2 as usual: 1 1 1 1 1 1 / 1 2 3 4 5 6 / 1 3 6 10 15 21.', 'Row 3 (the first corner has only a line from below): 6, 16, 31, 52.', 'Row 4: 6, 22, 53, <b>105</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> <b>Enrichment</b> counting (addition principle), beyond the GDPT 2018 Grade 5 programme. Irregular maps train careful, systematic work, which helps with all heuristics.<br><b>Common mistakes:</b> using a formula for a rectangle when the map is not a rectangle; adding a neighbour across a missing line; forgetting the extra number from a shortcut.<br><b>Tip:</b> print a map and let your child write the numbers in pencil. Mistakes are easy to find by checking each corner\'s two (or three) arrows.',
};

export default { p5t22: t22, p5t23: t23 };
