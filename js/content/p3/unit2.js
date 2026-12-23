// P3 Unit 2 · Sense of Size — original content, Vietnamese context.
// Topics: units of area; units of volume and capacity; Maths Story: counting dots on the geoboard (Pick's rule).
import { svg, T, INK, isoCubes } from './draw.js';

// a rectangle on a square grid (w × h squares), optional label for each side
function gridRect(w, h, { s = 26, fill = '#ffe9a8', label = '', unit = 'cm', showSide = true } = {}) {
  const W = w * s + 70, H = h * s + 50;
  let g = '';
  for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) g += `<rect x="${40 + i * s}" y="${14 + j * s}" width="${s}" height="${s}" fill="${fill}" stroke="${INK}" stroke-width="1.5"/>`;
  g += `<rect x="40" y="14" width="${w * s}" height="${h * s}" fill="none" stroke="${INK}" stroke-width="3"/>`;
  if (showSide) g += T(40 + w * s / 2, h * s + 36, `${w} ${unit}`, { size: 13 }) + T(34, 14 + h * s / 2 + 5, `${h} ${unit}`, { size: 13, anchor: 'end' });
  return svg(`0 0 ${W} ${H}`, g, label || `A rectangle ${w} squares long and ${h} squares wide on a grid`, `style="max-width:${Math.min(W, 360)}px"`);
}
// geoboard: n×n dots, polygon pts [[x,y],…] in dot coords; colours boundary dots red and interior dots green
function geoboard(pts, { n = 6, s = 40, label = '', mark = true } = {}) {
  const W = (n - 1) * s + 40;
  const onSeg = (p, a, b) => { const cr = (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]); return cr === 0 && Math.min(a[0], b[0]) <= p[0] && p[0] <= Math.max(a[0], b[0]) && Math.min(a[1], b[1]) <= p[1] && p[1] <= Math.max(a[1], b[1]); };
  const inside = p => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const X = x => 20 + x * s, Y = y => 20 + y * s;
  let g = `<rect x="4" y="4" width="${W - 8}" height="${W - 8}" rx="12" fill="#f3e2c3" stroke="#b5651d" stroke-width="2"/>`;
  g += `<polygon points="${pts.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="#bfe9e6" fill-opacity=".8" stroke="#1d6fa3" stroke-width="3.5" stroke-linejoin="round"/>`;
  let B = 0, I = 0;
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
    const p = [x, y]; let col = '#8a5a2b', r = 4;
    const bd = pts.some((a, i) => onSeg(p, a, pts[(i + 1) % pts.length]));
    if (bd) { B++; if (mark) { col = '#e5484d'; r = 6; } } else if (inside(p)) { I++; if (mark) { col = '#2f9e44'; r = 6; } }
    g += `<circle cx="${X(x)}" cy="${Y(y)}" r="${r}" fill="${col}"/>`;
  }
  return svg(`0 0 ${W} ${W}`, g, label || `A shape on a ${n} by ${n} geoboard with ${B} dots on its edge${mark ? ' (red)' : ''} and ${I} dots inside${mark ? ' (green)' : ''}`, `style="max-width:${Math.min(W, 260)}px"`);
}
// measuring jug with level (ml), capacity cap
function jug(level, cap = 1000, { label = '', step = 200 } = {}) {
  const h = 160, w = 90, x = 40, y = 20, lv = level / cap * h;
  let g = `<path d="M${x} ${y} V${y + h} H${x + w} V${y}" fill="#f8fbff" stroke="${INK}" stroke-width="3"/>`;
  g += `<rect x="${x + 2}" y="${y + h - lv}" width="${w - 4}" height="${lv - 2}" fill="#9fd8f5"/>`;
  g += `<path d="M${x + w} ${y + 30} q30 0 30 40 t-30 40" fill="none" stroke="${INK}" stroke-width="3"/>`;
  for (let m = step; m <= cap; m += step) { const yy = y + h - m / cap * h; g += `<line x1="${x}" y1="${yy}" x2="${x + 14}" y2="${yy}" stroke="${INK}" stroke-width="2"/>` + T(x - 6, yy + 4, `${m}`, { size: 11, anchor: 'end' }); }
  g += T(x - 6, y - 4, 'mL', { size: 11, anchor: 'end', fill: '#4a5670' });
  return svg(`0 0 170 ${h + 40}`, g, label || `A measuring jug filled with water to ${level} mL`, 'style="max-width:170px"');
}

// ---------- t03 · Units of area ----------
const t03 = {
  id: 'p3t03',
  title: 'Units of Area',
  intro: '<b>Area</b> is how much flat space a shape covers. We measure it by counting <b>unit squares</b>: a square 1 cm by 1 cm has an area of <b>1 square centimetre (1 cm²)</b>. A square 1 m by 1 m is <b>1 m²</b>.',
  skills: ['Counting unit squares', 'cm² and m²', 'Choosing the right unit'],
  art: () => gridRect(10, 6, { s: 26, fill: '#bfe9e6', showSide: false, label: 'A rectangle covered by 10 rows of 6 unit squares' }),
  img: { src: 'img/p3/t03-banner.webp', alt: 'Pupils cover the classroom floor with coloured square foam mats and pin square sheets of paper on the notice board.' },
  explore: {
    img: { src: 'img/p3/t03-explore.webp', alt: 'Mai holds some yellow square stickers beside a notice board with 5 rows of 8 stickers, while Minh and Mỷ look on.' },
    setup: 'Mai covers a notice board in her classroom with square stickers. Each sticker is <b>1 cm by 1 cm</b>. One row holds <b>8</b> stickers, and there are <b>5</b> rows. What is the area of the part she covered?',
    art: () => gridRect(8, 5, { label: 'A rectangle made of 8 by 5 square stickers, each 1 cm by 1 cm' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'Should I count every sticker one by one?' },
      { who: 'leo', mood: 'teach', text: 'You can, but there\'s a faster way. 5 rows of 8 stickers: 5 × 8 = <b>40</b> stickers. Each sticker covers 1 cm², so the area is <b>40 cm²</b>.' },
      { who: 'weiming', mood: 'think', text: 'So for a rectangle, area = length × breadth!' },
      { who: 'leo', mood: 'think', text: 'Yes, as long as both are in the <b>same unit</b>. And the unit of area is a square unit: cm × cm = cm², m × m = m².' },
      { who: 'chloe', text: 'Which unit fits best? A stamp: <b>cm²</b>. A classroom floor: <b>m²</b>. A whole park: even bigger units!' },
    ],
  },
  keys: [
    { title: 'Area = squares covered', text: 'Count the unit squares inside a shape. Half squares can join up to make whole ones.' },
    { title: 'Rectangles', text: 'Area of a rectangle = length × breadth. A square: side × side.' },
    { title: 'Same unit!', text: 'Before multiplying, change the lengths into the same unit (for example, 1 m = 100 cm).' },
    { title: 'Choosing a unit', text: 'Small things (a book cover, a tile): cm². Big things (a room, a field): m².' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Each small square is 1 cm². What is the area of the rectangle?',
      art: gridRect(6, 4),
      template: '{0} cm²', blanks: [{ answer: 24 }],
      hint: 'How many rows? How many squares in each row?',
      solution: ['4 rows of 6: 4 × 6 = <b>24 cm²</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find each area.',
      template: 'A rectangle 9 cm by 7 cm: {0} cm²<br>A square of side 12 m: {1} m²', blanks: [{ answer: 63, label: 'rectangle' }, { answer: 144, label: 'square' }],
      hint: 'Length × breadth; side × side.',
      solution: ['9 × 7 = <b>63 cm²</b>', '12 × 12 = <b>144 m²</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which unit is best for the area of the floor of a school hall?',
      options: ['cm²', 'm²', 'cm', 'm'], answer: [1],
      hint: 'Area needs a square unit. Is the floor big or small?',
      solution: ['cm and m measure length, not area.', 'A hall floor is big, so <b>m²</b> is best.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In Trà Quế village, near Hội An, a rectangular bed of herbs has an area of <b>48 m²</b>. It is <b>8 m</b> long. How wide is it?',
      template: '{0} m', blanks: [{ answer: 6 }],
      hint: '8 × ? = 48.',
      solution: ['8 × 6 = 48, so it is <b>6 m</b> wide.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A square tile has sides of <b>1 m</b>. How many <b>1 cm × 1 cm</b> squares would cover it?',
      template: '{0}', blanks: [{ answer: 10000 }],
      hint: '1 m = 100 cm. How many rows of how many?',
      solution: ['1 m = 100 cm, so 100 rows of 100 small squares.', '100 × 100 = <b>10 000</b>. So 1 m² = 10 000 cm².'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Uncle Hùng tiles a corridor <b>6 m</b> long and <b>2 m</b> wide with square tiles of side <b>1 m</b>. Each tile costs <b>150,000 đồng</b>. How much do the tiles cost?',
      template: '{0} đồng', blanks: [{ answer: 1800000 }],
      hint: 'First find the area: how many 1 m² tiles?',
      solution: ['Area: 6 × 2 = 12 m², so 12 tiles.', '12 × 150,000 đồng = <b>1,800,000 đồng</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Two rectangles: P is 8 cm by 3 cm, Q is 5 cm by 5 cm. Which has the <b>bigger area</b>, and by how much?',
      template: 'Bigger by {0} cm²', blanks: [{ answer: 1 }],
      hint: 'Work out both areas.',
      solution: ['P: 8 × 3 = 24 cm². Q: 5 × 5 = 25 cm².', 'Q is bigger by <b>1 cm²</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A rectangle is <b>1 m</b> long and <b>30 cm</b> wide. What is its area in cm²?',
      template: '{0} cm²', blanks: [{ answer: 3000 }],
      hint: 'Change 1 m into cm first.',
      solution: ['1 m = 100 cm', '100 × 30 = <b>3000 cm²</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A square Đông Hồ folk print has an area of <b>81 cm²</b>. Mỷ glues it on a card that is <b>2 cm wider on every side</b>. What is the area of the card?',
      template: '{0} cm²', blanks: [{ answer: 169 }],
      hint: 'What is the side of the print? Add 2 cm on the left and 2 cm on the right.',
      solution: ['9 × 9 = 81, so the print\'s side is 9 cm.', 'Card side: 9 + 2 + 2 = 13 cm', 'Area: 13 × 13 = <b>169 cm²</b>'] },
  ],
  adult: '<b>Syllabus link:</b> area, the square centimetre (cm²) and the area of rectangles and squares are in GDPT 2018 <b>Grade 3</b>. The square metre (m²) and 1 m² = 10 000 cm² (question e) are <b>Grade 4</b>, so those parts are an early start. Question f uses money in đồng beyond 100 000 (Grade 3 numbers go to 100 000), so let your child use a calculator or work in "thousand đồng" (12 × 150 thousand).<br><b>Common mistakes:</b> mixing units (1 m × 30 cm ≠ 30); confusing area with perimeter; writing cm instead of cm².<br><b>Tip:</b> cut out a 10 cm × 10 cm square and see that 100 of the little 1 cm² squares fit inside.',
};

// ---------- t04 · Units of volume and capacity ----------
const t04 = {
  id: 'p3t04',
  title: 'Units of Volume and Capacity',
  intro: '<b>Volume</b> is how much space a solid takes up. <b>Capacity</b> is how much a container can hold. We measure liquids in <b>litres (L)</b> and <b>millilitres (mL)</b>: <b>1 L = 1000 mL</b>. A 1 cm cube has a volume of <b>1 cm³</b>, and 1 cm³ of water is exactly 1 mL.',
  skills: ['Litres and millilitres', 'Unit cubes', 'Changing units'],
  img: { src: 'img/p3/t04-banner.webp', alt: 'A smiling man at a street drinks stall hands a cup of red hibiscus (atiso đỏ) drink to a girl, with big jars of the drink, limes and a sugarcane press on the counter' },
  explore: {
    setup: 'Minh is making a jug of pink hibiscus (atiso đỏ) drink for his family. The recipe needs <b>1 L</b> of water. His measuring jug shows <b>650 mL</b>. How much more water does he need?',
    img: { src: 'img/p3/t04-explore.webp', alt: 'Minh pouring water from a jug into a measuring jug beside a glass of red hibiscus drink and a bottle of syrup' },
    art: () => jug(650, 1000),
    steps: [
      { who: 'weiming', mood: 'think', text: '1 L and 650 mL use different units. How do I subtract?' },
      { who: 'leo', mood: 'teach', text: 'Change them into the same unit. <b>1 L = 1000 mL</b>. So he needs 1000 − 650 = <b>350 mL</b> more.' },
      { who: 'arjun', mood: 'think', text: 'And what is a cm³?' },
      { who: 'leo', mood: 'think', text: 'Think of a small cube, 1 cm on every edge, like a dice. Its volume is <b>1 cm³</b>. Fill a 1 cm³ box with water and you have exactly <b>1 mL</b>.',
        art: () => isoCubes([[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]], { label: 'A cube built from 8 small 1 cm cubes, 2 on each edge', maxw: 160 }) },
      { who: 'chloe', mood: 'happy', text: 'So this cube made of 8 small cubes has a volume of 8 cm³, and could hold 8 mL of water!' },
    ],
  },
  keys: [
    { title: 'Capacity', text: 'Liquids are measured in litres (L) and millilitres (mL). 1 L = 1000 mL. A big bottle of water holds about 1.5 L; a teaspoon holds about 5 mL.' },
    { title: 'Volume', text: 'Count unit cubes. A 1 cm cube is 1 cm³. A box 3 cubes long, 2 wide and 2 high holds 12 cubes.' },
    { title: 'Linking them', text: '1 cm³ = 1 mL, and 1000 cm³ = 1 L.' },
    { title: 'Same unit first', text: 'Before adding or subtracting, change everything into the same unit. 2 L 300 mL = 2300 mL.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Fill in the blanks.',
      template: '3 L = {0} mL &nbsp;&nbsp; 5000 mL = {1} L &nbsp;&nbsp; 2 L 40 mL = {2} mL', blanks: [{ answer: 3000, label: '3 L in mL' }, { answer: 5, label: '5000 mL in L' }, { answer: 2040, label: '2 L 40 mL in mL' }],
      hint: '1 L = 1000 mL.',
      solution: ['3 L = <b>3000 mL</b>', '5000 mL = <b>5 L</b>', '2 L 40 mL = 2000 + 40 = <b>2040 mL</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How much water is in the jug?',
      art: jug(800, 1000),
      template: '{0} mL', blanks: [{ answer: 800 }],
      hint: 'Read the scale at the top of the water.',
      solution: ['The water reaches the 800 mark: <b>800 mL</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many 1 cm cubes make this solid? What is its volume?',
      art: isoCubes([[0, 0, 0], [1, 0, 0], [2, 0, 0], [0, 1, 0], [1, 1, 0], [2, 1, 0]], { maxw: 200 }),
      template: '{0} cm³', blanks: [{ answer: 6 }],
      hint: 'Count the cubes: 2 rows of 3.',
      solution: ['2 rows of 3 cubes = 6 cubes', 'Volume = <b>6 cm³</b>'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Bảo wrote about his morning. Which sentence uses the <b>wrong</b> unit?',
      options: ['I drank 250 mL of milk.', 'My water bottle holds 500 L.', 'The fish tank holds 30 L of water.', 'I took 5 mL of cough syrup.'], answer: [1],
      hint: 'Think about how big each thing really is.',
      solution: ['A water bottle holds about 500 <b>mL</b>, not 500 L (500 L would fill a bathtub twice!).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A jug holds <b>2 L</b> of sugar-cane juice (nước mía). Hoa pours out <b>4</b> cups of <b>350 mL</b> each. How much juice is left?',
      template: '{0} mL', blanks: [{ answer: 600 }],
      hint: '2 L = 2000 mL.',
      solution: ['4 × 350 = 1400 mL poured out', '2000 − 1400 = <b>600 mL</b> left'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A box is <b>4</b> cubes long, <b>3</b> cubes wide and <b>2</b> cubes high. Each cube is 1 cm³. What is the volume of the box?',
      template: '{0} cm³', blanks: [{ answer: 24 }],
      hint: 'One layer has 4 × 3 cubes. How many layers?',
      solution: ['One layer: 4 × 3 = 12 cubes', '2 layers: 12 × 2 = <b>24 cm³</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'A phở shop makes <b>9 L</b> of iced tea (<i>trà đá</i>). How many <b>300 mL</b> cups can it fill?',
      template: '{0} cups', blanks: [{ answer: 30 }],
      hint: '9 L = 9000 mL.',
      solution: ['9000 ÷ 300 = <b>30</b> cups'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A fish tank holds <b>24 L</b> when full. It is already holding <b>15 L</b>. Y Đăm fills it using a <b>750 mL</b> bottle. How many full bottles does he need to fill the tank?',
      template: '{0} bottles', blanks: [{ answer: 12 }],
      hint: 'How many more litres are needed? Change to mL.',
      solution: ['Needed: 24 − 15 = 9 L = 9000 mL', '9000 ÷ 750 = <b>12</b> bottles'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Ngọc drops some 1 cm cubes into a measuring jug of water. The water rises from <b>400 mL</b> to <b>427 mL</b>. How many cubes did she drop in?',
      template: '{0} cubes', blanks: [{ answer: 27 }],
      hint: 'Each 1 cm³ cube pushes up exactly 1 mL of water.',
      solution: ['Rise: 427 − 400 = 27 mL = 27 cm³', 'Each cube is 1 cm³, so <b>27</b> cubes.'] },
  ],
  adult: '<b>Syllabus link:</b> the litre is GDPT 2018 <b>Grade 2</b> and the millilitre <b>Grade 3</b> (Vietnamese textbooks write l and ml). Volume of solids in cm³ and unit cubes is <b>Grade 5</b>, so that part is enrichment here, linked to the familiar fact that 1 cm³ of water = 1 mL.<br><b>Common mistakes:</b> adding L and mL without converting; writing 2 L 40 mL as 240 mL; mixing up mL and L when estimating.<br><b>Tip:</b> read the labels on drinks at home: 180 mL boxes of milk, 1 L cartons and 1.5 L bottles of water make the units feel real.',
};

// ---------- S1 · Pick's rule on the geoboard ----------
const S1 = {
  id: 'p3S1',
  title: 'Counting Dots on the Geoboard',
  intro: 'A geoboard is a board of pegs in a square grid. Stretch a rubber band around some pegs and you get a shape. Nghé shows the class a surprising shortcut: you can find the area just by <b>counting dots</b>!',
  skills: ['Area on a grid', 'Edge dots and inside dots', 'Spotting a rule'],
  img: { src: 'img/p3/s1-banner.webp', alt: 'Ms Hạnh helping her pupils stretch rubber bands over the pegs of wooden geoboards to make triangles and rectangles' },
  explore: {
    setup: 'In the maths club after school, Mỷ stretches a rubber band into a slanted shape on a geoboard. The pegs are 1 cm apart. "How do I find its area? It\'s not a rectangle!"',
    art: () => geoboard([[1, 0], [4, 1], [3, 4], [0, 3]], { label: 'A tilted square on a 6 by 6 geoboard with corners at (1,0), (4,1), (3,4) and (0,3); 4 red dots on its edge and 9 green dots inside' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I can\'t count whole squares, the edges cut through them.' },
      { who: 'leo', mood: 'teach', text: 'Try this. Count the dots <b>on the band</b> (red) and the dots <b>inside</b> (green). Here: 4 on the edge, 9 inside.' },
      { who: 'arjun', mood: 'think', text: 'Then what?' },
      { who: 'leo', mood: 'think', text: 'The rule is: <b>area = inside dots + edge dots ÷ 2 − 1</b>. So 9 + 4 ÷ 2 − 1 = 9 + 2 − 1 = <b>10 cm²</b>.' },
      { who: 'aisyah', text: 'Let me check with a shape I know: a 2 by 2 square. Edge dots: 8. Inside: 1. Rule: 1 + 8 ÷ 2 − 1 = 4 cm². And 2 × 2 = 4 ✓',
        art: () => geoboard([[1, 1], [3, 1], [3, 3], [1, 3]], { n: 5, label: 'A 2 by 2 square on a geoboard: 8 red dots on its edge and 1 green dot inside' }) },
      { who: 'weiming', mood: 'happy', text: 'It works for any shape whose corners sit on pegs! That\'s amazing.' },
    ],
  },
  keys: [
    { title: 'Edge dots', text: 'Count every peg the band touches, including the corners and any pegs along the sides.' },
    { title: 'Inside dots', text: 'Count every peg strictly inside the band.' },
    { title: 'The rule', text: 'Area = inside dots + (edge dots ÷ 2) − 1, when the pegs are 1 unit apart and every corner sits on a peg.' },
    { title: 'Check it', text: 'Try the rule on a rectangle first, where you already know the area. That is how mathematicians test a new idea.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Count the dots for this shape.',
      art: geoboard([[0, 0], [3, 0], [3, 2], [0, 2]], { n: 5 }),
      template: 'Edge dots: {0} &nbsp;&nbsp; Inside dots: {1}', blanks: [{ answer: 10, label: 'edge dots' }, { answer: 2, label: 'inside dots' }],
      hint: 'Red dots are on the band; green dots are inside.',
      solution: ['Edge (red): <b>10</b>. Inside (green): <b>2</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Use the rule to find the area of the shape in question a. Check that it matches length × breadth.',
      template: '{0} square units', blanks: [{ answer: 6 }],
      hint: 'Area = inside + edge ÷ 2 − 1.',
      solution: ['2 + 10 ÷ 2 − 1 = 2 + 5 − 1 = <b>6</b>', 'Check: 3 × 2 = 6 ✓'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A triangle has <b>3</b> edge dots and <b>0</b> inside dots. What is its area?',
      art: geoboard([[0, 0], [1, 0], [0, 1]], { n: 4 }),
      template: '{0} square units', blanks: [{ answer: 0.5 }],
      hint: '0 + 3 ÷ 2 − 1.',
      solution: ['0 + 1.5 − 1 = <b>0.5</b> square units: half of one small square ✓'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Find the area of this triangle using the dot rule.',
      art: geoboard([[0, 0], [4, 0], [2, 3]], { n: 5 }),
      template: '{0} square units', blanks: [{ answer: 6 }],
      hint: 'Count red and green dots carefully.',
      solution: ['Edge dots: 6 (the base has 5, plus the top corner). Inside: 4.', '4 + 6 ÷ 2 − 1 = 4 + 3 − 1 = <b>6</b>', 'Check: half of 4 × 3 = 6 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Find the area of this slanted shape.',
      art: geoboard([[2, 0], [4, 2], [2, 4], [0, 2]], { n: 5 }),
      template: '{0} square units', blanks: [{ answer: 8 }],
      hint: 'The edges pass through some pegs in the middle of each side too.',
      solution: ['Edge dots: 8 (4 corners + 1 in the middle of each side). Inside: 5.', '5 + 8 ÷ 2 − 1 = 5 + 4 − 1 = <b>8</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A shape has <b>12</b> edge dots and <b>7</b> inside dots. What is its area?',
      template: '{0} square units', blanks: [{ answer: 12 }],
      hint: '7 + 12 ÷ 2 − 1.',
      solution: ['7 + 6 − 1 = <b>12</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Find the area of this L-shape using the dot rule.',
      art: geoboard([[0, 0], [2, 0], [2, 2], [4, 2], [4, 4], [0, 4]], { n: 5 }),
      template: '{0} square units', blanks: [{ answer: 12 }],
      hint: 'Count edge dots all the way round, including the inner corner.',
      solution: ['Edge dots: 16. Inside: 5.', '5 + 16 ÷ 2 − 1 = 5 + 8 − 1 = <b>12</b>', 'Check: 4 × 4 = 16, minus the missing 2 × 2 = 4, gives 12 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A shape on a geoboard has an area of <b>9</b> square units and <b>6</b> inside dots. How many edge dots does it have?',
      template: '{0}', blanks: [{ answer: 8 }],
      hint: '9 = 6 + (edge ÷ 2) − 1. What must edge ÷ 2 be?',
      solution: ['6 + (edge ÷ 2) − 1 = 9, so edge ÷ 2 = 4', 'Edge dots = <b>8</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mỷ makes a triangle with <b>no</b> pegs inside and <b>no</b> pegs on its sides except the 3 corners. Y Đăm makes one with <b>1</b> peg inside and only the 3 corner pegs on its edge. How much bigger is Y Đăm\'s triangle?',
      template: '{0} square units bigger', blanks: [{ answer: 1 }],
      hint: 'Use the rule for each triangle.',
      solution: ['Mỷ: 0 + 3 ÷ 2 − 1 = 0.5', 'Y Đăm: 1 + 3 ÷ 2 − 1 = 1.5', 'Difference: <b>1</b>. Every extra peg inside adds exactly 1 square unit!'] },
  ],
  adult: '<b>Syllabus link:</b> area on a square grid and of rectangles is GDPT 2018 <b>Grade 3</b>; this dot rule is not in the programme: <b>Enrichment</b>, and a lovely example of finding a pattern and testing it.<br><b>Where the idea comes from:</b> the rule is called <b>Pick\'s theorem</b>, after the Austrian mathematician Georg Pick, who published it in 1899. It works for any shape with straight sides whose corners all sit on grid points and which has no holes.<br><b>Common mistakes:</b> forgetting the pegs in the middle of a side; counting a corner twice; using the rule when a corner is not on a peg.<br><b>Tip:</b> make a geoboard with a sheet of dotted paper and test the rule on your own shapes.',
};

export default { p3t03: t03, p3t04: t04, p3S1: S1 };
