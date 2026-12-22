// P5 Unit 10 · Multiplication Principle (colouring maps) — original content, Vietnamese context.
import { fig, T, INK, svg } from './draw.js';

const PALE = '#fffaf0';
// regions given as rectangles [x, y, w, h, label] in unit coordinates
function blocks(rs, { scale = 50, maxw = 300, label = 'map of regions' } = {}) {
  const F = fig({ scale, pad: 14, maxw, label });
  for (const [x, y, w, h, l] of rs) { F.rect(x, y, w, h, { fill: PALE, sw: 2.5 }); F.text([x + w / 2, y + h / 2], l, { size: 16 }); }
  return F.render();
}
const stripes = (n, lab = 'ABCDEFG') => blocks([...Array(n)].map((_, i) => [i, 0, 1, 1.6, lab[i]]), { label: `${n} stripes in a row`, maxw: 60 * n + 40 });
function squareDiag() {
  let g = `<rect x="10" y="10" width="160" height="160" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/><line x1="10" y1="10" x2="170" y2="170" stroke="${INK}" stroke-width="2.5"/><line x1="170" y1="10" x2="10" y2="170" stroke="${INK}" stroke-width="2.5"/>`;
  g += T(90, 50, 'A', { size: 16 }) + T(140, 96, 'B', { size: 16 }) + T(90, 145, 'C', { size: 16 }) + T(40, 96, 'D', { size: 16 });
  return svg('0 0 180 180', g, 'A square cut by its two diagonals into four triangles A, B, C, D', 'style="max-width:180px"');
}
function frame() {
  let g = `<rect x="10" y="10" width="220" height="150" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/><rect x="40" y="40" width="160" height="90" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  g += `<line x1="10" y1="10" x2="40" y2="40" stroke="${INK}" stroke-width="2"/><line x1="230" y1="10" x2="200" y2="40" stroke="${INK}" stroke-width="2"/><line x1="10" y1="160" x2="40" y2="130" stroke="${INK}" stroke-width="2"/><line x1="230" y1="160" x2="200" y2="130" stroke="${INK}" stroke-width="2"/>`;
  g += T(120, 31, 'top', { size: 13 }) + T(120, 151, 'bottom', { size: 13 }) + T(25, 90, 'L', { size: 13 }) + T(215, 90, 'R', { size: 13 });
  return svg('0 0 240 170', g, 'A picture frame with four sides: top, right, bottom, left', 'style="max-width:240px"');
}
function wheel(n, { centre = true, r1 = 34, r2 = 80, labels = 'ABCDEFGH' } = {}) {
  const c = 90; let g = `<circle cx="${c}" cy="${c}" r="${r2}" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/>`;
  if (centre) g += `<circle cx="${c}" cy="${c}" r="${r1}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n - Math.PI / n, r0 = centre ? r1 : 0;
    g += `<line x1="${(c + r0 * Math.cos(a)).toFixed(1)}" y1="${(c + r0 * Math.sin(a)).toFixed(1)}" x2="${(c + r2 * Math.cos(a)).toFixed(1)}" y2="${(c + r2 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="2.5"/>`;
    const m = a + Math.PI / n, rr = centre ? (r1 + r2) / 2 : r2 * 0.6; g += T(c + rr * Math.cos(m), c + rr * Math.sin(m) + 5, labels[i], { size: 15 }); }
  if (centre) g += T(c, c + 5, 'E', { size: 15 });
  return svg('0 0 180 180', g, centre ? `A ring of ${n} parts around a centre circle` : `A circle cut into ${n} equal parts`, 'style="max-width:180px"');
}
function hexagon() {
  const c = 90, r = 80; let g = '', pts = [];
  for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + i * Math.PI / 3; pts.push([c + r * Math.cos(a), c + r * Math.sin(a)]); }
  g += `<polygon points="${pts.map(p => p.map(v => v.toFixed(1)).join(',')).join(' ')}" fill="${PALE}" stroke="${INK}" stroke-width="2.5"/>`;
  pts.forEach(p => { g += `<line x1="${c}" y1="${c}" x2="${p[0].toFixed(1)}" y2="${p[1].toFixed(1)}" stroke="${INK}" stroke-width="2.2"/>`; });
  for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i + 0.5) * Math.PI / 3; g += T(c + 50 * Math.cos(a), c + 50 * Math.sin(a) + 5, 'ABCDEF'[i], { size: 14 }); }
  return svg('0 0 180 180', g, 'A hexagon cut into 6 triangles', 'style="max-width:180px"');
}
const garden = () => blocks([[0, 0, 1, 2, 'A'], [1, 1, 2, 1, 'B'], [1, 0, 1, 1, 'C'], [2, 0, 1, 1, 'D']], { label: 'Garden plan: bed A on the left, B across the top right, C and D below B', maxw: 260 });
const sgMap = () => blocks([[0, 0, 1, 2, 'W'], [1, 1, 1, 1, 'N'], [2, 1, 1, 1, 'NE'], [3, 0, 1, 2, 'E'], [1, 0, 2, 1, 'C']], { label: 'A simple map of five regions: West, North, North-East, East and Central', maxw: 300 });

/* ===================== Topic 24: Colouring Maps ===================== */
const t24 = {
  id: 'p5t24',
  title: 'Colouring Maps',
  intro: 'Colour a map so that neighbouring regions are always different colours. How many ways can you do it? Colour one region at a time, count the choices at each step, and <b>multiply</b>.',
  skills: ['Multiplication principle', 'Order of colouring', 'Splitting into cases'],
  img: { src: 'img/p5/t24-banner.webp', alt: 'Pupils colouring a large sheet of patchwork regions with crayons at a table' },
  explore: {
    img: { src: 'img/p5/t24-explore.webp', alt: 'Pupils and their teacher by four flower beds, each with flowers of a different colour' },
    setup: 'The school\'s Green Club is planting the school garden on a Young Pioneers\' volunteer morning. It has four beds, A, B, C and D. Beds that share a border must have <b>different</b> flower colours. There are <b>4</b> colours to choose from. In how many ways can the club choose the colours?',
    art: garden,
    steps: [
      { who: 'chloe', mood: 'think', text: 'Which bed should I start with?' },
      { who: 'leo', text: 'Start with a bed that touches many others. A touches B and C. B touches A, C and D. Let\'s go in the order A, B, C, D.' },
      { who: 'arjun', text: 'A: any of the <b>4</b> colours. B touches A: <b>3</b> choices left. C touches both A and B (which are different): <b>2</b> choices.' },
      { who: 'aisyah', text: 'D touches B and C, which are different: <b>2</b> choices. It doesn\'t touch A, so A\'s colour is allowed!' },
      { who: 'leo', mood: 'think', text: 'Every choice can be combined with every other choice, so we <b>multiply</b>: 4 × 3 × 2 × 2 = <b>48</b> ways. This is the multiplication principle: a job done in steps → multiply the number of choices at each step.' },
    ],
  },
  keys: [
    { title: 'Multiply the steps', text: 'If step 1 has a choices and step 2 has b choices for each, there are a × b ways.' },
    { title: 'Start with the busiest', text: 'Colour the region with the most neighbours first; it makes later choices clearer.' },
    { title: 'Count used neighbours', text: 'Choices for a region = colours − (different colours already used next to it).' },
    { title: 'Split into cases', text: 'If two earlier regions might be the SAME or DIFFERENT colour, count each case and add.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A banner has 3 stripes in a row. Neighbouring stripes must be different colours. With <b>4</b> colours, how many ways?',
      art: stripes(3), template: '{0} ways', blanks: [{ answer: 36 }],
      hint: 'A: 4 choices. B must differ from A. C must differ from B (but may match A).',
      solution: '4 × 3 × 3 = <b>36</b> ways.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The same 3 stripes, but now <b>all three</b> must be different. With <b>5</b> colours, how many ways?',
      art: stripes(3), template: '{0} ways', blanks: [{ answer: 60 }],
      hint: 'Now C must differ from both A and B.',
      solution: '5 × 4 × 3 = <b>60</b> ways.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Four lockers in a row are painted with <b>3</b> colours. Neighbouring lockers must be different. How many ways?',
      art: stripes(4), template: '{0} ways', blanks: [{ answer: 24 }],
      hint: 'The first locker has 3 choices. Each next one only has to differ from the one before.',
      solution: '3 × 2 × 2 × 2 = <b>24</b> ways.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'H\'Hen paints the 4 sides of a picture frame. Sides that meet at a corner must be different colours. She has <b>4</b> colours. How many ways?',
      art: frame(), template: '{0} ways', blanks: [{ answer: 84 }],
      hint: 'Top and bottom don\'t touch. Split into two cases: top and bottom the SAME colour, or DIFFERENT.',
      solution: ['Top: 4 choices.', 'Case 1, bottom = top: 1 way. Then left and right each avoid one colour: 3 × 3 = 9. Total 4 × 1 × 9 = 36.', 'Case 2, bottom ≠ top: 3 ways. Then left and right each avoid two colours: 2 × 2 = 4. Total 4 × 3 × 4 = 48.', '36 + 48 = <b>84</b> ways.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A square tile is cut by its diagonals into 4 triangles. Triangles that share a side must be different colours. With <b>5</b> colours, how many ways?',
      art: squareDiag(), template: '{0} ways', blanks: [{ answer: 260 }],
      hint: 'A and C don\'t share a side. Split into A = C and A ≠ C.',
      solution: ['A = C: 5 × 1, then B and D each avoid 1 colour: 4 × 4. 5 × 16 = 80.', 'A ≠ C: 5 × 4, then B and D each avoid 2 colours: 3 × 3. 20 × 9 = 180.', '80 + 180 = <b>260</b> ways.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A round badge has a centre E and a ring of 4 parts A, B, C, D. Parts that touch must be different colours. With <b>5</b> colours, how many ways?',
      art: wheel(4), template: '{0} ways', blanks: [{ answer: 420 }],
      hint: 'Colour E first (it touches everything). The ring then has only 4 colours left, and it works like the picture frame.',
      solution: ['E: 5 choices. The ring of 4 uses the other 4 colours with neighbours different.', 'Like the frame: 4 × (1 × 3 × 3) + 4 × (3 × 2 × 2) = 36 + 48 = 84.', '5 × 84 = <b>420</b> ways.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A hexagon is cut into 6 triangles. Neighbouring triangles must be different colours. With <b>3</b> colours, how many ways?',
      art: hexagon(), template: '{0} ways', blanks: [{ answer: 66 }],
      hint: 'Go round the ring: A, B, C, D, E, F. Every triangle has 2 choices except… the last one, F, which touches both E and A.',
      solution: ['Count rows of 6 colours where each differs from the one before: 3 × 2⁵ = 96.', 'Some of these have F = A, which is not allowed. Joining F to A makes a ring of 5 where each differs from the next: that is 30 of the 96 (worked out the same way).', '96 − 30 = <b>66</b> ways.'] },
    { id: 'h', level: 2, type: 'blanks', prompt: 'A storage box has 4 compartments in a 2 by 2 square. Compartments sharing a side must be different colours, and <b>all 3</b> colours (pink, yellow, blue) must be used. How many ways?',
      art: blocks([[0, 0, 1, 1, 'A'], [1, 0, 1, 1, 'B'], [1, 1, 1, 1, 'C'], [0, 1, 1, 1, 'D']], { label: 'A 2 by 2 box of compartments', maxw: 150 }), template: '{0} ways', blanks: [{ answer: 12 }],
      hint: 'Opposite corners don\'t touch. Exactly one pair of opposite corners must share a colour.',
      solution: ['If both pairs of opposite corners match, only 2 colours are used. Not allowed.', 'So one diagonal pair matches (2 choices of which pair) and gets one of 3 colours; the other two compartments get the 2 remaining colours in 2 orders.', '2 × 3 × 2 = <b>12</b> ways.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A simple map of a new urban area in Đà Nẵng shows five zones: West, North, North-East, East and Central. With <b>4</b> colours and touching regions different, how many ways can it be coloured?',
      art: sgMap(), template: '{0} ways', blanks: [{ answer: 96 }],
      hint: 'Central touches all four others. Colour it first, then go W, N, NE, E.',
      solution: ['C: 4. W (touches C): 3. N (touches C and W): 2. NE (touches C and N): 2. E (touches C and NE): 2.', '4 × 3 × 2 × 2 × 2 = <b>96</b> ways.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Enrichment: beyond the GDPT 2018 Grade 5 programme. The multiplication principle (quy tắc nhân, counting choices step by step) is not taught formally in primary school; counting rules come in upper secondary (Grade 10). It uses only the multiplication skills of Grades 3 to 5. Map colouring builds careful, step-by-step reasoning.<br><b>Common mistakes:</b> multiplying when a region might match an earlier non-neighbour (you must split into cases); forgetting the last region in a ring touches the first.<br><b>Fun fact:</b> mathematicians proved that <b>4 colours are always enough</b> for any flat map (the Four Colour Theorem, 1976, one of the first proofs to need a computer).',
};

export default { p5t24: t24 };
