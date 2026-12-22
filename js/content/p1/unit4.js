// P1 Unit 4 · Calculation Power — original content, Vietnamese context.
// Topics: how adding works (tens with tens, ones with ones; column addition); making tens;
// Maths in Life: why there is no 3,000-đồng note (the 1-2-5 pattern).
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
// small Vietnamese banknotes (1,000đ, 2,000đ, 5,000đ, 10,000đ) drawn in a row; items like '5,000đ', '2,000đ', '1,000đ'
function money(items, { label = '' } = {}) {
  let g = '', x = 8;
  items.forEach(it => {
    const col = { '1,000đ': '#c7b3e6', '2,000đ': '#d9b48a', '5,000đ': '#8fc7e8', '10,000đ': '#e8c77a' }[it] || '#ddd';
    g += `<rect x="${x}" y="14" width="72" height="40" rx="4" fill="${col}" stroke="${INK}" stroke-width="1.6"/><rect x="${x + 4}" y="18" width="64" height="32" rx="3" fill="none" stroke="${INK}" stroke-width="0.8" opacity=".5"/>` + T(x + 36, 40, it, { size: 14 });
    x += 80;
  });
  return svg(`0 0 ${x + 4} 66`, g, label || `banknotes: ${items.join(', ')}`, `style="max-width:${Math.min((x + 4) * 1.1, 440)}px"`);
}

// ---------- t09 · How adding works ----------
const t09 = {
  id: 'p1t09',
  title: 'How Adding Works',
  intro: 'To add two 2-digit numbers, add <b>tens to tens</b> and <b>ones to ones</b>, then put them together. 35 + 22: 30 + 20 = 50 and 5 + 2 = 7, so the answer is 57. In <b>column addition</b>, line up the ones under the ones and the tens under the tens, and start adding from the <b>ones</b>.',
  skills: ['Split into tens and ones', 'Line up the places', 'Start from the ones'],
  img: { src: 'img/p1/t09-banner.webp', alt: 'In the school garden, pupils put plastic bottles into blue recycling bins beside the vegetable beds.' },
  explore: {
    img: { src: 'img/p1/t09-explore.webp', alt: 'Mai and Y Đăm carry bags of plastic bottles across the schoolyard towards a blue recycling bin, under a flame tree.' },
    setup: 'Mai\'s class collects <b>35</b> plastic bottles for recycling on Monday and <b>22</b> on Tuesday. How many bottles is that altogether?',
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
    { id: 'f', level: 2, type: 'blanks', prompt: 'Minh is reading <i>Diary of a Cricket</i> (Dế Mèn phiêu lưu ký). He reads <b>46</b> pages on Saturday and <b>27</b> pages on Sunday. How many pages does he read?',
      template: '{0} pages', blanks: [{ answer: 73 }], hint: 'Tens: 40 + 20. Ones: 6 + 7.', solution: ['Tens: 40 + 20 = 60. Ones: 6 + 7 = 13.', '60 + 13 = <b>73</b> pages.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A peek at bigger numbers. Add hundreds to hundreds, tens to tens, ones to ones.', art: colAdd([125, 243], { label: 'Column addition: 125 plus 243' }),
      template: '125 + 243 = {0}', blanks: [{ answer: 368 }], hint: '100 + 200, 20 + 40, 5 + 3.', solution: ['Hundreds: 3. Tens: 6. Ones: 8.', '125 + 243 = <b>368</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Work it out. Watch the ones!', template: '168 + 215 = {0}', blanks: [{ answer: 383 }],
      hint: 'Ones: 8 + 5 = 13. Carry 1 ten.', solution: ['Ones: 13, write 3 carry 1. Tens: 6 + 1 + 1 = 8. Hundreds: 1 + 2 = 3.', 'Answer: <b>383</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mỷ thinks of a number. She adds <b>25</b> and gets <b>61</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 36 }], hint: 'What adds to 25 to make 61? Tens first, then ones.', solution: ['25 + 30 = 55, and 55 + 6 = 61.', 'So she added 36: her number is <b>36</b>. Check: 36 + 25 = 61 ✓.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Within the GDPT 2018 Grade 1 programme (adding within 100 without regrouping: a, b, c, d). Adding with regrouping (e, f, h, i) and three-digit sums (g, h) are formally Grade 2.<br><b>Common mistakes:</b> lining numbers up on the left instead of the right; forgetting to add the carried ten.<br><b>Tip:</b> use base-ten blocks or bundles of sticks and trade 10 ones for a ten whenever you can.',
};

// ---------- t10 · Making tens ----------
const t10 = {
  id: 'p1t10',
  title: 'Making Tens',
  intro: 'Ten is a friendly number. Look for pairs that <b>make 10</b>: 1 + 9, 2 + 8, 3 + 7, 4 + 6, 5 + 5. Add those first. To work out 9 + 6, borrow <b>1</b> from the 6 to turn 9 into 10: 10 + 5 = 15.',
  skills: ['Number bonds to 10', 'Pair numbers that make 10', 'Borrow to make a ten'],
  img: { src: 'img/p1/t10-banner.webp', alt: 'A busy school canteen: pupils queue at a food stall and eat at long tables.' },
  explore: {
    setup: 'At recess, Y Đăm buys snacks. He pays <b>7</b> thousand đồng, <b>8</b> thousand, <b>3</b> thousand and <b>2</b> thousand đồng at four stalls. Each time, he says, "Thank you, Auntie!" Mỷ says she can add up what he paid in her head in one go. How?',
    img: { src: 'img/p1/t10-explore.webp', alt: 'Y Đăm holds out his money to a smiling canteen auntie at a fruit and snack stall, with Mỷ beside him.' },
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
    { id: 'i', level: 3, type: 'blanks', prompt: 'Mai collects pebbles to play ô ăn quan. She has <b>17</b> pebbles. Minh gives her <b>9</b>, and Mỷ gives her <b>3</b>. How many does she have now?',
      template: '{0} pebbles', blanks: [{ answer: 29 }], hint: '17 + 3 = 20 first.', solution: ['17 + 3 = 20.', '20 + 9 = <b>29</b> pebbles.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Number bonds to 10 are Grade 1 in the GDPT 2018 programme. Adding across ten (9 + 7, 19 + 6) is formally Grade 2 ("phép cộng qua 10"), so b, c, f and g are a gentle preview. Pairing long lists (e, h) is Enrichment.<br><b>Common mistakes:</b> always adding left to right instead of looking for tens; borrowing 1 but forgetting to take it away from the other number.<br><b>Tip:</b> play "friends of ten" snap with playing cards (remove the picture cards).',
};

// ---------- L1 · Maths in Life: Why is there no 3,000-đồng note? ----------
const L1 = {
  id: 'p1L1',
  title: 'Maths in Life: Why Is There No 3,000-đồng Note?',
  intro: 'In Vietnam, the small banknotes are <b>1,000</b>, <b>2,000</b> and <b>5,000 đồng</b>, but there is no 3,000 or 4,000 đồng note. Why not? Because with <b>1, 2 and 5 thousand</b> you can already make <b>every</b> amount from 1 to 10 thousand đồng using just a few notes. A 3,000-đồng note would not be needed! The bigger notes (10,000, 20,000 and 50,000 đồng) follow the same 1-2-5 idea.',
  skills: ['Make amounts with 1, 2 and 5 thousand đồng', 'Use as few notes as possible', 'Count the ways'],
  img: { src: 'img/p1/l1-banner.webp', alt: 'A stationery shop near the school, with shelves of exercise books, pencil cases and paints, and a smiling shopkeeper at the till.' },
  explore: {
    setup: 'At the stationery shop near school, Mỷ wants to buy a pencil for <b>3,000 đồng</b>. Her purse holds 1,000, 2,000 and 5,000 đồng notes. "Why isn\'t there a 3,000-đồng note?" she asks. Can she pay exactly 3,000 đồng with the notes in her purse?',
    art: () => money(['1,000đ', '2,000đ', '5,000đ']),
    steps: [
      { who: 'chloe', mood: 'think', text: 'I have 1,000, 2,000 and 5,000 đồng notes. No 3,000.' },
      { who: 'leo', mood: 'teach', text: 'What makes 3 thousand? <b>2 thousand + 1 thousand</b> = 3 thousand đồng. Just two notes!' },
      { who: 'weiming', text: 'And 4 thousand is <b>2 + 2</b> thousand. 6 is 5 + 1, 7 is 5 + 2, and 8 is 5 + 2 + 1 thousand.' },
      { who: 'leo', mood: 'teach', text: 'With 1, 2 and 5 thousand đồng notes, every amount up to 10 thousand needs <b>3 notes or fewer</b>. So a 3,000-đồng note would just be extra.' },
      { who: 'chloe', mood: 'happy', text: 'So I pay with a 2,000 note and a 1,000 note. Mystery solved!' },
    ],
  },
  keys: [
    { title: 'The 1-2-5 pattern', text: 'Small notes come in 1,000, 2,000 and 5,000 đồng. The 10,000, 20,000 and 50,000 đồng notes use the same pattern.' },
    { title: 'Make 3 thousand', text: '3,000 đồng = 2,000 + 1,000. 4,000 đồng = 2,000 + 2,000.' },
    { title: 'Fewest notes', text: 'Start with the biggest note that fits, then fill up.' },
    { title: 'Many ways', text: 'An amount can often be made in more than one way.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How much are these notes worth?', art: money(['5,000đ', '2,000đ', '1,000đ']),
      template: '{0} thousand đồng', blanks: [{ answer: 8 }], hint: '5 + 2 + 1.', solution: ['5 + 2 + 1 = 8 thousand.', 'The notes are worth <b>8</b> thousand đồng (8,000 đồng).'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the <b>fewest</b> number of notes (using 1,000, 2,000 and 5,000 đồng notes) to make <b>7,000 đồng</b>?',
      template: '{0} notes', blanks: [{ answer: 2 }], hint: 'Start with a 5,000 note.', solution: ['7,000 đồng = 5,000 + 2,000.', 'That is <b>2</b> notes.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Minh pays for a <b>4,000-đồng</b> eraser with a <b>5,000-đồng</b> note. He checks his change before he leaves the counter. How much change should he get?',
      template: '{0} thousand đồng', blanks: [{ answer: 1 }], hint: '5 − 4 thousand.', solution: ['5 thousand − 4 thousand = 1 thousand.', 'His change is <b>1</b> thousand đồng (1,000 đồng).'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What is the <b>fewest</b> number of notes (using 1,000, 2,000 and 5,000 đồng notes) to make <b>9,000 đồng</b>?',
      template: '{0} notes', blanks: [{ answer: 3 }], hint: '5,000 first, then 4,000 more.', solution: ['9,000 đồng = 5,000 + 2,000 + 2,000.', 'That is <b>3</b> notes.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'How many different ways can you make <b>5,000 đồng</b> using only <b>1,000</b> notes and <b>2,000</b> notes?',
      template: '{0} ways', blanks: [{ answer: 3 }], hint: 'Try 0, 1 or 2 notes of 2,000.', solution: ['No 2,000 note: five 1,000 notes. One 2,000: 2,000 + three 1,000. Two 2,000: 2,000 + 2,000 + 1,000.', 'That is <b>3</b> ways.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mai has two <b>5,000-đồng</b> notes and three <b>2,000-đồng</b> notes. How much are her notes worth?',
      template: '{0} thousand đồng', blanks: [{ answer: 16 }], hint: '5 + 5 = 10, then 2 + 2 + 2.', solution: ['5 + 5 = 10 thousand. 2 + 2 + 2 = 6 thousand.', '10 + 6 = <b>16</b> thousand đồng (16,000 đồng).'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Y Đăm has <b>one</b> 1,000 note, <b>one</b> 2,000 note and <b>one</b> 5,000 note. Using one or more of them, how many <b>different amounts</b> can he pay exactly?',
      template: '{0} amounts', blanks: [{ answer: 7 }], hint: 'List them in thousands: 1, 2, 5, 1 + 2, …', solution: ['In thousands of đồng: 1, 2, 5, 3 (1 + 2), 6 (1 + 5), 7 (2 + 5), 8 (all three).', 'That is <b>7</b> different amounts.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using 1,000, 2,000 and 5,000 đồng notes, what is the <b>fewest</b> number of notes needed to make <b>18,000 đồng</b>?',
      template: '{0} notes', blanks: [{ answer: 5 }], hint: 'Use as many 5,000 notes as you can.', solution: ['5,000 + 5,000 + 5,000 = 15,000, then 3,000 more = 2,000 + 1,000.', 'That is 3 + 2 = <b>5</b> notes.'] },
  ],
  adult: '<b>About this page:</b> Vietnamese banknotes (1,000, 2,000, 5,000, 10,000, 20,000, 50,000, 100,000, 200,000 and 500,000 đồng) follow the 1-2-5 pattern used for money in many countries: any amount needs only a few notes, so a 3,000 or 4,000 đồng note would add little. Amounts here are kept small and said in thousands ("8 thousand đồng") so Grade 1 pupils can work within 20.<br><b>GDPT 2018 link:</b> Vietnamese banknotes are formally Grade 2 in the GDPT 2018 programme; this page uses Grade 1 adding and subtracting within 20. Finding the fewest notes and counting the ways (e, g, h) are Enrichment.<br><b>Tip:</b> play "shop" (bán hàng) with real or toy notes and challenge your child to pay using the fewest notes.',
};

export default { p1t09: t09, p1t10: t10, p1L1: L1 };
