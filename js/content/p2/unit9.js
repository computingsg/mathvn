// P2 Unit 9 · Work Backwards — original content, Vietnamese context.
// Topics: half and half again (work backwards with halving); fixing mistakes in + and −.
import { svg, T, INK } from './draw.js';

// a backwards flow chart: start ? → op → op → result, with the undo steps underneath
export function flow(ops, result, { label = '', start = '?' } = {}) {
  const bw = 54, aw = 74, h = 34, W = (ops.length + 1) * bw + ops.length * aw + 16;
  let g = '', x = 8;
  const box = (x, t, hl) => `<rect x="${x}" y="18" width="${bw}" height="${h}" rx="8" fill="${hl ? '#fff4d1' : '#fff'}" stroke="${INK}" stroke-width="2"/>` + T(x + bw / 2, 40, t, { size: 16, fill: hl ? '#ff6b5b' : INK, font: 'Signika, sans-serif' });
  g += box(x, start, true);
  ops.forEach(([f, b], i) => {
    const a = x + bw, c = a + aw;
    g += `<path d="M${a + 4} 28 H${c - 6} m-7 -5 l7 5 l-7 5" fill="none" stroke="#3dbb6b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` + T((a + c) / 2, 14, f, { size: 13, fill: '#1a9e5a' });
    g += `<path d="M${c - 4} 44 H${a + 6} m7 -5 l-7 5 l7 5" fill="none" stroke="#ff6b5b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` + T((a + c) / 2, 68, b, { size: 13, fill: '#ff6b5b' });
    x = c; g += box(x, i === ops.length - 1 ? String(result) : '', false);
  });
  return svg(`0 0 ${W} 78`, g, label || 'A flow chart from the start number to the result, with the undo steps underneath', `style="max-width:${Math.min(W, 470)}px"`);
}

// ---------- t23 · Half and half again ----------
const t23 = {
  id: 'p2t23',
  title: 'Half and Half Again',
  intro: 'When something is <b>halved</b> again and again and you only know the <b>end</b>, work <b>backwards</b>. The opposite of "take half away" is "<b>double</b>". The opposite of "give away 2 more" is "<b>add 2 back</b>". Undo the steps in the <b>reverse order</b>.',
  skills: ['Start from the end', 'Halve ↔ double', 'Undo in reverse order'],
  img: { src: 'img/p2/t23-banner.webp', alt: 'A night market under string lights: an auntie sells trays of colourful layered rice cakes (bánh da lợn) while a little girl points and her father holds a takeaway box, with skewers grilling nearby.' },
  explore: {
    setup: 'At the night market in Cần Thơ, Grandma Tư sells <b>half</b> of her bánh da lợn (layered rice cakes) in the first hour. In the second hour she sells <b>half</b> of what is left. Now she has <b>4</b> cakes. How many did she start with?',
    img: { src: 'img/p2/t23-explore.webp', alt: 'At the night market a smiling grandmother stands behind a tray with only four layered cakes left, while Mỷ and Y Đăm look at them; pyramid-shaped bánh ú dumplings sit nearby.' },
    art: () => flow([['sells half', '× 2'], ['sells half', '× 2']], 4, { label: 'Flow chart: a number, sell half, sell half again, gives 4; undo by doubling twice' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Do I take half of 4? That gives 2… that can\'t be right, she had more at the start.' },
      { who: 'leo', mood: 'teach', text: 'Start at the <b>end</b> and go backwards. After the second hour she had 4. That was <b>half</b> of what she had before.' },
      { who: 'arjun', text: 'So before the second hour she had 4 × 2 = <b>8</b>.' },
      { who: 'leo', mood: 'teach', text: 'And 8 was half of what she started with: 8 × 2 = <b>16</b> cakes.' },
      { who: 'aisyah', mood: 'happy', text: 'Check forwards: 16 → sells 8, leaves 8 → sells 4, leaves 4 ✓' },
    ],
  },
  keys: [
    { title: 'Start at the end', text: 'Write the final number, then go backwards.' },
    { title: 'Undo halving', text: 'If half is left, double it to get back.' },
    { title: 'Half and 2 more', text: '"Gives away half and 2 more" is undone by "+ 2, then × 2".' },
    { title: 'Check forwards', text: 'Run the story forwards with your answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Y Đăm gives away <b>half</b> of his marbles. He has <b>9</b> left. How many did he have?',
      template: '{0}', blanks: [{ answer: 18 }], hint: 'Double 9.', solution: ['9 × 2 = <b>18</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A rope is cut in half, then one piece is cut in half again. The shortest piece is <b>5 m</b>. How long was the rope?',
      template: '{0} m', blanks: [{ answer: 20 }], hint: 'Double twice.', solution: ['5 × 2 = 10, 10 × 2 = <b>20 m</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Mỷ eats <b>half</b> of a box of mung-bean cakes from Hải Dương, then <b>half</b> of what is left. <b>3</b> cakes are left. How many were in the box?',
      template: '{0}', blanks: [{ answer: 12 }], hint: '3 × 2 × 2.', solution: ['3 × 2 = 6, 6 × 2 = <b>12</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Minh spends <b>half</b> of his pocket money, and then <b>2 thousand đồng</b> more. He has <b>5 thousand đồng</b> left. How much did he have?',
      art: flow([['half', '× 2'], ['− 2,000đ', '+ 2,000đ']], '5,000đ', { label: 'Flow chart: money, spend half, spend 2 thousand đồng more, gives 5 thousand đồng; undo by adding 2 thousand then doubling' }),
      template: '{0} thousand đồng', blanks: [{ answer: 14 }], hint: 'Undo the last step first: + 2 thousand.', solution: ['5 + 2 = 7 thousand đồng (that was half).', '7 × 2 = <b>14 thousand đồng</b>.', 'Check: 14 → spends 7 → 7 left → spends 2 → 5 left ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Mai gives <b>half</b> of her stickers plus <b>1</b> to her brother. She has <b>6</b> left. How many did she have?',
      template: '{0}', blanks: [{ answer: 14 }], hint: 'She gave half + 1, so half − 1 is left. Half = 6 + 1.', solution: ['If she had kept the 1 sticker, she would have 7, which is half.', '7 × 2 = <b>14</b>. Check: gives 7 + 1 = 8, 14 − 8 = 6 ✓'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A tank of water loses <b>half</b> its water each day. After <b>3</b> days, it has <b>4 L</b>. How much water was there at first?',
      template: '{0} L', blanks: [{ answer: 32 }], hint: 'Double three times.', solution: ['4 → 8 → 16 → <b>32 L</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A city bus in Hà Nội leaves the bus station. At the first stop, <b>half</b> the passengers get off. At the second stop, <b>half</b> of the rest get off and <b>3</b> get on. Now there are <b>10</b> passengers. How many were on the bus at the start?',
      template: '{0}', blanks: [{ answer: 28 }], hint: 'Undo: − 3, × 2, × 2.', solution: ['10 − 3 = 7, 7 × 2 = 14, 14 × 2 = <b>28</b>.', 'Check: 28 → 14 → 7 + 3 = 10 ✓'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'At Tết, Grandpa gives <b>half</b> of his mandarins and <b>1</b> more to each visitor in turn. After <b>2</b> visitors, he has <b>1</b> mandarin left. How many did he have?',
      template: '{0}', blanks: [{ answer: 10 }], hint: 'Before the second visitor: (1 + 1) × 2.', solution: ['Before visitor 2: (1 + 1) × 2 = 4.', 'Before visitor 1: (4 + 1) × 2 = <b>10</b>.', 'Check: 10 → gives 6, leaves 4 → gives 3, leaves 1 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A snail climbs up a wall. Each day it climbs <b>half</b> of the distance that is still left to the top. After <b>3</b> days, it is <b>2 m</b> from the top. How tall is the wall?',
      template: '{0} m', blanks: [{ answer: 16 }], hint: 'Each day the distance left is halved. Double 2 three times.', solution: ['Distance left: after day 3, 2 m; after day 2, 4 m; after day 1, 8 m; at the start, 16 m.', 'The wall is <b>16 m</b> tall.'] },
  ],
  adult: '<b>Syllabus link:</b> halving and doubling use × and ÷ by 2 (the 2 times table, GDPT 2018 <b>Grade 2</b>). "Work backwards" (giải bài toán bằng cách tính ngược từ cuối) is a classic strategy in Vietnamese enrichment books; multi-step undoing like this is enrichment.<br><b>Common mistakes:</b> halving instead of doubling when going backwards; undoing "+ 2" and "half" in the wrong order.<br><b>Tip:</b> draw a flow chart with arrows forwards, then write the undo steps underneath going backwards.',
};

// ---------- t24 · Fixing mistakes in + and − ----------
const t24 = {
  id: 'p2t24',
  title: 'Fixing Mistakes in + and −',
  intro: 'If someone copies a number <b>wrongly</b>, their answer is wrong by the <b>same amount</b> as the number. If 68 is copied as 86, the number is 18 too big, so the sum is 18 too big. Find how much the mistake changed the answer, then <b>fix</b> it.',
  skills: ['How big was the mistake?', 'Fix the answer', 'Work backwards to the number'],
  img: { src: 'img/p2/t24-banner.webp', alt: 'Two pupils at the front desk work in their exercise books with pencils and an eraser, while two classmates write at the desks behind them.' },
  explore: {
    setup: 'Mỷ adds two numbers and gets <b>100</b>. When she checks her work, she sees that she copied <b>36</b> wrongly as <b>63</b>. She tells her teacher, Mr Long, and sets out to fix it. What is the correct answer?',
    art: () => svg('0 0 340 220', `<rect x="20" y="14" width="300" height="192" rx="10" fill="#fff" stroke="${INK}" stroke-width="2.5"/>${[54, 94, 134, 174].map(y => `<line x1="34" y1="${y}" x2="306" y2="${y}" stroke="#cfe3ff" stroke-width="2"/>`).join('')}<line x1="60" y1="14" x2="60" y2="206" stroke="#ffb3a8" stroke-width="2"/>` + T(150, 84, '63 + ? = 100', { size: 26 }) + `<line x1="76" y1="88" x2="108" y2="62" stroke="#ff6b5b" stroke-width="4" stroke-linecap="round"/>` + T(92, 120, '36', { size: 22, fill: '#1a9e5a' }), 'An exercise book page: 63 + ? = 100, with 63 crossed out in red and the correct number 36 written underneath'),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Oh no! Do I need to find the other number first?' },
      { who: 'leo', mood: 'teach', text: 'You could: 100 − 63 = 37 is the other number, and 37 + 36 = <b>73</b>.' },
      { who: 'weiming', text: 'Or think about the mistake. 63 is 27 more than 36. So her answer is <b>27 too big</b>.' },
      { who: 'leo', mood: 'teach', text: '100 − 27 = <b>73</b>. Both ways give the same answer!' },
      { who: 'aisyah', mood: 'happy', text: 'For subtraction, be careful: if the number taken away was too big, the answer is too <b>small</b>.' },
    ],
  },
  keys: [
    { title: 'Size of the mistake', text: 'Wrong number − right number tells how much too big (or small).' },
    { title: 'In addition', text: 'Added too much → answer too big → take it off.' },
    { title: 'In subtraction', text: 'Took away too much → answer too small → add it back.' },
    { title: 'Or find the other number', text: 'Undo the wrong sum to find the other number, then do it again correctly.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Y Đăm adds a number to <b>25</b>, but he copies 25 as <b>52</b>. He gets <b>70</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 43 }], hint: '52 is 27 more than 25.', solution: ['70 − 27 = <b>43</b>.', 'Or: the other number is 70 − 52 = 18, and 18 + 25 = 43.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mai adds <b>40</b> instead of <b>4</b> to a number and gets <b>90</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 54 }], hint: 'She added 36 too much.', solution: ['90 − 36 = <b>54</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Minh should add <b>9</b>, but he takes away 9 instead. He gets <b>21</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 39 }], hint: 'First undo: 21 + 9 is the number.', solution: ['The number: 21 + 9 = 30.', 'Correct: 30 + 9 = <b>39</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In a subtraction, Mỷ copies the number being taken away, <b>17</b>, as <b>71</b>. She gets <b>20</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 74 }], hint: 'She took away 54 too much, so her answer is too small.', solution: ['71 − 17 = 54 too much taken away.', '20 + 54 = <b>74</b>. (The big number was 91: 91 − 17 = 74 ✓)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'When adding, Y Đăm reads the ones digit <b>3</b> of one number as <b>8</b>. He gets <b>95</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 90 }], hint: '8 ones instead of 3 ones: 5 too much.', solution: ['95 − 5 = <b>90</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'When adding, Mai reads the <b>tens</b> digit 2 of one number as <b>5</b>. She gets <b>80</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 50 }], hint: '5 tens instead of 2 tens: 30 too much.', solution: ['80 − 30 = <b>50</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Minh takes <b>29</b> away from a number, but he copies 29 as <b>92</b>. He gets <b>8</b>. What is the correct answer?',
      template: '{0}', blanks: [{ answer: 71 }], hint: 'He took away 92 − 29 = 63 too much, so his answer is too small.', solution: ['92 − 29 = 63 too much taken away.', '8 + 63 = <b>71</b>. (The number was 100: 100 − 29 = 71 ✓)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Y Đăm should have <b>subtracted</b> 15 from a number, but he <b>added</b> 15 and got <b>62</b>. How much bigger is his answer than the correct one?',
      template: '{0}', blanks: [{ answer: 30 }], hint: 'Find the number, then the correct answer.', solution: ['Number: 62 − 15 = 47. Correct: 47 − 15 = 32.', '62 − 32 = <b>30</b> (that is 2 × 15).'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Two numbers add up to <b>64</b>. Mỷ accidentally drops the <b>0</b> from one of them, writing <b>3</b> instead of <b>30</b>, and gets a new total. What is her new total?',
      template: '{0}', blanks: [{ answer: 37 }], hint: '30 became 3: 27 less.', solution: ['64 − 27 = <b>37</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> within the GDPT 2018 <b>Grade 2</b> programme (addition and subtraction within 1 000, and the link between + and −, used to find a missing term). Error-correction problems ("chép nhầm số") are classic Vietnamese enrichment.<br><b>Common mistakes:</b> fixing in the wrong direction, especially in subtraction.<br><b>Tip:</b> ask "did the mistake make the answer bigger or smaller?" before fixing.',
};

export default { p2t23: t23, p2t24: t24 };
