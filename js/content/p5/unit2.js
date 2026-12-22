// P5 Unit 2 · Calculation Power — original content, Vietnamese context.
import * as A from '../../art.js';
import { frac } from '../../format.js';
const { svg, kid, leo } = A;
const INK = A.ink;
const T = (x, y, s, txt, { size = 16, fill = INK, anchor = 'middle', font = 'Signika, sans-serif', weight = 800 } = {}) =>
  `<text x="${x}" y="${y}" text-anchor="${anchor}" font-family="${font}" font-weight="${weight}" font-size="${size}" fill="${fill}">${txt}</text>`;

/* ---------- shared drawing helpers for this unit ---------- */
// a little potted plant
const pot = (x, y, c = '#3dbb6b') => `<g transform="translate(${x} ${y})"><path d="M-9 0 h18 l-3 14 h-12z" fill="#e0794a" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><path d="M0 0 q-12 -6 -10 -16 q8 2 10 12 q2 -12 10 -14 q2 10 -10 18z" fill="${c}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
// a chair seen from the front
const chair = (x, y, c = '#4aa8ff') => `<g transform="translate(${x} ${y})"><rect x="-8" y="-14" width="16" height="12" rx="3" fill="${c}" stroke="${INK}" stroke-width="2"/><rect x="-9" y="-2" width="18" height="5" rx="2" fill="${c}" stroke="${INK}" stroke-width="2"/><path d="M-7 3 v8 M7 3 v8" stroke="${INK}" stroke-width="2"/></g>`;

// factor-pair "rainbow": numbers in a row with arcs joining each pair that multiplies to n
function factorRainbow(n, { w = 340 } = {}) {
  const fs = []; for (let d = 1; d <= n; d++) if (n % d === 0) fs.push(d);
  const gap = (w - 40) / (fs.length - 1), x = i => 20 + i * gap, base = 120;
  const cols = ['#ff6b5b', '#f2a516', '#3dbb6b', '#4aa8ff', '#7b61ff', '#0f9d94'];
  let arcs = '';
  for (let i = 0; i < Math.floor(fs.length / 2); i++) {
    const j = fs.length - 1 - i, r = (x(j) - x(i)) / 2;
    arcs += `<path d="M${x(i)} ${base - 14} A${r} ${(r * .62 + 4).toFixed(1)} 0 0 1 ${x(j)} ${base - 14}" fill="none" stroke="${cols[i % 6]}" stroke-width="4" stroke-linecap="round"/>`;
  }
  const mid = fs.length % 2 ? `<circle cx="${x((fs.length - 1) / 2)}" cy="${base - 6}" r="17" fill="none" stroke="${cols[Math.floor(fs.length / 2) % 6]}" stroke-width="4" stroke-dasharray="5 4"/>` : '';
  const nums = fs.map((f, i) => T(x(i), base, 0, f, { size: 18 })).join('');
  return svg(`0 0 ${w} 150`, arcs + mid + nums + T(w / 2, 145, 0, `Factors of ${n} joined in pairs that multiply to ${n}`, { size: 13, fill: '#56627a', weight: 700 }), `Factor pairs of ${n}`, `style="max-width:${w + 40}px"`);
}

/* ===================== Topic 2: Factors and Multiples ===================== */
const t02 = {
  id: 'p5t02',
  title: 'Factors and Multiples',
  intro: 'When things can be arranged in equal rows with nothing left over, factors are at work. Learn to find <b>every</b> factor of a number, quickly and without missing any.',
  skills: ['Factors', 'Multiples', 'Factor pairs'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#dff3ff"/>
    ${A.cloud(250, 18, .6)}${A.hdb(14, 30, 70, 130, '#ffe3b3', 6)}
    <path d="M0 150 h360 v50 a20 20 0 0 1 -20 20 h-320 a20 20 0 0 1 -20 -20z" fill="#bfe8c9"/>
    <rect x="132" y="66" width="214" height="146" rx="14" fill="#fff8ea" stroke="${INK}" stroke-width="2.5"/>
    ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => pot(166 + c * 48, 98 + r * 40, ['#3dbb6b', '#2fa35b', '#58c97c'][r])).join('')).join('')}
    <rect x="150" y="16" width="190" height="36" rx="18" fill="#0f9d94"/>
    ${T(245, 40, 0, '3 rows of 4 = 12', { size: 18, fill: '#fff', font: 'Signika, sans-serif' })}
    ${kid('arjun', { x: 70, y: 96, s: .8, pose: 'wave' })}`, 'Y Đăm beside 12 potted plants arranged in 3 rows of 4 at a rooftop garden'),
  explore: {
    setup: 'It\'s the school\'s concert for Vietnamese Teachers\' Day (20 November)! Ms Hạnh needs <b>36 chairs</b> in the school hall for the parents watching the dances. She wants <b>equal rows</b>, with no chair left over.',
    img: { src: 'img/p5/t02-explore.webp', alt: 'Ms Hạnh in an áo dài and her pupils set out chairs in rows in the school hall for the Teachers\' Day concert' },
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff6e4"/>
      ${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4, 5, 6, 7, 8].map(c => chair(60 + c * 30, 40 + r * 34, ['#ff6b5b', '#4aa8ff', '#ffc94a', '#3dbb6b'][r])).join('')).join('')}
      ${kid('chloe', { x: 90, y: 190, s: .7, pose: 'think', mood: 'think' })}${leo({ x: 240, y: 196, s: .66, pose: 'point' })}`, 'Mỷ and Nghé with 36 chairs in 4 rows of 9'),
    steps: [
      { who: 'chloe', mood: 'think', text: 'Can we do rows of 4? 36 ÷ 4 = 9 exactly, so yes: <b>4 rows of 9</b>.' },
      { who: 'leo', text: 'Because 36 ÷ 4 = 9 with <b>no remainder</b>, we say <b>4 is a factor of 36</b> and <b>9 is a factor of 36</b>. Turned around, <b>36 is a multiple of 4</b> and of 9. Always say "factor <b>of</b>" or "multiple <b>of</b>": a number is never just "a factor" by itself.' },
      { who: 'arjun', text: 'Rows of 5? 36 ÷ 5 = 7 remainder 1. One chair left over, so 5 is <b>not</b> a factor of 36.' },
      { who: 'leo', mood: 'think', text: 'To find <b>all</b> the ways, divide by 1, 2, 3, … in order and write each answer as a <b>factor pair</b>:',
        art: () => `<table class="tbl"><thead><tr><th>Try</th><th>Result</th><th>Factor pair</th></tr></thead><tbody>
          <tr><td>36 ÷ 1</td><td>36</td><td>1 × 36</td></tr><tr><td>36 ÷ 2</td><td>18</td><td>2 × 18</td></tr><tr><td>36 ÷ 3</td><td>12</td><td>3 × 12</td></tr>
          <tr><td>36 ÷ 4</td><td>9</td><td>4 × 9</td></tr><tr><td>36 ÷ 5</td><td>7 r 1</td><td>✗</td></tr><tr><td>36 ÷ 6</td><td>6</td><td class="hl">6 × 6 (the pair meets!)</td></tr></tbody></table>` },
      { who: 'weiming', text: 'At 6 × 6 the two sides <b>meet</b>. If I carried on, 36 ÷ 9 = 4 just repeats the pair 4 × 9. So I can stop. 36 has <b>9 factors</b>:', art: () => factorRainbow(36) },
      { who: 'aisyah', text: 'Multiples are different: the multiples of 4 are 4, 8, 12, 16, … and they <b>never end</b>. A number\'s smallest multiple is the number itself, and so is its biggest factor!' },
    ],
  },
  keys: [
    { title: 'Factor and multiple', text: 'If a ÷ b is a whole number with no remainder, then b is a <b>factor of</b> a, and a is a <b>multiple of</b> b. Example: 36 ÷ 4 = 9, so 4 is a factor of 36 and 36 is a multiple of 4.' },
    { title: 'Find factors in pairs', text: 'Divide by 1, 2, 3, … and write factor pairs. <b>Stop when the pairs meet</b> or start to repeat. Then you know you have them all.' },
    { title: 'Smallest and biggest', text: '1 is a factor of every whole number. A number\'s biggest factor is itself. Its smallest multiple is itself, and its multiples go on forever.' },
    { title: 'Bigger ≠ more factors', text: 'The number of factors does not depend on size: 20 has 6 factors, but 23 has only 2. A number has an <b>odd</b> number of factors only when a pair meets, like 6 × 6.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'We know that 6 × 8 = 48. Which statements are <b>correct</b>?',
      options: ['48 is a multiple of 6 and of 8', '8 is a multiple of 48', '6 and 8 are factors of 48', '48 is a factor of 6'], answer: [0, 2],
      hint: 'In a multiplication, the two numbers being multiplied are factors of the answer, and the answer is a multiple of each of them.',
      solution: ['48 ÷ 6 = 8 and 48 ÷ 8 = 6 with no remainder, so 48 is a multiple of 6 and of 8 ✓, and 6 and 8 are factors of 48 ✓.', '8 is a <b>factor</b> of 48, not a multiple of it ✗. 48 is a <b>multiple</b> of 6, not a factor of it ✗.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Grandma Tư has <b>40 spring rolls</b> (nem rán) to arrange in a rectangle on a tray. Complete the factor pairs of 40.',
      template: '40 = 1 × 40 = 2 × {0} = {1} × 10 = 5 × {2}<br>So 40 has {3} factors.',
      blanks: [{ answer: 20, size: 'sm' }, { answer: 4, size: 'sm' }, { answer: 8, size: 'sm' }, { answer: 8, size: 'sm', label: 'number of factors' }],
      hint: 'Divide 40 by 2, then find what times 10 makes 40, then divide 40 by 5. Count every number in the pairs.',
      solution: ['40 ÷ 2 = 20, 40 ÷ 10 = 4, 40 ÷ 5 = 8.', '40 ÷ 6 and 40 ÷ 7 leave remainders, and after 5 × 8 the next pair would be 8 × 5 (a repeat), so we can stop.', 'The factors are 1, 2, 4, 5, 8, 10, 20, 40: <b>8 factors</b>.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which statements are <b>always true</b>?',
      options: ['The smallest multiple of a number is the number itself.', 'Every factor of a number is smaller than the number.', '1 is a factor of every whole number.', 'A bigger number always has more factors than a smaller number.'], answer: [0, 2],
      hint: 'Is a number a factor of itself? Compare how many factors 20 and 23 have.',
      solution: ['The multiples of 7 are 7, 14, 21, …, so the smallest is 7 itself ✓.', 'Every number is a factor of itself (7 ÷ 7 = 1), so a factor is not always smaller ✗.', 'Any whole number ÷ 1 has no remainder ✓.', '20 has 6 factors (1, 2, 4, 5, 10, 20), but 23 has only 2 (1, 23) ✗.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'For the opening dance of the Phù Đổng sports festival, the Grade 5 pupils can stand in rows of <b>6</b> or in rows of <b>8</b> with nobody left over. There are more than 30 but fewer than 60 dancers. How many dancers are there?',
      template: '{0} dancers', blanks: [{ answer: 48 }],
      hint: 'The number must be a multiple of 6 <b>and</b> a multiple of 8. List the multiples of 8 between 30 and 60 and test each one.',
      solution: ['Multiples of 8 between 30 and 60: 32, 40, 48, 56.', 'Which of these is also a multiple of 6? 32 ÷ 6, 40 ÷ 6 and 56 ÷ 6 leave remainders, but 48 ÷ 6 = 8.', 'There are <b>48</b> dancers.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Nghé holds up two riddle cards. Find each number.<br>Card A: "I am a factor of 45 and a multiple of 3. I am between 10 and 40."<br>Card B: "I am a factor of 48 and a multiple of 6. I am between 20 and 40."',
      template: 'A = {0} &nbsp; B = {1}', blanks: [{ answer: 15, label: 'card A' }, { answer: 24, label: 'card B' }],
      hint: 'List the factors of 45 first, then keep only the multiples of 3, then check the range. Do the same for 48.',
      solution: ['Factors of 45: 1, 3, 5, 9, 15, 45. Multiples of 3 among them: 3, 9, 15, 45. Between 10 and 40: <b>15</b>.', 'Factors of 48: 1, 2, 3, 4, 6, 8, 12, 16, 24, 48. Multiples of 6 among them: 6, 12, 24, 48. Between 20 and 40: <b>24</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'N = 2 × 5 × 7. How many factors does N have? What is the biggest factor of N that is <b>smaller</b> than N?',
      template: 'Number of factors = {0} &nbsp; Biggest factor smaller than N = {1}', blanks: [{ answer: 8, label: 'number of factors' }, { answer: 35, label: 'biggest factor smaller than N' }],
      hint: '2, 5 and 7 are factors, but so are products of them, like 2 × 5. Don\'t forget 1 and N itself. N = 70.',
      solution: ['N = 2 × 5 × 7 = 70.', 'Factors: 1; 2, 5, 7; 2 × 5 = 10, 2 × 7 = 14, 5 × 7 = 35; 2 × 5 × 7 = 70.', 'That is <b>8</b> factors. The biggest one smaller than 70 is <b>35</b> (70 ÷ 2).'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Mrs Lan packs <b>60 bánh ít</b> (sticky rice cakes) into boxes for a clean-up day in her alley (hẻm). Every box must have the same number of cakes, with none left over. She wants <b>more than 1 box</b> and <b>more than 1 cake in each box</b>. How many different ways can she pack them?',
      template: '{0} ways', blanks: [{ answer: 10 }],
      hint: 'The number of cakes in a box must be a factor of 60. List all the factors of 60, then cross out the ones that break the rules.',
      solution: ['Factor pairs of 60: 1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10. So 60 has 12 factors.', '1 cake per box (60 boxes) and 60 cakes in 1 box are not allowed.', '12 − 2 = <b>10</b> ways (2, 3, 4, 5, 6, 10, 12, 15, 20 or 30 cakes per box).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'How many whole numbers from 1 to 50 have an <b>odd</b> number of factors?',
      template: '{0} numbers', blanks: [{ answer: 7 }],
      hint: 'Factors come in pairs. When can a number have one factor without a partner? Think about 6 × 6 = 36.',
      solution: ['Factors pair up, so the count is odd only when one pair is a number times <b>itself</b> (a square number).', 'Square numbers from 1 to 50: 1, 4, 9, 16, 25, 36, 49.', 'So <b>7</b> numbers have an odd number of factors. (Check: 16 has 1, 2, 4, 8, 16, which is 5 factors.)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Minh gives a clue about his apartment block number: "It is a 2-digit <b>odd</b> number greater than 30, and it has <b>exactly 3 factors</b>." What is his block number?',
      template: 'Block {0}', blanks: [{ answer: 49 }],
      hint: 'A number with exactly 3 factors must be a square number (why?). Which square numbers have only 3 factors?',
      solution: ['Exactly 3 factors is an odd number of factors, so the number must be a square.', 'A square like 36 has many factors, but the square of a <b>prime</b> has only three: 25 has 1, 5, 25 and 49 has 1, 7, 49.', 'Odd 2-digit squares of primes: 25 and 49. Greater than 30: Block <b>49</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> builds on the multiplication and division facts of Grades 2 to 4. Factors and multiples (ước và bội) are taught in <b>Grade 6</b> (lower secondary), so for Grade 5 this topic is <b>Beyond primary / Enrichment</b>, a gentle head start. Questions f, h and i (counting factors from a product, and square numbers having an odd number of factors) are <b>enrichment</b>.<br><b>Common mistakes:</b> saying "4 is a factor" without saying of what; missing a factor because the search was not done in order; forgetting 1 and the number itself; thinking bigger numbers have more factors.<br><b>Tip:</b> the "stop when the pairs meet" rule means you only need to test divisors up to about the square root of the number. For 36, test up to 6.',
};


// "Ladder" (short division) for HCF and LCM: rows = [[divisor, a, b], ...], last = [a, b]
function ladder(rows, last, { hl = true } = {}) {
  const h = 34, W = 210, H = rows.length * h + 56;
  let g = '';
  rows.forEach(([d, a, b], i) => {
    const y = 10 + i * h;
    g += T(36, y + 24, 0, d, { size: 20, fill: hl ? '#d6453a' : INK });
    g += `<path d="M50 ${y + 2} v${h - 2} h140" fill="none" stroke="${INK}" stroke-width="2.5"/>`;
    g += T(95, y + 24, 0, a, { size: 20 }) + T(155, y + 24, 0, b, { size: 20 });
  });
  const y = 10 + rows.length * h;
  g += `<rect x="70" y="${y + 2}" width="110" height="30" rx="8" fill="#fff4d1" stroke="#f2a516" stroke-width="2"/>`;
  g += T(95, y + 24, 0, last[0], { size: 20, fill: '#0b7a73' }) + T(155, y + 24, 0, last[1], { size: 20, fill: '#0b7a73' });
  return svg(`0 0 ${W} ${H}`, g, 'Ladder (short division) method', 'style="max-width:240px"');
}
// a w × h rectangle (in cm) cut into s × s squares, drawn to scale
function squareGrid(w, h, s, k = 5) {
  const W = w * k, H = h * k;
  let g = `<rect x="10" y="10" width="${W}" height="${H}" fill="#ffe3b3" stroke="${INK}" stroke-width="3"/>`;
  for (let x = s; x < w; x += s) g += `<path d="M${10 + x * k} 10 v${H}" stroke="#e0794a" stroke-width="1.6"/>`;
  for (let y = s; y < h; y += s) g += `<path d="M10 ${10 + y * k} h${W}" stroke="#e0794a" stroke-width="1.6"/>`;
  g += `<rect x="10" y="10" width="${s * k}" height="${s * k}" fill="#ff6b5b" opacity=".55"/>`;
  g += T(10 + W / 2, H + 34, 0, `${w} cm`, { size: 15 }) + T(W + 18, 14 + H / 2, 0, `${h} cm`, { size: 15, anchor: 'start' });
  return svg(`0 0 ${W + 76} ${H + 44}`, g, `${w} cm by ${h} cm cut into ${s} cm squares`, `style="max-width:${W + 80}px"`);
}

/* ===================== Topic 3: Common Factors and Common Multiples ===================== */
const t03 = {
  id: 'p5t03',
  title: 'Common Factors and Common Multiples',
  intro: 'Cutting things into the <b>biggest</b> equal pieces? Waiting for two buses to leave <b>together</b> again? Meet the HCF and the LCM, and a quick "ladder" that finds both at once.',
  skills: ['HCF', 'LCM', 'Ladder method'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#e6f3ff"/>
    <rect x="18" y="150" width="324" height="48" rx="10" fill="#c9cfdc" stroke="${INK}" stroke-width="2.5"/>
    <rect x="16" y="16" width="328" height="44" rx="10" fill="#2b211b"/>
    ${T(180, 35, 0, 'Bus 10 · every 12 min', { size: 13, fill: '#ffc94a' })}${T(180, 53, 0, 'Bus 63 · every 15 min', { size: 13, fill: '#c9b8ff' })}
    <g transform="translate(40 78)"><rect width="128" height="62" rx="12" fill="#3dbb6b" stroke="${INK}" stroke-width="2.5"/><rect x="10" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="42" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="74" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="104" y="10" width="18" height="34" rx="4" fill="#cfefff"/><circle cx="28" cy="64" r="10" fill="${INK}"/><circle cx="100" cy="64" r="10" fill="${INK}"/>${T(56, 52, 0, '10', { size: 16, fill: '#fff' })}</g>
    <g transform="translate(196 78)"><rect width="128" height="62" rx="12" fill="#7b61ff" stroke="${INK}" stroke-width="2.5"/><rect x="10" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="42" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="74" y="10" width="26" height="20" rx="4" fill="#cfefff"/><rect x="104" y="10" width="18" height="34" rx="4" fill="#cfefff"/><circle cx="28" cy="64" r="10" fill="${INK}"/><circle cx="100" cy="64" r="10" fill="${INK}"/>${T(56, 52, 0, '63', { size: 16, fill: '#fff' })}</g>
    ${T(180, 188, 0, 'Together again in … minutes?', { size: 16, font: 'Signika, sans-serif' })}`, 'Two buses at a bus terminal with different departure intervals'),
  explore: {
    setup: 'At a brocade (thổ cẩm) class in the village cultural house in Hà Giang, Auntie Triệu Thị Xuân has a piece of cloth <b>42 cm</b> long and <b>30 cm</b> wide. She wants to cut it into <b>squares that are as big as possible</b>, all the same size, with no cloth wasted.',
    img: { src: 'img/p5/t03-explore.webp', alt: 'Auntie Xuân holds up a piece of hand-woven brocade for Minh, Mai, Y Đăm and Mỷ at the village cultural house in Hà Giang' },
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff0f5"/>
      <g transform="translate(44 44)">${(() => { let g = ''; const k = 6; g += `<rect width="${42 * k}" height="${30 * k}" fill="#ffc94a" stroke="${INK}" stroke-width="3"/>`; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2 === 0) g += `<rect x="${i * 36}" y="${j * 36}" width="36" height="36" fill="#ff8a7a" opacity=".55"/>`; for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) g += `<circle cx="${i * 36 + 18}" cy="${j * 36 + 18}" r="7" fill="none" stroke="#7b61ff" stroke-width="2"/>`; return g; })()}</g>
      ${T(170, 32, 0, '42 cm × 30 cm brocade cloth', { size: 16, font: 'Signika, sans-serif' })}
      ${kid('aisyah', { x: 110, y: 238, s: .44, pose: 'wave' })}${kid('weiming', { x: 230, y: 238, s: .44, pose: 'think', mood: 'think' })}`, 'A 42 cm by 30 cm piece of brocade cloth with a pattern of squares'),
    steps: [
      { who: 'aisyah', mood: 'think', text: 'The side of each square must fit <b>exactly</b> into 42 cm <b>and</b> into 30 cm. So it must be a factor of both numbers: a <b>common factor</b>.' },
      { who: 'weiming', text: 'Factors of 42: <b>1, 2, 3, 6</b>, 7, 14, 21, 42.<br>Factors of 30: <b>1, 2, 3</b>, 5, <b>6</b>, 10, 15, 30.<br>The common factors are 1, 2, 3 and 6. The biggest is <b>6</b>.' },
      { who: 'leo', text: 'The biggest common factor is called the <b>highest common factor</b>, or <b>HCF</b>. So the squares are 6 cm by 6 cm: 42 ÷ 6 = 7 across and 30 ÷ 6 = 5 down, which makes <b>35 squares</b>.', art: () => squareGrid(42, 30, 6) },
      { who: 'arjun', mood: 'think', text: 'Now turn it round: lay many 42 cm × 30 cm cloths side by side, all the same way, to make the <b>smallest possible square</b>. Its side must be a multiple of 42 <b>and</b> of 30. Multiples of 42: 42, 84, 126, 168, <b>210</b>… and 210 ÷ 30 = 7. So the side is <b>210 cm</b>!' },
      { who: 'leo', text: 'That is the <b>lowest common multiple</b>, or <b>LCM</b>. Here\'s a quick way to find both at once, the <b>ladder</b>: keep dividing both numbers by a prime that goes into both, until nothing more goes into both.<br>• HCF = multiply the numbers down the <b>left side</b>: 2 × 3 = <b>6</b><br>• LCM = left side × the numbers at the <b>bottom</b>: 2 × 3 × 7 × 5 = <b>210</b>', art: () => ladder([[2, 42, 30], [3, 21, 15]], [7, 5]) },
      { who: 'chloe', text: 'Cool check: HCF × LCM = 6 × 210 = 1260, and 42 × 30 = 1260 too! For two numbers, this always works.' },
    ],
  },
  keys: [
    { title: 'HCF', text: 'The <b>highest common factor</b> is the biggest number that divides exactly into both numbers. Use it for "cut into the <b>biggest</b> equal pieces" or "share into the <b>most</b> equal groups".' },
    { title: 'LCM', text: 'The <b>lowest common multiple</b> is the smallest number that both numbers divide into. Use it for "when will they happen <b>together again</b>?" or "the <b>smallest</b> number that fits both".' },
    { title: 'The ladder', text: 'Divide both numbers by a common prime, again and again. HCF = product of the left side. LCM = left side × bottom row. For two numbers, HCF × LCM = the two numbers multiplied.' },
    { title: 'Leftovers and shortfalls', text: 'Fix the numbers first! "2 left over" → subtract 2. "3 short" → add 3. "1 short in every group" → the number + 1 is a common multiple.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the HCF and the LCM of 12 and 18.',
      template: 'HCF = {0} &nbsp; LCM = {1}', blanks: [{ answer: 6, label: 'HCF' }, { answer: 36, label: 'LCM' }],
      hint: 'Use the ladder: 12 and 18 can both be divided by 2, then by 3.',
      solution: ['2 | 12, 18 → 6, 9', '3 | 6, 9 → 2, 3 (nothing else goes into both)', 'HCF = 2 × 3 = <b>6</b>. LCM = 2 × 3 × 2 × 3 = <b>36</b>.', 'Check: 6 × 36 = 216 = 12 × 18 ✓'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'For Vietnamese Teachers\' Day, Ngọc, the class monitor, cuts two ribbons, <b>45 cm</b> and <b>75 cm</b> long, into pieces that are all the same length and <b>as long as possible</b>, with nothing wasted. How long is each piece, and how many pieces are there altogether?',
      template: 'Each piece is {0} cm long. There are {1} pieces.', blanks: [{ answer: 15, label: 'length of a piece' }, { answer: 8, label: 'number of pieces' }],
      hint: '"As long as possible" and "nothing wasted" means the HCF of 45 and 75.',
      solution: ['Factors of 45: 1, 3, 5, 9, 15, 45. Factors of 75: 1, 3, 5, 15, 25, 75.', 'HCF = <b>15</b>, so each piece is 15 cm long.', '45 ÷ 15 = 3 and 75 ÷ 15 = 5, so there are 3 + 5 = <b>8</b> pieces.'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which of these problems are solved by finding the <b>LCM</b>?',
      options: ['Two lights blink every 4 s and every 6 s. When do they next blink together?', 'Share 24 apples and 36 oranges equally among as many baskets as possible.', 'Find the smallest number of sweets that can be packed in 5s or in 8s with none left over.', 'Cut a 20 cm by 28 cm card into the biggest squares possible.'], answer: [0, 2],
      hint: '"Together again" and "smallest number that fits both" point to the LCM. "Biggest pieces" and "as many groups as possible" point to the HCF.',
      solution: ['A: blinking together again happens at common multiples of 4 and 6, so this is the LCM (12 s) ✓.', 'B: as many baskets as possible is the HCF of 24 and 36 (12 baskets) ✗.', 'C: the smallest number that 5 and 8 both divide into is the LCM (40) ✓.', 'D: the biggest square is the HCF of 20 and 28 (4 cm) ✗.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'At a bus station in Hà Nội, bus 10 leaves every <b>12 minutes</b> and bus 63 leaves every <b>15 minutes</b>. Both buses leave together at <b>06:30</b>. When do they next leave together?',
      template: 'At {0}:{1}', blanks: [{ answer: 7, size: 'sm', label: 'hour' }, { answer: 30, size: 'sm', label: 'minutes' }],
      hint: 'Find the LCM of 12 and 15. That many minutes after 06:30, both buses leave together.',
      solution: ['Multiples of 15: 15, 30, 45, <b>60</b>. 60 ÷ 12 = 5, so the LCM of 12 and 15 is 60.', 'They leave together every 60 minutes.', '60 minutes after 06:30 is <b>07:30</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'For Children\'s Day (1 June), Mrs Thảo shares <b>62 erasers</b> and <b>45 pencils</b> equally among the pupils of the art club. Afterwards <b>2 erasers are left over</b>, but she needs <b>3 more pencils</b> to give everyone the same number. What is the greatest possible number of pupils?',
      template: '{0} pupils', blanks: [{ answer: 12 }],
      hint: 'First fix the numbers so that they share exactly: remove the 2 leftover erasers, and add the 3 missing pencils. Then find the HCF.',
      solution: ['Erasers shared exactly: 62 − 2 = 60. Pencils shared exactly: 45 + 3 = 48.', 'The number of pupils is a common factor of 60 and 48. HCF of 60 and 48 = <b>12</b>.', 'Check: 12 pupils get 5 erasers each (60) with 2 left ✓, and 4 pencils each would need 48, which is 3 more than 45 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'For Tết, Grandma Tư packs mandarin oranges. Packed in bags of 3, there are 2 left over. In bags of 4, there are 3 left over. In bags of 5, there are 4 left over. What is the <b>smallest</b> number of oranges she could have?',
      template: '{0} oranges', blanks: [{ answer: 59 }],
      hint: 'Each time, the leftover is exactly <b>1 less</b> than a full bag. What happens if you add 1 more orange?',
      solution: ['With 1 more orange, every way of packing would come out exactly. So the number of oranges + 1 is a common multiple of 3, 4 and 5.', 'LCM of 3, 4 and 5 = 60.', 'Smallest number of oranges = 60 − 1 = <b>59</b>. (Check: 59 = 3 × 19 + 2 = 4 × 14 + 3 = 5 × 11 + 4 ✓)'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'For the Ok Om Bok festival, Danh Út\'s mother baked coconut cookies. Whether she packs them in bags of 4, 6 or 9, there is always <b>1</b> left over. She baked between 50 and 100 cookies. How many did she bake?',
      template: '{0} cookies', blanks: [{ answer: 73 }],
      hint: 'Take away the 1 leftover cookie. The rest is a common multiple of 4, 6 and 9.',
      solution: ['Cookies − 1 is a common multiple of 4, 6 and 9.', 'LCM of 4, 6 and 9 = 36. Common multiples: 36, 72, 108, …', 'Cookies = 37, 73, 109, … Between 50 and 100: <b>73</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Two numbers have an HCF of <b>8</b> and an LCM of <b>168</b>. Their sum is <b>80</b>. Find the two numbers.',
      template: 'Smaller = {0} &nbsp; Larger = {1}', blanks: [{ answer: 24, label: 'smaller number' }, { answer: 56, label: 'larger number' }],
      hint: 'Both numbers are multiples of 8: write them as 8 × a and 8 × b, where a and b have no common factor except 1. What must a × b be?',
      solution: ['Write the numbers as 8a and 8b, where a and b share no common factor (otherwise the HCF would be bigger than 8).', 'LCM = 8 × a × b = 168, so a × b = 21.', 'Sum: 8a + 8b = 80, so a + b = 10.', 'a × b = 21 and a + b = 10 gives a = 3, b = 7.', 'The numbers are 8 × 3 = <b>24</b> and 8 × 7 = <b>56</b>. (Check: HCF 8, LCM 168, sum 80 ✓)'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In a light show at the Dragon Bridge in Đà Nẵng, three lights flash every <b>6 s</b>, <b>8 s</b> and <b>10 s</b>. All three flash together at exactly <b>20:00</b>. How many times do all three flash together from 20:00 to 20:10, counting both 20:00 and 20:10?',
      template: '{0} times', blanks: [{ answer: 6 }],
      hint: 'Find the LCM of 6, 8 and 10 in seconds. How many seconds are there in 10 minutes?',
      solution: ['LCM of 6, 8 and 10: 2 | 6, 8, 10 → 3, 4, 5, which share no more factors, so LCM = 2 × 3 × 4 × 5 = 120 s.', 'They flash together every 120 s (2 minutes): at 20:00, 20:02, 20:04, 20:06, 20:08 and 20:10.', 'That is <b>6</b> times.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> common factors and common multiples, the HCF (ƯCLN) and the LCM (BCNN), are taught in <b>Grade 6</b> (lower secondary), so this topic is <b>Beyond primary / Enrichment</b> for Grade 5. Three numbers at once and the HCF × LCM fact are enrichment. Grade 6 textbooks find the HCF and LCM by prime factorisation; the ladder (short division) is a quick shortcut that gives the same result.<br><b>Common mistakes:</b> mixing up the two ("biggest pieces" needs the HCF even though the word "biggest" sounds like a multiple); forgetting to adjust for leftovers or shortfalls before finding the HCF/LCM; stopping the ladder too early.<br><b>Tip:</b> ask "Is my answer bigger or smaller than the numbers I started with?" The HCF is never bigger than the smaller number; the LCM is never smaller than the bigger number.',
};

const isPrime = n => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
// Sieve grid 1..n (10 per row): primes circled, others greyed, 1 marked separately
function sieve(n = 50) {
  const c = 34, cols = 10, rows = Math.ceil(n / cols);
  let g = '';
  for (let k = 1; k <= n; k++) {
    const x = 6 + ((k - 1) % cols) * c, y = 6 + Math.floor((k - 1) / cols) * c, p = isPrime(k);
    g += `<rect x="${x}" y="${y}" width="${c - 4}" height="${c - 4}" rx="7" fill="${p ? '#ffc94a' : k === 1 ? '#e0f0ff' : '#f1f3f7'}" stroke="${p ? INK : '#c9d0dc'}" stroke-width="${p ? 2.2 : 1.4}"/>`;
    g += T(x + (c - 4) / 2, y + 21, 0, k, { size: 14, fill: p ? INK : '#9aa3b5' });
    if (!p && k > 1) g += `<path d="M${x + 6} ${y + c - 10} L${x + c - 10} ${y + 6}" stroke="#ff6b5b" stroke-width="2" opacity=".7"/>`;
  }
  return svg(`0 0 ${cols * c + 8} ${rows * c + 8}`, g, `Sieve of numbers 1 to ${n} with the primes highlighted`, 'style="max-width:380px"');
}
// cakes arranged as an a × b rectangle
function kuehArray(a, b, label, col = '#3dbb6b') {
  const r = 9, gap = 22;
  let g = '';
  for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) g += `<circle cx="${16 + j * gap}" cy="${16 + i * gap}" r="${r}" fill="${col}" stroke="${INK}" stroke-width="2"/>`;
  return `<g>${g}${T(16 + (b - 1) * gap / 2, 16 + a * gap + 8, 0, label, { size: 14 })}</g>`;
}

/* ===================== Topic 4: Prime and Composite Numbers ===================== */
const t04 = {
  id: 'p5t04',
  title: 'Prime and Composite Numbers',
  intro: 'Some numbers can be arranged into neat rectangles in many ways. Others refuse to be anything but one long line! Meet the <b>primes</b>, the building blocks of every whole number.',
  skills: ['Primes', 'Composites', 'Odd and even'],
  img: { src: 'img/p5/t04-banner.webp', alt: 'Pupils racing to the finish line at the school Phù Đổng sports festival while classmates cheer' },
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#fff6e4"/>
    <g transform="translate(22 30)">${kuehArray(3, 4, '12 = 3 × 4 ✓ rectangle', '#ff8fb1')}</g>
    <g transform="translate(22 140)">${kuehArray(1, 7, '7: only 1 row!', '#3dbb6b')}</g>
    ${leo({ x: 286, y: 92, s: .72, pose: 'point', mood: 'happy' })}`, 'Twelve cakes in a 3 by 4 rectangle and seven cakes that only fit in one row'),
  explore: {
    img: { src: 'img/p5/t04-explore.webp', alt: 'Mỷ and her grandmother at their night-market cake stall in Hà Giang, with trays of bánh da lợn and other cakes cut into neat rectangles' },
    setup: 'Mỷ is helping at her grandma\'s cake stall at the night market in Hà Giang. Grandma likes every tray to be a <b>rectangle with at least 2 rows</b>, and every row the same length.',
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eef8ff"/>
      <rect x="20" y="22" width="300" height="118" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <g transform="translate(34 34)">${kuehArray(2, 6, '2 × 6', '#ff8fb1')}</g><g transform="translate(200 34)">${kuehArray(3, 4, '3 × 4', '#ffc94a')}</g>
      ${T(170, 160, 0, '12 cakes: many rectangles', { size: 15 })}
      <rect x="20" y="176" width="300" height="56" rx="12" fill="#fff" stroke="${INK}" stroke-width="2.5"/>
      <g transform="translate(26 186)">${kuehArray(1, 13, '', '#3dbb6b')}</g>
      ${T(170, 258, 0, '13 cakes: only one long row!', { size: 15, fill: '#d6453a' })}
      ${kid('chloe', { x: 300, y: 254, s: .3, pose: 'think', mood: 'think' })}`, '12 cakes arranged as 2 by 6 and 3 by 4, and 13 cakes in a single row'),
    steps: [
      { who: 'chloe', text: '12 cakes are easy: 2 rows of 6, or 3 rows of 4. But 13 cakes? 13 ÷ 2, 13 ÷ 3, 13 ÷ 4 … nothing works. They only fit in <b>one long row</b>!' },
      { who: 'leo', text: 'That\'s because 13 has <b>exactly two factors</b>: 1 and 13. A number like that is a <b>prime number</b>. A number with <b>more</b> than two factors, like 12, is a <b>composite number</b>.' },
      { who: 'arjun', mood: 'think', text: 'What about 1? Its only factor is 1, just <b>one</b> factor. So 1 is <b>neither</b> prime nor composite.' },
      { who: 'leo', text: 'Here\'s a smart way to find all the primes up to 50, called a <b>sieve</b>. Cross out 1. Keep 2 but cross out the other multiples of 2. Keep 3 but cross out the other multiples of 3. Do the same for 5 and 7. Whatever is left is prime!', art: () => sieve(50) },
      { who: 'weiming', text: 'There are <b>15</b> primes up to 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47. And only <b>one</b> of them is even: <b>2</b>. Every other even number has 2 as a factor, so it is composite.' },
      { who: 'aisyah', text: 'That gives a great trick! Odd + odd = even. So if two primes add up to an <b>odd</b> number, one of them <b>must be 2</b>. Two primes that add up to 45? 2 + 43!' },
      { who: 'leo', mood: 'think', text: 'To test a number under 100, like 91, only try dividing by the primes 2, 3, 5 and 7 (because 11 × 11 = 121 is already too big). 91 ÷ 7 = 13, so 91 is <b>composite</b>. Tricky one!' },
    ],
  },
  keys: [
    { title: 'Prime or composite?', text: 'A <b>prime</b> has exactly 2 factors: 1 and itself (2, 3, 5, 7, 11, …). A <b>composite</b> number has more than 2 factors. <b>1</b> is neither.' },
    { title: '2 is special', text: '2 is the <b>only even prime</b>. If two primes add up to an odd number, or several primes multiply to an even number, one of them must be 2.' },
    { title: 'The sieve', text: 'List the numbers, cross out 1, then cross out the multiples of 2, 3, 5, 7, … (but not the primes themselves). What is left is prime.' },
    { title: 'Testing a number', text: 'Divide only by primes, and stop once prime × prime is bigger than the number. For any number below 100, testing 2, 3, 5 and 7 is enough.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'At the Phù Đổng sports festival, which of these bib numbers are <b>prime</b>?',
      options: ['21', '29', '39', '41', '51', '57'], answer: [1, 3],
      hint: 'Test each number by dividing by 2, 3, 5 and 7. A quick check for 3: add the digits. If the sum is a multiple of 3, so is the number.',
      solution: ['21 = 3 × 7 ✗', '29: not divisible by 2, 3, 5 or 7 ✓ prime', '39 = 3 × 13 ✗', '41: not divisible by 2, 3, 5 or 7 ✓ prime', '51 = 3 × 17 ✗ (5 + 1 = 6, a multiple of 3)', '57 = 3 × 19 ✗ (5 + 7 = 12, a multiple of 3)'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Sort the whole numbers from 1 to 30.',
      template: 'Primes: {0} numbers &nbsp; Composites: {1} numbers &nbsp; Neither: {2} number',
      blanks: [{ answer: 10, size: 'sm', label: 'primes' }, { answer: 19, size: 'sm', label: 'composites' }, { answer: 1, size: 'sm', label: 'neither' }],
      hint: 'List the primes up to 30 first. Remember that 1 is neither prime nor composite.',
      solution: ['Primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29: that is <b>10</b>.', '1 is <b>neither</b>: <b>1</b> number.', 'All the rest are composite: 30 − 10 − 1 = <b>19</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Write each number as a product of <b>two primes</b>, with the smaller prime first.',
      template: '26 = {0} × {1}<br>65 = {2} × {3}<br>91 = {4} × {5}',
      blanks: [{ answer: 2, size: 'sm' }, { answer: 13, size: 'sm' }, { answer: 5, size: 'sm' }, { answer: 13, size: 'sm' }, { answer: 7, size: 'sm' }, { answer: 13, size: 'sm' }],
      hint: 'Try dividing by the small primes 2, 3, 5, 7 in turn.',
      solution: ['26 ÷ 2 = 13, so 26 = <b>2 × 13</b>.', '65 ends in 5: 65 ÷ 5 = 13, so 65 = <b>5 × 13</b>.', '91 ÷ 7 = 13, so 91 = <b>7 × 13</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Minh takes two different buses to school in Hà Nội. Both bus numbers are <b>prime numbers</b>, and they add up to <b>45</b>. What are the two bus numbers?',
      template: 'Bus {0} and bus {1} (smaller first)', blanks: [{ answer: 2, size: 'sm', label: 'smaller bus number' }, { answer: 43, size: 'sm', label: 'larger bus number' }],
      hint: '45 is odd. Odd + odd = even, so the two primes cannot both be odd.',
      solution: ['Two odd numbers always add up to an even number, but 45 is odd.', 'So one of the primes must be the only even prime, <b>2</b>.', 'The other is 45 − 2 = <b>43</b>, which is prime ✓.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Volunteers pack <b>125 Children\'s Day gift bags</b> into cartons. The number of cartons is a <b>prime</b> number, and each carton holds the same <b>composite</b> number of gift bags. How many cartons are there, and how many gift bags are in each?',
      template: '{0} cartons, {1} gift bags in each', blanks: [{ answer: 5, label: 'cartons' }, { answer: 25, label: 'gift bags in each' }],
      hint: 'Write 125 as a product of two numbers in every possible way. Which way uses a prime and a composite?',
      solution: ['125 = 1 × 125 = 5 × 25. (125 ÷ 2, 3, 4, 6, 7, … do not work.)', '1 is not prime, so 1 carton of 125 is not allowed. 25 cartons of 5 is not allowed either, because 25 is not prime.', 'So there are <b>5</b> cartons (prime) with <b>25</b> gift bags in each (composite).'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Three friends\' locker numbers are prime numbers a, b and c, with a &lt; b &lt; c. Also a + b = 16 and b + c = 24. What is a + b + c?',
      template: 'a + b + c = {0}', blanks: [{ answer: 29 }],
      hint: 'List the pairs of primes that add up to 16, and the pairs that add up to 24. The number b must appear in both lists.',
      solution: ['Pairs of primes adding to 16: 3 + 13, 5 + 11.', 'Pairs of primes adding to 24: 5 + 19, 7 + 17, 11 + 13.', 'b must be the bigger number in the first pair and the smaller number in the second pair. Only <b>11</b> works: a = 5, b = 11, c = 13.', 'a + b + c = 5 + 11 + 13 = <b>29</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Nghé is delivering flyers to apartment blocks numbered <b>60 to 80</b>. He only visits blocks whose numbers are prime. How many blocks does he visit?',
      template: '{0} blocks', blanks: [{ answer: 5 }],
      hint: 'Skip the even numbers and the numbers ending in 5. Then test the rest by dividing by 3 and 7.',
      solution: ['Odd numbers from 60 to 80 not ending in 5: 61, 63, 67, 69, 71, 73, 77, 79.', 'Cross out multiples of 3 (63, 69) and of 7 (77).', 'Primes left: 61, 67, 71, 73, 79, which is <b>5</b> blocks.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'p and q are prime numbers, and 3 × p + 5 × q = 43. Find p and q.',
      template: 'p = {0} &nbsp; q = {1}', blanks: [{ answer: 11, label: 'p' }, { answer: 2, label: 'q' }],
      hint: '43 is odd. If p and q were both odd, 3 × p and 5 × q would both be odd, and odd + odd is even. So one of them must be 2.',
      solution: ['Both odd would give an even total, but 43 is odd, so p = 2 or q = 2.', 'If p = 2: 5 × q = 43 − 6 = 37, which is not a multiple of 5 ✗.', 'If q = 2: 3 × p = 43 − 10 = 33, so p = 11, which is prime ✓.', 'So <b>p = 11</b> and <b>q = 2</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: '8 prime numbers add up to 200. (The same prime may be used more than once.) What is the <b>smallest possible value</b> of the largest of the 8 primes?',
      template: '{0}', blanks: [{ answer: 29 }],
      hint: 'To make the largest one small, the 8 primes should be as close to each other as possible. 200 ÷ 8 = 25. Could the largest prime be 23? Try the next prime up.',
      solution: ['200 ÷ 8 = 25, so the largest prime must be at least 25. The first prime that is 25 or more is 29 (23 is too small: 8 × 23 = 184 &lt; 200).', 'Can 29 work? Try 29 × 6 = 174, then 200 − 174 = 26 = 23 + 3.', '29 + 29 + 29 + 29 + 29 + 29 + 23 + 3 = 200 uses 8 primes ✓.', 'So the smallest possible largest prime is <b>29</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> prime and composite numbers (số nguyên tố, hợp số) are taught in <b>Grade 6</b> (lower secondary), so this is <b>Beyond primary / Enrichment</b> for Grade 5. The sieve, the parity puzzles (questions d, f, h and i) and prime factorisation (also Grade 6) go further. It is a favourite area for olympiad practice (Violympic, "Toán nâng cao").<br><b>Common mistakes:</b> thinking 1 is prime; thinking all odd numbers are prime (9, 21, 51, 57, 91 are traps); forgetting that 2 is prime.<br><b>Tip:</b> the parity idea (odd + odd = even, so an odd sum of two primes must include 2) unlocks many puzzle questions. Encourage children to ask "odd or even?" early.',
};

// factor tree: node = number or [number, left, right]. Leaves get their own columns, so nothing overlaps.
function factorTree(tree, { col = 46, dy = 58 } = {}) {
  const leaves = t => Array.isArray(t) ? leaves(t[1]) + leaves(t[2]) : 1;
  const depth = t => Array.isArray(t) ? 1 + Math.max(depth(t[1]), depth(t[2])) : 1;
  const W = leaves(tree) * col + 20, H = depth(tree) * dy + 6;
  let g = '';
  function draw(t, x0, y) {            // returns x of node; x0 = left edge of this subtree's columns
    if (!Array.isArray(t)) { const x = x0 + col / 2; node(t, x, y, true); return x; }
    const xl = draw(t[1], x0, y + dy), xr = draw(t[2], x0 + leaves(t[1]) * col, y + dy), x = (xl + xr) / 2;
    g = `<path d="M${x} ${y} L${xl} ${y + dy} M${x} ${y} L${xr} ${y + dy}" stroke="${INK}" stroke-width="2.5"/>` + g;
    node(t[0], x, y, false); return x;
  }
  function node(v, x, y, prime) {
    const r = String(v).length > 3 ? 22 : 18;
    g += `<circle cx="${x}" cy="${y}" r="${r}" fill="${prime ? '#ffc94a' : '#e0f0ff'}" stroke="${INK}" stroke-width="2.5"/>` + T(x, y + 5, 0, v, { size: String(v).length > 2 ? 13 : 16 });
  }
  draw(tree, 10, 26);
  return svg(`0 0 ${W} ${H}`, g, 'Factor tree (prime factors in yellow)', `style="max-width:${W + 20}px"`);
}

/* ===================== Topic 5: Breaking Numbers into Prime Factors ===================== */
const t05 = {
  id: 'p5t05',
  title: 'Breaking Numbers into Prime Factors',
  intro: 'Every whole number bigger than 1 can be built by multiplying primes, and there is only one way to do it! Learn to draw <b>factor trees</b> and use prime factors to crack puzzles about ages, products and factors.',
  skills: ['Factor trees', 'Prime factors', 'Counting factors'],
  img: { src: 'img/p5/t05-banner.webp', alt: 'Pupils building a big paper tree with leaves and fruits on their classroom wall with their teacher' },
  art: () => factorTree([84, 2, [42, 2, [21, 3, 7]]]),
  explore: {
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#fff0f5"/>${[0, 1, 2].map(i => `<g transform="translate(${40 + i * 95} ${70 + i * 18})"><rect width="70" height="${110 - i * 18}" rx="10" fill="${['#ffc94a', '#7fd4cf', '#ff8fb1'][i]}" stroke="${INK}" stroke-width="2.5"/>${T(35, 66 - i * 9, 0, '?', { size: 34, font: 'Signika, sans-serif' })}</g>`).join('')}${T(170, 250, 0, '? × ? × ? = 1001', { size: 26, font: 'Signika, sans-serif', fill: '#d6453a' })}`, 'Three cards for three ages, each showing a question mark: ? × ? × ? = 1001'),
    setup: 'At a family party at Grandma\'s stilt house in Buôn Ma Thuột, Cousin H\'Linh says: "Our three ages multiplied together make <b>1001</b>. We are all older than 1." How old are the cousins?',
    img: { src: 'img/p5/t05-explore.webp', alt: 'Y Đăm with his cousins of different ages at a family party on the veranda of a stilt longhouse in Buôn Ma Thuột' },
    steps: [
      { who: 'arjun', mood: 'think', text: '1001 is big… where do I even start? Guessing will take forever.' },
      { who: 'leo', text: 'Break it into <b>prime factors</b>. Try the small primes one by one: 1001 is odd (not ÷ 2), its digits add to 2 (not ÷ 3), it does not end in 0 or 5 (not ÷ 5). Try 7: 1001 ÷ 7 = <b>143</b>. Then 143 ÷ 11 = <b>13</b>.', art: () => factorTree([1001, 7, [143, 11, 13]]) },
      { who: 'chloe', text: 'So 1001 = 7 × 11 × 13, and all three are prime. A prime cannot be split any further, so the only way to make three ages bigger than 1 is <b>7, 11 and 13</b>!' },
      { who: 'leo', mood: 'think', text: 'Here\'s the amazing part: whichever way you start a factor tree, you end with the <b>same primes</b>. Look at 360:', art: () => `<div style="display:flex;gap:10px;flex-wrap:wrap">${factorTree([360, [36, [6, 2, 3], [6, 2, 3]], [10, 2, 5]])}${factorTree([360, 2, [180, 2, [90, 2, [45, 5, [9, 3, 3]]]]], { col: 40, dy: 46 })}</div>` },
      { who: 'weiming', text: 'Both trees give 360 = 2 × 2 × 2 × 3 × 3 × 5. Mathematicians write repeated factors with a small number on top: 360 = 2<sup>3</sup> × 3<sup>2</sup> × 5.' },
      { who: 'aisyah', text: 'And we can <b>count factors</b> without listing them! A factor of 360 uses 2 zero, one, two or three times (4 choices), 3 zero, one or two times (3 choices), and 5 zero or one time (2 choices). 4 × 3 × 2 = <b>24 factors</b>.' },
    ],
  },
  keys: [
    { title: 'Prime factorisation', text: 'Write a number as a product of primes: 84 = 2 × 2 × 3 × 7. Use a factor tree, or keep dividing by 2, 3, 5, 7, 11, … Every number has only <b>one</b> prime factorisation.' },
    { title: 'Index notation', text: '2 × 2 × 2 is written 2<sup>3</sup> ("2 cubed"). So 360 = 2<sup>3</sup> × 3<sup>2</sup> × 5.' },
    { title: 'Counting factors', text: 'Add 1 to each power and multiply: 360 = 2<sup>3</sup> × 3<sup>2</sup> × 5<sup>1</sup> has (3+1) × (2+1) × (1+1) = 24 factors.' },
    { title: 'Puzzle power', text: 'When numbers multiply to a given product (ages, room numbers, prices), factorise the product first. The primes show you every possibility.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write 84 as a product of prime factors, from smallest to largest.',
      template: '84 = {0} × {1} × {2} × {3}', blanks: [{ answer: 2, size: 'sm' }, { answer: 2, size: 'sm' }, { answer: 3, size: 'sm' }, { answer: 7, size: 'sm' }],
      hint: 'Halve 84, then halve again, then keep dividing by the next prime.',
      solution: ['84 ÷ 2 = 42, 42 ÷ 2 = 21, 21 ÷ 3 = 7, and 7 is prime.', '84 = <b>2 × 2 × 3 × 7</b>'] },
    { id: 'b', level: 1, type: 'mcq', prompt: 'Which of these is the <b>prime factorisation</b> of 60?',
      options: ['6 × 10', '2 × 30', '2 × 2 × 3 × 5', '4 × 3 × 5'], answer: 2,
      hint: 'Every number in a prime factorisation must be prime.',
      solution: '6, 10, 30 and 4 are not prime, so only <b>2 × 2 × 3 × 5</b> is a prime factorisation of 60.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'A rectangular garden bed at a community garden has an area of <b>91 m²</b>. Its length and width are whole numbers of metres, and neither is 1 m. What are its length and width?',
      template: 'Length {0} m, width {1} m', blanks: [{ answer: 13, label: 'length' }, { answer: 7, label: 'width' }],
      hint: 'Try dividing 91 by 2, 3, 5 and 7.',
      solution: ['91 is not ÷ 2, 3 or 5, but 91 ÷ 7 = 13. So 91 = 7 × 13, and both are prime.', 'The only way without using 1 m: length <b>13 m</b>, width <b>7 m</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many factors does <b>72</b> have? (Use its prime factorisation.)',
      template: '{0} factors', blanks: [{ answer: 12 }],
      hint: '72 = 2 × 2 × 2 × 3 × 3. How many choices are there for the number of 2s, and for the number of 3s?',
      solution: ['72 = 2<sup>3</sup> × 3<sup>2</sup>.', 'A factor can use 0, 1, 2 or 3 twos (4 choices) and 0, 1 or 2 threes (3 choices).', '4 × 3 = <b>12</b> factors: 1, 2, 3, 4, 6, 8, 9, 12, 18, 24, 36, 72 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Lâm Gia Hào\'s apartment number and the next apartment number are two <b>consecutive</b> whole numbers whose product is <b>702</b>. What are the two numbers?',
      template: '{0} and {1}', blanks: [{ answer: 26, label: 'smaller number' }, { answer: 27, label: 'larger number' }],
      hint: 'Factorise 702, then regroup the primes into two numbers that are 1 apart. They must be close to each other. What is 25 × 25?',
      solution: ['702 = 2 × 3 × 3 × 3 × 13.', 'The two numbers are close together, near 26 (since 26 × 26 = 676).', 'Group as 2 × 13 = 26 and 3 × 3 × 3 = 27.', 'The numbers are <b>26</b> and <b>27</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mrs Thông Thị Hoa\'s three children are all different ages, each <b>older than 1</b>. The product of their ages is <b>105</b>. What is the sum of their ages?',
      template: 'Sum = {0}', blanks: [{ answer: 15 }],
      hint: 'Factorise 105 into primes. Can any prime be split further?',
      solution: ['105 = 3 × 5 × 7, three different primes.', 'Three ages, each bigger than 1, must be exactly 3, 5 and 7.', 'Sum = 3 + 5 + 7 = <b>15</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'What is the <b>smallest</b> whole number that has exactly <b>6</b> factors?',
      template: '{0}', blanks: [{ answer: 12 }],
      hint: '6 = 6 × 1 or 3 × 2. So the number is p<sup>5</sup>, or p<sup>2</sup> × q for primes p and q. Use the smallest primes.',
      solution: ['A number with 6 factors is either p<sup>5</sup> (6 = 5 + 1) or p<sup>2</sup> × q (6 = (2+1) × (1+1)).', 'Smallest of the first kind: 2<sup>5</sup> = 32. Smallest of the second kind: 2<sup>2</sup> × 3 = 12.', 'The answer is <b>12</b> (factors 1, 2, 3, 4, 6, 12).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'What is the <b>smallest</b> whole number you can multiply 72 by to get a <b>square number</b>?',
      template: '{0}', blanks: [{ answer: 2 }],
      hint: 'In a square number, every prime appears an even number of times. Look at 72 = 2 × 2 × 2 × 3 × 3.',
      solution: ['72 = 2 × 2 × 2 × 3 × 3: the 3s are paired, but there are three 2s.', 'Multiply by one more <b>2</b>: 72 × 2 = 144 = 12 × 12 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Work out 1 × 2 × 3 × … × 20 (multiply all the whole numbers from 1 to 20). How many <b>zeros</b> are at the end of the answer?',
      template: '{0} zeros', blanks: [{ answer: 4 }],
      hint: 'Each end zero comes from a 10 = 2 × 5. There are plenty of 2s, so count how many 5s appear in the prime factors.',
      solution: ['Each zero at the end needs a factor 10 = 2 × 5.', 'Factors of 5 come from 5, 10, 15 and 20: four 5s. (No number up to 20 contains 5 × 5.)', 'There are many more 2s than 5s, so there are <b>4</b> zeros.', '(Check: 1 × 2 × … × 20 = 2 432 902 008 176 640 000.)'] },
  ],
  adult: '<b>GDPT 2018 link:</b> prime factorisation (phân tích một số ra thừa số nguyên tố) and powers (lũy thừa) are taught in <b>Grade 6</b> (lower secondary), so this is <b>Beyond primary / Enrichment</b> for Grade 5. It builds directly on the primes in Topic 4. The "add 1 to each power and multiply" rule for counting factors is an olympiad favourite.<br><b>Common mistakes:</b> stopping a factor tree at a composite number (e.g. leaving a 9); forgetting the 1 + 1 for a prime that appears once; counting 2s instead of 5s for end zeros.<br><b>Tip:</b> let children start factor trees in different ways and compare. Discovering that they always reach the same primes is a powerful moment.',
};

/* ===================== Topic 6: Divisibility Detective ===================== */
const t06 = {
  id: 'p5t06',
  title: 'Divisibility Detective',
  intro: 'Can you tell whether a big number divides exactly by 3, 4, 8, 9 or 11 <b>without</b> doing the division? Learn the detective rules, then use them to recover smudged digits!',
  skills: ['Divisibility rules', 'Digit sums', 'Missing digits'],
  art: () => svg('0 0 360 220', `<rect width="360" height="220" rx="20" fill="#eef8ff"/>
    ${[['3672', '#ffc94a'], ['7392', '#ff8fb1'], ['4851', '#cdeee0']].map(([n, c], i) => `<rect x="${22 + i * 82}" y="36" width="70" height="44" rx="10" fill="${c}" stroke="${INK}" stroke-width="2.5"/>${T(57 + i * 82, 66, 0, n, { size: 18 })}`).join('')}
    <circle cx="110" cy="150" r="34" fill="#dff3ff" stroke="${INK}" stroke-width="5"/><path d="M134 174 l30 30" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>${T(110, 158, 0, '÷ 9 ?', { size: 18, fill: '#d6453a' })}
    ${leo({ x: 290, y: 120, s: .72, pose: 'point', mood: 'think' })}`, 'Number cards and a magnifying glass, with Nghé the buffalo calf'),
  explore: {
    img: { src: 'img/p5/t06-explore.webp', alt: 'Two children examining a smudged delivery note at a neighbourhood grocery (tạp hóa)' },
    setup: 'Mr Tuấn\'s grocery (tạp hóa) delivered <b>72 identical bags</b> of mung beans to a school canteen for its chè. The delivery note got wet: the total weight shows <b>□679□ g</b>, with the first and last digits smudged. Mr Tuấn wants to write down exactly the right weight. Every bag weighs the same whole number of grams. What was the total?',
    steps: [
      { who: 'weiming', mood: 'think', text: 'In grams, the total is a 5-digit number □679□. It must be a multiple of 72, because the 72 bags all weigh the same. But I can\'t divide by 72 without knowing the digits!' },
      { who: 'leo', text: 'Split 72 into <b>8 × 9</b> (they share no common factor). The total must divide by 8 <b>and</b> by 9. Each has a quick test that only needs some of the digits.' },
      { who: 'chloe', text: '<b>Test for 8:</b> the number made by the <b>last three digits</b> must divide by 8. So 79□ must divide by 8. Only <b>792</b> works (792 = 8 × 99). The last digit is <b>2</b>!' },
      { who: 'arjun', text: '<b>Test for 9:</b> the <b>digit sum</b> must divide by 9. □ + 6 + 7 + 9 + 2 = □ + 24. The next multiple of 9 is 27, so the first digit is <b>3</b>.' },
      { who: 'leo', text: 'The total was <b>36 792 g</b>. Check: 36 792 ÷ 72 = 511, so each bag weighed <b>511 g</b>. Case closed! 🔍',
        art: () => `<table class="tbl"><thead><tr><th>Divides by</th><th>Detective test</th></tr></thead><tbody>
          <tr><td>2, 5, 10</td><td>look at the last digit</td></tr><tr><td>4</td><td>last <b>two</b> digits divide by 4</td></tr><tr><td>8</td><td>last <b>three</b> digits divide by 8</td></tr>
          <tr><td>3, 9</td><td><b>digit sum</b> divides by 3 (or 9)</td></tr><tr><td>11</td><td>(sum of digits in odd places) − (sum in even places) is 0 or divides by 11</td></tr>
          <tr><td>6, 12, 15, 72 …</td><td>split into tests that share no factor: 6 = 2 × 3, 72 = 8 × 9</td></tr></tbody></table>` },
    ],
  },
  keys: [
    { title: 'Last digits', text: '2 and 5: last digit. 4: last 2 digits. 8: last 3 digits. (Because 10 is a multiple of 2 and 5, 100 of 4, and 1000 of 8.)' },
    { title: 'Digit sums', text: 'A number divides by 3 if its digit sum does, and by 9 if its digit sum does: 3672 → 3 + 6 + 7 + 2 = 18 ✓ both.' },
    { title: 'The 11 test', text: 'Add the digits in the odd places and the even places separately. If the difference is 0, 11, 22, … the number divides by 11: 7392 → (7 + 9) − (3 + 2) = 11 ✓.' },
    { title: 'Combine tests', text: 'For 6, 12, 15, 18, 36, 72 …, split into factors that share nothing (12 = 3 × 4, not 2 × 6) and check both. abcabc = abc × 1001 always divides by 7, 11 and 13.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Which of these numbers divide exactly by <b>9</b>?',
      options: ['4572', '3681', '9098', '7245', '6312'], answer: [0, 1, 3],
      hint: 'Add the digits of each number. Is the sum a multiple of 9?',
      solution: ['4 + 5 + 7 + 2 = 18 ✓', '3 + 6 + 8 + 1 = 18 ✓', '9 + 0 + 9 + 8 = 26 ✗', '7 + 2 + 4 + 5 = 18 ✓', '6 + 3 + 1 + 2 = 12 ✗'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'The 4-digit number <b>37□4</b> divides exactly by 9. What is the missing digit?',
      template: 'Missing digit = {0}', blanks: [{ answer: 4, size: 'sm' }],
      hint: 'The known digits add up to 3 + 7 + 4 = 14. What must you add to reach a multiple of 9?',
      solution: ['3 + 7 + 4 = 14. The next multiple of 9 is 18.', 'Missing digit = 18 − 14 = <b>4</b>. (3744 = 9 × 416 ✓)'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which of these divide exactly by <b>4</b>?',
      options: ['5318', '7524', '2036', '9142', '6100'], answer: [1, 2, 4],
      hint: 'Only the last two digits matter. Is that 2-digit number a multiple of 4?',
      solution: ['18 ✗', '24 ✓', '36 ✓', '42 ✗ (42 ÷ 4 = 10 r 2)', '00 ✓'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which of these numbers divide exactly by <b>11</b>?',
      options: ['7392', '4851', '6251', '90 827'], answer: [0, 1, 3],
      hint: 'Subtract: (1st + 3rd + 5th digits) − (2nd + 4th digits). Is the answer 0 or a multiple of 11?',
      solution: ['7392: (7 + 9) − (3 + 2) = 11 ✓', '4851: (4 + 5) − (8 + 1) = 0 ✓', '6251: (6 + 5) − (2 + 1) = 8 ✗', '90 827: (9 + 8 + 7) − (0 + 2) = 22 ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Using each of the digits <b>0, 3, 5, 7</b> exactly once, Vy makes the <b>largest</b> 4-digit number that divides exactly by <b>15</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 7530 }],
      hint: '15 = 3 × 5. The digit sum is 0 + 3 + 5 + 7 = 15, so every arrangement divides by 3. For 5, what must the last digit be?',
      solution: ['Digit sum = 15, so any arrangement divides by 3.', 'To divide by 5, it must end in 0 or 5.', 'Largest ending in 0: 7530. Largest ending in 5: 7305. The larger is <b>7530</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'How many whole numbers from 1 to 200 divide exactly by <b>6</b> but <b>not</b> by 4?',
      template: '{0} numbers', blanks: [{ answer: 17 }],
      hint: 'Count the multiples of 6. A multiple of 6 that also divides by 4 is a multiple of 12. Take those away.',
      solution: ['Multiples of 6 up to 200: 200 ÷ 6 = 33 r 2, so 33.', 'Multiples of 6 that also divide by 4 are multiples of 12: 200 ÷ 12 = 16 r 8, so 16.', '33 − 16 = <b>17</b>'] },
    { id: 'g', level: 2, type: 'mcq', prompt: 'Ngọc writes any 3-digit number twice to make a 6-digit number, like 254 → 254 254. Which number is <b>always</b> a factor of her 6-digit number?',
      options: ['7', '11', '13', '1001', 'All of these'], answer: 4,
      hint: 'What do you multiply 254 by to get 254 254?',
      solution: ['254 254 = 254 × 1001, and every number written twice works the same way.', '1001 = 7 × 11 × 13.', 'So 7, 11, 13 and 1001 are all factors: <b>All of these</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The 5-digit number <b>4□32□</b> divides exactly by <b>36</b>. The two missing digits may be different. Find the <b>largest</b> possible number.',
      template: '{0}', blanks: [{ answer: 49320 }],
      hint: '36 = 4 × 9. For 4, look at the last two digits 2□. For 9, use the digit sum.',
      solution: ['For 4: 2□ must be 20, 24 or 28.', 'For 9: 4 + □ + 3 + 2 + □ must be 18 or 27.', 'Last digit 0: first □ = 9 → 4 + 9 + 3 + 2 + 0 = 18 ✓ → 49 320.', 'Last digit 4 → first □ = 5 → 45 324. Last digit 8 → first □ = 1 → 41 328.', 'Largest: <b>49 320</b> (= 36 × 1370 ✓).'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'A 3-digit number divides exactly by 9. If you remove its <b>last digit</b>, the 2-digit number left divides exactly by 13. How many such 3-digit numbers are there?',
      template: '{0} numbers', blanks: [{ answer: 7 }],
      hint: 'List the 2-digit multiples of 13. For each one, which last digit makes the digit sum a multiple of 9? Sometimes there are two choices!',
      solution: ['2-digit multiples of 13: 13, 26, 39, 52, 65, 78, 91.', 'For each, choose a last digit so the digit sum is a multiple of 9: 13 → 135; 26 → 261; 39 → 396; 52 → 522; 65 → 657; 78 → 783; 91 → 918.', 'Could any have two choices (last digit 0 and 9)? Only if the first two digits already add to a multiple of 9, but none of them do.', 'So there are <b>7</b> numbers.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> the tests for 2, 5, 3 and 9 (dấu hiệu chia hết) are taught in <b>Grade 6</b> (lower secondary); the tests for 4, 8 and 11 are not in the programme and are <b>Enrichment</b>. Missing-digit problems combining two tests are common in olympiad practice.<br><b>Common mistakes:</b> using 12 = 2 × 6 (which share a factor) instead of 3 × 4; for 8, checking only two digits; mixing up the odd and even places in the 11 test.<br><b>Tip:</b> ask children to explain why the digit-sum test works (10 = 9 + 1, 100 = 99 + 1, …). It is a beautiful early piece of reasoning.',
};

/* ===================== Topic 7: Decimal Shortcuts ===================== */
const t07 = {
  id: 'p5t07',
  title: 'Decimal Shortcuts',
  intro: 'Why work hard when you can work smart? Spot <b>friendly pairs</b>, take out common factors and round to easy numbers. Beat the calculator with decimals!',
  skills: ['Friendly pairs', 'Distributive law', 'Rounding and adjusting'],
  img: { src: 'img/p5/t07-banner.webp', alt: 'A boy racing a calculator in mental sums at a school maths fair while classmates cheer' },
  explore: {
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#e6f3ff"/><path d="M0 210 h340 v70 a20 20 0 0 1 -20 20 h-300 a20 20 0 0 1 -20 -20z" fill="#8fd0e8"/>${[...Array(10)].map((_, i) => `<g transform="translate(${22 + (i % 5) * 62} ${40 + Math.floor(i / 5) * 84})"><path d="M0 20 h52 l-6 34 h-40z" fill="${i < 8 ? '#f2a516' : '#3dbb6b'}" stroke="${INK}" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="18" cy="16" rx="10" ry="8" fill="#ffc94a" stroke="${INK}" stroke-width="1.8"/><ellipse cx="34" cy="15" rx="10" ry="8" fill="#ffd86b" stroke="${INK}" stroke-width="1.8"/>${T(26, 72, 0, '4.25 kg', { size: 12 })}</g>`).join('')}${T(170, 250, 0, '8 baskets + 2 baskets', { size: 18, font: 'Signika, sans-serif' })}`, 'Ten baskets of mangoes, each 4.25 kg: 8 for Auntie Hằng and 2 for Uncle Ba'),
    setup: 'At Cái Răng floating market in Cần Thơ, Auntie Hằng buys <b>8</b> baskets of mangoes, each weighing <b>4.25 kg</b>, and Uncle Ba buys <b>2</b> more baskets of the same weight. Mỷ and Mai try to find the total weight in their heads.',
    img: { src: 'img/p5/t07-explore.webp', alt: 'Mỷ and Mai in a boat at Cái Răng floating market as an auntie hands up a basket of mangoes' },
    steps: [
      { who: 'chloe', mood: 'think', text: '8 × 4.25 = … and then 2 × 4.25 = … and then add them. That\'s a lot of steps!' },
      { who: 'leo', text: 'Both use <b>4.25 kg</b>. Take it out as a <b>common factor</b>: 8 × 4.25 + 2 × 4.25 = (8 + 2) × 4.25 = 10 × 4.25 = <b>42.5 kg</b>. One easy step!' },
      { who: 'aisyah', text: 'I know some <b>friendly pairs</b> that make 1 or 10: 0.25 × 4 = 1, 0.125 × 8 = 1, 1.25 × 8 = 10, 2.5 × 4 = 10, 0.5 × 2 = 1.',
        art: () => `<table class="tbl"><thead><tr><th>Friendly pair</th><th>Makes</th></tr></thead><tbody><tr><td>0.5 × 2</td><td>1</td></tr><tr><td>0.25 × 4</td><td>1</td></tr><tr><td>0.125 × 8</td><td>1</td></tr><tr><td>2.5 × 4</td><td>10</td></tr><tr><td>1.25 × 8</td><td>10</td></tr><tr><td>12.5 × 8</td><td>100</td></tr></tbody></table>` },
      { who: 'arjun', text: 'So 0.125 × 72 = 0.125 × 8 × 9 = 1 × 9 = <b>9</b>. I split 72 into 8 × 9 to make a friendly pair!' },
      { who: 'leo', mood: 'think', text: 'Last trick: <b>round and adjust</b>. 9.9 × 7.4 + 0.74? Write 0.74 as 0.1 × 7.4. Then it is (9.9 + 0.1) × 7.4 = 10 × 7.4 = <b>74</b>. Look for a sneaky common factor hiding behind a moved decimal point!' },
      { who: 'weiming', text: 'One more: 6.25 × 4.37 + 62.5 × 0.563. Since 62.5 × 0.563 = 6.25 × 5.63, the sum is 6.25 × (4.37 + 5.63) = 6.25 × 10 = <b>62.5</b>.' },
    ],
  },
  keys: [
    { title: 'Friendly pairs', text: 'Look for pairs that make 1, 10 or 100: 0.25 × 4, 0.125 × 8, 2.5 × 4, 1.25 × 8, 12.5 × 8. Split numbers to create them: 3.2 = 8 × 0.4.' },
    { title: 'Common factor', text: 'a × b + a × c = a × (b + c), and a × b − a × c = a × (b − c). Look for the same number in every part.' },
    { title: 'Move the decimal point', text: 'A common factor may be hiding: 62.5 × 0.563 = 6.25 × 5.63. Move the point one place right in one number and one place left in the other.' },
    { title: 'Round and adjust', text: '9.9 = 10 − 0.1 and 99.9 = 100 − 0.1. Work with the round number, then adjust.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Work these out the smart way.',
      template: '0.25 × 3.7 × 4 = {0}<br>1.25 × 2.3 × 8 = {1}', blanks: [{ answer: 3.7 }, { answer: 23 }],
      hint: 'Multiply the friendly pair first.',
      solution: ['0.25 × 4 = 1, so the answer is 1 × 3.7 = <b>3.7</b>.', '1.25 × 8 = 10, so the answer is 10 × 2.3 = <b>23</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At Bến Thành Market, Mr Tuấn buys <b>4.6 kg</b> of chicken at 73,000 đồng per kg and another 4.6 kg of potatoes at 27,000 đồng per kg. What does he pay altogether?',
      template: '{0} đồng', blanks: [{ answer: 460000 }],
      hint: 'Both parts use 4.6 kg. 4.6 × 73,000 + 4.6 × 27,000 = 4.6 × (… + …).',
      solution: ['4.6 × 73,000 + 4.6 × 27,000 = 4.6 × (73,000 + 27,000)', '= 4.6 × 100,000 = <b>460,000 đồng</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work out 0.125 × 72 using a friendly pair.',
      template: '{0}', blanks: [{ answer: 9 }],
      hint: '72 = 8 × 9.',
      solution: ['0.125 × 72 = 0.125 × 8 × 9 = 1 × 9 = <b>9</b>'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Work out 1.25 × 3.2 × 2.5.',
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Split 3.2 into 8 × 0.4. Then make two friendly pairs.',
      solution: ['3.2 = 8 × 0.4.', '1.25 × 8 × 0.4 × 2.5 = (1.25 × 8) × (0.4 × 2.5) = 10 × 1 = <b>10</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Work out 9.9 × 7.4 + 0.74.',
      template: '{0}', blanks: [{ answer: 74 }],
      hint: '0.74 = 0.1 × 7.4. Now look for a common factor.',
      solution: ['0.74 = 0.1 × 7.4.', '9.9 × 7.4 + 0.1 × 7.4 = (9.9 + 0.1) × 7.4 = 10 × 7.4 = <b>74</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A lantern workshop in Hội An needs <b>3.99 m</b> of silk ribbon for each lantern. It makes <b>25</b> lanterns. Find the total length of ribbon quickly.',
      template: '{0} m', blanks: [{ answer: 99.75 }],
      hint: '3.99 m = 4 m − 0.01 m. Work out 25 × 4 m, then take away 25 × 0.01 m.',
      solution: ['25 × 3.99 = 25 × (4 − 0.01) = 100 − 0.25', '= <b>99.75 m</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Work out 6.25 × 4.37 + 62.5 × 0.563.',
      template: '{0}', blanks: [{ answer: 62.5 }],
      hint: 'Rewrite 62.5 × 0.563 so that it has a factor 6.25 too.',
      solution: ['62.5 × 0.563 = 6.25 × 5.63 (point moved right in one and left in the other).', '6.25 × 4.37 + 6.25 × 5.63 = 6.25 × (4.37 + 5.63) = 6.25 × 10 = <b>62.5</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Work out 1.1 + 2.2 + 3.3 + … + 9.9.',
      template: '{0}', blanks: [{ answer: 49.5 }],
      hint: 'Pair the first and last, the second and second-last… Or take out 1.1 as a common factor.',
      solution: ['Each term is 1.1 × a whole number: 1.1 × (1 + 2 + … + 9).', '1 + 2 + … + 9 = 45.', '1.1 × 45 = <b>49.5</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Work out <b>4.8 × 7.25 + 0.48 × 37.5 − 2.4 × 2</b>.',
      template: '{0}', blanks: [{ answer: 48 }],
      hint: 'Make every part have the factor 4.8: 0.48 × 37.5 = 4.8 × 3.75, and 2.4 × 2 = 4.8 × 1.',
      solution: ['0.48 × 37.5 = 4.8 × 3.75 (point moved). And 2.4 × 2 = 4.8 × 1 (double one, halve the other).', '4.8 × (7.25 + 3.75 − 1) = 4.8 × 10', '= <b>48</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> within the GDPT 2018 <b>Grade 5</b> programme (decimals: the four operations, multiplying and dividing by 10, 100, 1000, and calculating in a convenient way, "tính bằng cách thuận tiện"). Using the distributive law with decimals and "moving the decimal point" between factors goes further and is <b>enrichment</b> that strengthens number sense.<br><b>Common mistakes:</b> moving the decimal point in the same direction in both factors; forgetting the adjustment step in "round and adjust"; using a common factor that only appears in some of the terms.<br><b>Tip:</b> have children estimate first (about how big should the answer be?) so they can spot a misplaced decimal point.',
};

const OP = (c, sym) => `<span style="color:${c};font-weight:900">${sym}</span>`;
const STAR = OP('#7b61ff', '☆'), DIA = OP('#ff6b5b', '◇'), HASH = OP('#0f9d94', '⊕'), TRI = OP('#f2a516', '△');
// code machine picture: a, b in → rule → out
function machine(a, b, rule, out) {
  return svg('0 0 340 120', `<rect x="96" y="18" width="150" height="84" rx="16" fill="#7b61ff" stroke="${INK}" stroke-width="3"/>
    <rect x="110" y="40" width="122" height="40" rx="8" fill="#fff"/>${T(171, 66, 0, rule, { size: 15 })}
    <rect x="14" y="26" width="60" height="30" rx="8" fill="#fff4d1" stroke="${INK}" stroke-width="2.5"/>${T(44, 47, 0, a, { size: 16 })}
    <rect x="14" y="66" width="60" height="30" rx="8" fill="#fff4d1" stroke="${INK}" stroke-width="2.5"/>${T(44, 87, 0, b, { size: 16 })}
    <path d="M76 41 h18 M76 81 h18 M248 60 h20" stroke="${INK}" stroke-width="3" marker-end=""/>
    <rect x="270" y="42" width="60" height="36" rx="10" fill="#3dbb6b" stroke="${INK}" stroke-width="2.5"/>${T(300, 66, 0, out, { size: 17, fill: '#fff' })}`, 'Code machine', 'style="max-width:380px"');
}

/* ===================== Topic 8: Make-Your-Own Operations ===================== */
const t08 = {
  id: 'p5t08',
  title: 'Make-Your-Own Operations',
  intro: '+, −, × and ÷ are not the only operations! Mathematicians invent new symbols with their own rules. Learn to read a new rule carefully and follow it exactly, even when it is backwards or nested.',
  skills: ['Following rules', 'Order of operations', 'Working backwards'],
  img: { src: 'img/p5/t08-banner.webp', alt: 'Four pupils drawing their own invented symbols on a classroom whiteboard' },
  art: () => machine('a', 'b', 'a ☆ b = ?', '?'),
  explore: {
    img: { src: 'img/p5/t08-explore.webp', alt: 'Children pressing buttons on a colourful code machine exhibit at a science museum' },
    setup: 'At a science museum in Hà Nội, a "code machine" takes in two numbers a and b and follows a secret rule: <b>a ' + STAR + ' b = 2 × a − b + 5</b>.',
    steps: [
      { who: 'aisyah', text: 'Let me try 6 ' + STAR + ' 4. Put a = 6 and b = 4 into the rule: 2 × 6 − 4 + 5 = <b>13</b>.', art: () => machine(6, 4, '2a − b + 5', 13) },
      { who: 'weiming', mood: 'think', text: 'Is 4 ' + STAR + ' 6 the same? 2 × 4 − 6 + 5 = <b>7</b>. Different! The <b>order matters</b> for this rule: the first number is always a.' },
      { who: 'leo', text: 'With brackets, work <b>inside first</b>. 6 ' + STAR + ' (3 ' + STAR + ' 4): first 3 ' + STAR + ' 4 = 2 × 3 − 4 + 5 = 7. Then 6 ' + STAR + ' 7 = 12 − 7 + 5 = <b>10</b>.' },
      { who: 'arjun', mood: 'think', text: 'Can we go backwards? If x ' + STAR + ' 3 = 20, then 2 × x − 3 + 5 = 20, so 2 × x + 2 = 20, 2 × x = 18 and <b>x = 9</b>.' },
      { who: 'chloe', text: 'Some rules are written in words, like "a ' + TRI + ' b means add b numbers in a row, starting from a". Then 4 ' + TRI + ' 3 = 4 + 5 + 6 = <b>15</b>. Read the rule slowly and copy the pattern exactly!' },
    ],
  },
  keys: [
    { title: 'Substitute carefully', text: 'Replace a with the first number and b with the second, everywhere in the rule. Then follow the normal order of operations.' },
    { title: 'Order may matter', text: 'For many new rules, a ' + STAR + ' b ≠ b ' + STAR + ' a. Never swap the numbers unless you have checked the rule.' },
    { title: 'Brackets first', text: 'Work out the inside of the brackets first. With no brackets, go from left to right.' },
    { title: 'Working backwards', text: 'If the answer is given, write the rule as a number sentence with an unknown, then undo the steps.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'a ' + DIA + ' b = 3 × a − 2 × b. Work out 7 ' + DIA + ' 4.',
      template: '7 ' + DIA + ' 4 = {0}', blanks: [{ answer: 13 }],
      hint: 'Put a = 7 and b = 4 into 3 × a − 2 × b.',
      solution: ['3 × 7 − 2 × 4 = 21 − 8 = <b>13</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At a game stall at the school\'s Mid-Autumn party, a ' + HASH + ' b = a × b − (a + b). Work out 6 ' + HASH + ' 5.',
      template: '6 ' + HASH + ' 5 = {0}', blanks: [{ answer: 19 }],
      hint: 'Multiply first, then subtract the sum.',
      solution: ['6 × 5 − (6 + 5) = 30 − 11 = <b>19</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'a ' + STAR + ' b = 2 × a + b. Work out both of these.',
      template: '5 ' + STAR + ' 2 = {0} &nbsp; 2 ' + STAR + ' 5 = {1}', blanks: [{ answer: 12 }, { answer: 9 }],
      hint: 'The FIRST number is always a.',
      solution: ['5 ' + STAR + ' 2 = 2 × 5 + 2 = <b>12</b>', '2 ' + STAR + ' 5 = 2 × 2 + 5 = <b>9</b>', 'The order matters for this rule!'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'a ' + DIA + ' b = a × b + 1. Work out (2 ' + DIA + ' 3) ' + DIA + ' 4.',
      template: '{0}', blanks: [{ answer: 29 }],
      hint: 'Brackets first: 2 ' + DIA + ' 3 = ?',
      solution: ['2 ' + DIA + ' 3 = 2 × 3 + 1 = 7', '7 ' + DIA + ' 4 = 7 × 4 + 1 = <b>29</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'a ' + STAR + ' b = 3 × a − b + 1. If x ' + STAR + ' 5 = 23, find x.',
      template: 'x = {0}', blanks: [{ answer: 9 }],
      hint: 'Write 3 × x − 5 + 1 = 23 and undo the steps.',
      solution: ['3 × x − 5 + 1 = 23', '3 × x − 4 = 23, so 3 × x = 27', 'x = <b>9</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'a ' + TRI + ' b means "add b whole numbers in a row, starting from a". For example, 4 ' + TRI + ' 3 = 4 + 5 + 6 = 15.',
      template: '10 ' + TRI + ' 4 = {0}<br>If x ' + TRI + ' 4 = 50, then x = {1}', blanks: [{ answer: 46 }, { answer: 11, label: 'x' }],
      hint: 'x ' + TRI + ' 4 = x + (x + 1) + (x + 2) + (x + 3) = 4 × x + 6.',
      solution: ['10 ' + TRI + ' 4 = 10 + 11 + 12 + 13 = <b>46</b>', 'x ' + TRI + ' 4 = 4 × x + 6 = 50, so 4 × x = 44 and x = <b>11</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'In a game at the playground, a ' + HASH + ' b means "the <b>larger</b> of a and b" and a ' + DIA + ' b means "the <b>smaller</b> of a and b". Work out (2.5 ' + HASH + ' 1.9) ' + DIA + ' (3 ' + DIA + ' 2.2).',
      template: '{0}', blanks: [{ answer: 2.2 }],
      hint: 'Work out each bracket first.',
      solution: ['2.5 ' + HASH + ' 1.9 = 2.5 (the larger)', '3 ' + DIA + ' 2.2 = 2.2 (the smaller)', '2.5 ' + DIA + ' 2.2 = <b>2.2</b> (the smaller)'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'a ' + HASH + ' b = a × b + a + b. Work out 1 ' + HASH + ' 2 ' + HASH + ' 3 (from left to right). Then find the whole number x for which x ' + HASH + ' x = 35.',
      template: '1 ' + HASH + ' 2 ' + HASH + ' 3 = {0} &nbsp; x = {1}', blanks: [{ answer: 23 }, { answer: 5, label: 'x' }],
      hint: 'x ' + HASH + ' x = x × x + x + x. Try small whole numbers for x.',
      solution: ['1 ' + HASH + ' 2 = 2 + 1 + 2 = 5, then 5 ' + HASH + ' 3 = 15 + 5 + 3 = <b>23</b>.', 'x × x + 2 × x = 35. Try x = 5: 25 + 10 = 35 ✓. So x = <b>5</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'a ' + STAR + ' b = (a + b) ÷ 2, the number halfway between a and b. Nghé works out 1 ' + STAR + ' (2 ' + STAR + ' (3 ' + STAR + ' 5)). What does he get?',
      template: '{0}', blanks: [{ answer: 2 }],
      hint: 'Start with the innermost bracket: 3 ' + STAR + ' 5.',
      solution: ['3 ' + STAR + ' 5 = (3 + 5) ÷ 2 = 4', '2 ' + STAR + ' 4 = (2 + 4) ÷ 2 = 3', '1 ' + STAR + ' 3 = (1 + 3) ÷ 2 = <b>2</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> "defined operations" are not in the GDPT 2018 programme, but they practise <b>expressions and the order of operations</b> and finding unknowns (Grades 3 to 5) and prepare children for <b>algebra</b> (letters standing for numbers, Grades 6 and 7). This topic is <b>Enrichment</b>, common in olympiad practice.<br><b>Common mistakes:</b> swapping a and b; ignoring brackets; forgetting the normal order of operations inside the rule.<br><b>Tip:</b> let children invent their own operation and test a friend. Checking whether a ' + STAR + ' b = b ' + STAR + ' a is a lovely early look at "commutative" rules.',
};

/* ===================== Story 1: Climbing the Block Stairs ===================== */
const stairs = n => { const f = [1, 1]; for (let i = 2; i <= n; i++) f[i] = f[i - 1] + f[i - 2]; return f[n]; };
function _unusedStairsPic(paths) {
  // up to 4 steps, each path drawn as hops
  const col = ['#ff6b5b', '#0f9d94', '#7b61ff', '#f2a516', '#4aa8ff'];
  let g = '';
  for (let k = 0; k < 4; k++) g += `<rect x="${20 + k * 60}" y="${150 - (k + 1) * 30}" width="${300 - k * 60 - 20}" height="${(k + 1) * 30}" fill="${k % 2 ? '#e3e9f2' : '#f1f4f9'}" stroke="${INK}" stroke-width="2"/>`;
  paths.forEach((p, i) => {
    let pos = 0, d = `M${30 + i * 4} ${150 - i * 3}`;
    p.forEach(h => { const n = pos + h; d += ` Q${30 + (pos + n) * 30 + i * 4} ${150 - n * 30 - 34 - i * 3} ${30 + n * 60 / 2 * 1 + i * 4} ${150 - n * 30 - i * 3}`; pos = n; });
    g += `<path d="${d}" fill="none" stroke="${col[i]}" stroke-width="3" stroke-dasharray="5 4"/>`;
  });
  return svg('0 0 320 160', g, 'Ways up a short staircase', 'style="max-width:360px"');
}
const S1 = {
  id: 'p5S1',
  title: 'Maths Story: Climbing the Block Stairs',
  intro: 'Minh climbs the stairs up from the ground floor of his apartment block every day, taking one or two steps at a time. How many different ways can he do it? The answer hides one of the most famous number patterns in the world!',
  skills: ['Patterns', 'Counting ways', 'Fibonacci numbers'],
  img: { src: 'img/p5/s1-banner.webp', alt: 'Pupils and their teacher admiring the spiral pattern of a giant sunflower and pine cones in a flower greenhouse in Đà Lạt' },
  explore: {
    art: () => svg('0 0 340 300', `<rect width="340" height="300" rx="20" fill="#eef8ff"/>${[...Array(10)].map((_, k) => `<rect x="${30 + k * 28}" y="${270 - (k + 1) * 22}" width="28" height="${(k + 1) * 22}" fill="${k % 2 ? '#e3e9f2' : '#f1f4f9'}" stroke="${INK}" stroke-width="2"/>${T(44 + k * 28, 266 - (k + 1) * 22, 0, k + 1, { size: 12, fill: '#56627a' })}`).join('')}<path d="M44 246 Q58 214 72 224 Q100 180 128 180 Q142 150 156 158" fill="none" stroke="#ff6b5b" stroke-width="3" stroke-dasharray="5 4"/>${T(90, 60, 0, '1 or 2 steps', { size: 18, font: 'Signika, sans-serif', fill: '#d6453a' })}${kid('weiming', { x: 60, y: 168, s: .5, pose: 'think', mood: 'think' })}`, 'A staircase of 10 steps with a dotted path hopping 1 or 2 steps at a time, and Minh thinking'),
    setup: 'The lift in Block B of Minh\'s apartment building in Hà Nội is under repair, so Minh walks up. Each time, he climbs either <b>1 step</b> or <b>2 steps</b>. Mai wonders: "How many different ways can you climb a flight of <b>10 steps</b>?"',
    img: { src: 'img/p5/s1-explore.webp', alt: 'Minh climbs the stairs of his apartment block two steps at a time while Mai cheers from the landing' },
    steps: [
      { who: 'weiming', mood: 'think', text: 'Ten steps is too many to list. Let me start small. 1 step: only (1). 2 steps: (1,1) or (2), which is 2 ways. 3 steps: (1,1,1), (1,2), (2,1): 3 ways.' },
      { who: 'aisyah', text: '4 steps: 1+1+1+1, 1+1+2, 1+2+1, 2+1+1, 2+2. That makes <b>5 ways</b>. So far it goes 1, 2, 3, 5…' },
      { who: 'leo', mood: 'think', text: 'Think about your <b>last move</b> onto step 4. You either came from step 3 (one step) or from step 2 (two steps). So ways(4) = ways(3) + ways(2) = 3 + 2 = 5. Each number is the <b>sum of the two before it</b>!' },
      { who: 'arjun', text: 'So: 1, 2, 3, 5, 8, 13, 21, 34, 55, <b>89</b>. There are <b>89 ways</b> to climb 10 steps!',
        art: () => [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10]].map(r => `<table class="tbl" style="margin-bottom:6px"><tbody><tr><th>Steps</th>${r.map(n => `<th>${n}</th>`).join('')}</tr><tr><th>Ways</th>${r.map(n => `<td class="${n === 10 ? 'hl' : ''}">${stairs(n)}</td>`).join('')}</tr></tbody></table>`).join('') },
      { who: 'chloe', text: 'These are the <b>Fibonacci numbers</b>: 1, 1, 2, 3, 5, 8, 13, … In a big sunflower, the seeds curl in spirals, and the numbers of spirals are usually two Fibonacci neighbours, such as 34 and 55!' },
      { who: 'leo', text: 'The same pattern counts lots of things: ways to tile a long path with 2-by-1 tiles, family trees of bees, and the spirals on pineapples and pine cones. A simple rule, "add the last two", makes something beautiful.' },
    ],
  },
  keys: [
    { title: 'The rule', text: 'Each Fibonacci number is the sum of the two before it: 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, …' },
    { title: 'Think about the last move', text: 'To reach step n, the last move came from step n − 1 or step n − 2. So ways(n) = ways(n − 1) + ways(n − 2).' },
    { title: 'Start small', text: 'When a counting question is too big, solve 1, 2, 3, 4 first, look for a pattern, then explain why it works.' },
    { title: 'Odd and even', text: 'The pattern odd, odd, even repeats forever: every 3rd Fibonacci number is even.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Continue the Fibonacci numbers: 1, 1, 2, 3, 5, 8, 13, …',
      template: '…, 13, {0}, {1}, {2}', blanks: [{ answer: 21, size: 'sm' }, { answer: 34, size: 'sm' }, { answer: 55, size: 'sm' }],
      hint: 'Add the two numbers before.',
      solution: ['8 + 13 = <b>21</b>, 13 + 21 = <b>34</b>, 21 + 34 = <b>55</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Taking 1 or 2 steps at a time, how many different ways can Minh climb <b>6 steps</b>?',
      template: '{0} ways', blanks: [{ answer: 13 }],
      hint: 'The ways for 1, 2, 3, 4, 5 steps are 1, 2, 3, 5, 8.',
      solution: ['ways(6) = ways(5) + ways(4) = 8 + 5 = <b>13</b>'] },
    { id: 'c', level: 1, type: 'mcq', prompt: 'Which of these numbers are Fibonacci numbers?',
      options: ['21', '40', '89', '100', '144'], answer: [0, 2, 4],
      hint: 'List the Fibonacci numbers up to 150.',
      solution: '1, 1, 2, 3, 5, 8, 13, <b>21</b>, 34, 55, <b>89</b>, <b>144</b>. 40 and 100 are not in the list.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'The staircase to the rooftop garden has <b>12</b> steps. How many ways can Mỷ climb it, taking 1 or 2 steps at a time?',
      template: '{0} ways', blanks: [{ answer: 233 }],
      hint: '10 steps: 89 ways. 9 steps: 55 ways. Keep going.',
      solution: ['11 steps: 89 + 55 = 144', '12 steps: 144 + 89 = <b>233</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A path at Mỹ Khê beach in Đà Nẵng is 2 m wide and <b>8 m</b> long. It is paved with tiles 1 m by 2 m, which can lie across or along the path. In how many different ways can it be paved?',
      template: '{0} ways', blanks: [{ answer: 34 }],
      hint: 'Look at the end of the path. Either one tile lies across it (leaving 7 m), or two tiles lie along it side by side (leaving 6 m).',
      solution: ['ways(n) = ways(n − 1) + ways(n − 2), with ways(1) = 1 and ways(2) = 2.', '1, 2, 3, 5, 8, 13, 21, <b>34</b>'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Of the first <b>30</b> Fibonacci numbers (1, 1, 2, 3, 5, …), how many are <b>even</b>?',
      template: '{0}', blanks: [{ answer: 10 }],
      hint: 'Write odd (O) or even (E) for the first few: O, O, E, O, O, E, … Why does the pattern repeat?',
      solution: ['odd + odd = even, odd + even = odd, even + odd = odd, so the pattern O, O, E repeats forever.', 'Every 3rd number is even: 30 ÷ 3 = <b>10</b>.'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Now Minh is allowed to climb <b>1, 2 or 3</b> steps at a time. How many ways can he climb <b>6</b> steps?',
      template: '{0} ways', blanks: [{ answer: 24 }],
      hint: 'Now the last move can come from 1, 2 or 3 steps below. ways(1) = 1, ways(2) = 2, ways(3) = 4.',
      solution: ['ways(n) = ways(n − 1) + ways(n − 2) + ways(n − 3).', 'ways(1) = 1, ways(2) = 2, ways(3) = 4 (1+1+1, 1+2, 2+1, 3).', 'ways(4) = 4 + 2 + 1 = 7, ways(5) = 7 + 4 + 2 = 13, ways(6) = 13 + 7 + 4 = <b>24</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The stairs in Block B are broken at <b>step 5</b>: nobody may stand on it. Taking 1 or 2 steps at a time, how many ways can Minh climb <b>10 steps</b>?',
      template: '{0} ways', blanks: [{ answer: 25 }],
      hint: 'He must jump from step 4 straight to step 6. Count the ways to reach step 4, then the ways from step 6 to step 10.',
      solution: ['To avoid step 5, he must step on 4 and then take a 2-step to 6.', 'Ways to reach step 4: 5. Ways from step 6 to step 10 (4 more steps): 5.', 'Total: 5 × 5 = <b>25</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Add up the first <b>10</b> Fibonacci numbers: 1 + 1 + 2 + 3 + 5 + 8 + 13 + 21 + 34 + 55. Then find the 12th Fibonacci number. What do you notice?',
      template: 'Sum = {0} &nbsp; 12th Fibonacci number = {1}', blanks: [{ answer: 143, label: 'sum' }, { answer: 144, label: '12th Fibonacci number' }],
      hint: 'The 11th Fibonacci number is 89.',
      solution: ['1 + 1 + 2 + 3 + 5 + 8 + 13 + 21 + 34 + 55 = <b>143</b>.', 'The 11th is 34 + 55 = 89, and the 12th is 55 + 89 = <b>144</b>.', 'The sum of the first n Fibonacci numbers is always 1 less than the (n + 2)th one!'] },
  ],
  adult: '<b>About this story:</b> the Fibonacci sequence is usually introduced with a famous puzzle about rabbits from 13th-century Italy. Here children discover the same numbers on the stairs of an apartment block, through the key idea of thinking about the <b>last move</b> (a first taste of recursion). <b>GDPT 2018 link:</b> number patterns (dãy số theo quy luật) appear throughout primary exercises; recursive counting is <b>Enrichment</b>.<br><b>Discussion:</b> ask children to find Fibonacci numbers in nature in a park, a flower garden or at the market: count the spirals on a pine cone (Đà Lạt\'s pine forests are full of them) or a pineapple.',
};

export default { p5t02: t02, p5t03: t03, p5t04: t04, p5t05: t05, p5t06: t06, p5t07: t07, p5t08: t08, p5S1: S1 };
