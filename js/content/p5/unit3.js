// P5 Unit 3 · Seeing Shapes — original content, Vietnamese context. All diagrams are drawn to scale from the numbers.
import * as A from '../../art.js';
import { fig, isoCubes, cubeSurface, box, T, INK, svg } from './draw.js';
const { kid, leo } = A;
const SH = '#ffb3a7', SH2 = '#bfe8c9', SKY = '#cfe8ff';

/* ---------- diagrams ---------- */
// right triangle (right angle at B=(0,0)), legs a (up) and b (right); rectangle with corner at B and top-right on hypotenuse
function triRect(top, right, { s = 18, fillRect = SH, showOther = false } = {}) {
  // corner on hypotenuse at (w, h): w = right gap's complement… choose rectangle w × h with top gap `top`, right gap `right`
  // similar triangles: h/right = top/w  →  any w works with h = top*right/w; pick w = right*1.2 for a nice look
  const w = right * 1.2, h = top * right / w;
  const a = h + top, b = w + right;
  const f = fig({ scale: s, label: `Right-angled triangle with a rectangle inside; gaps ${top} and ${right}` });
  if (showOther) f.rect(0, 0, b, a, { fill: '#fff', dash: '6 5', sw: 2 }).rect(w, h, right, top, { fill: SH2 });
  f.poly([[0, 0], [b, 0], [0, a]], { fill: showOther ? 'none' : '#fff' }).rect(0, 0, w, h, { fill: fillRect })
    .line([0, h], [0, a], { stroke: '#d6453a', sw: 4 }).line([w, 0], [b, 0], { stroke: '#d6453a', sw: 4 })
    .len([0, h], [0, a], `${top} m`, { off: 18, fill: '#d6453a' }).len([b, 0], [w, 0], `${right} m`, { off: 14, fill: '#d6453a' })
    .right([0, 0], [1, 0], [0, 1]);
  if (showOther) f.line([0, a], [b, 0], { sw: 2.5 });
  return f.render();
}

/* ===================== Topic 9: Cut and Fill to Find Area ===================== */
const t09 = {
  id: 'p5t09',
  title: 'Cut and Fill to Find Area',
  intro: 'Strange shapes are easy when you <b>cut</b> them into pieces you know, or <b>fill</b> them up into a bigger shape and take away the extra. Become a shape surgeon!',
  skills: ['Cutting', 'Filling up', 'Composite figures'],
  explore: {
    img: { src: 'img/p5/t09-explore.webp', alt: 'A grandfather and two children building a rectangular planter in a triangular corner of a community garden beside apartment blocks' },
    setup: 'At the community garden of their apartment block in Hà Nội, Grandpa Tư has a plot shaped like a <b>right-angled triangle</b>. He builds a rectangular planter in the right-angled corner so that its far corner just touches the slanted fence. The fence leaves a gap of <b>3 m</b> above the planter and <b>5 m</b> beside it. What is the area of the planter?',
    steps: [
      { who: 'arjun', mood: 'think', text: 'We don\'t know the length or the width of the planter at all! How can we find its area?', art: () => triRect(3, 5) },
      { who: 'leo', text: 'Let\'s <b>fill up</b> the triangle into a rectangle by drawing a copy of it on the other side of the fence. The slanted fence is now a <b>diagonal</b>, and a diagonal cuts a rectangle into two equal halves.', art: () => triRect(3, 5, { showOther: true }) },
      { who: 'aisyah', text: 'Each small triangle on one side of the diagonal has a matching equal triangle on the other side. Take the equal triangles away from both halves and what is left must be equal too: the <b>red planter</b> and the <b>green rectangle</b> have the same area!' },
      { who: 'chloe', text: 'The green rectangle is 3 m by 5 m. So the planter\'s area is 3 × 5 = <b>15 m²</b>. We never needed its length or width!' },
      { who: 'leo', mood: 'think', text: 'Two big tricks for any strange shape: <b>cut</b> it into rectangles and triangles and add the pieces, or <b>fill</b> it up into a big rectangle and take away the extra pieces. Pick whichever needs fewer steps.' },
    ],
  },
  keys: [
    { title: 'Cut', text: 'Split the shape into rectangles, squares and triangles. Find each area, then add.' },
    { title: 'Fill', text: 'Complete the shape into a big rectangle (or square). Area = big rectangle − the extra pieces you added.' },
    { title: 'Move a piece', text: 'Cut off a piece and slide it somewhere else: a parallelogram becomes a rectangle with the same base and height.' },
    { title: 'Look for hidden lengths', text: 'A 45° angle in a right-angled triangle means the two shorter sides are equal. Opposite sides of a rectangle are equal.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'The floor plan of Linh\'s apartment living and dining area is shown below. All corners are right angles. What is its area?',
      art: fig({ scale: 22, label: 'L-shaped floor plan' }).poly([[0, 0], [10, 0], [10, 5], [6, 5], [6, 8], [0, 8]], { fill: SKY }).len([10, 0], [0, 0], '10 m').len([0, 0], [0, 8], '8 m', { off: 16 }).len([10, 5], [10, 0], '5 m', { off: 14 }).len([6, 5], [10, 5], '4 m', { off: 14 }).render(),
      template: '{0} m²', blanks: [{ answer: 68 }],
      hint: 'Fill it up into a 10 m by 8 m rectangle, then take away the missing corner. How long are the sides of the missing corner?',
      solution: ['Fill up: 10 × 8 = 80 m².', 'The missing corner is 4 m wide and 8 − 5 = 3 m tall: 4 × 3 = 12 m².', 'Area = 80 − 12 = <b>68 m²</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A parallelogram-shaped flower bed has a base of <b>9 m</b> and a height of <b>6 m</b>. Cut off the triangle at one end and move it to the other end. What is the area?',
      art: fig({ scale: 20, label: 'Parallelogram with base 9 and height 6' }).poly([[0, 0], [9, 0], [12, 6], [3, 6]], { fill: SH2 }).line([3, 6], [3, 0], { dash: '6 5', sw: 2 }).right([3, 0], [4, 0], [3, 1]).len([9, 0], [0, 0], '9 m').len([3, 0], [3, 6], '6 m', { off: 16 }).render(),
      template: '{0} m²', blanks: [{ answer: 54 }],
      hint: 'After moving the triangle, the shape is a rectangle. What are its length and width?',
      solution: ['Moving the triangle makes a rectangle 9 m long and 6 m wide.', 'Area = 9 × 6 = <b>54 m²</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'The side of a concrete staircase at the apartment block\'s playground looks like this. Each step is <b>2 m</b> deep and <b>2 m</b> high. What is the area of the shaded side?',
      art: fig({ scale: 22, label: 'Three steps, each 2 m by 2 m' }).poly([[0, 0], [6, 0], [6, 6], [4, 6], [4, 4], [2, 4], [2, 2], [0, 2]], { fill: '#ffe3b3' }).len([6, 0], [0, 0], '6 m').len([6, 0], [6, 6], '6 m', { off: -18 }).render(),
      template: '{0} m²', blanks: [{ answer: 24 }],
      hint: 'Cut it into three tall strips, each 2 m wide. Or fill it up into a 6 m by 6 m square and take away the missing steps.',
      solution: ['Cut into strips 2 m wide: heights 2 m, 4 m and 6 m.', '2 × 2 + 2 × 4 + 2 × 6 = 4 + 8 + 12 = <b>24 m²</b>.', '(Fill check: 6 × 6 = 36, missing pieces 2 × 2 + 2 × 4 = 12, so 36 − 12 = 24 ✓)'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Like Grandpa Tư\'s planter: a rectangle sits in the corner of a right-angled triangle, with its far corner on the slanted side. The gaps are <b>4 m</b> and <b>6 m</b>. What is the area of the rectangle?',
      art: triRect(4, 6, { s: 15 }),
      template: '{0} m²', blanks: [{ answer: 24 }],
      hint: 'Fill up the triangle into a rectangle. Which other rectangle has the same area as the shaded one?',
      solution: ['Filling up the triangle makes the slanted side a diagonal of a big rectangle.', 'The shaded rectangle has the same area as the rectangle in the opposite corner, which is 4 m by 6 m.', 'Area = 4 × 6 = <b>24 m²</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Hùng makes a kite (<b>diều</b>) for the village kite festival. Its body is a kite shape whose two diagonals are <b>60 cm</b> and <b>40 cm</b> long and cross at right angles. What is its area?',
      art: fig({ scale: 4, label: 'Kite shape with diagonals 60 cm and 40 cm inside a rectangle' }).rect(0, 0, 40, 60, { fill: '#fff', dash: '6 5', sw: 2 }).poly([[20, 60], [40, 40], [20, 0], [0, 40]], { fill: '#ffc94a' }).line([20, 0], [20, 60], { sw: 1.8, dash: '4 4' }).line([0, 40], [40, 40], { sw: 1.8, dash: '4 4' }).len([0, 0], [0, 60], '60 cm', { off: 20 }).len([40, 0], [0, 0], '40 cm').render(),
      template: '{0} cm²', blanks: [{ answer: 1200 }],
      hint: 'Draw a rectangle around the kite. Each of the four small rectangles is cut in half by the kite.',
      solution: ['The surrounding rectangle is 60 cm by 40 cm = 2400 cm².', 'The kite\'s sides cut each of the 4 smaller rectangles exactly in half, so the kite is half the big rectangle.', 'Area = 2400 ÷ 2 = <b>1200 cm²</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A corner plot has two right angles and one <b>45°</b> angle. The bottom side is <b>10 m</b> and the left side is <b>4 m</b>. What is its area?',
      art: fig({ scale: 22, label: 'Right trapezium with bottom 10 m, height 4 m, and a 45 degree corner' }).poly([[0, 0], [10, 0], [6, 4], [0, 4]], { fill: SH2 }).line([6, 4], [6, 0], { dash: '6 5', sw: 2 }).right([0, 0], [1, 0], [0, 1]).right([0, 4], [1, 4], [0, 3]).text([10, 0], '45°', { dx: -30, dy: -12, size: 13 }).len([10, 0], [0, 0], '10 m').len([0, 0], [0, 4], '4 m', { off: 16 }).render(),
      template: '{0} m²', blanks: [{ answer: 32 }],
      hint: 'Cut off the triangle on the right with a dashed line. A right-angled triangle with a 45° angle has two equal shorter sides.',
      solution: ['The dashed line cuts off a right-angled triangle with a 45° angle, so its two shorter sides are equal: 4 m and 4 m.', 'So the top side is 10 − 4 = 6 m.', 'Rectangle: 6 × 4 = 24 m². Triangle: 4 × 4 ÷ 2 = 8 m².', 'Area = 24 + 8 = <b>32 m²</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A floor tile is made by cutting four equal right-angled triangles off the corners of a <b>12 cm</b> square. Each cut-off triangle has two <b>3 cm</b> sides. What is the area of the tile?',
      art: fig({ scale: 16, label: 'Octagonal tile cut from a 12 cm square' }).rect(0, 0, 12, 12, { fill: '#fff', dash: '6 5', sw: 2 }).poly([[3, 0], [9, 0], [12, 3], [12, 9], [9, 12], [3, 12], [0, 9], [0, 3]], { fill: '#bfe3ff' }).len([12, 0], [0, 0], '12 cm', { off: 16 }).len([0, 9], [0, 12], '3', { off: 12 }).len([3, 12], [0, 12], '3', { off: 12 }).render(),
      template: '{0} cm²', blanks: [{ answer: 126 }],
      hint: 'Start with the whole square, then take away the four corners.',
      solution: ['Square: 12 × 12 = 144 cm².', 'Each corner triangle: 3 × 3 ÷ 2 = 4.5 cm². Four of them: 18 cm².', 'Tile = 144 − 18 = <b>126 cm²</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A triangular sun shade over a playground is drawn on a grid of <b>1 m</b> squares. What is its area?',
      art: fig({ scale: 30, label: 'Triangle on a 1 m grid with corners at (0,0), (6,2) and (2,5)' }).grid(0, 0, 6, 5).poly([[0, 0], [6, 2], [2, 5]], { fill: SH, opacity: .85 }).dot([0, 0]).dot([6, 2]).dot([2, 5]).render(),
      template: '{0} m²', blanks: [{ answer: 13 }],
      hint: 'Fill it up into the 6 m by 5 m rectangle around it. Then take away the three right-angled triangles in the corners.',
      solution: ['Surrounding rectangle: 6 × 5 = 30 m².', 'Bottom-right triangle: 6 × 2 ÷ 2 = 6. Top-right triangle: 4 × 3 ÷ 2 = 6. Left triangle: 2 × 5 ÷ 2 = 5.', 'Shade = 30 − 6 − 6 − 5 = <b>13 m²</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two identical right-angled triangles have two equal sides each. A square is drawn in each, in two different ways. Square ① has an area of <b>36 cm²</b>. What is the area of square ②?',
      art: (() => { const L = 12, q = L * Math.SQRT2 / 3; const f1 = fig({ scale: 12, label: 'Square 1 in the corner of the triangle' }).poly([[0, 0], [L, 0], [0, L]], { fill: '#fff' }).rect(0, 0, 6, 6, { fill: '#ffc94a' }).text([3, 3], '①', { size: 18 });
        const u = [1 / Math.SQRT2, -1 / Math.SQRT2], a = [L / 3, 2 * L / 3], b = [2 * L / 3, L / 3];
        const n = [-u[1] * q * -1, u[0] * q * -1]; const n2 = [-1 / Math.SQRT2 * q, -1 / Math.SQRT2 * q];
        const f2 = fig({ scale: 12, label: 'Square 2 standing on the long side of the triangle' }).poly([[0, 0], [L, 0], [0, L]], { fill: '#fff' }).poly([a, b, [b[0] + n2[0], b[1] + n2[1]], [a[0] + n2[0], a[1] + n2[1]]], { fill: '#7fd4cf' }).text([L / 2 - q / 2 / Math.SQRT2 * 1.2, L / 2 - q / 2 / Math.SQRT2 * 1.2], '②', { size: 18 });
        return `<div style="display:flex;gap:14px;flex-wrap:wrap;align-items:end">${f1.render()}${f2.render()}</div>`; })(),
      template: '{0} cm²', blanks: [{ answer: 32 }],
      hint: 'Cut each big triangle into small equal triangles. In picture ①, the big triangle is 4 small triangles and the square is 2 of them. In picture ②, the big triangle is 9 small triangles and the square is 4 of them.',
      solution: ['Picture ①: the square is 2 of the 4 equal small triangles, so the big triangle = 36 × 2 = 72 cm².', 'Picture ②: the big triangle can be cut into 9 equal small triangles, and the square is 4 of them.', 'Each small triangle = 72 ÷ 9 = 8 cm², so square ② = 4 × 8 = <b>32 cm²</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> within the GDPT 2018 programme, Geometry and measurement (area of rectangles and squares in Grade 3; area of triangles and trapeziums in Grade 5; composite shapes). Moving pieces to keep the area unchanged and the "corner rectangle" fact are <b>Enrichment</b>, typical of Vietnamese "Toán nâng cao" books. Every diagram here is drawn to scale.<br><b>Common mistakes:</b> forgetting to subtract (fill method), using a slanted side as the height of a triangle, missing the hidden equal sides that a 45° angle gives.<br><b>Tip:</b> ask "cut or fill: which needs fewer pieces?" before calculating. Grid problems like question h are a great way to see why the fill method works.',
};

/* ===================== Topic 10: Same Area, New Shape ===================== */
function parallelFlags() {
  const f = fig({ scale: 26, label: 'Four triangles between two parallel lines' });
  f.line([-0.5, 0], [15.5, 0], { sw: 2 }).line([-0.5, 3], [15.5, 3], { sw: 2, dash: '7 5' });
  const tri = [[[0, 0], [4, 0], [1, 3], '#ffc94a', 'A'], [[5, 0], [9, 0], [9.5, 3], '#ff8fb1', 'B'], [[10, 0], [13, 0], [11, 3], '#7fd4cf', 'C'], [[13.4, 0], [15.4, 0], [14.2, 3], '#c3b5ff', 'D']];
  tri.forEach(([p, q, r, c, n]) => f.poly([p, q, r], { fill: c }).text([(p[0] + q[0] + r[0]) / 3, 1], n, { size: 16 }));
  f.len([4, 0], [0, 0], '4 cm', { off: 14 }).len([9, 0], [5, 0], '4 cm', { off: 14 }).len([13, 0], [10, 0], '3 cm', { off: 14 }).len([15.4, 0], [13.4, 0], '2 cm', { off: 14 });
  return f.render();
}
function twoSquares(a, b, { slide = false } = {}) {
  const f = fig({ scale: 15, label: `Squares of side ${a} cm and ${b} cm side by side with a shaded triangle` });
  f.rect(0, 0, a, a, { fill: '#fff' }).rect(a, 0, b, b, { fill: '#fff' });
  f.poly([[0, 0], [a, a], [a + b, b]], { fill: SH, opacity: .9 });
  if (slide) f.line([a, 0], [a + b, b], { stroke: '#0f9d94', sw: 2.5, dash: '6 4' }).poly([[0, 0], [a, a], [a, 0]], { fill: 'none', stroke: '#0f9d94', sw: 3 });
  f.len([a, 0], [0, 0], `${a} cm`).len([a + b, 0], [a, 0], `${b} cm`);
  return f.render();
}
const t10 = {
  id: 'p5t10',
  title: 'Same Area, New Shape',
  intro: 'Slide the tip of a triangle along a line parallel to its base and its area <b>never changes</b>! Use this magic to find areas that look impossible.',
  skills: ['Same base, same height', 'Parallel lines', 'Half of a rectangle'],
  img: { src: 'img/p5/t10-banner.webp', alt: 'A school courtyard decorated with triangular bunting and lanterns for the Mid-Autumn Festival' },
  explore: {
    setup: 'For the Mid-Autumn Festival (Tết Trung Thu), H\'Linh\'s class is making triangular bunting. Every flag must be sewn onto the same string, so every flag\'s base lies along the bottom line, and every tip just touches the same <b>dotted line</b>, which is parallel to it.',
    img: { src: 'img/p5/t10-explore.webp', alt: 'Y Đăm and Mỷ hold up the triangular flags they sewed for the Mid-Autumn Festival bunting' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'Flag A is a fat triangle and flag B leans over a lot. Surely B uses more cloth?', art: () => parallelFlags() },
      { who: 'leo', text: 'Area of a triangle = base × height ÷ 2. A and B have the <b>same base (4 cm)</b>, and since both tips are on the dotted line, which is <b>parallel</b> to the base, they have the <b>same height (3 cm)</b>. So A and B have exactly the same area: 4 × 3 ÷ 2 = 6 cm².' },
      { who: 'chloe', text: 'So sliding the tip along the parallel line keeps the area the same! Flag C has a shorter base, so it is smaller: 3 × 3 ÷ 2 = 4.5 cm².' },
      { who: 'leo', mood: 'think', text: 'Now a challenge. Two square cards, <b>10 cm</b> and <b>6 cm</b>, are side by side. What is the area of the red triangle?', art: () => twoSquares(10, 6) },
      { who: 'aisyah', text: 'The diagonals of the two squares are <b>parallel</b> (both slope at 45°). The triangle\'s tip sits on the small square\'s diagonal, so I can slide it down that diagonal to the bottom corner without changing the area!', art: () => twoSquares(10, 6, { slide: true }) },
      { who: 'weiming', text: 'Now it is half of the big square: 10 × 10 ÷ 2 = <b>50 cm²</b>. The small square\'s size doesn\'t even matter!' },
    ],
  },
  keys: [
    { title: 'Same base, same height', text: 'Triangles with equal bases and equal heights have equal areas, however they lean.' },
    { title: 'Slide along a parallel', text: 'Moving a triangle\'s tip along a line parallel to its base does not change its area.' },
    { title: 'Half a rectangle', text: 'A triangle whose base is one side of a rectangle (or parallelogram) and whose tip is on the opposite side has <b>half</b> its area.' },
    { title: 'Split a base', text: 'If two triangles share a tip and their bases are on one line, their areas are in the same ratio as their bases.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'The four triangles lie between two parallel lines. Which triangles have the <b>same area</b> as triangle A?',
      art: parallelFlags(),
      options: ['B', 'C', 'D'], answer: 0,
      hint: 'They all have the same height. Compare their bases.',
      solution: 'All four have the same height. Only <b>B</b> has the same base as A (4 cm), so only B has the same area (6 cm²). C (3 cm base) and D (2 cm base) are smaller.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A parallelogram has an area of <b>40 cm²</b>. A triangle is drawn with one side of the parallelogram as its base and its tip on the opposite side. What is the area of the triangle?',
      art: fig({ scale: 22, label: 'Triangle inside a parallelogram' }).poly([[0, 0], [8, 0], [10, 5], [2, 5]], { fill: '#fff' }).poly([[0, 0], [8, 0], [6.5, 5]], { fill: SH }).render(),
      template: '{0} cm²', blanks: [{ answer: 20 }],
      hint: 'The triangle and the parallelogram have the same base and the same height.',
      solution: 'Same base and same height, so the triangle is half the parallelogram: 40 ÷ 2 = <b>20 cm²</b>.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A rectangular poster is <b>12 cm</b> long and <b>7 cm</b> wide. A point P is anywhere on the top edge. What is the area of the shaded triangle?',
      art: fig({ scale: 22, label: 'Rectangle 12 by 7 with a triangle from the bottom corners to point P on top' }).rect(0, 0, 12, 7, { fill: '#fff' }).poly([[0, 0], [12, 0], [4.5, 7]], { fill: SH }).text([4.5, 7], 'P', { dy: -18, size: 16 }).len([12, 0], [0, 0], '12 cm').len([0, 0], [0, 7], '7 cm', { off: 16 }).render(),
      template: '{0} cm²', blanks: [{ answer: 42 }],
      hint: 'Wherever P is, the triangle has base 12 cm and height 7 cm.',
      solution: '12 × 7 ÷ 2 = <b>42 cm²</b> (half the rectangle), wherever P is.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Squares of side <b>8 cm</b> and <b>5 cm</b> are placed side by side. What is the area of the shaded triangle?',
      art: twoSquares(8, 5),
      template: '{0} cm²', blanks: [{ answer: 32 }],
      hint: 'Slide the tip of the triangle along the diagonal of the small square, which is parallel to the triangle\'s long side.',
      solution: ['The small square\'s diagonal is parallel to the big square\'s diagonal, which is the triangle\'s long side.', 'Slide the tip down to the bottom corner: the triangle becomes half the big square.', 'Area = 8 × 8 ÷ 2 = <b>32 cm²</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Tuấn wants a triangular flag with the same area as one whose base is <b>30 cm</b> and height is <b>40 cm</b>. His new flag has a base of <b>24 cm</b>. How tall must it be?',
      template: '{0} cm', blanks: [{ answer: 50 }],
      hint: 'Find the area of the first flag. Then base × height ÷ 2 must give the same area.',
      solution: ['Area = 30 × 40 ÷ 2 = 600 cm².', '24 × height ÷ 2 = 600, so 24 × height = 1200.', 'Height = <b>50 cm</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'In parallelogram ABCD, point E is on side AD. The area of triangle EBC is <b>30 cm²</b>. What is the <b>total</b> area of the two white triangles ABE and ECD?',
      art: fig({ scale: 22, label: 'Parallelogram ABCD with point E on AD' }).poly([[0, 0], [9, 0], [11, 5], [2, 5]], { fill: '#fff' }).poly([[0, 0], [9, 0], [6, 5]], { fill: SH }).text([0, 0], 'B', { dx: -10, dy: 10 }).text([9, 0], 'C', { dx: 10, dy: 10 }).text([11, 5], 'D', { dx: 10, dy: -12 }).text([2, 5], 'A', { dx: -8, dy: -12 }).text([6, 5], 'E', { dy: -14 }).render(),
      template: '{0} cm²', blanks: [{ answer: 30 }],
      hint: 'Triangle EBC has the same base and height as the parallelogram. What fraction of the parallelogram is it?',
      solution: ['Triangle EBC is half the parallelogram, so the parallelogram is 60 cm².', 'The two white triangles make up the other half: 60 − 30 = <b>30 cm²</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Point P is <b>anywhere inside</b> a rectangle <b>12 cm</b> by <b>8 cm</b>. P is joined to all four corners. What is the total area of the top and bottom triangles (shaded)?',
      art: fig({ scale: 20, label: 'Point P inside a rectangle joined to the four corners' }).rect(0, 0, 12, 8, { fill: '#fff' }).poly([[0, 0], [12, 0], [7.5, 3]], { fill: SH }).poly([[0, 8], [12, 8], [7.5, 3]], { fill: SH }).text([7.5, 3], 'P', { dx: 12, dy: 2 }).len([12, 0], [0, 0], '12 cm').len([0, 0], [0, 8], '8 cm', { off: 16 }).render(),
      template: '{0} cm²', blanks: [{ answer: 48 }],
      hint: 'Both triangles have base 12 cm. Their two heights add up to …?',
      solution: ['Top triangle: 12 × (its height) ÷ 2. Bottom triangle: 12 × (its height) ÷ 2.', 'The two heights add up to the width of the rectangle, 8 cm.', 'Total = 12 × 8 ÷ 2 = <b>48 cm²</b>, wherever P is.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Triangle ABC has an area of <b>60 cm²</b>. Point D is on BC with BD = 2 × DC. Point E is the midpoint of AD. What is the area of triangle ABE?',
      art: fig({ scale: 22, label: 'Triangle ABC with D on BC and E the midpoint of AD' }).poly([[0, 0], [12, 0], [3, 7]], { fill: '#fff' }).poly([[0, 0], [8, 0], [5.5, 3.5], [3, 7]], { fill: 'none' }).poly([[0, 0], [5.5, 3.5], [3, 7]], { fill: SH }).line([3, 7], [8, 0]).text([0, 0], 'B', { dx: -10, dy: 10 }).text([12, 0], 'C', { dx: 10, dy: 10 }).text([3, 7], 'A', { dy: -14 }).text([8, 0], 'D', { dy: 14 }).text([5.5, 3.5], 'E', { dx: 12 }).render(),
      template: '{0} cm²', blanks: [{ answer: 20 }],
      hint: 'First find the area of triangle ABD (BD is 2 of the 3 equal parts of BC). Then E cuts AD in half.',
      solution: ['Triangles ABD and ADC share the tip A, and BD : DC = 2 : 1, so ABD = 60 × 2 ÷ 3 = 40 cm².', 'Triangles ABE and EBD share the tip B, and AE = ED, so ABE is half of ABD.', 'ABE = 40 ÷ 2 = <b>20 cm²</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In trapezium ABCD, AD is parallel to BC. The diagonals AC and BD cross at O. Triangle ABO has an area of <b>9 cm²</b>. What is the area of triangle DCO?',
      art: fig({ scale: 24, label: 'Trapezium ABCD with diagonals crossing at O' }).poly([[0, 0], [10, 0], [7, 4], [2, 4]], { fill: '#fff' }).poly([[0, 0], [2, 4], [14 / 3, 8 / 3]], { fill: '#ffc94a' }).poly([[10, 0], [7, 4], [14 / 3, 8 / 3]], { fill: SH }).line([0, 0], [7, 4]).line([10, 0], [2, 4]).text([0, 0], 'B', { dx: -10, dy: 10 }).text([10, 0], 'C', { dx: 10, dy: 10 }).text([7, 4], 'D', { dx: 10, dy: -12 }).text([2, 4], 'A', { dx: -10, dy: -12 }).text([14 / 3, 8 / 3], 'O', { dy: -18 }).render(),
      template: '{0} cm²', blanks: [{ answer: 9 }],
      hint: 'Compare triangles ABC and DBC: same base BC, and A and D are on a line parallel to BC. Then take away the shared part OBC.',
      solution: ['Triangles ABC and DBC have the same base BC and the same height (AD ∥ BC), so they have equal areas.', 'Both contain triangle OBC. Take it away from each: ABO and DCO are left.', 'So DCO = ABO = <b>9 cm²</b>. (These two equal side triangles are called the "butterfly wings" of a trapezium.)'] },
  ],
  adult: '<b>GDPT 2018 link:</b> the area of a triangle (base × height ÷ 2) and of a trapezium is within the GDPT 2018 Grade 5 programme (Geometry and measurement); parallel lines come in Grade 4. Using parallel lines to move a vertex while keeping the area is <b>Enrichment</b> (a classic of Vietnamese olympiad practice, and a key idea in lower-secondary geometry).<br><b>Common mistakes:</b> measuring a slanted side as the height; thinking a "leaning" triangle is bigger; forgetting that two heights can add up to a known width (question g).<br><b>Tip:</b> use a ruler on paper and slide its tip along a parallel line. Children can trace triangles and cut them to see that the areas match.',
};

/* ===================== Topic 11: Surface Area Shortcuts ===================== */
const stair3 = [[0, 0, 0], [1, 0, 0], [1, 0, 1], [2, 0, 0], [2, 0, 1], [2, 0, 2]];
const heightsCubes = hs => hs.flatMap((row, y) => row.flatMap((h, x) => Array.from({ length: h }, (_, z) => [x, y, z])));
const H11 = [[3, 2, 1], [2, 1, 1]];
const hollow3 = (() => { const c = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) { const mid = [x, y, z].filter(v => v === 1).length; if (mid >= 2) continue; c.push([x, y, z]); } return c; })();
const t11 = {
  id: 'p5t11',
  title: 'Surface Area Shortcuts',
  intro: 'How much paint does a stack of cubes need? Instead of counting every little square, look at it from the <b>front</b>, the <b>top</b> and the <b>side</b>!',
  skills: ['Surface area', 'Three views', 'Hidden faces'],
  explore: {
    setup: 'For the school art corner, Mai glues <b>6 cubes</b> (each 1 cm) into a staircase standing on the table. She wants to paint <b>every outside face</b>, including the bottom. How many square centimetres must she paint?',
    img: { src: 'img/p5/t11-explore.webp', alt: 'Mai paints a little staircase of wooden cubes at the class art corner while Minh and Mỷ watch' },
    steps: [
      { who: 'aisyah', mood: 'think', text: '6 cubes have 6 × 6 = 36 faces, but where cubes touch, the faces are hidden. Counting them one by one is confusing!', art: () => isoCubes(stair3, { label: 'Staircase of 6 cubes' }) },
      { who: 'leo', text: 'Look from <b>three directions</b>. From the <b>front</b> you see 6 squares (the staircase shape). From the <b>top</b> you see 3 squares. From the <b>side</b> you see 3 squares.' },
      { who: 'weiming', text: 'The back looks the same as the front, the bottom the same as the top, and the left side the same as the right side. So the surface is <b>2 × (6 + 3 + 3) = 24</b> squares, which is 24 cm²!' },
      { who: 'leo', mood: 'think', text: 'Careful: this shortcut works when the shape has <b>no holes or dents hidden from view</b>. Here\'s another surprise: if you cut a small cube out of a <b>corner</b> of a big cube, the surface area stays <b>the same</b>, because the three faces you remove are replaced by three new ones inside the notch!' },
      { who: 'chloe', text: 'And gluing two boxes together hides <b>two</b> faces, one from each box. To use the least wrapping paper, glue the <b>biggest</b> faces together.' },
    ],
  },
  keys: [
    { title: 'Three views', text: 'For a stack of cubes with no hidden dents: surface area = 2 × (front + top + side) squares.' },
    { title: 'Gluing hides faces', text: 'Joining two faces removes 2 faces from the surface area (one from each piece).' },
    { title: 'Corners are free', text: 'Removing a small cube from a corner does not change the surface area. From the middle of an edge it adds 2 faces; from the middle of a face it adds 4.' },
    { title: 'Holes add walls', text: 'A hole drilled right through removes 2 openings but adds 4 inside walls.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A cube-shaped tissue box has edges of <b>12 cm</b>. What is its total surface area?',
      template: '{0} cm²', blanks: [{ answer: 864 }],
      hint: 'A cube has 6 equal square faces.',
      solution: ['One face: 12 × 12 = 144 cm².', '6 faces: 6 × 144 = <b>864 cm²</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Two cubes with <b>4 cm</b> edges are glued face to face to make a cuboid. What is the surface area of the cuboid?',
      art: isoCubes([[0, 0, 0], [1, 0, 0]], { s: 40, label: 'Two cubes glued together' }),
      template: '{0} cm²', blanks: [{ answer: 160 }],
      hint: 'Two separate cubes have 12 faces. Gluing hides 2 of them.',
      solution: ['Each face is 4 × 4 = 16 cm².', 'Two cubes: 12 faces. Gluing hides 2 faces, leaving 10.', '10 × 16 = <b>160 cm²</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'A <b>2 cm</b> cube is cut out of one <b>corner</b> of a <b>6 cm</b> cube. What happens to the surface area?',
      art: isoCubes((() => { const c = []; for (let x = 0; x < 3; x++) for (let y = 0; y < 3; y++) for (let z = 0; z < 3; z++) if (!(x === 0 && y === 0 && z === 2)) c.push([x, y, z]); return c; })(), { s: 30, label: 'Cube with a corner cube removed' }),
      options: ['It gets bigger.', 'It gets smaller.', 'It stays the same.'], answer: 2,
      hint: 'Count the faces that disappear and the new faces that appear inside the notch.',
      solution: 'Three 2 × 2 faces are removed from the outside, but three new 2 × 2 faces appear inside the notch. The surface area <b>stays the same</b> (216 cm²).' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mai\'s staircase is made of 6 cubes, but now each cube has <b>2 cm</b> edges. What is its surface area?',
      art: isoCubes(stair3, { label: 'Staircase of 6 cubes' }),
      template: '{0} cm²', blanks: [{ answer: 96 }],
      hint: 'It still has 24 square faces showing. What is the area of each face now?',
      solution: ['Surface = 2 × (6 + 3 + 3) = 24 faces.', 'Each face is 2 × 2 = 4 cm².', '24 × 4 = <b>96 cm²</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: '<b>12</b> cubes with 1 cm edges are put together to make one solid cuboid. Which cuboid has the <b>smallest</b> surface area?',
      options: ['1 cm × 1 cm × 12 cm', '1 cm × 2 cm × 6 cm', '1 cm × 3 cm × 4 cm', '2 cm × 2 cm × 3 cm'], answer: 3,
      hint: 'Work out 2 × (l × w + w × h + l × h) for each. The closer the cuboid is to a cube, the smaller the surface.',
      solution: ['1 × 1 × 12: 2 × (1 + 12 + 12) = 50 cm²', '1 × 2 × 6: 2 × (2 + 12 + 6) = 40 cm²', '1 × 3 × 4: 2 × (3 + 12 + 4) = 38 cm²', '2 × 2 × 3: 2 × (4 + 6 + 6) = <b>32 cm²</b>, the smallest. It is the most "cube-like".'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A wooden cube with <b>10 cm</b> edges has a square hole <b>2 cm by 2 cm</b> drilled straight through from the front to the back. What is the total surface area now (inside and outside)?',
      template: '{0} cm²', blanks: [{ answer: 672 }],
      hint: 'The two square openings are removed. The hole adds 4 inside walls, each 2 cm by 10 cm.',
      solution: ['Whole cube: 6 × 10 × 10 = 600 cm².', 'Two 2 × 2 openings removed: 600 − 8 = 592 cm².', 'Four inside walls: 4 × 2 × 10 = 80 cm².', 'Total = 592 + 80 = <b>672 cm²</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A small <b>2 cm</b> cube is dug out of the <b>middle of one face</b> of a <b>6 cm</b> cube, leaving a square pit. What is the new surface area?',
      template: '{0} cm²', blanks: [{ answer: 232 }],
      hint: 'The 2 × 2 opening is lost, but the pit has a bottom and 4 side walls.',
      solution: ['Whole cube: 6 × 36 = 216 cm².', 'The opening loses 4 cm², but the pit\'s bottom adds 4 cm² back.', 'The 4 walls of the pit add 4 × 4 = 16 cm².', 'Total = 216 + 16 = <b>232 cm²</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>10</b> cubes with <b>3 cm</b> edges are stacked on a table as shown. The back row is 3, 2 and 1 cubes tall, and the front row is 2, 1 and 1 cubes tall. What is the surface area of the whole stack, <b>including the bottom</b>?',
      art: isoCubes(heightsCubes(H11), { label: 'Stack of 10 cubes: back row 3, 2, 1 tall; front row 2, 1, 1 tall' }),
      template: '{0} cm²', blanks: [{ answer: 306 }],
      hint: 'Count the squares you see from the top, from the front and from the side. Surface = 2 × (top + front + side) squares. Each square is 3 × 3 = 9 cm².',
      solution: ['Top view: 2 rows of 3 columns = 6 squares.', 'Front view: the tallest column in each position is 3, 2 and 1 tall: 3 + 2 + 1 = 6 squares.', 'Side view: the tallest in each row is 3 (back) and 2 (front): 3 + 2 = 5 squares.', 'Surface = 2 × (6 + 6 + 5) = 34 squares.', '34 × 9 = <b>306 cm²</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A <b>3 × 3 × 3</b> cube is made of 27 small 1 cm cubes. The small cube in the <b>centre of each face</b> is pushed out and removed, and so is the very centre cube. What is the surface area now?',
      art: isoCubes(hollow3, { s: 30, label: '3 by 3 by 3 cube with the face-centre cubes removed' }),
      template: '{0} cm²', blanks: [{ answer: 72 }],
      hint: 'Removing a face-centre cube loses 1 square but opens a hole. Once the centre cube is also gone, the holes join up into a tunnel.',
      solution: ['Start: 6 × 9 = 54 squares.', 'Each face loses its centre square: 54 − 6 = 48.', 'Inside, the 12 cubes along the middle of the edges each show new faces into the tunnel: each edge-middle cube now shows 2 extra faces, so 12 × 2 = 24.', 'Total = 48 + 24 = <b>72 cm²</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> the surface area (diện tích xung quanh and diện tích toàn phần) and volume of cubes and cuboids are within the GDPT 2018 Grade 5 programme. The three-views shortcut, notches, pits and holes go beyond it, so those questions are <b>Enrichment</b>. Every stack is drawn from the same data the answers are checked against.<br><b>Common mistakes:</b> forgetting the bottom; using the three-views shortcut on shapes with dents; forgetting that a hole adds inside walls.<br><b>Tip:</b> build the stacks with real cubes (Lego or multilink) and stick paper squares on the faces to count them.',
};

/* ===================== Maths in Life 1: Packing with the Least Material ===================== */
const L1 = {
  id: 'p5L1',
  title: 'Maths in Life: Packing with the Least Material',
  intro: 'Delivery riders, shops and families all wrap parcels. Stack the boxes the smart way and you save paper, tape and money, and help the environment too!',
  skills: ['Surface area', 'Comparing arrangements', 'Real-life saving'],
  img: { src: 'img/p5/l1-banner.webp', alt: 'Children help to wrap gift boxes in brown paper as a delivery rider loads parcels onto his motorbike' },
  explore: {
    img: { src: 'img/p5/l1-explore.webp', alt: 'A boy and his mother wrapping three stacked gift boxes in brown paper at home' },
    setup: 'Y Khoa is sending three identical gift boxes to his cousins in Đà Nẵng. Each box is <b>8 cm × 5 cm × 2 cm</b>. He will stack them into one block and wrap it in brown paper. Which way uses the <b>least</b> paper?',
    steps: [
      { who: 'arjun', text: 'There are three ways to stack them: on the 8 × 5 faces, on the 8 × 2 faces, or on the 5 × 2 faces.', art: () => `<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:end">${box(8, 5, 6, { s: 9, label: '8 by 5 by 6 block', maxw: 200 })}${box(8, 15, 2, { s: 9, label: '8 by 15 by 2 block', maxw: 230 })}${box(24, 5, 2, { s: 7, label: '24 by 5 by 2 block', maxw: 260 })}</div>` },
      { who: 'leo', text: 'Work out each block\'s surface area = 2 × (l × w + w × h + l × h):',
        art: () => `<table class="tbl"><thead><tr><th>Block</th><th>Surface area</th></tr></thead><tbody><tr><td>8 × 5 × 6</td><td class="hl">2 × (40 + 30 + 48) = 236 cm²</td></tr><tr><td>8 × 15 × 2</td><td>2 × (120 + 30 + 16) = 332 cm²</td></tr><tr><td>24 × 5 × 2</td><td>2 × (120 + 10 + 48) = 356 cm²</td></tr></tbody></table>` },
      { who: 'chloe', text: 'Stacking on the <b>biggest faces</b> (8 × 5) wins: <b>236 cm²</b>. Each glued pair hides 2 big faces, so more area disappears.' },
      { who: 'leo', mood: 'think', text: 'The rule of thumb: <b>hide the biggest faces</b>, and make the block as close to a <b>cube</b> as you can. Wrapping the three boxes separately would need 3 × 132 = 396 cm², so stacking saves 160 cm² of paper!' },
    ],
  },
  keys: [
    { title: 'Hide the big faces', text: 'Every pair of faces that touch disappears from the outside. Make the biggest faces touch.' },
    { title: 'Aim for a cube', text: 'For the same volume, the block closest to a cube has the smallest surface area.' },
    { title: 'Check every way', text: 'With only a few boxes, list every arrangement and work out each surface area. Then choose.' },
    { title: 'Less paper, less waste', text: 'Smart packing saves material and money, and cuts down on waste: good for keeping Vietnam clean and green.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two boxes of mooncakes (bánh trung thu), each <b>6 cm × 4 cm × 2 cm</b>, are stacked into one parcel using the least paper. What is the surface area of the parcel?',
      template: '{0} cm²', blanks: [{ answer: 128 }],
      hint: 'Stack them on their biggest faces (6 × 4). The parcel becomes 6 × 4 × 4.',
      solution: ['Biggest faces together: the parcel is 6 × 4 × 4.', '2 × (24 + 16 + 24) = <b>128 cm²</b>.', '(Other ways: 12 × 4 × 2 gives 160 cm², 6 × 8 × 2 gives 152 cm².)'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'To wrap several identical boxes in the <b>least</b> paper, which faces should touch?',
      options: ['The smallest faces', 'The biggest faces', 'It does not matter'], answer: 1,
      hint: 'Faces that touch are hidden. Do you want to hide a lot of area or a little?',
      solution: 'Touching faces are hidden, so hide as much area as possible: put the <b>biggest faces</b> together.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Y Khoa wraps the three 8 × 5 × 2 boxes <b>separately</b> instead. How much more paper (surface area) does that need than the best stack (236 cm²)?',
      template: '{0} cm² more', blanks: [{ answer: 160 }],
      hint: 'Find the surface area of one box, then multiply by 3.',
      solution: ['One box: 2 × (40 + 10 + 16) = 132 cm².', 'Three boxes: 396 cm².', '396 − 236 = <b>160 cm²</b> more.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Four sugar-cube boxes, each a cube with <b>5 cm</b> edges, are packed together into one cuboid. What is the <b>least</b> possible surface area?',
      template: '{0} cm²', blanks: [{ answer: 400 }],
      hint: 'Compare a row of 4 (20 × 5 × 5) with a 2-by-2 square (10 × 10 × 5).',
      solution: ['Row: 20 × 5 × 5 → 2 × (100 + 25 + 100) = 450 cm².', 'Square: 10 × 10 × 5 → 2 × (100 + 50 + 50) = <b>400 cm²</b>.', 'The square block is closer to a cube, so it wins.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Six cubes with <b>3 cm</b> edges are packed into one cuboid with the least surface area. What is that surface area?',
      template: '{0} cm²', blanks: [{ answer: 198 }],
      hint: '6 cubes can be 1 × 1 × 6 or 1 × 2 × 3 (in cubes). Remember each cube is 3 cm long.',
      solution: ['1 × 1 × 6 cubes: 3 × 3 × 18 cm → 2 × (9 + 54 + 54) = 234 cm².', '1 × 2 × 3 cubes: 3 × 6 × 9 cm → 2 × (18 + 54 + 27) = <b>198 cm²</b>.'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'A bakery in Sóc Trăng packs <b>8</b> boxes of bánh pía, each <b>6 cm × 4 cm × 2 cm</b>, into one cuboid carton (all boxes facing the same way). What is the <b>least</b> possible surface area of the carton?',
      template: '{0} cm²', blanks: [{ answer: 320 }],
      hint: 'Aim for a block close to a cube. Stacking 4 boxes on their 6 × 4 faces gives 6 × 4 × 8. What happens if you put two of those stacks side by side?',
      solution: ['The total volume is 8 × 48 = 384 cm³, so a "cube-like" block has sides near 7 cm.', 'Stack 4 boxes on their big faces: 6 × 4 × 8. Put two stacks side by side along the 4 cm side: 6 × 8 × 8.', 'Surface = 2 × (48 + 64 + 48) = <b>320 cm²</b>.', 'Other blocks are bigger, e.g. 12 × 8 × 4 gives 352 cm² and 6 × 16 × 4 gives 368 cm².'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A furniture shop ships <b>4</b> flat-pack boxes, each <b>10 cm × 6 cm × 4 cm</b> (a small sample set), shrink-wrapped as one block with all boxes facing the same way. What is the <b>least</b> possible surface area?',
      template: '{0} cm²', blanks: [{ answer: 592 }],
      hint: 'A row of 4 is long and thin. Try a 2-by-2 arrangement: stack 2 boxes on their biggest faces, then put two stacks side by side along the shortest side.',
      solution: ['Stack 2 boxes on their 10 × 6 faces: 10 × 6 × 8. Put two stacks side by side along the 6 cm side: 10 × 12 × 8.', 'Surface = 2 × (120 + 96 + 80) = <b>592 cm²</b>.', 'Compare: a single stack of 4 (10 × 6 × 16) gives 2 × (60 + 96 + 160) = 632 cm², and other arrangements are bigger still.'] },
  ],
  adult: '<b>About this page:</b> a real-life use of surface area. Couriers and e-commerce warehouses choose box sizes to reduce material; the "aim for a cube" idea is the same reason many cartons are nearly cube-shaped. <b>GDPT 2018 link:</b> surface area of cuboids and cubes is within the GDPT 2018 Grade 5 programme (Geometry and measurement); comparing every arrangement to find the least surface area is <b>Enrichment</b>.<br><b>Discussion:</b> bring three cereal or tissue boxes and test the arrangements with wrapping paper or newspaper.',
};

export default { p5t09: t09, p5t10: t10, p5t11: t11, p5L1: L1 };
export const _data = { stair3, H11, hollow3, heightsCubes, cubeSurface };
