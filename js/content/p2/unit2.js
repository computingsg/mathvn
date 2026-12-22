// P2 Unit 2 · Sense of Size — original content, Vietnamese context.
// Topics: units of length (cm, m); units of mass (g, kg) with balance puzzles.
import { svg, T, INK } from './draw.js';

// a ruler from 0 to n cm with an object bar of length len cm above it
function ruler(n, len, { label = '', name = '', from = 0 } = {}) {
  const s = Math.min(26, 360 / n), W = n * s + 40;
  let g = `<rect x="14" y="44" width="${n * s}" height="26" fill="#ffe9b3" stroke="${INK}" stroke-width="2"/>`;
  for (let i = 0; i <= n; i++) g += `<line x1="${14 + i * s}" y1="44" x2="${14 + i * s}" y2="56" stroke="${INK}" stroke-width="1.6"/>` + T(14 + i * s, 66, i, { size: 11 });
  g += `<rect x="${14 + from * s}" y="14" width="${len * s}" height="20" rx="4" fill="#4aa8ff" stroke="${INK}" stroke-width="2"/>`;
  if (name) g += T(14 + (from + len / 2) * s, 29, name, { size: 12, fill: '#fff' });
  return svg(`0 0 ${W} 78`, g, label || `A ruler in centimetres from 0 to ${n}, with an object ${len} cm long`, `style="max-width:${Math.min(W, 420)}px"`);
}
// a balance: left items, right items; tilt: -1 left down, 0 level, 1 right down
export function balance(left, right, { tilt = 0, label = '' } = {}) {
  const dy = tilt * 10, W = 300;
  const pan = (cx, cy, items) => {
    let g = `<path d="M${cx - 52} ${cy} h104 l-14 14 h-76 z" fill="#cfd8e6" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
    g += `<line x1="${cx}" y1="${cy - 46}" x2="${cx - 44}" y2="${cy}" stroke="${INK}" stroke-width="1.4"/><line x1="${cx}" y1="${cy - 46}" x2="${cx + 44}" y2="${cy}" stroke="${INK}" stroke-width="1.4"/>`;
    const n = items.length, w = Math.min(28, 96 / Math.max(n, 1));
    items.forEach((it, i) => {
      const x = cx - (n * w) / 2 + i * w + w / 2;
      g += `<circle cx="${x}" cy="${cy - w / 2}" r="${w / 2 - 1}" fill="${it.c}" stroke="${INK}" stroke-width="1.4"/>` + T(x, cy - w / 2 + 4, it.t || '', { size: Math.min(11, w / 2.4), fill: INK });
    });
    return g;
  };
  let g = `<path d="M150 64 v66 M118 134 h64" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><polygon points="150,58 141,72 159,72" fill="#ffc94a" stroke="${INK}" stroke-width="2"/>`;
  g += `<line x1="58" y1="${64 + dy}" x2="242" y2="${64 - dy}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;
  g += pan(58, 64 + dy + 46, left) + pan(242, 64 - dy + 46, right);
  return svg(`0 0 ${W} 140`, g, label, 'style="max-width:300px"');
}
export const FRUIT = {
  apple: { c: '#ff6b5b', t: 'A' }, orange: { c: '#ffb347', t: 'O' }, mango: { c: '#ffd84a', t: 'M' }, papaya: { c: '#ff9f6b', t: 'P' },
  pear: { c: '#b8e07a', t: 'Pe' }, weight: { c: '#9aa6ba', t: '' },
};
const many = (k, n) => Array(n).fill(FRUIT[k]);
const kg = (n, t) => Array(n).fill({ c: '#9aa6ba', t });

// ---------- t02 · Units of length ----------
const t02 = {
  id: 'p2t02',
  title: 'Units of Length',
  intro: 'We measure short things in <b>centimetres</b> (cm) and long things in <b>metres</b> (m). <b>1 m = 100 cm</b>. A finger is about 1 cm wide; a big step is about 1 m. Always ask: does my answer make sense?',
  skills: ['Choose cm or m', '1 m = 100 cm', 'Check that it makes sense'],
  img: { src: 'img/p2/t02-banner.webp', alt: 'Children in a classroom measuring things: two measure a desk with a ruler and two boys stretch a tape measure up a doorway.' },
  explore: {
    setup: 'Y Đăm writes in his diary: "My pencil is <b>15 m</b> long and my classroom door is <b>2 cm</b> tall." Mỷ laughs. What has Y Đăm mixed up?',
    img: { src: 'img/p2/t02-explore.webp', alt: 'Y Đăm writes carefully in his diary while Mỷ, beside him, laughs.' },
    art: () => ruler(15, 15, { name: 'pencil', label: 'A pencil lying along a ruler from 0 to 15 centimetres' }),
    steps: [
      { who: 'chloe', mood: 'happy', text: 'A pencil as long as 15 metres? That\'s longer than a bus!' },
      { who: 'leo', mood: 'teach', text: 'A pencil fits on a 15 cm ruler, so it is <b>15 cm</b> long. Centimetres are for short things.' },
      { who: 'arjun', mood: 'think', text: 'And the door is much taller than me. I\'m more than 1 m tall… so the door must be about <b>2 m</b>!' },
      { who: 'leo', mood: 'teach', text: 'Right. <b>1 m = 100 cm</b>, so 2 m = 200 cm. A door is about 200 cm tall, not 2 cm.' },
      { who: 'aisyah', text: 'So Y Đăm just swapped the units. 15 <b>cm</b> pencil, 2 <b>m</b> door.' },
    ],
  },
  keys: [
    { title: 'cm for short things', text: 'Pencils, books, fingers and leaves are measured in centimetres.' },
    { title: 'm for long things', text: 'Doors, classrooms, running tracks and buses are measured in metres.' },
    { title: '1 m = 100 cm', text: 'To change metres to centimetres, multiply by 100: 3 m = 300 cm.' },
    { title: 'Mixed units', text: '2 m 40 cm = 200 cm + 40 cm = 240 cm.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which length is about right for the <b>height of a school bus</b>?',
      options: ['3 cm', '30 cm', '3 m', '30 m'], answer: 2,
      hint: 'A bus is taller than a grown-up, but not as tall as an apartment block.',
      solution: ['3 cm and 30 cm are far too short.', '30 m is as tall as a 10-storey block. A bus is about <b>3 m</b> tall.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the blanks.',
      template: '4 m = {0} cm &nbsp;&nbsp; 600 cm = {1} m', blanks: [{ answer: 400, label: '4 m in cm' }, { answer: 6, label: '600 cm in m' }],
      hint: '1 m = 100 cm.', solution: ['4 × 100 cm = <b>400 cm</b>.', '600 cm = 6 hundreds of cm = <b>6 m</b>.'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['1 m', '90 cm', '>'], ['300 cm', '3 m', '='], ['2 m', '250 cm', '<'], ['5 m 5 cm', '550 cm', '<']],
      hint: 'Change the metres into centimetres first.',
      solution: ['1 m = 100 cm &gt; 90 cm', '300 cm = 3 m', '2 m = 200 cm &lt; 250 cm', '5 m 5 cm = 505 cm &lt; 550 cm'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mai is <b>1 m 28 cm</b> tall. How tall is she in centimetres?',
      template: '{0} cm', blanks: [{ answer: 128 }],
      hint: '1 m = 100 cm. Add the 28 cm.', solution: ['1 m 28 cm = 100 cm + 28 cm = <b>128 cm</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A strip of silk from Vạn Phúc village is <b>2 m</b> long. Mỷ cuts it into <b>4</b> equal pieces. How long is each piece?',
      template: '{0} cm', blanks: [{ answer: 50 }],
      hint: 'Change 2 m into cm first.', solution: ['2 m = 200 cm.', '200 cm ÷ 4 = <b>50 cm</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Minh helps to put up a small Tết pole (<i>cây nêu</i>). He joins a <b>1 m 60 cm</b> bamboo pole and an <b>80 cm</b> pole end to end. How long is the new pole?',
      template: '{0} m {1} cm', blanks: [{ answer: 2, label: 'metres' }, { answer: 40, label: 'centimetres' }],
      hint: '60 cm + 80 cm = 140 cm, which is more than 1 m.', solution: ['160 cm + 80 cm = 240 cm.', '240 cm = <b>2 m 40 cm</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A frog jumps <b>30 cm</b> each time. How many jumps does it need to cover <b>3 m</b>?',
      template: '{0} jumps', blanks: [{ answer: 10 }],
      hint: '3 m = 300 cm. How many 30s make 300?', solution: ['3 m = 300 cm.', '300 ÷ 30 = <b>10</b> jumps.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Put these in order from <b>shortest</b> to <b>longest</b>: A = 1 m 9 cm, B = 190 cm, C = 1 m 90 cm, D = 119 cm.',
      options: ['A, D, B, C', 'A, D, B = C', 'D, A, C, B', 'A, B, C, D'], answer: 1,
      hint: 'Change all of them into centimetres.',
      solution: ['A = 109 cm, B = 190 cm, C = 190 cm, D = 119 cm.', 'Shortest to longest: A, D, then B and C are equal: <b>A, D, B = C</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Y Đăm\'s stride is about <b>50 cm</b>. He takes <b>24</b> strides along the side of the village longhouse (<i>nhà dài</i>). About how long is that side?',
      template: 'about {0} m', blanks: [{ answer: 12 }],
      hint: 'Two strides make 100 cm = 1 m.', solution: ['2 strides = 100 cm = 1 m.', '24 strides = 12 lots of 2 strides = <b>12 m</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Within the GDPT 2018 <b>Grade 2</b> programme (measurement: cm, dm, m and km, 1 m = 100 cm, comparing and converting lengths). Vietnamese Grade 2 also uses the decimetre (1 dm = 10 cm, 1 m = 10 dm). Mixed units such as 2 m 40 cm = 240 cm get more practice in Grade 3, so they appear here only in ★★ and ★★★ questions.<br><b>Common mistakes:</b> writing 2 m 5 cm as 25 cm; choosing a unit without picturing the real object.<br><b>Tip:</b> keep "benchmarks" in mind: a finger is about 1 cm, a big step or a door width is about 1 m.',
};

// ---------- t03 · Units of mass ----------
const t03 = {
  id: 'p2t03',
  title: 'Units of Mass',
  intro: 'We measure light things in <b>grams</b> (g) and heavy things in <b>kilograms</b> (kg). <b>1 kg = 1000 g</b>. On a balance, the heavier side goes <b>down</b>. If two things balance, they have the same mass, so you can <b>swap</b> one for the other.',
  skills: ['Choose g or kg', '1 kg = 1000 g', 'Swap things that balance'],
  img: { src: 'img/p2/t03-banner.webp', alt: 'A smiling uncle behind a fruit stall with a pan balance, oranges, mangoes, papayas and pineapples.' },
  explore: {
    img: { src: 'img/p2/t03-explore.webp', alt: 'At the riverside morning market in Cần Thơ, Mai, Minh and Mỷ watch a fruit seller in a conical hat weigh fruit, beside baskets of oranges and mangoes.' },
    setup: 'At the morning market (chợ sáng) in Cần Thơ, Mai sees a balance. <b>3 oranges</b> balance <b>1 mango</b>, and <b>2 mangoes</b> balance <b>1 papaya</b>. How many oranges would balance the papaya?',
    art: () => balance(many('orange', 3), many('mango', 1), { label: 'A balance with 3 oranges on the left and 1 mango on the right, level' }) + balance(many('mango', 2), many('papaya', 1), { label: 'A balance with 2 mangoes on the left and 1 papaya on the right, level' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'There are no oranges next to the papaya. How can I tell?' },
      { who: 'leo', mood: 'teach', text: 'Things that balance have the same mass, so we can <b>swap</b> them. The papaya balances 2 mangoes.' },
      { who: 'weiming', text: 'And each mango balances 3 oranges. So swap each mango for 3 oranges: 3 + 3 = <b>6 oranges</b>!' },
      { who: 'leo', mood: 'teach', text: 'Now the units. Fruit is weighed in <b>grams</b> or <b>kilograms</b>. If one orange is 100 g, the papaya is 6 × 100 g = 600 g.' },
      { who: 'chloe', mood: 'happy', text: 'That\'s less than 1 kg, because <b>1 kg = 1000 g</b>.' },
    ],
  },
  keys: [
    { title: 'g for light things', text: 'A paper clip, an egg and an orange are weighed in grams.' },
    { title: 'kg for heavy things', text: 'A bag of rice, a watermelon and you are weighed in kilograms.' },
    { title: '1 kg = 1000 g', text: '3 kg = 3000 g, and 2 kg 500 g = 2500 g.' },
    { title: 'Swap on a balance', text: 'If A balances B, you can replace A with B anywhere.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which is about the mass of a <b>bag of rice</b> from the tạp hóa (grocery shop)?',
      options: ['5 g', '50 g', '5 kg', '500 kg'], answer: 2,
      hint: 'You can carry a bag of rice, but it feels heavy.',
      solution: ['5 g and 50 g are lighter than an egg.', '500 kg is heavier than a cow. A bag of rice is about <b>5 kg</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in the blanks.',
      template: '3 kg = {0} g &nbsp;&nbsp; 2 kg 300 g = {1} g', blanks: [{ answer: 3000, label: '3 kg in g' }, { answer: 2300, label: '2 kg 300 g in g' }],
      hint: '1 kg = 1000 g.', solution: ['3 × 1000 g = <b>3000 g</b>.', '2000 g + 300 g = <b>2300 g</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which is heavier: a big bag holding <b>2 kg</b> of puffed rice or a small tin holding <b>2 kg</b> of mung beans?',
      options: ['The puffed rice', 'The mung beans', 'They have the same mass'], answer: 2,
      hint: 'Read the masses carefully.',
      solution: ['Both are 2 kg, so they have <b>the same mass</b>. The puffed rice just takes up much more space.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'One apple has a mass of <b>200 g</b>. <b>3</b> apples balance <b>1</b> pineapple. What is the mass of the pineapple?',
      art: balance(many('apple', 3), [{ c: '#e6b422', t: 'Pi' }], { label: 'A balance with 3 apples on the left and 1 pineapple on the right, level' }),
      template: '{0} g', blanks: [{ answer: 600 }],
      hint: 'The pineapple has the same mass as 3 apples.', solution: ['3 × 200 g = <b>600 g</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A bag of rice has a mass of <b>5 kg</b>. Mum uses <b>1 kg 200 g</b>. How much rice is left?',
      template: '{0} g', blanks: [{ answer: 3800 }],
      hint: 'Change both to grams: 5000 g and 1200 g.', solution: ['5000 g − 1200 g = <b>3800 g</b> (that is 3 kg 800 g).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>2</b> pears balance <b>1</b> mango. <b>3</b> mangoes balance <b>1</b> watermelon. How many pears balance the watermelon?',
      template: '{0} pears', blanks: [{ answer: 6 }],
      hint: 'Swap each mango for 2 pears.', solution: ['Watermelon = 3 mangoes.', 'Each mango = 2 pears, so 3 mangoes = 3 × 2 = <b>6 pears</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The balance is level. Each grey weight is <b>1 kg</b>. All the oranges have the same mass. What is the mass of one orange?',
      art: balance([...many('orange', 4), ...kg(1, '1kg')], kg(3, '1kg'), { label: 'A level balance: 4 oranges and one 1 kg weight on the left, three 1 kg weights on the right' }),
      template: '{0} g', blanks: [{ answer: 500 }],
      hint: 'Take 1 kg off both sides. What is left?', solution: ['Take one 1 kg weight off each side: 4 oranges balance 2 kg.', '2 kg = 2000 g, and 2000 g ÷ 4 = <b>500 g</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A box of <b>10</b> eggs has a mass of <b>700 g</b>. The empty box is <b>100 g</b>. What is the mass of one egg?',
      template: '{0} g', blanks: [{ answer: 60 }],
      hint: 'Take away the box first.', solution: ['The eggs alone: 700 g − 100 g = 600 g.', 'One egg: 600 g ÷ 10 = <b>60 g</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '<b>1</b> papaya balances <b>2</b> mangoes. <b>1</b> mango balances <b>1</b> orange and <b>1</b> apple. <b>1</b> apple balances <b>2</b> oranges. How many oranges balance the papaya?',
      template: '{0} oranges', blanks: [{ answer: 6 }],
      hint: 'First find how many oranges balance one mango.', solution: ['1 mango = 1 orange + 1 apple = 1 orange + 2 oranges = 3 oranges.', '1 papaya = 2 mangoes = 2 × 3 = <b>6 oranges</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Partly within the GDPT 2018 <b>Grade 2</b> programme (mass in kilograms, comparing masses). Grams and 1 kg = 1000 g are taught in Grade 3, so the gram questions and converting mixed units (2 kg 300 g = 2300 g) look ahead to Grade 3.<br><b>Common mistakes:</b> thinking big things are always heavy (a big balloon is light); writing 2 kg 300 g as 2300 kg or 23 g.<br><b>Tip:</b> the balance puzzles train the idea of substitution, which children will meet again in "Shapes That Stand for Numbers" (Topic 16).',
};

export default { p2t02: t02, p2t03: t03 };
