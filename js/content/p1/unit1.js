// P1 Unit 1 · Number Sense — original content, Vietnamese context.
// Topics: place value (tens and ones, then hundreds), writing numbers, reading numbers.
import { svg, T, INK } from './draw.js';

// base-ten blocks: h hundreds (flats), t tens (rods), o ones (cubes)
export function blocks(h, t, o, { label = '' } = {}) {
  let g = '', x = 10;
  const u = 7;
  for (let i = 0; i < h; i++) {
    g += `<rect x="${x}" y="8" width="${10 * u}" height="${10 * u}" fill="#ffd27a" stroke="${INK}" stroke-width="1.6"/>`;
    for (let k = 1; k < 10; k++) g += `<path d="M${x + k * u} 8 V${8 + 10 * u} M${x} ${8 + k * u} H${x + 10 * u}" stroke="#c99a3b" stroke-width="0.8"/>`;
    x += 10 * u + 12;
  }
  for (let i = 0; i < t; i++) {
    g += `<rect x="${x}" y="8" width="${u}" height="${10 * u}" fill="#4aa8ff" stroke="${INK}" stroke-width="1.4"/>`;
    for (let k = 1; k < 10; k++) g += `<path d="M${x} ${8 + k * u} h${u}" stroke="#1f6fbf" stroke-width="0.8"/>`;
    x += u + 6;
  }
  if (t) x += 6;
  for (let i = 0; i < o; i++) {
    const cx = x + (i % 5) * (u + 4), cy = 8 + 10 * u - u - Math.floor(i / 5) * (u + 4);
    g += `<rect x="${cx}" y="${cy}" width="${u}" height="${u}" fill="#ff6b5b" stroke="${INK}" stroke-width="1.2"/>`;
  }
  x += Math.min(o, 5) * (u + 4);
  const W = Math.max(x + 8, 60);
  return svg(`0 0 ${W} ${10 * u + 18}`, g, label || `${h} hundreds, ${t} tens and ${o} ones in base-ten blocks`, `style="max-width:${Math.min(W * 1.3, 440)}px"`);
}

// place-value chart; cells may be numbers, '' (empty) or '?' (to find)
export function pvChart(heads, cells, { label = '' } = {}) {
  const cw = 64, W = heads.length * cw + 20;
  let g = '';
  heads.forEach((h, i) => {
    const x = 10 + i * cw;
    g += `<rect x="${x}" y="8" width="${cw}" height="30" fill="#e7f6f4" stroke="${INK}" stroke-width="1.6"/>` + T(x + cw / 2, 28, h, { size: 13 });
    g += `<rect x="${x}" y="38" width="${cw}" height="40" fill="#fff" stroke="${INK}" stroke-width="1.6"/>`;
    const c = cells[i];
    if (c === '?') g += `<rect x="${x + 18}" y="46" width="28" height="26" rx="5" fill="#fff4d1" stroke="#ff6b5b" stroke-width="1.6" stroke-dasharray="4 3"/>` + T(x + cw / 2, 66, '?', { size: 18, fill: '#ff6b5b' });
    else if (c !== '') g += T(x + cw / 2, 68, String(c), { size: 24, font: 'Signika, sans-serif' });
  });
  return svg(`0 0 ${W} 86`, g, label || 'place-value chart', `style="max-width:${Math.min(W * 1.2, 360)}px"`);
}

// abacus with rods (left = highest place); beads[i] = number of beads on rod i
export function abacus(heads, beads, { label = '' } = {}) {
  const cw = 56, W = heads.length * cw + 24;
  let g = `<rect x="8" y="104" width="${W - 16}" height="12" rx="4" fill="#c98b4a" stroke="${INK}" stroke-width="1.5"/>`;
  heads.forEach((h, i) => {
    const x = 12 + cw / 2 + i * cw;
    g += `<path d="M${x} 10 V104" stroke="${INK}" stroke-width="3"/>`;
    for (let b = 0; b < beads[i]; b++) g += `<ellipse cx="${x}" cy="${96 - b * 9.5}" rx="15" ry="5" fill="${['#ff6b5b', '#4aa8ff', '#3dbb6b', '#f2a516'][i % 4]}" stroke="${INK}" stroke-width="1.2"/>`;
    g += T(x, 134, h, { size: 12 });
  });
  return svg(`0 0 ${W} 142`, g, label || 'abacus', `style="max-width:${Math.min(W * 1.2, 340)}px"`);
}

// ---------- t01 · Place value ----------
const t01 = {
  id: 'p1t01',
  title: 'Tens and Ones: Place Value',
  intro: 'In a number, <b>where</b> a digit sits tells you what it is worth. In <b>36</b>, the 3 is in the <b>tens</b> place, so it means 3 tens, or 30. The 6 is in the <b>ones</b> place, so it means 6 ones. The same digit can be worth different amounts in different places!',
  skills: ['Tens and ones', 'The same digit, different values', 'Hundreds (a peek ahead)'],
  img: { src: 'img/p1/t01-banner.webp', alt: 'In a Grade 1 classroom, children bundle counting sticks into tens with rubber bands while their teacher, Ms Hạnh, smiles.' },
  explore: {
    setup: 'Mỷ visits her aunt in Hà Nội. Her aunt\'s apartment block is Block <b>66</b>. "The two 6s look the same," she says. "Do they mean the same thing?"',
    img: { src: 'img/p1/t01-explore.webp', alt: 'Mỷ, in a yellow dress, points up at her aunt\'s old apartment block in Hà Nội, with plants on the balconies. Bicycles and a stone table stand below.' },
    art: () => blocks(0, 6, 6, { label: '66 in base-ten blocks: 6 tens rods and 6 ones cubes' }),
    steps: [
      { who: 'chloe', mood: 'think', text: 'They are both 6. So they must be the same… right?' },
      { who: 'leo', mood: 'teach', text: 'Look at <b>where</b> each 6 sits. The 6 on the right is in the <b>ones</b> place. It means 6 ones: 6.' },
      { who: 'arjun', text: 'And the 6 on the left is in the <b>tens</b> place. It means 6 tens: <b>60</b>!' },
      { who: 'leo', mood: 'teach', text: 'So 66 = 60 + 6. Same digit, different place, <b>different value</b>.' },
      { who: 'chloe', mood: 'happy', text: 'The left 6 is worth 10 times as much as the right 6!' },
    ],
  },
  keys: [
    { title: 'Ones', text: 'The digit on the right counts single ones.' },
    { title: 'Tens', text: 'The next digit to the left counts groups of 10.' },
    { title: 'Place matters', text: 'In 66, the left 6 means 60 and the right 6 means 6.' },
    { title: '10 ones = 1 ten', text: 'When you have 10 ones, swap them for 1 ten.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'How many tens and ones are there in <b>47</b>?',
      art: blocks(0, 4, 7, { label: '4 tens rods and 7 ones cubes' }),
      template: '47 = {0} tens and {1} ones', blanks: [{ answer: 4 }, { answer: 7 }],
      hint: 'Count the long rods (tens) and the small cubes (ones).', solution: ['There are 4 rods of ten and 7 single cubes.', '47 = <b>4</b> tens and <b>7</b> ones.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write the number.',
      template: '5 tens and 2 ones = {0}', blanks: [{ answer: 52 }],
      hint: '5 tens is 50.', solution: ['5 tens = 50 and 2 ones = 2.', '50 + 2 = <b>52</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In <b>83</b>, what is the <b>8</b> worth?',
      template: '{0}', blanks: [{ answer: 80 }],
      hint: 'Which place is the 8 in?', solution: ['The 8 is in the tens place.', 'It means 8 tens = <b>80</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In <b>55</b>, the left 5 is worth how much <b>more</b> than the right 5?',
      template: '{0}', blanks: [{ answer: 45 }],
      hint: 'The left 5 is worth 50. The right 5 is worth 5.', solution: ['Left 5 = 50, right 5 = 5.', '50 − 5 = <b>45</b> more.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Y Đăm threads beads to wear at the gong festival. He has <b>3</b> strings of <b>10</b> beads and <b>14</b> loose beads. How many beads does he have?',
      template: '{0}', blanks: [{ answer: 44 }],
      hint: '14 loose beads = 1 ten and 4 ones.', solution: ['3 strings = 30 beads.', '30 + 14 = <b>44</b>. (14 ones = 1 ten and 4 ones, so 4 tens and 4 ones.)'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A 2-digit number has <b>7</b> in the ones place. Its tens digit is <b>2 less</b> than its ones digit. What is the number?',
      template: '{0}', blanks: [{ answer: 57 }],
      hint: 'The tens digit is 7 − 2.', solution: ['Tens digit = 7 − 2 = 5.', 'The number is <b>57</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'A peek at <b>hundreds</b>: 10 tens make 1 hundred. Write the number shown.',
      art: blocks(2, 3, 5, { label: '2 hundreds flats, 3 tens rods and 5 ones cubes' }),
      template: '{0}', blanks: [{ answer: 235 }],
      hint: 'Each big square is 100.', solution: ['2 hundreds = 200, 3 tens = 30, 5 ones = 5.', '200 + 30 + 5 = <b>235</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A 2-digit number: the tens digit is <b>3 times</b> the ones digit, and the two digits add up to <b>8</b>. What is the number?',
      template: '{0}', blanks: [{ answer: 62 }],
      hint: 'Try ones digits 1, 2, 3 … and check both clues.', solution: ['Ones 1 → tens 3, sum 4 ✗. Ones 2 → tens 6, sum 8 ✓.', 'The number is <b>62</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'How many 2-digit numbers have a tens digit <b>bigger</b> than the ones digit, and the ones digit is <b>7</b>?',
      template: '{0}', blanks: [{ answer: 2 }],
      hint: 'The tens digit must be 8 or 9.', solution: ['Tens digit bigger than 7: 8 or 9.', 'The numbers are 87 and 97: <b>2</b> numbers.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Within the GDPT 2018 Grade 1 programme (numbers to 100: tens and ones). Hundreds (question g) preview Grade 2 (numbers to 1 000).<br><b>Common mistakes:</b> reading the value of a digit as just the digit (saying the 8 in 83 is worth 8); forgetting to regroup 10 loose ones into a ten.<br><b>Tip:</b> bundle counting sticks (que tính, found in every Vietnamese Grade 1 pencil case) into tens with rubber bands, then lay the bundles and loose sticks under a tens/ones mat.',
};

// ---------- t02 · Writing numbers ----------
const t02 = {
  id: 'p1t02',
  title: 'Writing Numbers',
  intro: 'To write a number, start from the <b>biggest</b> place and work right. If a place has <b>nothing</b> in it, write a <b>0</b> there to hold the place. Without the 0, 1 hundred and 5 ones would look like 15 instead of <b>105</b>!',
  skills: ['Write from the biggest place', 'Zero holds a place', 'Numbers from an abacus'],
  art: () => abacus(['hundreds', 'tens', 'ones'], [1, 2, 5], { label: 'Abacus with 1 bead on the hundreds rod, 2 on the tens rod and 5 on the ones rod' }),
  img: { src: 'img/p1/t02-banner.webp', alt: 'At a bank in Hà Nội, Minh hugs his piggy bank while his mum talks to a smiling teller at the counter.' },
  explore: {
    setup: 'At the bank, Minh\'s mum changes money. She gets <b>1</b> note of 100 thousand đồng, <b>no</b> notes of 10 thousand đồng and <b>4</b> notes of 1 thousand đồng. Minh writes the amount as <b>14</b> thousand đồng. Is he right?',
    art: () => pvChart(['hundreds', 'tens', 'ones'], [1, '?', 4], { label: 'Place-value chart: 1 hundred, a missing tens digit, 4 ones' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I see a 1 and a 4, so I wrote 14.' },
      { who: 'leo', mood: 'teach', text: 'Let\'s use a place-value chart. Hundreds: <b>1</b>. Tens: there are <b>none</b>. Ones: <b>4</b>.' },
      { who: 'aisyah', text: 'If we leave the tens empty, the 1 slides into the tens place and becomes 1 ten. That is only 14 thousand đồng!' },
      { who: 'leo', mood: 'teach', text: 'So we write a <b>0</b> in the tens place to hold it: <b>104</b>. Mum has <b>104</b> thousand đồng.' },
      { who: 'weiming', mood: 'happy', text: 'Zero is small, but it does an important job!' },
    ],
  },
  keys: [
    { title: 'Biggest place first', text: 'Write hundreds, then tens, then ones.' },
    { title: 'Zero holds a place', text: 'An empty place gets a 0: 1 hundred, 0 tens, 4 ones is 104.' },
    { title: 'No zero at the front', text: 'A number never starts with 0. We write 27, not 027.' },
    { title: 'Check', text: 'Read it back: does each digit sit in the right place?' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write the number: <b>6 tens</b> and <b>0 ones</b>.',
      template: '{0}', blanks: [{ answer: 60 }], hint: 'The ones place is empty, so put a 0 there.', solution: ['6 tens and 0 ones is <b>60</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write the number shown on the abacus.',
      art: abacus(['tens', 'ones'], [3, 8], { label: 'Abacus with 3 beads on the tens rod and 8 beads on the ones rod' }),
      template: '{0}', blanks: [{ answer: 38 }], hint: 'Count the beads on each rod.', solution: ['Tens rod: 3. Ones rod: 8.', 'The number is <b>38</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Write the number: <b>1 hundred</b>, <b>0 tens</b> and <b>0 ones</b>.',
      template: '{0}', blanks: [{ answer: 100 }], hint: 'Both empty places need a 0.', solution: ['1 hundred, 0 tens, 0 ones = <b>100</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Write the number shown on the abacus.',
      art: abacus(['hundreds', 'tens', 'ones'], [2, 0, 7], { label: 'Abacus with 2 beads on the hundreds rod, none on the tens rod and 7 on the ones rod' }),
      template: '{0}', blanks: [{ answer: 207 }], hint: 'The tens rod has no beads. What do you write there?', solution: ['Hundreds 2, tens 0, ones 7.', 'The number is <b>207</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Write the number: <b>4 ones</b> and <b>9 tens</b>. (Careful: the order is mixed up!)',
      template: '{0}', blanks: [{ answer: 94 }], hint: 'Put the tens on the left.', solution: ['9 tens = 90, 4 ones = 4.', '90 + 4 = <b>94</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Write the number: <b>3 hundreds</b> and <b>5 ones</b>.',
      template: '{0}', blanks: [{ answer: 305 }], hint: 'There are no tens. Hold the place with a 0.', solution: ['Hundreds 3, tens 0, ones 5.', 'The number is <b>305</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mỷ has <b>5</b> beads. She puts them all on an abacus with a <b>tens</b> rod and a <b>ones</b> rod. What is the <b>biggest</b> number she can show? What is the <b>smallest</b>?',
      template: 'biggest {0}, smallest {1}', blanks: [{ answer: 50 }, { answer: 5 }],
      hint: 'To make it big, put the beads on the tens rod.', solution: ['All 5 beads on the tens rod: <b>50</b>.', 'All 5 beads on the ones rod: <b>5</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Using <b>3</b> beads on a tens rod and a ones rod, how many different numbers can you show? (Use all 3 beads each time.)',
      template: '{0}', blanks: [{ answer: 4 }],
      hint: 'Tens beads can be 0, 1, 2 or 3.', solution: ['Tens 3, ones 0: 30. Tens 2, ones 1: 21. Tens 1, ones 2: 12. Tens 0, ones 3: 3.', 'That is <b>4</b> numbers.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Within the GDPT 2018 Grade 1 programme (numbers to 100: reading and writing numbers). Three-digit numbers with a zero (c, d, f) preview Grade 2. The explore story counts money in thousands of đồng (1 000, 10 000 and 100 000 đồng notes); Vietnamese banknotes are formally Grade 2.<br><b>Common mistakes:</b> leaving out the 0 that holds an empty place (writing 37 for 3 hundreds and 7 ones); writing the digits in the order they are given instead of by place.<br><b>Tip:</b> draw an empty place-value chart first, fill every column, then copy the digits out.',
};

// ---------- t03 · Reading numbers ----------
const t03 = {
  id: 'p1t03',
  title: 'Reading Numbers',
  intro: 'We read numbers from the <b>left</b>: hundreds, then tens, then ones. Say "hundred", then "<b>and</b>", then the rest: <b>245</b> is "two hundred and forty-five". A <b>0</b> is not read out: <b>307</b> is "three hundred and seven", and <b>50</b> is just "fifty".',
  skills: ['Read from the left', 'Zeros are silent', 'Number words'],
  art: () => pvChart(['hundreds', 'tens', 'ones'], [2, 4, 5], { label: 'Place-value chart: 2 hundreds, 4 tens, 5 ones' }),
  img: { src: 'img/p1/t03-banner.webp', alt: 'Children on a yellow city bus in Hà Nội wave out of the window at another bus pulling into a shady bus stop.' },
  explore: {
    img: { src: 'img/p1/t03-explore.webp', alt: 'Mai and Y Đăm sit on a city bus. Mai points out of the window at another yellow bus while Y Đăm thinks.' },
    setup: 'On a city bus in Hà Nội, Mai sees the number <b>170</b> on the front of another bus. Y Đăm reads it as "one seven zero". Mai reads it as "one hundred and seventy". Who is reading it the right way?',
    art: () => pvChart(['hundreds', 'tens', 'ones'], [1, 7, 0], { label: 'Place-value chart: 1 hundred, 7 tens, 0 ones' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I just say each digit. One, seven, zero.' },
      { who: 'leo', mood: 'teach', text: 'That is fine for a bus route number, Y Đăm. But as an <b>amount</b>, we read by places. Hundreds: <b>1</b>, so "one hundred".' },
      { who: 'aisyah', text: 'Tens: <b>7</b>, so "seventy". Ones: <b>0</b>, so we say nothing!' },
      { who: 'leo', mood: 'teach', text: 'Put it together: "one hundred <b>and</b> seventy". A zero at the end is silent.' },
      { who: 'arjun', mood: 'happy', text: 'So 170 people on the North–South train is "one hundred and seventy people". Got it!' },
    ],
  },
  keys: [
    { title: 'Left to right', text: 'Read the hundreds, then the tens and ones.' },
    { title: 'Say "and"', text: 'After "hundred", say "and": one hundred and six.' },
    { title: 'Zeros are silent', text: '307 is "three hundred and seven". 50 is "fifty".' },
    { title: 'Teens are special', text: '11 to 19 have their own words: eleven, twelve, … nineteen.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'How do we read <b>48</b>?',
      options: ['four eight', 'forty-eight', 'eighty-four'], answer: 1,
      hint: '4 tens is forty.', solution: ['4 tens = forty, 8 ones = eight.', 'We say "<b>forty-eight</b>".'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Write in numerals: <b>sixty-three</b>.',
      template: '{0}', blanks: [{ answer: 63 }], hint: 'Sixty is 6 tens.', solution: ['Sixty = 60, three = 3.', 'The number is <b>63</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'How do we read <b>15</b>?',
      options: ['fifty', 'fifteen', 'one five'], answer: 1,
      hint: 'Numbers from 11 to 19 have special names.', solution: ['15 is 1 ten and 5 ones: "<b>fifteen</b>".', 'Fifty is 50, which is different.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'How do we read <b>209</b>?',
      options: ['two hundred and ninety', 'two hundred and nine', 'twenty-nine'], answer: 1,
      hint: 'The tens place is 0. Zeros are silent.', solution: ['Hundreds: two hundred. Tens: 0 (silent). Ones: nine.', 'We say "<b>two hundred and nine</b>".'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Write in numerals: <b>four hundred and eleven</b>.',
      template: '{0}', blanks: [{ answer: 411 }], hint: 'Eleven is 1 ten and 1 one.', solution: ['Four hundred = 400, eleven = 11.', '400 + 11 = <b>411</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Write in numerals: <b>one hundred and eighty</b>.',
      template: '{0}', blanks: [{ answer: 180 }], hint: 'Eighty is 8 tens and 0 ones.', solution: ['One hundred = 100, eighty = 80.', '100 + 80 = <b>180</b>.'] },
    { id: 'g', level: 3, type: 'mcq', prompt: 'Which of these numbers is read with <b>no</b> "and" in it?',
      options: ['105', '300', '250', '119'], answer: 1,
      hint: 'We only say "and" when something comes after the hundreds.', solution: ['105: one hundred and five. 250: two hundred and fifty. 119: one hundred and nineteen.', '<b>300</b> is just "three hundred".'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ reads a number as "five hundred and five". Minh writes it as <b>5005</b>. What should he have written?',
      template: '{0}', blanks: [{ answer: 505 }], hint: 'Put it in a hundreds, tens, ones chart.', solution: ['Hundreds 5, tens 0, ones 5.', 'The number is <b>505</b>. Minh wrote "500" and then "5" side by side.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Within the GDPT 2018 Grade 1 programme (numbers to 100: reading and writing numbers). Three-digit numbers preview Grade 2. In the Vietnamese version pupils read numbers the Vietnamese way (170 is một trăm bảy mươi; a zero in the tens is read "linh" or "lẻ": 209 is hai trăm linh chín).<br><b>Common mistakes:</b> confusing "-teen" and "-ty" (15 and 50); writing "five hundred and five" as 5005 by copying 500 then 5.<br><b>Tip:</b> say numbers aloud on lift buttons, bus numbers and price tags at the night market, and ask your child to write what they hear.',
};

export default { p1t01: t01, p1t02: t02, p1t03: t03 };
