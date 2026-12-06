// P1 Unit 4 · Calculation Power — original content, Malaysian context.
// Topics: how adding works (tens with tens, ones with ones; column addition); making tens;
// Maths in Life: why the Canteen Day coupons have no RM3 coupon (the 1-2-5 pattern).
import { svg, T, INK } from './draw.js';
import { blocks } from './unit1.js';

// column addition with place headings; rows: array of numbers; ans: shown answer or null
export function colAdd(rows, { ans = null, label = '', heads = null } = {}) {
  const digits = Math.max(...rows.map(r => String(r).length), ans ? String(ans).length : 0);
  const H = heads || ['hundreds', 'tens', 'ones'].slice(3 - digits).map(h => h[0].toUpperCase());
  const cw = 34, W = 40 + digits * cw + 10;
  let g = '';
  H.forEach((h, i) => { g += T(40 + i * cw + cw / 2, 18, h, { size: 12, fill: '#0b7a73' }); });
  rows.forEach((r, k) => {
    const s = String(r).padStart(digits, ' ');
    [...s].forEach((d, i) => { if (d !== ' ') g += T(40 + i * cw + cw / 2, 46 + k * 30, d, { size: 22, font: 'Baloo 2, sans-serif' }); });
  });
  const ly = 30 + rows.length * 30 + 4;
  g += T(20, 46 + (rows.length - 1) * 30, '+', { size: 22, font: 'Baloo 2, sans-serif' });
  g += `<line x1="12" y1="${ly}" x2="${W - 6}" y2="${ly}" stroke="${INK}" stroke-width="2.5"/>`;
  if (ans !== null) [...String(ans).padStart(digits, ' ')].forEach((d, i) => { if (d !== ' ') g += T(40 + i * cw + cw / 2, ly + 28, d, { size: 22, font: 'Baloo 2, sans-serif', fill: '#ff6b5b' }); });
  else for (let i = 0; i < digits; i++) g += `<rect x="${40 + i * cw + 5}" y="${ly + 8}" width="${cw - 10}" height="26" rx="5" fill="#fff4d1" stroke="#ff6b5b" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  return svg(`0 0 ${W} ${ly + 40}`, g, label || `Column addition of ${rows.join(' and ')}`, `style="max-width:${Math.min(W * 1.4, 220)}px"`);
}
// ten-frames: each array entry is a count up to 10 for one frame; colours per frame
export function tenFrames(counts, { label = '', colors = ['#ff6b5b', '#4aa8ff', '#3dbb6b'] } = {}) {
  const fw = 5 * 22 + 4, W = counts.length * (fw + 12) + 8;
  let g = '';
  counts.forEach((c, f) => {
    const x0 = 8 + f * (fw + 12);
    g += `<rect x="${x0}" y="8" width="${fw}" height="48" rx="4" fill="#fff" stroke="${INK}" stroke-width="1.8"/>`;
    for (let i = 1; i < 5; i++) g += `<line x1="${x0 + 2 + i * 22}" y1="8" x2="${x0 + 2 + i * 22}" y2="56" stroke="${INK}" stroke-width="1"/>`;
    g += `<line x1="${x0}" y1="32" x2="${x0 + fw}" y2="32" stroke="${INK}" stroke-width="1"/>`;
    const parts = Array.isArray(c) ? c : [c];
    let k = 0;
    parts.forEach((n, pi) => { for (let j = 0; j < n; j++, k++) g += `<circle cx="${x0 + 13 + (k % 5) * 22}" cy="${20 + Math.floor(k / 5) * 24}" r="8" fill="${colors[pi % colors.length]}" stroke="${INK}" stroke-width="1.2"/>`; });
  });
  return svg(`0 0 ${W} 64`, g, label || 'ten-frames', `style="max-width:${Math.min(W * 1.4, 420)}px"`);
}
// Canteen Day coupons (RM1, RM2, RM5, RM10) drawn as tickets in a row; items like 'RM5', 'RM2', 'RM1'
function money(items, { label = '' } = {}) {
  let g = '', x = 8;
  items.forEach(it => {
    const col = { RM1: '#7ab8f5', RM2: '#b48ee8', RM5: '#7cc576', RM10: '#ff8a80' }[it] || '#ddd';
    g += `<rect x="${x}" y="14" width="64" height="40" rx="5" fill="${col}" stroke="${INK}" stroke-width="1.6" stroke-dasharray="5 2"/>` + T(x + 32, 40, it, { size: 15 });
    x += 72;
  });
  return svg(`0 0 ${x + 4} 66`, g, label || `coupons: ${items.join(', ')}`, `style="max-width:${Math.min((x + 4) * 1.1, 440)}px"`);
}

// ---------- t09 · How adding works ----------
const t09 = {
  id: 'p1t09',
  title: 'How Adding Works',
  intro: 'To add two 2-digit numbers, add <b>tens to tens</b> and <b>ones to ones</b>, then put them together. 35 + 22: 30 + 20 = 50 and 5 + 2 = 7, so the answer is 57. In <b>column addition</b>, line up the ones under the ones and the tens under the tens, and start adding from the <b>ones</b>.',
  skills: ['Split into tens and ones', 'Line up the places', 'Start from the ones'],
  img: { src: 'img/p1/t09-banner.webp', alt: 'In the school garden, pupils put plastic bottles into blue recycling bins beside the vegetable beds.' },
  explore: {
    setup: 'Aisyah\'s class collects <b>35</b> plastic bottles for recycling on Monday and <b>22</b> on Tuesday. How many bottles is that altogether?',
    img: { src: 'img/p1/t09-explore.webp', alt: 'Aisyah and Arjun carry bags of plastic bottles along a path towards a blue recycling bin.' },
    art: () => blocks(0, 3, 5, { label: '35 as 3 tens and 5 ones' }) + blocks(0, 2, 2, { label: '22 as 2 tens and 2 ones' }),
    steps: [
      { who: 'aisyah', mood: 'think', text: '35 + 22… that is a big sum for me.' },
      { who: 'leo', mood: 'teach', text: 'Split each number. 35 is <b>3 tens and 5 ones</b>. 22 is <b>2 tens and 2 ones</b>.' },
      { who: 'arjun', text: 'Tens with tens: 30 + 20 = <b>50</b>. Ones with ones: 5 + 2 = <b>7</b>.' },
      { who: 'leo', mood: 'teach', text: 'Put them together: 50 + 7 = <b>57</b>. In a column, the ones go under the ones and the tens under the tens.' },
      { who: 'aisyah', mood: 'happy', text: 'So we collected <b>57</b> bottles. Same digits in the same place get added!' },
    ],
  },
  keys: [
    { title: 'Split', text: '35 = 30 + 5 and 22 = 20 + 2.' },
    { title: 'Same places', text: 'Add tens to tens and ones to ones.' },
    { title: 'Columns', text: 'Line up the ones on the right. Start adding from the ones.' },
    { title: 'Ten ones', text: 'If the ones make 10 or more, carry 1 ten to the tens column.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Add by splitting into tens and ones: <b>23 + 14</b>.',
      template: 'tens: {0} &nbsp; ones: {1} &nbsp; answer: {2}', blanks: [{ answer: 30 }, { answer: 7 }, { answer: 37 }],
      hint: '20 + 10 and 3 + 4.', solution: ['Tens: 20 + 10 = 30. Ones: 3 + 4 = 7.', '30 + 7 = <b>37</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Work it out in a column.', art: colAdd([41, 36], { label: 'Column addition: 41 plus 36' }),
      template: '41 + 36 = {0}', blanks: [{ answer: 77 }], hint: 'Ones first: 1 + 6. Then tens: 4 + 3.', solution: ['Ones: 1 + 6 = 7. Tens: 4 + 3 = 7.', '41 + 36 = <b>77</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out.', template: '52 + 7 = {0}', blanks: [{ answer: 59 }],
      hint: '7 is only ones. Add it to the 2 ones.', solution: ['52 = 50 + 2. 2 + 7 = 9.', '50 + 9 = <b>59</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which shows <b>34 + 5</b> lined up correctly?',
      options: ['5 under the 3', '5 under the 4', '5 to the left of the 3'], answer: 1,
      hint: '5 is a ones number. Where are the ones in 34?', solution: ['The 4 in 34 is in the ones place.', 'So the 5 goes <b>under the 4</b>: 34 + 5 = 39.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The ones make more than 10. Work it out.', art: colAdd([38, 25], { label: 'Column addition: 38 plus 25' }),
      template: '38 + 25 = {0}', blanks: [{ answer: 63 }], hint: 'Ones: 8 + 5 = 13. That is 1 ten and 3 ones.', solution: ['Ones: 8 + 5 = 13. Write 3, carry 1 ten.', 'Tens: 3 + 2 + 1 = 6. Answer: <b>63</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Wei Ming reads <b>46</b> pages on Saturday and <b>27</b> pages on Sunday. How many pages does he read?',
      template: '{0} pages', blanks: [{ answer: 73 }], hint: 'Tens: 40 + 20. Ones: 6 + 7.', solution: ['Tens: 40 + 20 = 60. Ones: 6 + 7 = 13.', '60 + 13 = <b>73</b> pages.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A peek at bigger numbers. Add hundreds to hundreds, tens to tens, ones to ones.', art: colAdd([125, 243], { label: 'Column addition: 125 plus 243' }),
      template: '125 + 243 = {0}', blanks: [{ answer: 368 }], hint: '100 + 200, 20 + 40, 5 + 3.', solution: ['Hundreds: 3. Tens: 6. Ones: 8.', '125 + 243 = <b>368</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Work it out. Watch the ones!', template: '168 + 215 = {0}', blanks: [{ answer: 383 }],
      hint: 'Ones: 8 + 5 = 13. Carry 1 ten.', solution: ['Ones: 13, write 3 carry 1. Tens: 6 + 1 + 1 = 8. Hundreds: 1 + 2 = 3.', 'Answer: <b>383</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Dayang thinks of a number. She adds <b>25</b> and gets <b>61</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 36 }], hint: 'What adds to 25 to make 61? Tens first, then ones.', solution: ['25 + 30 = 55, and 55 + 6 = 61.', 'So she added 36: her number is <b>36</b>. Check: 36 + 25 = 61 ✓.'] },
  ],
  adult: '<b>KSSR link:</b> Within KSSR Mathematics Year 1 (Basic Operations: addition within 100, with and without regrouping). Three-digit sums (g, h) preview Year 2.<br><b>Common mistakes:</b> lining numbers up on the left instead of the right; forgetting to add the carried ten.<br><b>Tip:</b> use base-ten blocks or bundles of sticks and trade 10 ones for a ten whenever you can.',
};

// ---------- t10 · Making tens ----------
const t10 = {
  id: 'p1t10',
  title: 'Making Tens',
  intro: 'Ten is a friendly number. Look for pairs that <b>make 10</b>: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5. Add those first. To work out 9 + 6, borrow <b>1</b> from the 6 to turn 9 into 10: 10 + 5 = 15.',
  skills: ['Number bonds to 10', 'Pair numbers that make 10', 'Borrow to make a ten'],
  img: { src: 'img/p1/t10-banner.webp', alt: 'A busy school canteen: pupils queue at a food stall and eat at long tables.' },
  explore: {
    setup: 'At recess, Arjun buys snacks. He pays <b>7</b> coins, <b>8</b> coins, <b>3</b> coins and <b>2</b> coins at four stalls. Each time, he says, "Thank you, Auntie!" Dayang says she can add up his coins in her head in one go. How?',
    img: { src: 'img/p1/t10-explore.webp', alt: 'Arjun holds out his coins to a smiling canteen auntie at a fruit and snack stall, with Dayang beside him.' },
    art: () => tenFrames([[7, 3], [8, 2]], { label: 'Two full ten-frames: 7 red and 3 blue make 10; 8 red and 2 blue make 10' }),
    steps: [
      { who: 'arjun', mood: 'think', text: '7 + 8 = 15, then 15 + 3 = 18, then 18 + 2 = 20. Phew!' },
      { who: 'leo', mood: 'teach', text: 'Look for <b>friends of ten</b>. 7 and 3 make 10. 8 and 2 make 10.' },
      { who: 'chloe', text: 'So it\'s (7 + 3) + (8 + 2) = 10 + 10 = <b>20</b>. Easy!' },
      { who: 'leo', mood: 'teach', text: 'You can add numbers in <b>any order</b> and the total stays the same. So pick the order that makes tens.' },
      { who: 'arjun', mood: 'happy', text: 'Friends of ten make adding super fast!' },
    ],
  },
  keys: [
    { title: 'Friends of 10', text: '1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5.' },
    { title: 'Any order', text: 'Swap the order of adding to pair up tens.' },
    { title: 'Borrow 1', text: '9 + 6 = 10 + 5. Take 1 from the 6 to fill the 9 up to 10.' },
    { title: 'Near ten', text: '19 + 6: make 20 first, then add the rest: 20 + 5 = 25.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Make a ten first.', template: '6 + 9 + 4 = {0}', blanks: [{ answer: 19 }],
      hint: '6 + 4 = 10.', solution: ['6 + 4 = 10.', '10 + 9 = <b>19</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Borrow 1 to make a ten.', art: tenFrames([[9, 1], [0, 6]], { label: '9 + 7 shown as a full ten-frame (9 red and 1 blue) and 6 more blue' }),
      template: '9 + 7 = {0}', blanks: [{ answer: 16 }], hint: 'Move 1 from the 7 to the 9.', solution: ['9 + 1 = 10, and 7 − 1 = 6 is left.', '10 + 6 = <b>16</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out.', template: '8 + 5 = {0}', blanks: [{ answer: 13 }],
      hint: '8 needs 2 to make 10.', solution: ['8 + 2 = 10, and 5 − 2 = 3 is left.', '10 + 3 = <b>13</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Make a ten first.', template: '13 + 8 + 7 = {0}', blanks: [{ answer: 28 }],
      hint: '3 + 7 = 10, so 13 + 7 = 20.', solution: ['13 + 7 = 20.', '20 + 8 = <b>28</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Pair up the friends of ten.', template: '1 + 2 + 3 + 4 + 5 + 6 + 7 + 8 + 9 = {0}', blanks: [{ answer: 45 }],
      hint: '1 + 9, 2 + 8, 3 + 7, 4 + 6, and 5 is left.', solution: ['Four pairs make 10 each: 40.', '40 + 5 = <b>45</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Make 20 first.', template: '19 + 6 = {0}', blanks: [{ answer: 25 }],
      hint: '19 + 1 = 20.', solution: ['19 + 1 = 20, and 6 − 1 = 5 is left.', '20 + 5 = <b>25</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Adding 9 is like adding 10 and taking away 1.', template: '28 + 9 = {0}', blanks: [{ answer: 37 }],
      hint: '28 + 10 = 38. Then take away 1.', solution: ['28 + 10 = 38.', '38 − 1 = <b>37</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Pair up the numbers cleverly.', template: '2 + 4 + 6 + 8 + 12 + 14 + 16 + 18 = {0}', blanks: [{ answer: 80 }],
      hint: '2 + 18, 4 + 16, …', solution: ['2 + 18 = 20, 4 + 16 = 20, 6 + 14 = 20, 8 + 12 = 20.', '20 + 20 + 20 + 20 = <b>80</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Aisyah has <b>17</b> marbles. Wei Ming gives her <b>9</b>, and Dayang gives her <b>3</b>. How many does she have now?',
      template: '{0} marbles', blanks: [{ answer: 29 }], hint: '17 + 3 = 20 first.', solution: ['17 + 3 = 20.', '20 + 9 = <b>29</b> marbles.'] },
  ],
  adult: '<b>KSSR link:</b> Within KSSR Mathematics Year 1 (Basic Operations: number bonds and addition within 100, "make ten" strategy). Pairing long lists (e, h) is KBAT.<br><b>Common mistakes:</b> always adding left to right instead of looking for tens; borrowing 1 but forgetting to take it away from the other number.<br><b>Tip:</b> play "friends of ten" snap with playing cards (remove the picture cards).',
};

// ---------- L1 · Maths in Life: Why is there no RM3 coupon? ----------
const L1 = {
  id: 'p1L1',
  title: 'Maths in Life: Why Is There No RM3 Coupon?',
  intro: 'On Canteen Day at school, every stall takes coupons worth <b>RM1</b>, <b>RM2</b> and <b>RM5</b>, but there is no RM3 or RM4 coupon. Why not? Because with <b>RM1, RM2 and RM5</b> you can already make <b>every</b> amount from RM1 to RM10 using just a few pieces. An RM3 coupon would not be needed! Our 10, 20 and 50 sen coins follow the same 1-2-5 idea.',
  skills: ['Make amounts with RM1, RM2 and RM5', 'Use as few pieces as possible', 'Count the ways'],
  img: { src: 'img/p1/l1-banner.webp', alt: 'A school bookshop with shelves of exercise books, pencil cases and paints, and a smiling shopkeeper at the till.' },
  explore: {
    setup: 'On Canteen Day, Dayang wants to buy a pencil case for <b>RM3</b> at the school bookshop stall. Every stall takes coupons worth RM1, RM2 and RM5. "Why isn\'t there an RM3 coupon?" she asks. Can she pay exactly RM3 with the coupons in her purse?',
    art: () => money(['RM1', 'RM2', 'RM5']),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I have RM1, RM2 and RM5 coupons. No RM3.' },
      { who: 'leo', mood: 'teach', text: 'What makes RM3? <b>RM2 + RM1</b> = RM3. Just two pieces!' },
      { who: 'weiming', text: 'And RM4 is <b>RM2 + RM2</b>. RM6 is RM5 + RM1. RM7 is RM5 + RM2. RM8 is RM5 + RM2 + RM1.' },
      { who: 'leo', mood: 'teach', text: 'With RM1, RM2 and RM5, every amount up to RM10 needs <b>3 pieces or fewer</b>. So an RM3 coupon would just be extra.' },
      { who: 'chloe', mood: 'happy', text: 'So I pay with an RM2 coupon and an RM1 coupon. Mystery solved!' },
    ],
  },
  keys: [
    { title: 'The 1-2-5 pattern', text: 'Coupons come in RM1, RM2 and RM5. Our 10, 20 and 50 sen coins use the same pattern.' },
    { title: 'Make RM3', text: 'RM3 = RM2 + RM1. RM4 = RM2 + RM2.' },
    { title: 'Fewest pieces', text: 'Start with the biggest coupon that fits, then fill up.' },
    { title: 'Many ways', text: 'An amount can often be made in more than one way.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How much are these coupons worth?', art: money(['RM5', 'RM2', 'RM1']),
      template: 'RM{0}', blanks: [{ answer: 8 }], hint: '5 + 2 + 1.', solution: ['RM5 + RM2 + RM1 = <b>RM8</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the <b>fewest</b> number of coupons (using RM1, RM2 and RM5) to make <b>RM7</b>?',
      template: '{0} coupons', blanks: [{ answer: 2 }], hint: 'Start with an RM5 coupon.', solution: ['RM7 = RM5 + RM2.', 'That is <b>2</b> coupons.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Wei Ming pays for an <b>RM4</b> book with an <b>RM5</b> note. He checks his change before he leaves the counter. How much change should he get?',
      template: 'RM{0}', blanks: [{ answer: 1 }], hint: '5 − 4.', solution: ['RM5 − RM4 = <b>RM1</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What is the <b>fewest</b> number of coupons (using RM1, RM2 and RM5) to make <b>RM9</b>?',
      template: '{0} coupons', blanks: [{ answer: 3 }], hint: 'RM5 first, then RM4 more.', solution: ['RM9 = RM5 + RM2 + RM2.', 'That is <b>3</b> coupons.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many different ways can you make <b>RM5</b> using only <b>RM1</b> coupons and <b>RM2</b> coupons?',
      template: '{0} ways', blanks: [{ answer: 3 }], hint: 'Try 0, 1 or 2 coupons of RM2.', solution: ['No RM2: five RM1 coupons. One RM2: RM2 + three RM1. Two RM2: RM2 + RM2 + RM1.', 'That is <b>3</b> ways.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Aisyah has two <b>RM5</b> coupons and three <b>RM2</b> coupons. How much are her coupons worth?',
      template: 'RM{0}', blanks: [{ answer: 16 }], hint: '5 + 5 = 10, then 2 + 2 + 2.', solution: ['RM5 + RM5 = RM10. RM2 + RM2 + RM2 = RM6.', 'RM10 + RM6 = <b>RM16</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Arjun has <b>one</b> RM1 coupon, <b>one</b> RM2 coupon and <b>one</b> RM5 coupon. Using one or more of them, how many <b>different amounts</b> can he pay exactly?',
      template: '{0} amounts', blanks: [{ answer: 7 }], hint: 'List them: RM1, RM2, RM5, RM1 + RM2, …', solution: ['RM1, RM2, RM5, RM3 (RM1 + RM2), RM6 (RM1 + RM5), RM7 (RM2 + RM5), RM8 (all three).', 'That is <b>7</b> different amounts.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using RM1, RM2 and RM5 coupons, what is the <b>fewest</b> number of coupons needed to make <b>RM18</b>?',
      template: '{0} coupons', blanks: [{ answer: 5 }], hint: 'Use as many RM5 coupons as you can.', solution: ['RM5 + RM5 + RM5 = RM15, then RM3 more = RM2 + RM1.', 'That is 3 + 2 = <b>5</b> coupons.'] },
  ],
  adult: '<b>About this page:</b> the Canteen Day coupons (RM1, RM2, RM5) follow the 1-2-5 pattern used for money in many countries: any amount needs only a few pieces, so an RM3 or RM4 coupon would add little. Malaysian money uses the same idea in its 10, 20 and 50 sen coins and its RM10, RM20 and RM50 notes (alongside RM1, RM5 and RM100 notes and the 5 sen coin).<br><b>KSSR link:</b> Within KSSR Mathematics Year 1 (Money: recognising Malaysian notes and coins, making amounts in ringgit). Finding the fewest pieces and counting the ways (g, h) are KBAT.<br><b>Tip:</b> play "kedai runcit" with real or toy money and challenge your child to pay using the fewest pieces.',
};

export default { p1t09: t09, p1t10: t10, p1L1: L1 };
