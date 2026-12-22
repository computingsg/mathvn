// P3 Unit 1 · Number Sense — original content, Vietnamese context.
// Topics: meet decimals (place value, comparing); fractions (meet and compare); Maths in Life: binary numbers.
import { frac } from '../../format.js';
import { svg, T, INK } from './draw.js';

const F = (a, b) => frac(a, b);

// place-value table: rows of digit strings like '18.59'; highlight column index (0-based over all columns)
function pvTable(rows, { label = '' } = {}) {
  const heads = ['Tens', 'Ones', '.', 'Tenths', 'Hundredths'], cw = [62, 62, 22, 76, 98], x0 = 8;
  const xs = cw.reduce((a, w, i) => (a.push((a[i - 1] ?? x0) + (i ? cw[i - 1] : 0)), a), []);
  const W = x0 + cw.reduce((a, b) => a + b, 0) + 8, rh = 34, H = 40 + rows.length * rh + 6;
  let g = `<rect x="${x0}" y="6" width="${W - 16}" height="32" rx="6" fill="#cdeffd" stroke="${INK}" stroke-width="2"/>`;
  heads.forEach((h, i) => { g += T(xs[i] + cw[i] / 2, 27, h, { size: 12 }); });
  rows.forEach((r, k) => {
    const [whole, dec = ''] = r.split('.'), y = 40 + k * rh;
    g += `<rect x="${x0}" y="${y}" width="${W - 16}" height="${rh}" fill="${k % 2 ? '#fff' : '#fffaf0'}" stroke="${INK}" stroke-width="1"/>`;
    const w = whole.padStart(2, ' ');
    [w[0], w[1], '.', dec[0] || '', dec[1] || ''].forEach((d, i) => { if (d.trim()) g += T(xs[i] + cw[i] / 2, y + 23, d, { size: 18, font: 'Signika, sans-serif' }); });
  });
  return svg(`0 0 ${W} ${H}`, g, label || `A place-value table showing ${rows.join(', ')}`, `style="max-width:${W}px"`);
}
// fraction bar: n equal parts, k shaded
function fbar(n, k, { w = 300, h = 34, color = '#ffc94a', label = '', name = '' } = {}) {
  let g = '';
  for (let i = 0; i < n; i++) g += `<rect x="${(8 + i * w / n).toFixed(1)}" y="6" width="${(w / n).toFixed(1)}" height="${h}" fill="${i < k ? color : '#fff'}" stroke="${INK}" stroke-width="2"/>`;
  if (name) g += T(w + 20, 6 + h / 2 + 6, name, { size: 15, anchor: 'start' });
  return svg(`0 0 ${w + (name ? 70 : 16)} ${h + 12}`, g, label || `A bar cut into ${n} equal parts with ${k} shaded`, `style="max-width:${w + (name ? 70 : 16)}px"`);
}
const fbars = (list, opts = {}) => list.map(([n, k, name, c]) => fbar(n, k, { name, color: c, ...opts })).join('');
// light bulbs for binary: bits string e.g. '1101'
function bulbs(bits, { label = '', places = true } = {}) {
  const n = bits.length, s = 64, W = n * s + 16;
  let g = '';
  [...bits].forEach((b, i) => {
    const cx = 8 + i * s + s / 2, on = b === '1';
    g += `<circle cx="${cx}" cy="32" r="20" fill="${on ? '#ffd84a' : '#e5e7eb'}" stroke="${INK}" stroke-width="2.5"/>`;
    if (on) g += `<circle cx="${cx}" cy="32" r="27" fill="none" stroke="#ffc94a" stroke-width="3" stroke-dasharray="4 5"/>`;
    g += `<rect x="${cx - 9}" y="52" width="18" height="10" rx="2" fill="#9aa3b2" stroke="${INK}" stroke-width="2"/>`;
    g += T(cx, 84, b, { size: 18, font: 'Signika, sans-serif' });
    if (places) g += T(cx, 104, String(2 ** (n - 1 - i)), { size: 12, fill: '#4a5670' });
  });
  return svg(`0 0 ${W} ${places ? 112 : 92}`, g, label || `${n} light bulbs: ${[...bits].map(b => (b === '1' ? 'on' : 'off')).join(', ')}`, `style="max-width:${Math.min(W, 360)}px"`);
}

// a race scoreboard: rows of [name, time]
function scoreboard(rows, { label = '' } = {}) {
  const W = 300, H = 44 + rows.length * 38;
  let g = `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" rx="12" fill="#2b211b" stroke="${INK}" stroke-width="3"/>` + T(W / 2, 32, '100 m', { size: 16, fill: '#ffc94a', font: 'Signika, sans-serif' });
  rows.forEach(([n, t], i) => { g += T(30, 66 + i * 38, n, { size: 17, anchor: 'start', fill: '#ffffff' }) + T(W - 30, 66 + i * 38, t, { size: 18, anchor: 'end', fill: '#7fe3a0', font: 'Signika, sans-serif' }); });
  return svg(`0 0 ${W} ${H}`, g, label, `style="max-width:${W}px"`);
}

// ---------- t01 · Meet decimals ----------
const t01 = {
  id: 'p3t01',
  title: 'Meet Decimals',
  intro: 'Weights like <b>2.5 kg</b> and heights like <b>1.35 m</b> use a <b>decimal point</b>. The digits after the point are <b>tenths</b> and <b>hundredths</b>. To compare decimals, line them up in a place-value table and compare from the left.',
  skills: ['Tenths and hundredths', 'Place-value table', 'Compare from the left'],
  img: { src: 'img/p3/t01-banner.webp', alt: 'Four pupils racing on a school running track at the Phù Đổng sports festival while classmates cheer from the stands and a scoreboard stands beside the track' },
  explore: {
    img: { src: 'img/p3/t01-explore.webp', alt: 'At the finish line of the school sports festival, Y Đăm, Mai and Minh look up at the big scoreboard while Mỷ cheers.' },
    setup: 'At the school\'s Phù Đổng sports festival (Hội khỏe Phù Đổng), three friends check their 100 m times on the scoreboard: Minh <b>18.59 s</b>, Mai <b>18.61 s</b> and Y Đăm <b>17.50 s</b>. The <b>shortest</b> time wins. Who won? (Whoever it is, the other two will cheer for them!)',
    art: () => scoreboard([['Minh', '18.59 s'], ['Mai', '18.61 s'], ['Y Đăm', '17.50 s']], { label: 'A scoreboard for the 100 m race: Minh 18.59 s, Mai 18.61 s, Y Đăm 17.50 s' }),
    steps: [
      { who: 'weiming', mood: 'think', text: '18.61 has more… Wait, is a bigger number better or worse in a race?' },
      { who: 'leo', mood: 'teach', text: 'In a race, a <b>smaller</b> time is faster. Let\'s put the three times in a place-value table so the points line up.',
        art: () => pvTable(['18.59', '18.61', '17.50'], { label: 'A place-value table with 18.59, 18.61 and 17.50 lined up under tens, ones, the decimal point, tenths and hundredths' }) },
      { who: 'aisyah', text: 'Compare from the left. The tens are all 1. The ones: 8, 8 and <b>7</b>. So 17.50 is the smallest!' },
      { who: 'arjun', mood: 'happy', text: 'I won with <b>17.50 s</b>! What about Minh and Mai? Their ones are both 8.' },
      { who: 'leo', mood: 'think', text: 'Then look at the tenths: 5 and 6. 5 is smaller, so <b>18.59 &lt; 18.61</b>. Order: 17.50 &lt; 18.59 &lt; 18.61. Minh came second.' },
      { who: 'chloe', text: 'And 17.50 is the same as 17.5. A zero at the very end of a decimal doesn\'t change its value.' },
    ],
  },
  keys: [
    { title: 'Tenths and hundredths', text: '0.1 is one tenth (1 out of 10 equal parts). 0.01 is one hundredth. 2.35 = 2 ones + 3 tenths + 5 hundredths.' },
    { title: 'Line up the points', text: 'Write decimals with the points in a column, like in a place-value table.' },
    { title: 'Compare from the left', text: 'Compare the whole number part first. If it is the same, compare tenths, then hundredths.' },
    { title: 'More digits isn\'t bigger', text: '0.9 &gt; 0.85, because 9 tenths is more than 8 tenths. Count place values, not digits. And 2.50 = 2.5.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'In <b>36.47</b>, what is the value of each digit?',
      template: '4 stands for {0} tenths &nbsp;&nbsp; 7 stands for {1} hundredths', blanks: [{ answer: 4, label: 'tenths' }, { answer: 7, label: 'hundredths' }],
      hint: 'The first digit after the point is tenths; the next is hundredths.',
      solution: ['36.47 = 3 tens + 6 ones + <b>4</b> tenths + <b>7</b> hundredths'] },
    { id: 'b', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['7.2', '7.6', '<'], ['6.28', '5.9', '>'], ['0.49', '0.53', '<'], ['3.50', '3.5', '=']],
      hint: 'Compare the whole number part first, then the tenths, then the hundredths.',
      solution: ['7.2 &lt; 7.6 (2 tenths &lt; 6 tenths)', '6.28 &gt; 5.9 (6 ones &gt; 5 ones)', '0.49 &lt; 0.53 (4 tenths &lt; 5 tenths)', '3.50 = 3.5 (the final zero changes nothing)'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which number is the <b>biggest</b>?',
      options: ['0.9', '0.85', '0.099', '0.8'], answer: [0],
      hint: 'Look at the tenths digit of each number.',
      solution: ['Tenths: 0.9 has 9, 0.85 has 8, 0.099 has 0, 0.8 has 8.', '<b>0.9</b> is the biggest. More digits does not mean bigger!'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Ribbons for the Teachers\' Day (20 November) class party: Lan\'s is <b>2.85 m</b>, Khang\'s is <b>3.5 m</b> and H\'Hen\'s is <b>3.45 m</b>. Whose ribbon is the <b>longest</b>, and how many metres long is it?',
      template: '{0} m', blanks: [{ answer: 3.5 }],
      hint: 'Compare the whole metres first, then the tenths.',
      solution: ['2.85 has 2 whole metres; 3.5 and 3.45 have 3.', 'Tenths: 3.5 has 5, 3.45 has 4. So Khang\'s ribbon is longest: <b>3.5 m</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'What is the <b>smallest</b> digit that can go in the box?<br>5.▢2 &gt; 5.46',
      template: '{0}', blanks: [{ answer: 5 }],
      hint: 'Try 4 first: is 5.42 bigger than 5.46?',
      solution: ['5.42 &lt; 5.46, so 4 is too small.', '5.52 &gt; 5.46, so the smallest digit is <b>5</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'A tailor in Hội An has four pieces of silk: 4.09 m, 4.90 m, 4.19 m and 4.1 m. Put them in order from <b>shortest</b> to <b>longest</b>.',
      options: ['4.09 m, 4.1 m, 4.19 m, 4.90 m', '4.1 m, 4.09 m, 4.19 m, 4.90 m', '4.09 m, 4.19 m, 4.1 m, 4.90 m', '4.90 m, 4.19 m, 4.1 m, 4.09 m'], answer: [0],
      hint: '4.1 m is the same as 4.10 m.',
      solution: ['Write each with two decimal places: 4.09, 4.90, 4.19, 4.10.', 'Order: <b>4.09 m, 4.1 m, 4.19 m, 4.90 m</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Use each of the cards <b>3</b>, <b>7</b> and <b>1</b> once to make a decimal of the form ▢.▢▢.',
      template: 'Biggest: {0} &nbsp;&nbsp; Smallest: {1}', blanks: [{ answer: 7.31, label: 'biggest' }, { answer: 1.37, label: 'smallest' }],
      hint: 'Put the biggest digit in the place with the highest value.',
      solution: ['Biggest: 7 in the ones, then 3, then 1: <b>7.31</b>', 'Smallest: 1 in the ones, then 3, then 7: <b>1.37</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Four friends pick longans at a fruit orchard in Hưng Yên: <b>3.8 kg</b>, <b>4.15 kg</b>, <b>3.94 kg</b> and <b>4.2 kg</b>. Ánh picked the most. Páo picked the least. Huy picked more than Ngọc. How much did Huy pick?',
      template: '{0} kg', blanks: [{ answer: 4.15 }],
      hint: 'First put the four amounts in order from least to most.',
      solution: ['Order: 3.8 &lt; 3.94 &lt; 4.15 &lt; 4.2', 'Ánh has the most: 4.2. Páo has the least: 3.8.', 'Huy and Ngọc share 3.94 and 4.15. Huy has more, so Huy picked <b>4.15 kg</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A decimal looks like ▢.▢▢ and its three digits are all <b>different</b>. It is bigger than <b>8.9</b> but smaller than <b>9</b>. Its hundredths digit is <b>6 less</b> than its ones digit. What is the number?',
      template: '{0}', blanks: [{ answer: 8.92 }],
      hint: 'Between 8.9 and 9 means it looks like 8.9▢.',
      solution: ['It must be 8.9▢, so the ones digit is 8.', 'Hundredths digit: 8 − 6 = 2.', 'The number is <b>8.92</b> (digits 8, 9, 2 are all different ✓).'] },
  ],
  adult: '<b>Syllabus link:</b> decimals (số thập phân) are taught in GDPT 2018 <b>Grade 5</b>, so this topic is an early start (Enrichment for Grade 3). It builds on Grade 3 place value (thousands, hundreds, tens, ones) and on measuring in m and cm, which pupils already use.<br><b>Common mistakes:</b> thinking the decimal with more digits is bigger (0.85 &gt; 0.9); comparing digit by digit without lining up the points; forgetting that 3.50 = 3.5.<br><b>Tip:</b> use a tape measure! 0.90 m is 90 cm and 0.85 m is 85 cm, so it is easy to see which is longer.',
};

// ---------- t02 · Fractions: meet and compare ----------
const t02 = {
  id: 'p3t02',
  title: 'Fractions: Meet and Compare',
  intro: 'A fraction is part of a whole cut into <b>equal</b> parts. ' + F(3, 5) + ' means 3 of 5 equal parts. To compare fractions, check whether they have the <b>same bottom</b> (denominator) or the <b>same top</b> (numerator).',
  skills: ['Equal parts', 'Same denominator', 'Same numerator'],
  img: { src: 'img/p3/t02-banner.webp', alt: 'Mỷ and her mum in their apartment kitchen with a green pandan sponge cake and a tray of layered bánh da lợn cut into squares' },
  explore: {
    setup: 'Mỷ\'s mum bakes two same-sized pandan cakes for the Mid-Autumn Festival party in their apartment block. One is cut into <b>6</b> equal slices and the other into <b>8</b> equal slices. Mỷ can take <b>one slice</b> from either cake. Which slice is bigger: ' + F(1, 6) + ' or ' + F(1, 8) + '?',
    img: { src: 'img/p3/t02-explore.webp', alt: 'Mỷ watching her mum cut two same-sized pandan cakes on cake stands, one into fewer, bigger slices and one into more, smaller slices' },
    steps: [
      { who: 'chloe', mood: 'think', text: '8 is bigger than 6, so ' + F(1, 8) + ' must be bigger?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s draw it! Two bars the same length. One cut into 6 equal parts, one into 8.',
        art: () => fbars([[6, 1, '1/6'], [8, 1, '1/8', '#7fd3a8']], { w: 288 }) },
      { who: 'aisyah', text: 'The more pieces you cut, the <b>smaller</b> each piece is. So ' + F(1, 6) + ' &gt; ' + F(1, 8) + '.' },
      { who: 'weiming', mood: 'think', text: 'What about ' + F(3, 8) + ' and ' + F(5, 8) + '? Same cake, same size pieces.' },
      { who: 'leo', mood: 'happy', text: 'Then just count the pieces: 5 pieces is more than 3. <b>Same bottom: bigger top is bigger.</b> <b>Same top: bigger bottom is smaller.</b>',
        art: () => fbars([[8, 3, '3/8'], [8, 5, '5/8', '#ff9f8f']], { w: 288 }) },
    ],
  },
  keys: [
    { title: 'Equal parts', text: 'The parts must be equal. ' + F(3, 5) + ' means the whole is cut into 5 equal parts and we take 3 of them.' },
    { title: 'Same denominator', text: 'Same-sized pieces: the fraction with more pieces (bigger numerator) is bigger. ' + F(5, 8) + ' &gt; ' + F(3, 8) + '.' },
    { title: 'Same numerator', text: 'Same number of pieces: the smaller the denominator, the bigger each piece. ' + F(2, 5) + ' &gt; ' + F(2, 7) + '.' },
    { title: 'How far from 1?', text: F(7, 8) + ' is 1 piece short of a whole, and so is ' + F(5, 6) + '. Eighths are smaller pieces, so ' + F(7, 8) + ' is closer to 1, and bigger.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What fraction of the bar is shaded?',
      art: fbar(7, 3, { w: 280 }),
      template: '{f:0,1}', blanks: [{ answer: 3, label: 'numerator' }, { answer: 7, label: 'denominator' }],
      hint: 'How many equal parts are there? How many are shaded?',
      solution: ['7 equal parts, 3 shaded: <b>' + F(3, 7) + '</b>'] },
    { id: 'b', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [[F(3, 9), F(7, 9), '<'], [F(1, 4), F(1, 9), '>'], [F(5, 6), F(5, 8), '>'], [F(4, 4), F(6, 6), '=']],
      hint: 'Same bottom: compare the tops. Same top: the smaller bottom makes bigger pieces.',
      solution: ['Same denominator 9: 3 &lt; 7', 'Same numerator 1: quarters are bigger than ninths', 'Same numerator 5: sixths are bigger than eighths', F(4, 4) + ' and ' + F(6, 6) + ' are both one whole'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which is the <b>biggest</b> fraction?',
      options: [F(2, 9), F(2, 3), F(2, 5), F(2, 7)], answer: [1],
      hint: 'They all have 2 on top. Which pieces are the biggest?',
      solution: ['All have numerator 2. Thirds are the biggest pieces, so <b>' + F(2, 3) + '</b> is the biggest.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What is the <b>largest</b> whole number that can go in the box?<br>' + F('▢', 12) + ' &lt; ' + F(7, 12),
      template: '{0}', blanks: [{ answer: 6 }],
      hint: 'Same denominator, so the top must be less than 7.',
      solution: ['The numerator must be less than 7, so the largest is <b>6</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'What is the <b>smallest</b> whole number that can go in the box?<br>' + F(5, '▢') + ' &lt; ' + F(5, 9),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Same numerator. To be smaller, the pieces must be smaller, so the denominator must be bigger than 9.',
      solution: ['The denominator must be bigger than 9. The smallest is <b>10</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Three friends each run part of a 1 km course round a park in Cần Thơ. Khang runs ' + F(7, 10) + ' km, Lan runs 0.9 km and Danh Út runs ' + F(6, 10) + ' km. Who runs the <b>farthest</b>?',
      options: ['Khang', 'Lan', 'Danh Út'], answer: [1],
      hint: '0.9 km is 9 tenths of a kilometre.',
      solution: ['0.9 = ' + F(9, 10) + '.', F(9, 10) + ' &gt; ' + F(7, 10) + ' &gt; ' + F(6, 10) + ', so <b>Lan</b> runs the farthest.'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Order from <b>smallest</b> to <b>biggest</b>: ' + F(3, 8) + ', ' + F(3, 5) + ', ' + F(1, 8) + ', ' + F(7, 8),
      options: [F(1, 8) + ', ' + F(3, 8) + ', ' + F(3, 5) + ', ' + F(7, 8), F(1, 8) + ', ' + F(3, 5) + ', ' + F(3, 8) + ', ' + F(7, 8), F(3, 8) + ', ' + F(1, 8) + ', ' + F(3, 5) + ', ' + F(7, 8), F(1, 8) + ', ' + F(3, 8) + ', ' + F(7, 8) + ', ' + F(3, 5)], answer: [0],
      hint: 'Compare the eighths first. Then compare ' + F(3, 5) + ' with ' + F(3, 8) + ' (same top) and with ' + F(7, 8) + ' (how far from 1?).',
      solution: ['Eighths: ' + F(1, 8) + ' &lt; ' + F(3, 8) + ' &lt; ' + F(7, 8), F(3, 5) + ' &gt; ' + F(3, 8) + ' (same top, fifths are bigger)', F(3, 5) + ' is ' + F(2, 5) + ' short of 1, but ' + F(7, 8) + ' is only ' + F(1, 8) + ' short, so ' + F(3, 5) + ' &lt; ' + F(7, 8), 'Order: <b>' + F(1, 8) + ', ' + F(3, 8) + ', ' + F(3, 5) + ', ' + F(7, 8) + '</b>'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Three same-sized bánh mì loaves. Vy eats ' + F(5, 6) + ' of the first, Hùng eats ' + F(7, 8) + ' of the second, and Thạch Sa Ri eats ' + F(4, 5) + ' of the third. Who eats the <b>most</b>?',
      options: ['Vy', 'Hùng', 'Thạch Sa Ri'], answer: [1],
      hint: 'Each one is exactly one piece short of a whole. Whose missing piece is the smallest?',
      solution: ['Missing pieces: ' + F(1, 6) + ', ' + F(1, 8) + ' and ' + F(1, 5) + '.', F(1, 8) + ' is the smallest missing piece, so <b>Hùng</b> eats the most.'] },
    { id: 'i', level: 3, type: 'compare', prompt: 'Compare. Think about how far each fraction is from 1.',
      pairs: [[F(14, 15), F(16, 17), '<'], [F(9, 10), F(99, 100), '<'], [F(5, 6), F(6, 7), '<']],
      hint: F(14, 15) + ' is ' + F(1, 15) + ' short of 1; ' + F(16, 17) + ' is ' + F(1, 17) + ' short. The smaller the gap, the bigger the fraction.',
      solution: ['Gaps: ' + F(1, 15) + ' &gt; ' + F(1, 17) + ', so ' + F(14, 15) + ' &lt; ' + F(16, 17), 'Gaps: ' + F(1, 10) + ' &gt; ' + F(1, 100) + ', so ' + F(9, 10) + ' &lt; ' + F(99, 100), 'Gaps: ' + F(1, 6) + ' &gt; ' + F(1, 7) + ', so ' + F(5, 6) + ' &lt; ' + F(6, 7)] },
  ],
  adult: '<b>Syllabus link:</b> GDPT 2018 <b>Grade 3</b> introduces unit fractions (' + F(1, 2) + ' to ' + F(1, 9) + '); fractions with other numerators and comparing fractions are <b>Grade 4</b>. So most of this topic is an early start, and denominators above 10 (questions d, i), comparing with the same numerator and the "gap to 1" idea (questions h and i) are Enrichment.<br><b>Common mistakes:</b> thinking ' + F(1, 8) + ' &gt; ' + F(1, 6) + ' because 8 &gt; 6; forgetting that the parts must be equal.<br><b>Tip:</b> fold paper strips into halves, quarters and eighths, and lay them side by side.',
};

// ---------- L1 · Binary ----------
const L1 = {
  id: 'p3L1',
  title: 'Counting with Only 0 and 1',
  intro: 'Computers, phones and even the metro signals in Hà Nội store everything using just two signals: <b>off (0)</b> and <b>on (1)</b>. Counting with only 0 and 1 is called <b>binary</b>. Instead of "full at ten", binary is <b>full at two</b>.',
  skills: ['On and off', 'Place values 1, 2, 4, 8, 16', 'Change to and from binary'],
  art: () => bulbs('10110', { label: 'Five light bulbs worth 16, 8, 4, 2 and 1: the 16, 4 and 2 bulbs are on, showing 22' }),
  img: { src: 'img/p3/l1-banner.webp', alt: 'At a science museum, a guide flips a switch on a row of light bulbs, some lit and some off, as pupils gather round.' },
  explore: {
    setup: 'At a science museum in Hà Nội, Minh sees a row of <b>4</b> light bulbs. A sign says: "Each bulb is worth a number: <b>8, 4, 2, 1</b>. Add the bulbs that are ON." Which number do the bulbs show?',
    art: () => bulbs('1101', { label: 'Four bulbs worth 8, 4, 2 and 1: the 8, 4 and 1 bulbs are on, the 2 bulb is off' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'The 8, 4 and 1 bulbs are on. 8 + 4 + 1 = <b>13</b>!' },
      { who: 'leo', mood: 'teach', text: 'Right! We write the bulbs as <b>1101</b> in binary: 1 for on, 0 for off. In our usual numbers, each place is worth 10 times the one before (1, 10, 100…). In binary, each place is worth <b>2 times</b> the one before (1, 2, 4, 8, 16…).' },
      { who: 'aisyah', mood: 'think', text: 'How do I turn 13 into binary without bulbs?' },
      { who: 'leo', mood: 'think', text: 'Keep dividing by 2 and write down the remainders: 13 ÷ 2 = 6 r <b>1</b>; 6 ÷ 2 = 3 r <b>0</b>; 3 ÷ 2 = 1 r <b>1</b>; 1 ÷ 2 = 0 r <b>1</b>. Read the remainders from the <b>bottom up</b>: 1101 ✓' },
      { who: 'chloe', mood: 'happy', text: 'Counting in binary: 0, 1, 10, 11, 100, 101, 110, 111, 1000… Every time a place reaches 2, it carries 1 to the next place!' },
    ],
  },
  keys: [
    { title: 'Only 0 and 1', text: 'Binary uses two digits: 0 (off) and 1 (on). Computers store every number, letter and picture this way.' },
    { title: 'Place values', text: 'From the right, the places are worth 1, 2, 4, 8, 16, 32, … Each is double the one before.' },
    { title: 'Binary → normal', text: 'Add up the place values where there is a 1. 1011 = 8 + 2 + 1 = 11.' },
    { title: 'Normal → binary', text: 'Keep dividing by 2. Read the remainders from the last one to the first. Or: take away the biggest place value that fits, again and again.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'These bulbs are worth 8, 4, 2 and 1. What number do they show?',
      art: bulbs('1010'),
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Add the values of the bulbs that are on.',
      solution: ['8 + 2 = <b>10</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Change each binary number into a normal number.',
      template: '111 = {0} &nbsp;&nbsp; 1001 = {1} &nbsp;&nbsp; 10000 = {2}', blanks: [{ answer: 7, label: '111' }, { answer: 9, label: '1001' }, { answer: 16, label: '10000' }],
      hint: 'Place values from the right: 1, 2, 4, 8, 16.',
      solution: ['111 = 4 + 2 + 1 = <b>7</b>', '1001 = 8 + 1 = <b>9</b>', '10000 = <b>16</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which binary number is the number <b>6</b>?',
      options: ['110', '101', '111', '1100'], answer: [0],
      hint: '6 = 4 + 2.',
      solution: ['6 = 4 + 2: the 4 and 2 places are on, the 1 place is off: <b>110</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Write <b>18</b> in binary.',
      template: '{0}', blanks: [{ answer: '10010', kind: 'text' }],
      hint: '18 ÷ 2 = 9 r 0, 9 ÷ 2 = 4 r 1, … Read the remainders from the bottom up.',
      solution: ['18 ÷ 2 = 9 r 0; 9 ÷ 2 = 4 r 1; 4 ÷ 2 = 2 r 0; 2 ÷ 2 = 1 r 0; 1 ÷ 2 = 0 r 1', 'Bottom up: <b>10010</b> (check: 16 + 2 = 18 ✓)'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Write <b>25</b> and <b>37</b> in binary.',
      template: '25 = {0} &nbsp;&nbsp; 37 = {1}', blanks: [{ answer: '11001', kind: 'text', label: '25 in binary' }, { answer: '100101', kind: 'text', label: '37 in binary' }],
      hint: '25 = 16 + 8 + 1. 37 = 32 + 4 + 1.',
      solution: ['25 = 16 + 8 + 1 → <b>11001</b>', '37 = 32 + 4 + 1 → <b>100101</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What is the <b>biggest</b> number you can show with <b>5</b> bulbs worth 16, 8, 4, 2 and 1?',
      template: '{0}', blanks: [{ answer: 31 }],
      hint: 'Turn every bulb on.',
      solution: ['16 + 8 + 4 + 2 + 1 = <b>31</b>', 'With 5 bulbs you can show every number from 0 to 31: that is 32 numbers.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Count on in binary: 101, 110, 111, ___',
      template: '{0}', blanks: [{ answer: '1000', kind: 'text' }],
      hint: '111 is 7. What is 8 in binary?',
      solution: ['111 = 7, so the next number is 8 = <b>1000</b>. Every place is full, so they all carry over, like 999 + 1 = 1000.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Add in binary: 1011 + 110. Give the answer in binary.',
      template: '{0}', blanks: [{ answer: '10001', kind: 'text' }],
      hint: 'Change both to normal numbers, add, then change back. Or add column by column: 1 + 1 = 10, so write 0 and carry 1.',
      solution: ['1011 = 11 and 110 = 6', '11 + 6 = 17 = 16 + 1', 'In binary: <b>10001</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Linh has 5 cards. Card A shows the numbers whose binary ends in 1; card B shows the numbers whose binary has a 1 in the "2" place; card C, the "4" place; card D, the "8" place; card E, the "16" place. Her friend thinks of a number and says it is on cards <b>A, C and E</b> only. What is the number?',
      template: '{0}', blanks: [{ answer: 21 }],
      hint: 'Card A is the 1 place, C is the 4 place and E is the 16 place.',
      solution: ['On A, C and E: the 1, 4 and 16 places are on.', '16 + 4 + 1 = <b>21</b>. (This is a famous binary mind-reading trick!)'] },
  ],
  adult: '<b>Syllabus link:</b> binary is not in the GDPT 2018 mathematics programme: Enrichment. It is a fun link to <b>Informatics</b> (Tin học, a subject from Grade 3 in Vietnam), where binary is met later at secondary school. It strengthens Grade 3 place value, doubling and division with remainders.<br><b>Where the idea comes from:</b> the German mathematician Gottfried Leibniz wrote about binary in 1703, and every digital computer uses it today.<br><b>Common mistakes:</b> reading the remainders from top to bottom instead of bottom to top; using place values 1, 2, 3, 4 instead of 1, 2, 4, 8.<br><b>Tip:</b> count on your fingers in binary: each finger up or down is a 1 or 0. Ten fingers can count to 1023!',
};

export default { p3t01: t01, p3t02: t02, p3L1: L1 };
