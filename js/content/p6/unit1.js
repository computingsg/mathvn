// P6 Unit 1 · Number Sense — original content, Vietnamese context.
// Topic: numbers below zero (negative numbers, the number line, opposites). Story: adding and subtracting signed numbers.
import { frac } from '../../format.js';
import { svg, T, INK, numberLine } from './draw.js';

const F = (a, b) => frac(a, b);
const N = (a, b) => '−' + F(a, b); // a negative fraction

// A row of function-machine boxes.
function machine(input, ops, output = '?') {
  const boxes = ['IN: ' + input, ...ops, 'OUT: ' + output];
  const w = 84, gap = 22, W = boxes.length * w + (boxes.length - 1) * gap + 12;
  let g = '';
  boxes.forEach((b, i) => {
    const x = 6 + i * (w + gap), end = i === 0 || i === boxes.length - 1;
    g += `<rect x="${x}" y="14" width="${w}" height="44" rx="10" fill="${end ? '#ffc94a' : '#cdeffd'}" stroke="${INK}" stroke-width="2.5"/>` + T(x + w / 2, 42, b, { size: 15 });
    if (i < boxes.length - 1) g += `<path d="M${x + w + 3} 36 h${gap - 8} m-6 -6 l6 6 l-6 6" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  });
  return svg(`0 0 ${W} 72`, g, `Number machine: start with ${input}, then ${ops.join(', then ')}`, `style="max-width:${Math.min(620, W)}px"`);
}

// Quiz Bee scoreboard as a table.
const board = rows => `<table class="tbl"><thead><tr><th>Q</th><th>Result</th><th>Pts</th><th>Score</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td><td class="hl">${r[3]}</td></tr>`).join('')}</tbody></table>`;

const t01 = {
  id: 'p6t01',
  title: 'Numbers Below Zero',
  intro: 'A freezer at −18 °C, a metro platform deep under Hồ Chí Minh City, a diver below the sea. Some numbers live <b>below zero</b>. Learn where they sit on the number line and how to compare them.',
  skills: ['Negative numbers', 'Number line', 'Opposites and distance'],
  img: { src: 'img/p6/t01-banner.webp', alt: 'A cut-away view: two pupils walk along a tree-lined street, and deep below the soil a metro train waits at an underground platform in Hồ Chí Minh City' },
  explore: {
    setup: 'Mai and Mỷ are helping Mai\'s mum at a supermarket in Hồ Chí Minh City. The chiller for milk and tofu shows <b>4 °C</b>. The ice-cream freezer shows <b>−18 °C</b> (we say "negative eighteen" or "minus eighteen").',
    img: { src: 'img/p6/t01-explore.webp', alt: 'Mỷ points at the frosty ice-cream freezer while Mai and her mum, pushing a trolley, stand by the milk chiller in a supermarket' },
    steps: [
      { who: 'chloe', mood: 'think', text: '18 is bigger than 4, so is −18 bigger than 4?' },
      { who: 'leo', mood: 'think', text: 'Which one is <b>colder</b>? The freezer! So −18 °C is the <b>lower</b> temperature. On a number line, numbers get bigger as you go <b>right</b>. Numbers below zero sit to the <b>left</b> of 0.',
        art: () => numberLine(-20, 8, { step: 4, points: [{ v: -18, label: '−18', color: '#4aa8ff' }, { v: 4, label: '4', color: '#3dbb6b' }] }) },
      { who: 'aisyah', text: 'So −18 is to the left of 4, which means <b>−18 &lt; 4</b>. Every negative number is smaller than 0, and 0 is smaller than every positive number.' },
      { who: 'leo', mood: 'teach', text: 'Numbers to the right of 0 are <b>positive</b> (we can write +4 or just 4). Numbers to the left are <b>negative</b> and always carry a "−". Decimals and fractions can be negative too, like −2.5 and ' + N(1, 2) + '. And <b>0 is neither</b> positive nor negative.',
        art: () => `<table class="tbl"><thead><tr><th>Negative</th><th>Neither</th><th>Positive</th></tr></thead><tbody><tr><td>−18, −2.5, ${N(1, 2)}</td><td>0</td><td>4, +8, 3.5, ${F(3, 4)}</td></tr></tbody></table>` },
      { who: 'chloe', mood: 'think', text: 'Then which is smaller, ' + N(1, 2) + ' or ' + N(3, 4) + '?' },
      { who: 'leo', text: 'Put them on the line. ' + N(3, 4) + ' is <b>further left</b> of 0, so it is smaller: ' + N(3, 4) + ' &lt; ' + N(1, 2) + '. For negative numbers, the bigger the size, the <b>smaller</b> the number, just like −18 °C is colder than −5 °C.',
        art: () => numberLine(-1, 1, { step: 1, minor: 0.25, points: [{ v: -0.75, label: '−¾' }, { v: -0.5, label: '−½', color: '#ffc94a' }] }) },
      { who: 'arjun', text: '3 and −3 are both 3 steps from 0. They are <b>opposites</b>. And from −18 up to 4 is 18 steps to reach 0, then 4 more: the chiller is <b>22 degrees</b> warmer.' },
      { who: 'leo', mood: 'happy', text: 'One last tip: if a point moves 2 units and nobody says which way, <b>check both ways</b>. From −1 it could land on −3 or on 1.',
        art: () => numberLine(-4, 2, { points: [{ v: -1, label: 'start', color: '#ffc94a', below: true }, { v: -3 }, { v: 1, color: '#0f9d94' }], arrows: [{ from: -1, to: -3, text: '2 left' }, { from: -1, to: 1, text: '2 right', color: '#0f9d94' }] }) },
    ],
  },
  keys: [
    { title: 'Positive, negative, neither', text: 'Numbers greater than 0 are <b>positive</b>. Numbers less than 0 are <b>negative</b> and are written with "−", for example −7, −0.4, ' + N(2, 3) + '. <b>0</b> is neither.' },
    { title: 'Left is smaller', text: 'On a number line, numbers increase to the right: −5 &lt; −2 &lt; 0 &lt; 3. Among negative numbers, the one further from 0 is the <b>smaller</b> one: −9 &lt; −4.' },
    { title: 'Opposites and distance', text: '4 and −4 are <b>opposites</b>: both are 4 units from 0. The distance between two points is the bigger number minus the smaller one. From −3 to 5 is 3 + 5 = 8 units.' },
    { title: 'Moving along the line', text: 'Moving <b>right</b> makes the number bigger; moving <b>left</b> makes it smaller. If the direction is not given, check <b>both</b> directions.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'mcq', prompt: 'Y Đăm copied these readings into his science journal. Which of them are <b>negative</b> numbers? Choose all that apply.',
      options: ['−4.2', '0', '+8', N(2, 5), '3.5', '−15'], answer: [0, 3, 5],
      hint: 'A negative number is less than 0 and has a "−" sign in front. Is 0 positive or negative?',
      solution: ['−4.2, ' + N(2, 5) + ' and −15 are all less than 0, so they are negative.', '+8 and 3.5 are positive.', '0 is <b>neither</b> positive nor negative.', 'Answer: <b>−4.2, ' + N(2, 5) + ' and −15</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'At a supermarket in Hà Nội, the frozen-food freezer is at <b>−18 °C</b> and the drinks chiller is at <b>4 °C</b>. How many degrees warmer is the chiller than the freezer?',
      art: numberLine(-20, 8, { step: 4, points: [{ v: -18, label: '−18', color: '#4aa8ff' }, { v: 4, label: '4', color: '#3dbb6b' }] }),
      template: 'The chiller is {0}°C warmer.', blanks: [{ answer: 22 }],
      hint: 'Count the steps from −18 up to 0, then from 0 up to 4.',
      solution: ['From −18 °C up to 0 °C is 18 degrees.', 'From 0 °C up to 4 °C is 4 more degrees.', '18 + 4 = <b>22 °C</b>'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Compare the numbers. Choose &lt;, = or &gt;.',
      pairs: [['−7', '−3', '<'], ['−2.5', '−2.05', '<'], ['0', '−0.1', '>'], [N(1, 2), N(1, 3), '<']],
      hint: 'Picture a number line: the number further to the left is smaller. For negative numbers, the one with the bigger size is further left.',
      solution: ['−7 is further left than −3, so −7 &lt; −3.', '2.5 &gt; 2.05, so −2.5 is further left: −2.5 &lt; −2.05.', 'Every negative number is less than 0: 0 &gt; −0.1.', F(1, 2) + ' = 0.5 is bigger than ' + F(1, 3) + ' ≈ 0.33, so ' + N(1, 2) + ' &lt; ' + N(1, 3) + '.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mỷ drew a number line on the school playground with chalk. Her marker is at <b>−1.5</b>. She moves it <b>4 units</b>, but she forgot which way. Where could it end up?',
      art: numberLine(-6, 3, { points: [{ v: -1.5, label: '−1.5', color: '#ffc94a' }] }),
      template: 'It could end at {0} or at {1}. (Write the smaller number first.)',
      blanks: [{ answer: -5.5, signed: true, label: 'smaller end point' }, { answer: 2.5, signed: true, label: 'larger end point' }],
      hint: 'Moving left means subtract 4. Moving right means add 4. Work out both.',
      solution: ['Left: −1.5 − 4 = −5.5.', 'Right: −1.5 + 4 = 2.5.', 'So the marker ends at <b>−5.5</b> or <b>2.5</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'The numbers <i>a</i> and <i>b</i> are marked on the number line. Which list puts <i>a</i>, −<i>a</i>, <i>b</i>, −<i>b</i>, 1 and −1 in order from <b>smallest to largest</b>?',
      art: numberLine(-2, 2, { minor: 0.2, points: [{ v: -0.4, label: 'b', color: '#7b61ff' }, { v: 1.6, label: 'a' }], label: 'Number line from −2 to 2: b lies between −1 and 0, close to 0; a lies between 1 and 2' }),
      options: ['−<i>a</i> &lt; −1 &lt; <i>b</i> &lt; −<i>b</i> &lt; 1 &lt; <i>a</i>', '−1 &lt; −<i>a</i> &lt; <i>b</i> &lt; −<i>b</i> &lt; 1 &lt; <i>a</i>', '−<i>a</i> &lt; −1 &lt; −<i>b</i> &lt; <i>b</i> &lt; 1 &lt; <i>a</i>', '<i>b</i> &lt; −<i>a</i> &lt; −1 &lt; 1 &lt; −<i>b</i> &lt; <i>a</i>'],
      answer: 0,
      hint: '−<i>a</i> is the opposite of <i>a</i>: the same distance from 0 on the other side. <i>b</i> is negative, so −<i>b</i> is positive.',
      solution: ['<i>a</i> is between 1 and 2, so −<i>a</i> is between −2 and −1.', '<i>b</i> is between −1 and 0, so −<i>b</i> is between 0 and 1.', 'Reading left to right: −<i>a</i>, −1, <i>b</i>, −<i>b</i>, 1, <i>a</i>.', 'Answer: <b>−<i>a</i> &lt; −1 &lt; <i>b</i> &lt; −<i>b</i> &lt; 1 &lt; <i>a</i></b>'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Arrange these numbers from <b>smallest to largest</b>.<br><b>P</b> = ' + N(11, 12) + ' &nbsp; <b>Q</b> = ' + N(101, 102) + ' &nbsp; <b>R</b> = ' + N(1001, 1002),
      options: ['R &lt; Q &lt; P', 'P &lt; Q &lt; R', 'Q &lt; P &lt; R', 'They are all equal.'],
      answer: 0,
      hint: 'Each fraction is 1 minus a small piece: ' + F(11, 12) + ' = 1 − ' + F(1, 12) + '. Which fraction is closest to 1? Then which negative number is closest to −1?',
      solution: [F(11, 12) + ' = 1 − ' + F(1, 12) + ', ' + F(101, 102) + ' = 1 − ' + F(1, 102) + ', ' + F(1001, 1002) + ' = 1 − ' + F(1, 1002) + '.', F(1, 1002) + ' is the smallest piece, so ' + F(1001, 1002) + ' is the biggest of the three fractions.', 'For negative numbers, the bigger size is the <b>smaller</b> number, so R = ' + N(1001, 1002) + ' is the smallest and P = ' + N(11, 12) + ' is the largest.', 'Answer: <b>R &lt; Q &lt; P</b>'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Ngọc is scuba diving off Côn Đảo. She is <b>14 m below</b> sea level. She swims <b>up 9 m</b>, then <b>down 6 m</b> to look at some coral. Write her new position as a number, using − for below sea level.',
      template: 'Her position: {0} m', blanks: [{ answer: -11, signed: true }],
      hint: 'Start at −14. Going up means add; going down means subtract.',
      solution: ['Start: −14 m.', 'Up 9 m: −14 + 9 = −5 m.', 'Down 6 m: −5 − 6 = −11 m.', 'She is at <b>−11 m</b> (11 m below sea level).'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Minh spilt chocolate milk on his number line. The stain starts at <b>−17¾</b> and ends at <b>9⅓</b>. How many <b>whole numbers</b> are hidden under the stain?',
      art: numberLine(-20, 12, { step: 32, tickLabels: false, blot: [-17.75, 9.333], labelEnds: ['−17¾', '9⅓'], label: 'A brown chocolate-milk stain covering a number line from −17¾ to 9⅓' }),
      template: 'Whole numbers hidden: {0}', blanks: [{ answer: 27 }],
      hint: 'Count in three parts: the negative whole numbers, zero, and the positive whole numbers under the stain.',
      solution: ['Negative whole numbers: −17, −16, …, −1. That is <b>17</b> numbers (−18 is outside the stain).', 'Zero: <b>1</b> number.', 'Positive whole numbers: 1, 2, …, 9. That is <b>9</b> numbers (10 is outside).', '17 + 1 + 9 = <b>27</b>'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'At the school fair, a game token starts at point A on a number line. It moves <b>9 units left</b>, then <b>3 units right</b>, and stops at point B. A and B are the <b>same distance from 0</b>. Which numbers are A and B?',
      art: numberLine(-5, 5, {}),
      template: 'A = {0} &nbsp; B = {1}', blanks: [{ answer: 3, signed: true, label: 'A' }, { answer: -3, signed: true, label: 'B' }],
      hint: 'Altogether the token moves 9 − 3 = 6 units left. Two points the same distance from 0 (but not the same point) are opposites. Which pair of opposites is 6 units apart?',
      solution: ['Overall the token moves 9 − 3 = <b>6 units left</b>, so B is 6 less than A.', 'A and B are different points the same distance from 0, so they are opposites, one on each side of 0.', 'Opposites 6 units apart are 3 units each side of 0: A is on the right and B on the left.', 'A = <b>3</b>, B = <b>−3</b>. Check: 3 − 9 + 3 = −3 ✓'] },
  ],
  adult: '<b>GDPT 2018 link:</b> negative numbers are <b>not</b> part of primary mathematics in Vietnam; integers (số nguyên) and the number line are <b>Grade 6</b> content, the first year of lower secondary (THCS), so this topic is core for Grade 6. It uses everyday Vietnamese contexts: freezer temperatures, depths below sea level and school-fair games. Pupils already know the number line, decimals and fractions from Grades 4 to 5. (Negative decimals and fractions, as in questions c and f, are formally Grade 7 rational numbers.)<br><b>Common mistakes:</b> thinking −18 is bigger than 4 because 18 &gt; 4; thinking ' + N(1, 3) + ' is smaller than ' + N(1, 2) + '; counting only one direction when a move has no direction given; forgetting 0 when counting whole numbers across zero.<br><b>Tip:</b> use a thermometer or a lift panel as a vertical number line. "Colder is smaller" and "further below is smaller" make the ordering feel natural.',
};

const S1 = {
  id: 'p6S1',
  title: 'The Maths Quiz Scoreboard',
  intro: 'In the Grade 6 maths quiz, a wrong answer costs points, and a team can sink <b>below zero</b>! Follow Class 6A1 as they climb back, and discover the rules for adding and subtracting negative numbers.',
  skills: ['Adding negatives', 'Subtracting negatives', 'Number machines'],
  img: { src: 'img/p6/s1-banner.webp', alt: 'Teams of pupils at tables in a decorated school hall raise blank answer boards while a teacher at a lectern runs the quiz' },
  explore: {
    setup: 'It is the Grade 6 inter-class maths quiz in the school hall. A correct answer scores <b>+10</b>, a wrong answer scores <b>−5</b> and a pass scores 0. Every team starts at 0. Class 6A1 (Y Đăm, Mai, Minh and Mỷ) has a shaky start, but they stay calm and keep going.',
    img: { src: 'img/p6/s1-explore.webp', alt: 'Y Đăm, Mai, Minh and Mỷ think hard at their team table during the inter-class maths quiz while a teacher reads a question on the stage' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'We got the first two questions wrong! 0 + (−5) + (−5) = <b>−10</b>. We are 10 points below zero!',
        art: () => board([['1', 'wrong', '−5', '−5'], ['2', 'wrong', '−5', '−10']]) },
      { who: 'leo', mood: 'teach', text: 'Adding a negative number moves you <b>left</b> on the number line. Two negatives both pull left, so add their sizes and keep the minus sign: (−5) + (−5) = −10. <b>Same signs: add the sizes, keep the sign.</b>' },
      { who: 'aisyah', mood: 'happy', text: 'Then we got Q3 and Q4 right! (−10) + (+10) = 0, back to zero. Then 0 + (+10) = <b>+10</b>.',
        art: () => numberLine(-12, 12, { step: 4, minor: 2, points: [{ v: -10, label: '−10', color: '#4aa8ff', below: true }, { v: 10, label: '+10', color: '#3dbb6b', below: true }], arrows: [{ from: -10, to: 0, text: '+10', color: '#0f9d94' }, { from: 0, to: 10, text: '+10', color: '#0f9d94' }] }) },
      { who: 'leo', mood: 'think', text: 'When the signs are <b>different</b>, they pull in opposite directions. Subtract the smaller size from the bigger size, and give the answer the sign of the bigger size. (+10) + (−25): 25 is bigger, so the answer is negative: <b>−15</b>.' },
      { who: 'chloe', mood: 'happy', text: 'Ms Hạnh, the quizmaster, says Q2 had a mistake, so she <b>takes away</b> our −5 penalty. Our score goes <b>up</b> by 5!' },
      { who: 'leo', mood: 'teach', text: 'Exactly! <b>Subtracting a negative is the same as adding a positive</b>: (+10) − (−5) = (+10) + (+5) = 15. Taking away a penalty is as good as winning a bonus.',
        art: () => board([['1', 'wrong', '−5', '−5'], ['2', 'wrong', '−5', '−10'], ['3', 'correct', '+10', '0'], ['4', 'correct', '+10', '+10'], ['2', 'penalty removed', '− (−5)', '+15']]) },
      { who: 'weiming', mood: 'think', text: 'So subtracting a positive must be the same as adding a negative: (−3) − (+8) = (−3) + (−8) = <b>−11</b>. Every subtraction can become an addition!' },
    ],
  },
  keys: [
    { title: 'Same signs', text: 'Add the sizes and keep the sign: (+6) + (+9) = 15, (−7) + (−9) = −16.' },
    { title: 'Different signs', text: 'Subtract the smaller size from the bigger one. The answer takes the sign of the bigger size: (+12) + (−20) = −8, (−5) + (+14) = 9.' },
    { title: 'Turn subtraction into addition', text: 'Subtracting a number is adding its opposite: 6 − (−4) = 6 + 4 = 10, and (−3) − (+8) = (−3) + (−8) = −11.' },
    { title: 'Group smartly', text: 'With a long list, add all the positives, add all the negatives, then combine. Opposites such as (+7) and (−7) cancel to 0.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Add.',
      template: '(−7) + (−12) = {0}<br>(+15) + (−22) = {1}<br>0 + (−19) = {2}',
      blanks: [{ answer: -19, signed: true }, { answer: -7, signed: true }, { answer: -19, signed: true }],
      hint: 'Same signs: add the sizes and keep the sign. Different signs: subtract the sizes and take the sign of the bigger size.',
      solution: ['Same signs: 7 + 12 = 19, keep "−": <b>−19</b>.', 'Different signs: 22 − 15 = 7, and 22 is the bigger size, so the answer is negative: <b>−7</b>.', 'Adding to 0 changes nothing: <b>−19</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Subtract. (Turn each subtraction into an addition first.)',
      template: '(−30) − (+8) = {0}<br>(−9) − (−14) = {1}<br>(+6) − (+13) = {2}',
      blanks: [{ answer: -38, signed: true }, { answer: 5, signed: true }, { answer: -7, signed: true }],
      hint: 'Subtracting a number is the same as adding its opposite. For example, − (+8) becomes + (−8).',
      solution: ['(−30) + (−8) = <b>−38</b>', '(−9) + (+14) = <b>5</b>', '(+6) + (−13) = <b>−7</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'In the maths quiz (correct +10, wrong −5), Class 6A2 answers five questions: <b>wrong, wrong, correct, wrong, correct</b>. They start at 0.',
      template: 'Final score: {0}<br>Lowest score during the round: {1}',
      blanks: [{ answer: 5, signed: true, label: 'final score' }, { answer: -10, signed: true, label: 'lowest score' }],
      hint: 'Write down the running score after each question, like a scoreboard.',
      solution: ['After each question: −5, −10, 0, −5, +5.', 'Final score: <b>5</b>.', 'Lowest score: <b>−10</b> (after the second question).'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Work this out the smart way.<br>(−6) + (+19) + (+11) + (−14)',
      template: 'Answer: {0}', blanks: [{ answer: 10, signed: true }],
      hint: 'Add the two positive numbers together, and the two negative numbers together. Then combine.',
      solution: ['Positives: 19 + 11 = 30.', 'Negatives: (−6) + (−14) = −20.', '30 + (−20) = <b>10</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Nghé built a number machine for the maths quiz warm-up. What number comes out?',
      art: machine('−9', ['+7', '+(−12)', '−(−5)', '+(−3)']),
      template: 'OUT: {0}', blanks: [{ answer: -12, signed: true }],
      hint: 'Go one box at a time and write down the number after each step. Remember: −(−5) is the same as +5.',
      solution: ['−9 + 7 = −2', '−2 + (−12) = −14', '−14 − (−5) = −14 + 5 = −9', '−9 + (−3) = <b>−12</b>'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which of these give a <b>negative</b> answer? Choose all that apply.',
      options: ['(+4) + (−9)', '(−4) − (−9)', '(−2) + (−3)', '(+7) − (+10)', '0 − (−6)'], answer: [0, 2, 3],
      hint: 'Work each one out, or think: which way does each step move on the number line?',
      solution: ['(+4) + (−9) = −5 ✓', '(−4) − (−9) = −4 + 9 = 5 ✗', '(−2) + (−3) = −5 ✓', '(+7) − (+10) = −3 ✓', '0 − (−6) = 0 + 6 = 6 ✗'] },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Final quiz scores: 6A1 <b>+25</b>, 6A2 <b>−15</b>, 6A3 <b>+40</b>, 6A4 <b>−20</b>. How many points ahead of the last-placed team is the winning team?',
      template: '{0} points', blanks: [{ answer: 60 }],
      hint: 'Find the highest and the lowest score. The gap between them is the bigger number minus the smaller one.',
      solution: ['Winner: 6A3 with +40. Last: 6A4 with −20.', '40 − (−20) = 40 + 20 = <b>60</b> points.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Class 6A3 answered <b>all 12</b> questions in a practice round (no passes). A correct answer scores +10 and a wrong one scores −5. Their final score was <b>−15</b>. How many questions did they get correct?',
      template: 'Correct answers: {0}', blanks: [{ answer: 3 }],
      hint: 'Suppose all 12 were wrong. What would the score be? Each time you change one wrong answer into a correct one, how much does the score go up?',
      solution: ['If all 12 were wrong: 12 × (−5) = −60.', 'Changing one wrong answer into a correct one raises the score by 5 + 10 = 15.', 'The score must rise from −60 to −15: that is 45 points.', '45 ÷ 15 = <b>3</b> correct. Check: 3 × 10 + 9 × (−5) = 30 − 45 = −15 ✓'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'In the final round, a correct answer scores <b>+20</b> and a wrong answer scores <b>−10</b>. Class 6A4 is on <b>−35</b> before the final round, which has <b>4 questions</b>, and they must answer every question. What is the <b>smallest</b> number of correct answers they need to finish with a <b>positive</b> score?',
      template: 'At least {0} correct', blanks: [{ answer: 3 }],
      hint: 'Try 1, 2, 3 and 4 correct answers out of 4, and work out the final score each time.',
      solution: ['2 correct, 2 wrong: −35 + 40 − 20 = −15 (still negative).', '3 correct, 1 wrong: −35 + 60 − 10 = +15 (positive!).', 'So they need at least <b>3</b> correct answers.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> adding and subtracting integers (phép cộng, phép trừ số nguyên) is <b>Grade 6</b> content in Vietnam (lower secondary, THCS), not part of primary mathematics. This story page teaches it through a class maths-quiz scoreboard, which most pupils know from school contests such as "Rung chuông vàng".<br><b>Where the idea comes from:</b> the earliest known written rules for adding and subtracting positive and negative quantities are in the ancient Chinese text <i>The Nine Chapters on the Mathematical Art</i>, which used red and black counting rods for the two kinds of numbers.<br><b>Common mistakes:</b> (−7) + (−12) = 19 or −5 (mixing up the two rules); treating 6 − (−4) as 2; forgetting that a negative running score can still rise above zero. Question h can also be solved with the supposition method (giả thiết tạm) from primary enrichment.<br><b>Tip:</b> let your child keep score in a family game with penalties, and say each step aloud: "minus a minus is a plus because a penalty is taken away".',
};

export default { p6t01: t01, p6S1: S1 };
