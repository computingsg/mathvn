// P6 Unit 8 · Think About the Extremes — original content, Vietnamese context.
// Topic: biggest and smallest (fixed sum → product largest when close; fixed product → sum smallest when close).
import { svg, T, INK } from './draw.js';

// rectangles with the same perimeter (or area), drawn to scale on a grid
function rects(list, { s = 9, label = '', note = r => `${r[0] * r[1]} m²` } = {}) {
  let x = 10, g = '';
  const H = Math.max(...list.map(r => r[1])) * s + 52;
  list.forEach(r => {
    const w = r[0] * s, h = r[1] * s, y = H - 42 - h;
    g += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#d8f5e1" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(x + w / 2, H - 22, `${r[0]} × ${r[1]}`, { size: 12 }) + T(x + w / 2, H - 6, note(r), { size: 12, fill: '#2f8f5b' });
    x += w + 22;
  });
  return svg(`0 0 ${x} ${H}`, g, label || `Rectangles ${list.map(r => r[0] + ' by ' + r[1]).join(', ')}`, `style="max-width:${Math.min(x, 460)}px"`);
}

const t21 = {
  id: 'p6t21',
  title: 'Biggest and Smallest',
  intro: 'What is the biggest area you can fence with a fixed length? Which split of a number gives the largest product? Look at the <b>extremes</b>: when two numbers have a fixed <b>sum</b>, their product is biggest when they are <b>as close as possible</b>; when they have a fixed <b>product</b>, their sum is smallest when they are close and biggest when they are far apart.',
  skills: ['Fixed sum, biggest product', 'Fixed product, smallest sum', 'Arranging digits'],
  img: { src: 'img/p6/t21-banner.webp', alt: 'Uncle Ba and children peg out a chicken run with posts and string in a village garden as hens peck around them' },
  explore: {
    setup: 'Uncle Ba has <b>36 m</b> of fencing for a rectangular chicken run in his garden in a village in Bắc Ninh. The sides must be whole numbers of metres. Which rectangle gives the chickens the <b>most</b> space?',
    img: { src: 'img/p6/t21-explore.webp', alt: 'Y Đăm and Mai kneel on the grass tying string to pegs, laying out a long thin rectangle and a square while chickens watch' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'The perimeter is 36 m, so length + width = 18 m. Let\'s try some.' },
      { who: 'aisyah', text: '17 × 1 = 17 m². 14 × 4 = 56 m². 12 × 6 = 72 m². 10 × 8 = 80 m². 9 × 9 = <b>81 m²</b>!',
        art: () => rects([[17, 1], [14, 4], [12, 6], [9, 9]], { s: 8, label: 'Four rectangles with perimeter 36 m: 17 by 1, 14 by 4, 12 by 6 and 9 by 9, drawn to scale; the square has the largest area' }) },
      { who: 'leo', mood: 'teach', text: 'See the pattern? Length + width stays 18. The <b>closer</b> the two numbers, the <b>bigger</b> the product. Equal numbers (a square) give the biggest of all.' },
      { who: 'weiming', mood: 'think', text: 'What about the other way round? Uncle needs a run of <b>exactly 36 m²</b> and wants to buy the <b>least</b> fencing.' },
      { who: 'leo', mood: 'think', text: 'Now the <b>product</b> is fixed. 36 × 1 needs 74 m of fence; 9 × 4 needs 26 m; 6 × 6 needs only <b>24 m</b>. Close numbers give the smallest sum; far-apart numbers give the biggest.' },
      { who: 'chloe', mood: 'happy', text: 'So: <b>sum fixed → product biggest when close</b>. <b>Product fixed → sum smallest when close, biggest when far apart</b>.' },
    ],
  },
  keys: [
    { title: 'Sum fixed', text: 'Two numbers with the same sum: the closer they are, the bigger their product. 10 + 10 beats 15 + 5 (100 vs 75).' },
    { title: 'Product fixed', text: 'Two numbers with the same product: the closer they are, the smaller their sum. The furthest apart (1 × the number) gives the biggest sum.' },
    { title: 'Arranging digits', text: 'For the biggest product of two numbers, put the biggest digits in the highest places, then keep the two numbers as close as possible. For the smallest, put the smallest digits in the highest places and keep the numbers far apart.' },
    { title: 'Push to the edge', text: 'To make one number as big as possible, make all the others as small as they are allowed to be (and vice versa).' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two whole numbers add up to <b>20</b>. What is the <b>largest</b> possible product?',
      template: '{0}', blanks: [{ answer: 100 }],
      hint: 'Make the two numbers as close as possible.',
      solution: ['10 + 10 = 20 and 10 × 10 = <b>100</b>', '(Compare 11 × 9 = 99, 12 × 8 = 96.)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A rectangle has a perimeter of <b>40 cm</b>, and its sides are whole numbers of cm. What are its <b>largest</b> and <b>smallest</b> possible areas?',
      template: 'Largest: {0} cm² &nbsp;&nbsp; Smallest: {1} cm²', blanks: [{ answer: 100, label: 'largest area' }, { answer: 19, label: 'smallest area' }],
      hint: 'Length + width = 20. Closest: 10 and 10. Furthest apart: 19 and 1.',
      solution: ['Largest: 10 × 10 = <b>100 cm²</b>', 'Smallest: 19 × 1 = <b>19 cm²</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>5</b> different whole numbers (all at least 1) add up to <b>30</b>. What is the <b>largest</b> that the biggest of them can be?',
      template: '{0}', blanks: [{ answer: 20 }],
      hint: 'Make the other four as small as possible.',
      solution: ['Smallest four different numbers: 1 + 2 + 3 + 4 = 10', 'Biggest: 30 − 10 = <b>20</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Two whole numbers multiply to give <b>840</b>. What is the <b>largest</b> possible sum, and the <b>smallest</b> possible sum?',
      template: 'Largest sum: {0} &nbsp;&nbsp; Smallest sum: {1}', blanks: [{ answer: 841, label: 'largest sum' }, { answer: 58, label: 'smallest sum' }],
      hint: 'Largest: as far apart as possible. Smallest: find the factor pair closest together (29 × 29 = 841, so look near 29).',
      solution: ['Largest: 1 × 840, sum <b>841</b>', 'Closest pair: 28 × 30 = 840, sum <b>58</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A bag has <b>5</b> red, <b>7</b> blue and <b>9</b> green marbles. Without looking, what is the <b>least</b> number you must take out to be sure of getting <b>3</b> of the same colour?',
      template: '{0} marbles', blanks: [{ answer: 7 }],
      hint: 'Think of the unluckiest case: as many as possible without 3 of any colour.',
      solution: ['Unluckiest: 2 red, 2 blue, 2 green = 6 marbles, still no 3 of a kind.', 'The next marble must make 3 of some colour: <b>7</b> marbles.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: '<b>6</b> different whole numbers have an average of <b>10</b>. What is the <b>smallest</b> that the biggest of them can be?',
      template: '{0}', blanks: [{ answer: 13 }],
      hint: 'The total is 60. Keep all six as close together as possible.',
      solution: ['Total: 6 × 10 = 60.', 'If the biggest were 12, the most the six could add to is 7 + 8 + 9 + 10 + 11 + 12 = 57, too small.', 'With 13 it works, e.g. 5 + 9 + 10 + 11 + 12 + 13 = 60. Answer: <b>13</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Use each of the digits <b>1, 3, 4, 6, 8, 9</b> once to make two 3-digit numbers. What is the <b>largest</b> possible product?',
      template: '{0}', blanks: [{ answer: 812083 }],
      hint: 'Put 9 and 8 in the hundreds places, 6 and 4 in the tens, 3 and 1 in the ones. Then keep the two numbers as close as possible.',
      solution: ['Hundreds: 9 and 8. To keep the numbers close, give the smaller hundreds digit the bigger tens digit: 9_ _ and 86_.', 'Tens: 94_ and 86_; ones: 941 and 863.', '941 × 863 = <b>812 083</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A cuboid gift box has a volume of <b>2520 cm³</b>. Its length, breadth and height are whole numbers of cm. What is the <b>smallest</b> possible total length of its <b>12 edges</b>?',
      template: '{0} cm', blanks: [{ answer: 164 }],
      hint: 'The total edge length is 4 × (length + breadth + height). Keep the three numbers close: 13 × 13 × 13 is about 2200.',
      solution: ['2520 = 12 × 14 × 15 (three factors very close together)', 'Length + breadth + height = 41', 'Total edge length: 4 × 41 = <b>164 cm</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Split <b>10</b> into whole-number parts (any number of parts) so that the <b>product</b> of the parts is as big as possible. What is that product?',
      template: '{0}', blanks: [{ answer: 36 }],
      hint: 'A part of 1 never helps. A part of 4 or more can be split into 2 + 2 or 2 + 3 without making the product smaller. So use lots of 3s.',
      solution: ['Try: 5 × 5 = 25; 2 × 2 × 2 × 2 × 2 = 32; 3 × 3 × 4 = 36; 3 × 3 × 2 × 2 = 36.', 'Largest product: <b>36</b> (using 3 + 3 + 4 or 3 + 3 + 2 + 2)'] },
  ],
  adult: '<b>GDPT 2018 link:</b> <b>Enrichment</b>: beyond the GDPT 2018 Grade 6 content, using factors (Grade 6), perimeter and area of rectangles, volume of cuboids (Grade 5) and averages (trung bình cộng, Grade 4). The "close numbers" principle is an early taste of optimisation (formally, the AM–GM inequality, known in Vietnam as the Cauchy inequality, bất đẳng thức Cô-si, met in lower secondary enrichment and upper secondary). Question e uses worst-case thinking (trường hợp xấu nhất), which is not in the programme.<br><b>Common mistakes:</b> checking only a few cases instead of seeing the pattern; in digit problems, forgetting to keep the two numbers close after placing the big digits; in "be sure" questions, using the lucky case instead of the unluckiest one.<br><b>Tip:</b> make a table and let pupils see the products rise and then fall as the numbers move apart.',
};

export default { p6t21: t21 };
