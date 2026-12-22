// P1 Unit 5 · Shape Sense — original content, Vietnamese context.
// Topics: points, lines, faces and solids; solid shapes; counting cubes; flat shapes; cutting and joining shapes;
// Maths in Life: why wheels are round; the strong triangle.
import { svg, T, INK } from './draw.js';
import { isoCubes, towers, wall, gridShape } from '../p2/unit5.js';

// one solid icon centred at (cx, cy) about 60 px wide
function solidAt(kind, cx, cy, fill = '#ffd27a') {
  const st = `stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
  if (kind === 'cube' || kind === 'cuboid') {
    const w = kind === 'cube' ? 40 : 58, h = 40, d = 16, x = cx - (w + d) / 2, y = cy - (h - d) / 2;
    return `<polygon points="${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h}" fill="${fill}" ${st}/>` +
      `<polygon points="${x},${y} ${x + d},${y - d} ${x + w + d},${y - d} ${x + w},${y}" fill="#fff0c2" ${st}/>` +
      `<polygon points="${x + w},${y} ${x + w + d},${y - d} ${x + w + d},${y + h - d} ${x + w},${y + h}" fill="#ffb347" ${st}/>`;
  }
  if (kind === 'cylinder') return `<path d="M${cx - 22} ${cy - 22} V${cy + 22} A22 8 0 0 0 ${cx + 22} ${cy + 22} V${cy - 22}" fill="${fill}" ${st}/><ellipse cx="${cx}" cy="${cy - 22}" rx="22" ry="8" fill="#fff0c2" ${st}/>`;
  if (kind === 'sphere') return `<circle cx="${cx}" cy="${cy}" r="26" fill="${fill}" ${st}/><ellipse cx="${cx - 9}" cy="${cy - 10}" rx="8" ry="5" fill="#fff" opacity=".7"/>`;
  if (kind === 'cone') return `<path d="M${cx} ${cy - 30} L${cx - 22} ${cy + 22} A22 8 0 0 0 ${cx + 22} ${cy + 22} Z" fill="${fill}" ${st}/><path d="M${cx - 22} ${cy + 22} A22 8 0 0 1 ${cx + 22} ${cy + 22}" fill="none" stroke="${INK}" stroke-width="1.4" stroke-dasharray="4 3"/>`;
  return '';
}
export function solids(kinds, { label = '', names = false } = {}) {
  const W = kinds.length * 76 + 8;
  let g = '';
  kinds.forEach((k, i) => { g += solidAt(k, 42 + i * 76, 46); if (names) g += T(42 + i * 76, 100, k, { size: 12 }); });
  return svg(`0 0 ${W} ${names ? 108 : 86}`, g, label || `solid shapes: ${kinds.join(', ')}`, `style="max-width:${Math.min(W * 1.1, 440)}px"`);
}
// flat shapes in a row: circle, square, rectangle, triangle, semicircle, quarter
function flatAt(kind, cx, cy, fill) {
  const st = `fill="${fill}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"`;
  return {
    circle: `<circle cx="${cx}" cy="${cy}" r="24" ${st}/>`,
    square: `<rect x="${cx - 22}" y="${cy - 22}" width="44" height="44" ${st}/>`,
    rectangle: `<rect x="${cx - 30}" y="${cy - 17}" width="60" height="34" ${st}/>`,
    triangle: `<polygon points="${cx},${cy - 26} ${cx - 26},${cy + 20} ${cx + 26},${cy + 20}" ${st}/>`,
    semicircle: `<path d="M${cx - 26} ${cy + 12} A26 26 0 0 1 ${cx + 26} ${cy + 12} Z" ${st}/>`,
    quarter: `<path d="M${cx - 18} ${cy + 20} V${cy - 22} A42 42 0 0 1 ${cx + 24} ${cy + 20} Z" ${st}/>`,
  }[kind] || '';
}
export function flats(kinds, { label = '', colors = ['#ff6b5b', '#4aa8ff', '#3dbb6b', '#f2a516', '#7b61ff', '#ff9f6b'] } = {}) {
  const W = kinds.length * 72 + 8;
  let g = '';
  kinds.forEach((k, i) => { g += flatAt(k, 40 + i * 72, 40, colors[i % colors.length]); });
  return svg(`0 0 ${W} 80`, g, label || `flat shapes: ${kinds.join(', ')}`, `style="max-width:${Math.min(W * 1.1, 440)}px"`);
}
// point → line → face → solid
function pointToSolid() {
  let g = `<circle cx="30" cy="50" r="5" fill="${INK}"/>` + T(30, 100, 'point', { size: 12 });
  g += `<path d="M58 50 h16 m-5 -5 l5 5 l-5 5" fill="none" stroke="#ff6b5b" stroke-width="2.2"/>`;
  g += `<line x1="90" y1="50" x2="140" y2="50" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` + T(115, 100, 'line', { size: 12 });
  g += `<path d="M152 50 h16 m-5 -5 l5 5 l-5 5" fill="none" stroke="#ff6b5b" stroke-width="2.2"/>`;
  g += `<rect x="184" y="26" width="48" height="48" fill="#4aa8ff" stroke="${INK}" stroke-width="2"/>` + T(208, 100, 'face', { size: 12 });
  g += `<path d="M246 50 h16 m-5 -5 l5 5 l-5 5" fill="none" stroke="#ff6b5b" stroke-width="2.2"/>`;
  g += solidAt('cube', 306, 54) + T(306, 100, 'solid', { size: 12 });
  return svg('0 0 350 108', g, 'A point moves to make a line, a line moves to make a face, and a face moves to make a solid cube', 'style="max-width:380px"');
}
// a wheel test: round wheel on a flat road vs a square wheel
function wheels() {
  let g = `<line x1="10" y1="96" x2="170" y2="96" stroke="${INK}" stroke-width="2"/><circle cx="60" cy="64" r="32" fill="#ffe9b3" stroke="${INK}" stroke-width="2.4"/><circle cx="60" cy="64" r="4" fill="${INK}"/>`;
  for (let a = 0; a < 6; a++) { const r = a * Math.PI / 3; g += `<line x1="60" y1="64" x2="${(60 + 32 * Math.cos(r)).toFixed(1)}" y2="${(64 + 32 * Math.sin(r)).toFixed(1)}" stroke="#ff6b5b" stroke-width="1.6"/>`; }
  g += `<path d="M76 64 H160" stroke="#3dbb6b" stroke-width="2" stroke-dasharray="6 4"/>` + T(132, 56, 'stays level', { size: 11, fill: '#0b7a73' });
  g += `<line x1="200" y1="96" x2="360" y2="96" stroke="${INK}" stroke-width="2"/><rect x="230" y="40" width="56" height="56" fill="#ffe9b3" stroke="${INK}" stroke-width="2.4"/><circle cx="258" cy="68" r="4" fill="${INK}"/>`;
  g += `<path d="M262 68 Q290 52 310 66 T358 66" fill="none" stroke="#ff6b5b" stroke-width="2" stroke-dasharray="6 4"/>` + T(318, 32, 'bumps up and down', { size: 11, fill: '#d6453a' });
  return svg('0 0 370 106', g, 'A round wheel with equal spokes keeps its centre at the same height; a square wheel makes its centre bump up and down', 'style="max-width:400px"');
}
// frames: a square frame that leans, and a triangle frame that stays firm
function frames({ brace = false } = {}) {
  let g = `<polygon points="20,90 80,90 104,30 44,30" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  for (const [x, y] of [[20, 90], [80, 90], [104, 30], [44, 30]]) g += `<circle cx="${x}" cy="${y}" r="5" fill="#ff6b5b" stroke="${INK}" stroke-width="1.5"/>`;
  g += T(62, 112, brace ? 'add a brace' : 'square leans over', { size: 11 });
  if (brace) g = `<polygon points="20,90 80,90 80,30 20,30" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><line x1="20" y1="90" x2="80" y2="30" stroke="#3dbb6b" stroke-width="5" stroke-linecap="round"/>` + T(50, 112, 'square + brace', { size: 11 });
  g += `<polygon points="150,90 220,90 185,30" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  for (const [x, y] of [[150, 90], [220, 90], [185, 30]]) g += `<circle cx="${x}" cy="${y}" r="5" fill="#3dbb6b" stroke="${INK}" stroke-width="1.5"/>`;
  g += T(185, 112, 'triangle stays firm', { size: 11 });
  return svg('0 0 240 120', g, brace ? 'A square frame with a diagonal brace, and a triangle frame' : 'A square frame made of 4 sticks leaning over, and a triangle frame made of 3 sticks staying firm', 'style="max-width:300px"');
}
// a bridge truss with k triangles in a row (k + 1 zigzag bars)
function truss(k) {
  const n = k + 1, w = 44, W = n * w / 2 + 60;
  let top = '', bot = '';
  let g = '';
  const pts = [];
  for (let i = 0; i <= n; i++) pts.push([20 + i * w / 2, i % 2 ? 24 : 70]);
  pts.forEach((p, i) => { if (i) g += `<line x1="${pts[i - 1][0]}" y1="${pts[i - 1][1]}" x2="${p[0]}" y2="${p[1]}" stroke="${INK}" stroke-width="3"/>`; });
  for (let i = 0; i + 2 <= n; i++) g += `<line x1="${pts[i][0]}" y1="${pts[i][1]}" x2="${pts[i + 2][0]}" y2="${pts[i + 2][1]}" stroke="${INK}" stroke-width="3"/>`;
  return svg(`0 0 ${W} 90`, top + bot + g, `A bridge frame made of ${k} triangles in a row`, `style="max-width:${Math.min(W * 1.2, 420)}px"`);
}

// ---------- t11 · Points, lines, faces and solids ----------
const t11 = {
  id: 'p1t11',
  title: 'Points, Lines, Faces and Solids',
  intro: 'A <b>point</b> is a tiny dot. When a point moves, it draws a <b>line</b>. When a line moves, it sweeps out a flat <b>face</b>. When a face moves, it makes a <b>solid</b>. A cube is a solid with 6 flat faces, 12 straight edges and 8 corners.',
  skills: ['Point, line, face, solid', 'Faces, edges and corners', 'Flat and curved faces'],
  img: { src: 'img/p1/t11-banner.webp', alt: 'In the art room, one child draws wavy lines, one paints colour squares and two build a cardboard box.' },
  explore: {
    setup: 'Mỷ touches her pencil on paper and makes a dot. Then she drags it to draw a line. Y Đăm says, "If we keep moving things, we can build a whole solid!" What does he mean?',
    img: { src: 'img/p1/t11-explore.webp', alt: 'Mỷ draws shapes with a ruler while Y Đăm holds up a small wooden cube and smiles.' },
    art: () => pointToSolid(),
    steps: [
      { who: 'chloe', mood: 'think', text: 'A dot is a <b>point</b>. When I drag it, I get a <b>line</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now imagine sliding the line sideways, like a windscreen wiper. It sweeps out a flat <b>face</b>.' },
      { who: 'arjun', text: 'And if I lift a flat card straight up, it sweeps out a box shape: a <b>solid</b>!' },
      { who: 'leo', mood: 'teach', text: 'A cube has <b>6</b> faces, <b>12</b> edges where two faces meet, and <b>8</b> corners where edges meet.' },
      { who: 'chloe', mood: 'happy', text: 'Point, line, face, solid. Each one moves to make the next!' },
    ],
  },
  keys: [
    { title: 'Point', text: 'A tiny dot that shows a place.' },
    { title: 'Line', text: 'A moving point draws a line.' },
    { title: 'Face', text: 'A flat or curved surface of a solid.' },
    { title: 'Cube', text: '6 faces, 12 edges, 8 corners.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'When a point moves, what does it make?', options: ['a line', 'a face', 'a solid'], answer: 0,
      hint: 'Think of a pencil tip moving on paper.', solution: ['A moving pencil tip draws <b>a line</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many flat <b>faces</b> does a cube have?', art: solids(['cube']),
      template: '{0} faces', blanks: [{ answer: 6 }], hint: 'Think of a dice: how many numbers does it show?', solution: ['A dice shows 1 to 6, one on each face.', 'A cube has <b>6</b> faces.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many <b>corners</b> does a cube have?',
      template: '{0} corners', blanks: [{ answer: 8 }], hint: '4 corners on the top face and 4 on the bottom face.', solution: ['4 corners on top + 4 corners at the bottom.', 'That is <b>8</b> corners.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many <b>edges</b> does a cube have?',
      template: '{0} edges', blanks: [{ answer: 12 }], hint: '4 edges round the top, 4 round the bottom, and some going up.', solution: ['4 on top + 4 at the bottom + 4 going up.', 'That is <b>12</b> edges.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which solid has <b>no</b> flat faces at all?', art: solids(['cube', 'cylinder', 'sphere', 'cone'], { names: true }),
      options: ['cube', 'cylinder', 'sphere', 'cone'], answer: 2, hint: 'Which one is round all over?', solution: ['A cube has 6 flat faces, a cylinder 2 and a cone 1.', 'A <b>sphere</b> (a ball) is curved all over.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A tin of condensed milk is shaped like a cylinder. How many <b>flat</b> faces does it have?', art: solids(['cylinder']),
      template: '{0} flat faces', blanks: [{ answer: 2 }], hint: 'The top and the bottom. The side is curved.', solution: ['The lid and the bottom are flat. The side is curved.', 'So it has <b>2</b> flat faces.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Mai spins a rectangle card very fast around one of its sides. What solid shape does it seem to make?',
      options: ['a cube', 'a cylinder', 'a cone'], answer: 1, hint: 'The far side of the card goes round in a circle.', solution: ['The far edge sweeps round in a circle, at the same height all the way.', 'It looks like a <b>cylinder</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A tissue box is a cuboid. How many faces, edges and corners does it have?', art: solids(['cuboid']),
      template: '{0} faces, {1} edges, {2} corners', blanks: [{ answer: 6 }, { answer: 12 }, { answer: 8 }], hint: 'A cuboid is like a stretched cube.', solution: ['A cuboid has the same parts as a cube, just with different lengths.', '<b>6</b> faces, <b>12</b> edges and <b>8</b> corners.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Recognising cubes and cuboids (khối lập phương, khối hộp chữ nhật) is Grade 1 in the GDPT 2018 programme; cylinders and spheres are Grade 2. Counting faces, edges and vertices is formally Grade 5, and the cone is not named in the primary programme, so the point-line-face-solid idea and the counting questions (b, c, d, h) are Enrichment.<br><b>Common mistakes:</b> counting only the faces you can see in a picture; mixing up edges and corners.<br><b>Tip:</b> put a sticker on each corner of a real box and count; run a finger along each edge.',
};

// ---------- t12 · Solid shapes ----------
const t12 = {
  id: 'p1t12',
  title: 'Solid Shapes',
  intro: 'Solid shapes are all around us. A dice is a <b>cube</b>. A tissue box is a <b>cuboid</b>. A milk tin is a <b>cylinder</b>. A ball is a <b>sphere</b>. An ice-cream cone is a <b>cone</b>. Shapes with curved faces can <b>roll</b>; shapes with flat faces can <b>stack</b>.',
  skills: ['Name the solids', 'Roll or stack?', 'Spot solids around you'],
  img: { src: 'img/p1/t12-banner.webp', alt: 'A family shops in a supermarket aisle: Mum and Dad push a trolley and a boy points at the oranges, near cans, juice cartons and party hats.' },
  explore: {
    img: { src: 'img/p1/t12-explore.webp', alt: 'In the kitchen, Minh unpacks a juice box, a can and a party hat from a shopping bag. An orange lies on the table and Mai watches.' },
    setup: 'Back home from the supermarket, Minh unpacks the shopping while Mai watches: a box of orange juice, a can of soup, an orange and a party hat. Which ones will <b>roll</b> off the table? Which ones can he <b>stack</b>?',
    art: () => solids(['cuboid', 'cylinder', 'sphere', 'cone'], { names: true, label: 'A cuboid, a cylinder, a sphere and a cone' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The juice box is a <b>cuboid</b>, the soup can is a <b>cylinder</b>, the orange is a <b>sphere</b> and the party hat is a <b>cone</b>.' },
      { who: 'leo', mood: 'teach', text: 'A shape with a <b>curved</b> face can roll. A shape with <b>flat</b> faces can stack.' },
      { who: 'aisyah', text: 'The orange rolls every way. The can rolls on its side but stands still on its flat end.' },
      { who: 'leo', mood: 'teach', text: 'The cone rolls round in a circle on its side. The cuboid can\'t roll at all, but it stacks perfectly.' },
      { who: 'weiming', mood: 'happy', text: 'So the orange, the can and the hat can roll. The box and the can (standing up) can stack!' },
    ],
  },
  keys: [
    { title: 'Cube and cuboid', text: 'All faces flat. They stack but do not roll.' },
    { title: 'Cylinder', text: '2 flat faces and 1 curved face. It rolls and stacks.' },
    { title: 'Sphere', text: 'One curved face. It rolls every way.' },
    { title: 'Cone', text: '1 flat face, 1 curved face and a point.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'A dice is shaped like a…', options: ['cube', 'cylinder', 'sphere', 'cone'], answer: 0,
      hint: 'All its faces are the same square.', solution: ['A dice has 6 square faces of the same size: a <b>cube</b>.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which object is shaped like a <b>cylinder</b>?', options: ['a football', 'a can of drink', 'a tissue box', 'an ice-cream cone'], answer: 1,
      hint: 'Round top, round bottom, curved side.', solution: ['<b>A can of drink</b> has two round flat faces and a curved side.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which shape can roll in <b>every</b> direction?', art: solids(['cube', 'cylinder', 'sphere'], { names: true }),
      options: ['cube', 'cylinder', 'sphere'], answer: 2, hint: 'Which one is curved all over?', solution: ['A cylinder only rolls one way. A cube does not roll.', 'A <b>sphere</b> rolls every way.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many of these solids can roll?', art: solids(['cube', 'sphere', 'cuboid', 'cylinder', 'cone'], { label: 'A cube, a sphere, a cuboid, a cylinder and a cone' }),
      template: '{0}', blanks: [{ answer: 3 }], hint: 'Look for a curved face.', solution: ['The sphere, the cylinder and the cone have curved faces.', '<b>3</b> of them can roll.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which solid has exactly <b>one</b> flat face?', options: ['cylinder', 'cone', 'cuboid', 'sphere'], answer: 1,
      hint: 'Think of an ice-cream cone turned upside down.', solution: ['A cylinder has 2 flat faces, a cuboid 6, a sphere 0.', 'A <b>cone</b> has 1 flat face.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Mỷ wants to build the <b>tallest steady tower</b>. Which blocks are best?', options: ['spheres', 'cones', 'cubes'], answer: 2,
      hint: 'Which ones sit flat on top of each other?', solution: ['Spheres roll off and cones end in a point.', '<b>Cubes</b> stack flat and steady.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Y Đăm builds a robot from <b>2</b> cuboids, <b>3</b> cylinders, <b>1</b> sphere and <b>2</b> cones. How many solids have a <b>curved</b> face?',
      template: '{0}', blanks: [{ answer: 6 }], hint: 'Cylinders, spheres and cones have curved faces.', solution: ['3 cylinders + 1 sphere + 2 cones.', 'That is <b>6</b> solids with a curved face.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'You look at a solid from the side and see a <b>triangle</b>. From the top you see a <b>circle</b>. What is it?',
      options: ['a cylinder', 'a cone', 'a sphere', 'a cube'], answer: 1, hint: 'Which solid comes to a point?', solution: ['From the side, a cone looks like a triangle. From the top, you see its round base.', 'It is <b>a cone</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Cube and cuboid are Grade 1 in the GDPT 2018 programme; cylinder and sphere are Grade 2; the cone is not named in primary school. Roll or stack is a hands-on Grade 1 activity. Views from the side and top (h) are Enrichment.<br><b>Common mistakes:</b> calling a cube a "square" and a sphere a "circle"; forgetting that a cylinder can stand still on its flat face.<br><b>Tip:</b> go on a shape hunt in the kitchen: cans, boxes, oranges and funnels.',
};

// ---------- t13 · Counting cubes ----------
const t13 = {
  id: 'p1t13',
  title: 'Counting Cubes',
  intro: 'To count the cubes in a stack, count <b>one tower at a time</b> or <b>one layer at a time</b>. Remember the cubes you <b>can\'t see</b>: a cube on top must be sitting on another cube underneath!',
  skills: ['Count tower by tower', 'Count layer by layer', 'Find the hidden cubes'],
  img: { src: 'img/p1/t13-banner.webp', alt: 'Four children build with wooden cubes on a playmat: a tall tower, some steps and a pile of blocks.' },
  explore: {
    setup: 'Y Đăm builds stairs with cubes for his toy cars. When he finishes playing, he will pack every cube back into the box. How many cubes did he use? (No cubes are hidden behind.)',
    img: { src: 'img/p1/t13-explore.webp', alt: 'Y Đăm builds a stepped wall of wooden blocks for his toy cars while Mỷ watches with her chin in her hand.' },
    art: () => isoCubes(wall([3, 2, 1]), { label: 'A staircase of cubes in one row: towers 3, 2 and 1 high', maxw: 200 }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I can see lots of faces. Do I count the faces?' },
      { who: 'leo', mood: 'teach', text: 'No, count the <b>cubes</b>. Go tower by tower from the left: how tall is each tower?' },
      { who: 'chloe', text: 'The first tower is 3 cubes, the next is 2 and the last is 1.' },
      { who: 'leo', mood: 'teach', text: 'So 3 + 2 + 1 = <b>6</b> cubes. You can also count layers: bottom 3, middle 2, top 1.' },
      { who: 'arjun', mood: 'happy', text: 'Both ways give 6. Counting twice is a great check!' },
    ],
  },
  keys: [
    { title: 'Tower by tower', text: 'Find the height of each tower and add them.' },
    { title: 'Layer by layer', text: 'Count the bottom layer, then the next one up.' },
    { title: 'Hidden cubes', text: 'Every cube that is not on the floor sits on a cube below it.' },
    { title: 'Check', text: 'Count in two different ways.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many cubes?', art: isoCubes(wall([2, 2, 1, 1]), { label: 'One row of cube towers: 2, 2, 1 and 1 high', maxw: 220 }),
      template: '{0} cubes', blanks: [{ answer: 6 }], hint: 'Add the tower heights.', solution: ['2 + 2 + 1 + 1 = <b>6</b> cubes.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many cubes?', art: isoCubes(wall([1, 3, 1]), { label: 'One row of cube towers: 1, 3 and 1 high', maxw: 180 }),
      template: '{0} cubes', blanks: [{ answer: 5 }], hint: 'The middle tower is 3 high.', solution: ['1 + 3 + 1 = <b>5</b> cubes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many cubes? (No cubes are hidden behind.)', art: isoCubes(towers([[2, 2], [1, 1]]), { label: 'Two rows: two towers 2 high at the back and two towers 1 high at the front', maxw: 180 }),
      template: '{0} cubes', blanks: [{ answer: 6 }], hint: 'Back row 2 + 2, front row 1 + 1.', solution: ['Back: 2 + 2 = 4. Front: 1 + 1 = 2.', '4 + 2 = <b>6</b> cubes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many cubes? (No cubes are hidden behind.)', art: isoCubes(towers([[3, 2, 1], [2, 1, 0]]), { label: 'Two rows of towers: back row 3, 2, 1 high; front row 2 and 1 high', maxw: 230 }),
      template: '{0} cubes', blanks: [{ answer: 9 }], hint: 'Count the back row, then the front row.', solution: ['Back row: 3 + 2 + 1 = 6. Front row: 2 + 1 = 3.', '6 + 3 = <b>9</b> cubes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many <b>more</b> cubes are needed to make every tower <b>3</b> high?', art: isoCubes(wall([3, 2, 1]), { label: 'A staircase of towers 3, 2 and 1 high', maxw: 200 }),
      template: '{0} cubes', blanks: [{ answer: 3 }], hint: 'The 2-tower needs 1 more and the 1-tower needs…', solution: ['The tower of 2 needs 1 more. The tower of 1 needs 2 more.', '1 + 2 = <b>3</b> more cubes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many cubes make this big cube? (Some cubes are hidden inside and behind, so count layer by layer.)', art: isoCubes(towers([[2, 2], [2, 2]]), { label: 'A 2 by 2 by 2 cube made of small cubes', maxw: 160 }),
      template: '{0} cubes', blanks: [{ answer: 8 }], hint: 'The bottom layer is 2 by 2.', solution: ['Each layer has 2 × 2 = 4 cubes. There are 2 layers.', '4 + 4 = <b>8</b> cubes.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'How many cubes? (No cubes are hidden behind.)', art: isoCubes(towers([[3, 3, 3], [2, 2, 2], [1, 1, 1]]), { label: 'A staircase on a 3 by 3 base: back row 3 high, middle row 2 high, front row 1 high', maxw: 250 }),
      template: '{0} cubes', blanks: [{ answer: 18 }], hint: 'Each row has 3 towers of the same height.', solution: ['Back: 3 + 3 + 3 = 9. Middle: 2 + 2 + 2 = 6. Front: 1 + 1 + 1 = 3.', '9 + 6 + 3 = <b>18</b> cubes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ builds a staircase that goes up to <b>5</b> steps, in one row: towers of 1, 2, 3, 4 and 5 cubes. How many cubes does she need?',
      template: '{0} cubes', blanks: [{ answer: 15 }], hint: 'Pair 1 + 4 and 2 + 3.', solution: ['1 + 2 + 3 + 4 + 5 = (1 + 4) + (2 + 3) + 5.', '5 + 5 + 5 = <b>15</b> cubes.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> counting cubes in a picture builds on Grade 1 counting and the cube (GDPT 2018 Grade 1); it prepares pupils for the volume of cubes and cuboids (Grade 5). Mostly Enrichment at Grade 1, though Vietnamese Grade 1 textbooks do ask pupils to count cubes in simple stacks. Pictures say when no cubes are hidden behind.<br><b>Common mistakes:</b> counting visible faces instead of cubes; forgetting cubes that hold up the cubes you can see.<br><b>Tip:</b> build each stack with Lego or sugar cubes, then take it apart to check the count.',
};

// ---------- t14 · Flat shapes ----------
const t14 = {
  id: 'p1t14',
  title: 'Flat Shapes',
  intro: 'Flat shapes have <b>sides</b> and <b>corners</b>. A <b>triangle</b> has 3 sides and 3 corners. A <b>square</b> has 4 equal sides. A <b>rectangle</b> has 4 sides, with opposite sides equal. A <b>circle</b> has no straight sides and no corners. Each face of a solid is a flat shape: trace around a box and you get a rectangle!',
  skills: ['Sides and corners', 'Square or rectangle?', 'Faces of solids'],
  img: { src: 'img/p1/t14-banner.webp', alt: 'Children in the art room print rings, squares and stars on a long sheet of paper with paint, tins and blocks.' },
  explore: {
    img: { src: 'img/p1/t14-explore.webp', alt: 'In art class, Mai presses a tin into paint to print rings while Minh stamps squares beside her, with wooden blocks and paint trays on the table.' },
    setup: 'In art class, Mai dips the ends of different blocks into paint and stamps them on paper. The cube makes one shape, the milk tin another, and the cuboid another. What shapes appear?',
    art: () => flats(['square', 'circle', 'rectangle', 'triangle'], { label: 'A square, a circle, a rectangle and a triangle' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'The cube stamps a shape with 4 equal sides: a <b>square</b>.' },
      { who: 'leo', mood: 'teach', text: 'The milk tin\'s flat end stamps a <b>circle</b>: no corners at all.' },
      { who: 'weiming', text: 'The long side of the cuboid stamps a <b>rectangle</b>: 2 long sides and 2 short sides.' },
      { who: 'leo', mood: 'teach', text: 'What about the triangle? A cone stamps a circle, but a slice of cake stamps a <b>triangle</b>: 3 sides, 3 corners.' },
      { who: 'aisyah', mood: 'happy', text: 'Every flat face of a solid is a flat shape!' },
    ],
  },
  keys: [
    { title: 'Triangle', text: '3 sides and 3 corners.' },
    { title: 'Square', text: '4 equal sides and 4 square corners.' },
    { title: 'Rectangle', text: '4 sides; opposite sides are equal.' },
    { title: 'Circle', text: 'Round, with no sides and no corners.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many sides does a triangle have?', art: flats(['triangle']),
      template: '{0} sides', blanks: [{ answer: 3 }], hint: '"Tri" means three.', solution: ['A triangle has <b>3</b> sides.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which shape has <b>no</b> corners?', art: flats(['square', 'triangle', 'circle', 'rectangle']),
      options: ['square', 'triangle', 'circle', 'rectangle'], answer: 2, hint: 'Which shape is round?', solution: ['A <b>circle</b> has no corners.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many corners do a square and a triangle have <b>altogether</b>?',
      template: '{0} corners', blanks: [{ answer: 7 }], hint: '4 + 3.', solution: ['Square: 4 corners. Triangle: 3 corners.', '4 + 3 = <b>7</b> corners.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Mỷ stamps the end of a <b>milk tin</b>. Which shape does she get?', options: ['a square', 'a circle', 'a triangle'], answer: 1,
      hint: 'The end of a tin is round.', solution: ['The flat end of a cylinder is <b>a circle</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which is <b>true</b>?', options: ['Every rectangle is a square.', 'Every square is a rectangle.', 'A circle has 1 corner.'], answer: 1,
      hint: 'A rectangle needs 4 square corners and opposite sides equal. Does a square have that?', solution: ['A square has 4 square corners and opposite sides equal, so it is a special rectangle.', 'So <b>every square is a rectangle</b>, but not every rectangle is a square.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Minh makes frames for Mid-Autumn lanterns from bamboo sticks. He makes <b>2</b> triangles and <b>1</b> square, not sharing any sticks. How many sticks does he use?',
      template: '{0} sticks', blanks: [{ answer: 10 }], hint: 'Each side is one stick.', solution: ['2 triangles: 3 + 3 = 6 sticks. 1 square: 4 sticks.', '6 + 4 = <b>10</b> sticks.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A box is a cuboid. Y Đăm traces <b>every</b> face of it on paper. How many shapes does he draw?', art: solids(['cuboid']),
      template: '{0} shapes', blanks: [{ answer: 6 }], hint: 'How many faces does a cuboid have?', solution: ['A cuboid has 6 faces, and each face is a rectangle (or square).', 'He draws <b>6</b> shapes.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mai cuts <b>one</b> corner off a square piece of paper with one straight cut. How many corners does the new shape have?',
      template: '{0} corners', blanks: [{ answer: 5 }], hint: 'One corner goes away, but the cut makes two new corners.', solution: ['The square had 4 corners. One is cut off: 3 left.', 'The cut makes 2 new corners: 3 + 2 = <b>5</b> corners.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Within the GDPT 2018 Grade 1 programme (square, circle, triangle and rectangle). "Every square is a rectangle" (e) and cutting a corner off (h) are Enrichment.<br><b>Common mistakes:</b> thinking a square is not a rectangle; thinking a tilted square is a different shape (a "diamond").<br><b>Tip:</b> trace the faces of boxes and cans in the kitchen, and sort the tracings.',
};

// ---------- t15 · Cutting and joining shapes ----------
const tri = (c, r, k) => [c, r, k];
const t15 = {
  id: 'p1t15',
  title: 'Cutting and Joining Shapes',
  intro: 'Shapes can be <b>cut</b> into smaller shapes and <b>joined</b> to make new ones. Cut a square along its diagonal and you get <b>2 triangles</b>. Two squares side by side make a <b>rectangle</b>. Two half circles make a whole circle.',
  skills: ['Cut a shape into parts', 'Join parts into a new shape', 'Count the pieces'],
  img: { src: 'img/p1/t15-banner.webp', alt: 'Three children make paper crafts at a round table: a frog, a boat and a star are folded from coloured squares.' },
  explore: {
    setup: 'Mỷ has a square piece of origami paper. She cuts it in half from corner to corner. What shapes does she get? What new shapes can she make by joining them again?',
    img: { src: 'img/p1/t15-explore.webp', alt: 'Mỷ cuts an orange square of paper from corner to corner while Y Đăm holds up a blue triangle and a yellow triangle.' },
    art: () => gridShape([], 6, 2, { s: 44, half: [tri(0, 0, 'tl'), tri(0, 0, 'br'), tri(2, 0, 'tr'), tri(3, 0, 'tl'), tri(5, 0, 'bl'), tri(5, 1, 'tl')], label: 'A square cut into two triangles, then the same two triangles joined in two other ways to make a bigger triangle' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Corner to corner… I get 2 <b>triangles</b>, the same size!' },
      { who: 'leo', mood: 'teach', text: 'Put them back together and you have the <b>square</b> again. But try turning one triangle round.' },
      { who: 'arjun', text: 'Long sides together make the square. Short sides together can make a <b>bigger triangle</b>!' },
      { who: 'leo', mood: 'teach', text: 'Yes! The same 2 pieces can make different shapes, but the amount of paper stays the same.' },
      { who: 'chloe', mood: 'happy', text: 'Cutting and joining is like a puzzle. I want to try with 4 triangles next!' },
    ],
  },
  keys: [
    { title: 'Cut', text: 'A square cut corner to corner makes 2 triangles.' },
    { title: 'Join', text: '2 squares side by side make a rectangle.' },
    { title: 'Halves', text: '2 half circles make a circle; 4 quarter circles too.' },
    { title: 'Same paper', text: 'Cutting and joining changes the shape, not the amount of paper.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Two squares are joined side by side. What shape do they make?', art: gridShape([[0, 0], [1, 0]], 2, 1, { label: 'Two squares side by side' }),
      options: ['a triangle', 'a rectangle', 'a circle'], answer: 1, hint: 'It is longer than it is tall.', solution: ['Two squares side by side make <b>a rectangle</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many half circles make a whole circle?', art: flats(['semicircle', 'semicircle']),
      template: '{0}', blanks: [{ answer: 2 }], hint: 'Half and half make a whole.', solution: ['<b>2</b> half circles make a circle.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A square bánh chưng is cut in half from corner to corner. How many triangles?',
      template: '{0} triangles', blanks: [{ answer: 2 }], hint: 'One cut, two pieces.', solution: ['One straight cut makes <b>2</b> triangles.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many quarter circles make a whole circle?', art: flats(['quarter']),
      template: '{0}', blanks: [{ answer: 4 }], hint: '"Quarter" means one of 4 equal parts.', solution: ['<b>4</b> quarter circles make a circle.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Grandpa cuts a square bánh chưng with string along <b>both</b> corner-to-corner lines. How many triangles?',
      template: '{0} triangles', blanks: [{ answer: 4 }], hint: 'The two cuts cross in the middle.', solution: ['The two cuts cross at the centre and make 4 pieces.', 'Each piece is a triangle: <b>4</b> triangles.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many small squares make this rectangle?', art: gridShape([[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]], 3, 2, { label: 'A rectangle made of 2 rows of 3 small squares' }),
      template: '{0} squares', blanks: [{ answer: 6 }], hint: '2 rows of 3.', solution: ['3 + 3 = <b>6</b> squares.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mai has <b>4</b> small squares. She puts them together to make <b>one big square</b>. How many squares can she count in her picture, big and small?',
      art: gridShape([[0, 0], [1, 0], [0, 1], [1, 1]], 2, 2, { label: 'A big square made of 4 small squares' }),
      template: '{0} squares', blanks: [{ answer: 5 }], hint: 'Count the 4 small ones, then the big one.', solution: ['4 small squares + 1 big square.', 'That is <b>5</b> squares.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Minh cuts a slab of mung-bean cake (<i>bánh đậu xanh</i>) into <b>2</b> pieces with one straight cut. Then he cuts <b>each</b> piece into 2 again. How many pieces does he have?',
      template: '{0} pieces', blanks: [{ answer: 4 }], hint: 'First 2 pieces, then each one becomes 2.', solution: ['After the first cut: 2 pieces.', 'Each piece becomes 2: 2 + 2 = <b>4</b> pieces.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Grade 1 of the GDPT 2018 programme includes fitting and putting shapes together (lắp ghép, xếp hình). Half and quarter circles go beyond the Grade 1 list and are Enrichment.<br><b>Common mistakes:</b> forgetting the big shape when counting all the squares; thinking a cut makes a shape smaller in area when the pieces are just rearranged.<br><b>Tip:</b> cut squares of coloured paper and let your child build new shapes; a tangram set is great for this.',
};

// ---------- L2 · Why are wheels round? ----------
const L2 = {
  id: 'p1L2',
  title: 'Maths in Life: Why Are Wheels Round?',
  intro: 'Every point on the edge of a circle is the <b>same distance</b> from its centre. So when a round wheel rolls, its centre (where the axle is) stays at the <b>same height</b>, and the ride is smooth. A square wheel\'s centre would bump up and down at every corner!',
  skills: ['The centre of a circle', 'Same distance all round', 'Shapes that roll'],
  img: { src: 'img/p1/l2-banner.webp', alt: 'Children in helmets ride bicycles and scooters along a shady lakeside path in a Hà Nội park, past a grandpa doing tai chi.' },
  explore: {
    setup: 'Y Đăm draws a bicycle with <b>square</b> wheels for fun. "Why not?" he asks. "A square has 4 equal sides!" Why are real wheels round?',
    img: { src: 'img/p1/l2-explore.webp', alt: 'Y Đăm holds up his drawing of a bicycle with square wheels and Mỷ laughs beside him. A real bicycle with round wheels stands nearby.' },
    art: () => wheels(),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Square wheels would look cool. What\'s the problem?' },
      { who: 'leo', mood: 'teach', text: 'Look at the <b>centre</b> of each wheel. That is where the axle and the seat are fixed.' },
      { who: 'chloe', text: 'On the round wheel, every spoke is the same length. So the centre always stays at the same height.' },
      { who: 'leo', mood: 'teach', text: 'On the square wheel, the centre is closer to the road at the middle of a side and further away at a corner. So it bumps!' },
      { who: 'arjun', mood: 'happy', text: 'Bump, bump, bump! Round wheels give a smooth ride. Now I get it.' },
    ],
  },
  keys: [
    { title: 'Centre', text: 'The middle point of a circle.' },
    { title: 'Same distance', text: 'Every point on a circle is the same distance from the centre.' },
    { title: 'Smooth ride', text: 'A round wheel keeps the axle at the same height.' },
    { title: 'Corners bump', text: 'Shapes with corners make the centre go up and down.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which shape makes the <b>smoothest</b> wheel?', art: flats(['square', 'triangle', 'circle']),
      options: ['square', 'triangle', 'circle'], answer: 2, hint: 'Which one has no corners?', solution: ['A <b>circle</b> has no corners, so it rolls smoothly.'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'A bicycle wheel has spokes from the centre to the edge. Are the spokes the <b>same length</b>?', options: ['Yes, all the same', 'No, they are all different'], answer: 0,
      hint: 'The edge of a circle is the same distance from the centre all round.', solution: ['Every point on the rim is the same distance from the centre.', 'So all the spokes are <b>the same length</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A bicycle has <b>2</b> wheels. A cyclo (<i>xích lô</i>) has <b>3</b>. How many wheels do <b>2</b> bicycles and <b>1</b> cyclo have?',
      template: '{0} wheels', blanks: [{ answer: 7 }], hint: '2 + 2 + 3.', solution: ['2 + 2 + 3 = <b>7</b> wheels.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Why is the <b>axle</b> fixed at the <b>centre</b> of a wheel, not near the edge?', options: ['So the ride is smooth', 'So the wheel looks bigger', 'So the wheel is lighter'], answer: 0,
      hint: 'Imagine the axle near the edge: would the bike go up and down?', solution: ['Only the centre stays at the same height as the wheel rolls.', 'An axle at the centre gives <b>a smooth ride</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'A manhole cover on the road is round. If it were <b>square</b>, it could fall down its hole when turned. Can a <b>round</b> cover fall into its round hole?', options: ['Yes', 'No'], answer: 1,
      hint: 'A circle is the same width in every direction.', solution: ['A circle is the same width whichever way you turn it.', 'So a round cover can <b>never</b> slip through its hole.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A spoke goes from the centre to the edge of a wheel. It is <b>30 cm</b> long. How far is it from one edge, through the centre, to the other edge?',
      template: '{0} cm', blanks: [{ answer: 60 }], hint: 'That is two spokes in a straight line.', solution: ['Edge to centre: 30 cm. Centre to the other edge: 30 cm.', '30 + 30 = <b>60 cm</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A toy car wheel turns round <b>once</b> and the car moves <b>9 cm</b>. How far does the car move when the wheel turns round <b>4</b> times?',
      template: '{0} cm', blanks: [{ answer: 36 }], hint: '9 + 9 + 9 + 9.', solution: ['Each turn moves the car 9 cm.', '9 + 9 + 9 + 9 = <b>36 cm</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Which of these could <b>not</b> be used as a smooth wheel?', options: ['a button', 'a CD', 'a dice', 'a round lid'], answer: 2,
      hint: 'Which one has corners?', solution: ['A button, a CD and a round lid are circles.', '<b>A dice</b> is a cube with corners: it would bump.'] },
  ],
  adult: '<b>About this page:</b> a circle is the set of points the same distance from its centre, so a round wheel keeps its axle at a constant height. The manhole question (e) is a classic: a circle has the same width in every direction.<br><b>GDPT 2018 link:</b> the circle is a Grade 1 shape; centre, radius and diameter come in Grade 3 of the GDPT 2018 programme, so the reasoning here is Enrichment.<br><b>Tip:</b> roll a round lid and a square block across the table and watch their centres.',
};

// ---------- L3 · The strong triangle ----------
const L3 = {
  id: 'p1L3',
  title: 'Maths in Life: The Strong Triangle',
  intro: 'Make a square frame from 4 sticks and push a corner: it <b>leans over</b>. Make a triangle from 3 sticks and push: it <b>stays firm</b>. Once its 3 sides are fixed, a triangle cannot change shape. That is why bridges, cranes and roofs are full of triangles.',
  skills: ['Triangles stay firm', 'A brace makes triangles', 'Count triangles in frames'],
  art: () => truss(6),
  img: { src: 'img/p1/l3-banner.webp', alt: 'Long Biên Bridge in Hà Nội, its steel frame full of triangles, crosses the Red River beside banana groves.' },
  explore: {
    img: { src: 'img/p1/l3-explore.webp', alt: 'Minh frowns at his wobbly square frame of ice-cream sticks while Mai smiles and holds up a firm triangle frame.' },
    setup: 'Minh and Mai build frames with ice-cream sticks and split pins. Minh\'s square frame wobbles and leans over. Mai\'s triangle frame stays firm. How can Minh fix his square?',
    art: () => frames(),
    steps: [
      { who: 'weiming', mood: 'think', text: 'My square keeps squashing into a slanted shape. The sticks didn\'t change, so why does it move?' },
      { who: 'leo', mood: 'teach', text: 'With 4 sticks, the corners can still turn. With only 3 sticks, there is just <b>one</b> shape the triangle can make.' },
      { who: 'aisyah', text: 'So Minh should add a stick from one corner to the opposite corner!' },
      { who: 'leo', mood: 'teach', text: 'That stick is called a <b>brace</b>. It splits the square into <b>2 triangles</b>, and now it is firm.' },
      { who: 'weiming', mood: 'happy', text: 'That\'s why the gates and roofs have those slanted bars!' },
    ],
  },
  keys: [
    { title: 'Firm', text: 'A triangle keeps its shape when you push it.' },
    { title: 'Wobbly', text: 'A square or rectangle frame can lean over.' },
    { title: 'Brace', text: 'A corner-to-corner stick turns a square into 2 triangles.' },
    { title: 'All around us', text: 'Bridges, cranes, roof frames and bicycle frames use triangles.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which frame stays firm when you push it?', options: ['a square frame', 'a triangle frame'], answer: 1,
      hint: 'Which one did Mai build?', solution: ['<b>A triangle frame</b> cannot change shape.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many sticks do you need to make a triangle frame?', template: '{0} sticks', blanks: [{ answer: 3 }],
      hint: 'One stick for each side.', solution: ['A triangle has 3 sides: <b>3</b> sticks.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A square frame gets <b>one</b> brace from corner to corner. How many triangles does it make?', art: frames({ brace: true }),
      template: '{0} triangles', blanks: [{ answer: 2 }], hint: 'The brace cuts the square in two.', solution: ['The brace splits the square into <b>2</b> triangles.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many sticks are in a square frame <b>with</b> one brace?', template: '{0} sticks', blanks: [{ answer: 5 }],
      hint: '4 sides and 1 brace.', solution: ['4 + 1 = <b>5</b> sticks.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A bridge frame is made of triangles in a row. How many triangles can you see? (Count only the small ones.)', art: truss(5),
      template: '{0} triangles', blanks: [{ answer: 5 }], hint: 'Count them one by one from the left.', solution: ['There are <b>5</b> small triangles in a row.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mai makes <b>3</b> separate triangle frames. How many sticks does she use?', template: '{0} sticks', blanks: [{ answer: 9 }],
      hint: '3 sticks for each triangle.', solution: ['3 + 3 + 3 = <b>9</b> sticks.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Minh makes a row of <b>3</b> triangles that <b>share</b> sides, like the bridge. Each new triangle needs only <b>2</b> more sticks. How many sticks does he use?',
      art: truss(3), template: '{0} sticks', blanks: [{ answer: 7 }], hint: 'The first triangle needs 3 sticks.', solution: ['First triangle: 3 sticks. Each of the next 2 triangles: 2 sticks.', '3 + 2 + 2 = <b>7</b> sticks.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Which of these is <b>not</b> held firm by triangles?', options: ['a crane arm made of criss-cross bars', 'a roof frame', 'a folding chair with no cross-bar', 'a bicycle frame'], answer: 2,
      hint: 'Which one has no slanted bar?', solution: ['Cranes, roofs and bicycle frames are built from triangles.', '<b>A folding chair with no cross-bar</b> can fold flat because it has no triangle bracing.'] },
  ],
  adult: '<b>About this page:</b> a triangle is rigid because three side lengths fix one shape; a quadrilateral with hinged corners is not. Engineers add diagonal braces to make triangles.<br><b>GDPT 2018 link:</b> triangles, squares and rectangles are Grade 1 shapes in the GDPT 2018 programme; rigidity is Enrichment. Long Biên Bridge in Hà Nội and many Vietnamese railway bridges are good real examples of triangle frames.<br><b>Tip:</b> build frames from straws and pipe cleaners or ice-cream sticks and split pins, and test them.',
};

export default { p1t11: t11, p1t12: t12, p1t13: t13, p1t14: t14, p1t15: t15, p1L2: L2, p1L3: L3 };
