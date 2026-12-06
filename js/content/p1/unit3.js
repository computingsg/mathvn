// P1 Unit 3 · Symbol Sense — original content, Vietnamese context.
// Topics: choosing + or − (and comparing with >, <, =); filling in numbers to make > and < true.
import { svg, T, INK, numberLine } from './draw.js';

// a row of number cards with empty sign circles between them; items: numbers or '○' or '=' etc.
export function cards(items, { label = '' } = {}) {
  let g = '', x = 8;
  items.forEach(it => {
    const s = String(it);
    if (s === '○' || s === '?') {
      g += `<circle cx="${x + 18}" cy="34" r="15" fill="#fff4d1" stroke="#ff6b5b" stroke-width="2" stroke-dasharray="4 3"/>`;
      x += 40;
    } else if (/^[=+−<>]$/.test(s)) {
      g += T(x + 12, 42, s, { size: 24, font: 'Baloo 2, sans-serif' });
      x += 28;
    } else {
      const w = 22 + s.length * 14;
      g += `<rect x="${x}" y="12" width="${w}" height="44" rx="8" fill="#fff" stroke="${INK}" stroke-width="2"/>` + T(x + w / 2, 43, s, { size: 24, font: 'Baloo 2, sans-serif' });
      x += w + 8;
    }
  });
  return svg(`0 0 ${x + 6} 66`, g, label || 'number cards', `style="max-width:${Math.min((x + 6) * 1.1, 440)}px"`);
}

// ---------- t07 · Using + and − ----------
const t07 = {
  id: 'p1t07',
  title: 'Using + and − Signs',
  intro: '<b>+</b> means put together, so the answer gets <b>bigger</b>. <b>−</b> means take away, so the answer gets <b>smaller</b>. <b>&gt;</b> means "is greater than", <b>&lt;</b> means "is less than" and <b>=</b> means "is the same as". To choose a sign, ask: did the number go <b>up</b> or <b>down</b>?',
  skills: ['Up means +, down means −', 'Work out both sides first', 'Try and check'],
  img: { src: 'img/p1/t07-banner.webp', alt: 'A teacher holds up a plus card and a minus card while Grade 1 pupils raise their hands.' },
  explore: {
    setup: 'In class, Ms Hạnh holds up two missing-sign cards: <b>4 ○ 5 = 9</b> and <b>7 ○ 2 = 5</b>. Then she writes <b>7 + 5 ○ 11</b>. Which signs go in the circles?',
    img: { src: 'img/p1/t07-explore.webp', alt: 'A smiling teacher holds up a card in front of a whiteboard. Y Đăm and Mỷ raise their hands at their desk.' },
    art: () => cards([4, '○', 5, '=', 9]) + cards([7, '○', 2, '=', 5]),
    steps: [
      { who: 'arjun', mood: 'think', text: '4 and 5 make 9. The answer is bigger than both numbers…' },
      { who: 'leo', mood: 'teach', text: 'Yes! When the answer goes <b>up</b>, we put things together: <b>4 + 5 = 9</b>.' },
      { who: 'chloe', text: '7 went <b>down</b> to 5. So we took 2 away: <b>7 − 2 = 5</b>.' },
      { who: 'leo', mood: 'teach', text: 'Now 7 + 5 ○ 11. Work out the left side first: 7 + 5 = 12. Is 12 bigger or smaller than 11?' },
      { who: 'aisyah', mood: 'happy', text: '12 is bigger, so <b>7 + 5 &gt; 11</b>. The open mouth eats the bigger number!' },
    ],
  },
  keys: [
    { title: 'Up', text: 'If the answer is bigger than the first number, try +.' },
    { title: 'Down', text: 'If the answer is smaller than the first number, try −.' },
    { title: 'Both sides', text: 'Work out each side before you choose &gt;, &lt; or =.' },
    { title: 'Check', text: 'Put your signs in and work it out again.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Fill in + or −.', template: '6 {0} 3 = 9', blanks: [{ answer: ['+'], kind: 'text', label: 'sign' }],
      hint: '9 is bigger than 6.', solution: ['The answer went up from 6 to 9.', '<b>6 + 3 = 9</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Fill in + or −.', template: '9 {0} 4 = 5', blanks: [{ answer: ['−', '-'], kind: 'text', label: 'sign' }],
      hint: '5 is smaller than 9.', solution: ['The answer went down from 9 to 5.', '<b>9 − 4 = 5</b>.'] },
    { id: 'c', level: 1, type: 'compare', prompt: 'Compare. Choose &lt;, = or &gt;.',
      pairs: [['7 + 5', '11', '>'], ['15 − 6', '9', '='], ['8 + 8', '17', '<'], ['20 − 9', '12', '<']],
      hint: 'Work out the side with the sign first.', solution: ['7 + 5 = 12 &gt; 11', '15 − 6 = 9', '8 + 8 = 16 &lt; 17', '20 − 9 = 11 &lt; 12'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Fill in + or −.', template: '10 {0} 4 {1} 3 = 9',
      blanks: [{ answer: ['−', '-'], kind: 'text', label: 'first sign' }, { answer: ['+'], kind: 'text', label: 'second sign' }],
      hint: 'Try all four ways: ++, +−, −+, −−.', solution: ['10 + 4 + 3 = 17, 10 + 4 − 3 = 11, 10 − 4 − 3 = 3.', '<b>10 − 4 + 3 = 9</b> ✓'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Fill in + or −.', template: '9 {0} 3 {1} 2 = 14',
      blanks: [{ answer: ['+'], kind: 'text', label: 'first sign' }, { answer: ['+'], kind: 'text', label: 'second sign' }],
      hint: '14 is bigger than 9. How much bigger?', solution: ['14 is 5 more than 9, and 3 + 2 = 5.', '<b>9 + 3 + 2 = 14</b>.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which number sentence is <b>true</b>?',
      options: ['6 + 7 &gt; 14', '18 − 9 &lt; 10', '5 + 5 = 11', '12 − 4 &gt; 9'], answer: 1,
      hint: 'Work out each left side.', solution: ['6 + 7 = 13, not more than 14. 5 + 5 = 10, not 11. 12 − 4 = 8, not more than 9.', '18 − 9 = 9, and <b>9 &lt; 10</b> ✓'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Fill in + or −.', template: '1 {0} 2 {1} 3 {2} 4 = 4',
      blanks: [{ answer: ['+'], kind: 'text', label: 'first sign' }, { answer: ['−', '-'], kind: 'text', label: 'second sign' }, { answer: ['+'], kind: 'text', label: 'third sign' }],
      hint: '1 + 2 + 3 + 4 = 10. That is 6 too many. Which number, taken away instead of added, makes 6 less?', solution: ['Changing + 3 into − 3 makes the total 6 less: 10 − 6 = 4.', '<b>1 + 2 − 3 + 4 = 4</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Fill in + or −.', template: '15 {0} 4 {1} 3 {2} 2 = 12',
      blanks: [{ answer: ['−', '-'], kind: 'text', label: 'first sign' }, { answer: ['+'], kind: 'text', label: 'second sign' }, { answer: ['−', '-'], kind: 'text', label: 'third sign' }],
      hint: '12 is 3 less than 15. Which mix of 4, 3 and 2 makes 3 less?', solution: ['Take away 4, add 3, take away 2: 15 − 4 = 11, 11 + 3 = 14, 14 − 2 = 12.', '<b>15 − 4 + 3 − 2 = 12</b>.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'What is the <b>biggest</b> number that makes this true?', template: '9 + {0} &lt; 15',
      blanks: [{ answer: 5 }], hint: '9 + 6 = 15, which is not less than 15.', solution: ['9 + 6 = 15 is too big.', '9 + 5 = 14 &lt; 15, so the biggest is <b>5</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Within the GDPT 2018 Grade 1 programme (comparing numbers with &gt;, &lt; and =; adding and subtracting within 100 without regrouping). Sums that cross ten (7 + 5, 15 − 6) are formally Grade 2. Multi-sign puzzles (d, e, g, h) are Enrichment.<br><b>Common mistakes:</b> comparing only the first numbers instead of working out each side; choosing a sign from the first two numbers without checking the whole sentence.<br><b>Tip:</b> make sign cards (+, −, &gt;, &lt;, =) and let your child slot them into number sentences built from playing cards.',
};

// ---------- t08 · Filling in with > and < ----------
const t08 = {
  id: 'p1t08',
  title: 'Filling In with > and <',
  intro: 'In <b>3 + □ &lt; 8</b>, many numbers could go in the box. Find the number that makes the two sides <b>equal</b> first: 3 + 5 = 8. To be <b>less than</b> 8, the box must be <b>smaller</b> than 5. Then list the numbers that work.',
  skills: ['Find the "equal" number first', 'Then go smaller or bigger', 'Count the numbers that work'],
  img: { src: 'img/p1/t08-banner.webp', alt: 'Four pupils in the school canteen laugh over picture cards of fruit and animals.' },
  explore: {
    setup: 'Minh plays a card game. He needs <b>3 + □ &lt; 8</b>. Which cards from <b>1</b> to <b>9</b> can he put in the box? What is the <b>biggest</b> card he can use?',
    art: () => numberLine(0, 10, { points: [1, 2, 3, 4].map(v => ({ v, color: '#3dbb6b' })).concat([{ v: 5, color: '#ff6b5b', label: '= 8' }]), label: 'Number line from 0 to 10: 1, 2, 3 and 4 marked green, 5 marked red because 3 + 5 = 8' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'I\'ll just try cards one by one…' },
      { who: 'leo', mood: 'teach', text: 'Here\'s a quicker way. Which card makes it <b>equal</b>? 3 + 5 = 8.' },
      { who: 'chloe', text: 'We want <b>less than</b> 8, so the card must be smaller than 5: 1, 2, 3 or 4.' },
      { who: 'leo', mood: 'teach', text: 'So <b>4</b> cards work, and the biggest one is <b>4</b>. Check: 3 + 4 = 7, and 7 &lt; 8 ✓.' },
      { who: 'weiming', mood: 'happy', text: 'And 5 doesn\'t work, because 3 + 5 = 8 is <b>equal</b>, not less!' },
    ],
  },
  keys: [
    { title: 'Equal first', text: 'Find the number that makes both sides the same.' },
    { title: 'Less than', text: 'Then step down: numbers smaller than that one work.' },
    { title: 'Greater than', text: 'Or step up: numbers bigger than that one work.' },
    { title: 'Equal is not enough', text: 'The "equal" number itself does not make &lt; or &gt; true.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What is the <b>biggest</b> number that makes this true?', template: '6 + {0} &lt; 10',
      blanks: [{ answer: 3 }], hint: '6 + 4 = 10 is equal.', solution: ['6 + 4 = 10 is equal, so the box must be smaller than 4.', 'The biggest is <b>3</b>: 6 + 3 = 9 &lt; 10.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the <b>smallest</b> number that makes this true?', template: '{0} − 4 &gt; 5',
      blanks: [{ answer: 10 }], hint: '9 − 4 = 5 is equal.', solution: ['9 − 4 = 5 is equal, so the box must be bigger than 9.', 'The smallest is <b>10</b>: 10 − 4 = 6 &gt; 5.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'How many numbers from <b>1</b> to <b>9</b> make this true? <b>□ + 2 &gt; 8</b>', template: '{0} numbers',
      blanks: [{ answer: 3 }], hint: '6 + 2 = 8 is equal.', solution: ['The box must be bigger than 6.', '7, 8 and 9: <b>3</b> numbers.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'What is the <b>biggest</b> digit that makes this true?', template: '3{0} &lt; 37',
      blanks: [{ answer: 6 }], hint: 'The tens are the same. Compare the ones.', solution: ['Both numbers have 3 tens.', 'The ones digit must be less than 7, so the biggest is <b>6</b>: 36 &lt; 37.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'The <b>same</b> number goes in both boxes. What is the <b>biggest</b> number that works? <b>□ + □ &lt; 9</b>', template: '{0}',
      blanks: [{ answer: 4 }], hint: 'Try doubles: 4 + 4, 5 + 5.', solution: ['4 + 4 = 8 &lt; 9 ✓. 5 + 5 = 10 is too big.', 'The biggest is <b>4</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A number makes <b>both</b> of these true: <b>5 + □ &lt; 12</b> and <b>□ &gt; 4</b>. How many whole numbers could it be?', template: '{0}',
      blanks: [{ answer: 2 }], hint: 'First rule: smaller than 7. Second rule: bigger than 4.', solution: ['5 + 7 = 12, so the number is smaller than 7. It is also bigger than 4.', 'It could be 5 or 6: <b>2</b> numbers.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The <b>same</b> digit goes in both boxes: <b>4□ &gt; □5</b>. What is the <b>biggest</b> digit that works?', template: '{0}',
      blanks: [{ answer: 3 }], hint: 'Try 3: is 43 &gt; 35? Try 4: is 44 &gt; 45?', solution: ['3: 43 &gt; 35 ✓. 4: 44 &gt; 45 ✗.', 'Bigger digits make □5 even bigger, so the biggest is <b>3</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'The <b>same</b> number goes in both boxes: <b>15 − □ &gt; 6 + □</b>. What is the <b>biggest</b> number that works?', template: '{0}',
      blanks: [{ answer: 4 }], hint: 'Try 4: 15 − 4 and 6 + 4. Then try 5.', solution: ['4: 11 &gt; 10 ✓. 5: 10 &gt; 11 ✗.', 'The biggest is <b>4</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Grade 1 (comparing and ordering numbers within 100; adding and subtracting). Grade 1 textbooks have pupils fill a box to make a comparison true; finding all the numbers that work is Enrichment, and inequalities with letters come only in lower secondary.<br><b>Common mistakes:</b> including the number that makes both sides equal; forgetting that a 2-digit number like □5 cannot start with 0.<br><b>Tip:</b> always say "find the equal one first, then step up or down".',
};

export default { p1t07: t07, p1t08: t08 };
