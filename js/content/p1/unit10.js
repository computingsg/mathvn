// P1 Unit 10 · Challenge Zone — original content, Vietnamese context. Mixed problems from the whole Grade 1 course.
import { bars } from '../p2/unit8.js';
import * as A from '../../art.js';

const U = (n, fill, text = '') => ({ n, fill, text });

const CZ = {
  id: 'p1CZ',
  title: 'Mixed Challenge Problems',
  intro: 'Your Grade 1 toolbox is full: tens and ones, balances, making tens, shapes, patterns, counting in order, queues, bar models (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks) and working backwards. These problems don\'t tell you which tool to use. Read carefully, choose a tool, and check your answer.',
  skills: ['Choosing a tool', 'Drawing a picture', 'Checking'],
  art: () => A.svg('0 0 360 220', `<rect width="360" height="220" rx="18" fill="#e6f4ff"/>${A.cloud(60, 40)}${A.cloud(280, 30, .8)}<path d="M180 18 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="#ffd200" stroke="#2b2d42" stroke-width="2.5"/><rect x="0" y="190" width="360" height="30" fill="#b8e6c4"/>${A.kid('aisyah', { x: 50, y: 96, s: .8, pose: 'cheer' })}${A.kid('weiming', { x: 115, y: 98, s: .8, pose: 'wave' })}${A.leo({ x: 180, y: 98, s: .82, pose: 'wave' })}${A.kid('arjun', { x: 245, y: 98, s: .8, pose: 'wave', flip: true })}${A.kid('chloe', { x: 310, y: 96, s: .8, pose: 'cheer' })}`, 'Nghé the buffalo calf and four friends cheer under a shining star'),
  explore: {
    title: 'Which Tool?',
    setup: 'At the Hà Nội Botanical Garden (Vườn Bách Thảo), Mỷ and Minh collect <b>16</b> leaves altogether. Mỷ has <b>4 more</b> than Minh. Then Mỷ gives Minh some leaves so that they have the <b>same</b>. How many does she give him?',
    img: { src: 'img/p1/cz-explore.webp', alt: 'In the Hà Nội Botanical Garden, Mỷ holds a bunch of leaves while Minh kneels beside a basket of leaves.' },
    art: () => bars([{ name: 'Minh', segs: [U(6, '#3dbb6b', '?')] }, { name: 'Mỷ', segs: [U(6, '#3dbb6b', '?'), U(2, '#ff6b5b'), U(2, '#ffd27a')] }], { u: 24, braces: [{ row: 1, from: 6, to: 10, text: '4 more', top: true }], label: 'Bar model: Minh one part; Mỷ one part and 4 more; 16 altogether' }),
    steps: [
      { who: 'leo', mood: 'teach', text: '1. Understand. We know the total and the difference. We want the number she gives.' },
      { who: 'chloe', mood: 'think', text: '2. Plan. Sum and difference first, then "give and make equal".' },
      { who: 'weiming', text: '3. Do it. 16 − 4 = 12, half is 6: I have 6 and Mỷ has 10.' },
      { who: 'chloe', text: 'To make us the same, I give half of the difference: half of 4 is <b>2</b>.' },
      { who: 'leo', mood: 'happy', text: '4. Check. 10 − 2 = 8 and 6 + 2 = 8 ✓. And 8 + 8 = 16 ✓. Two tools, one answer!' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'What do you know? What must you find?' },
    { title: 'Plan', text: 'Draw bars, a queue, a balance or a flow chart.' },
    { title: 'Do it', text: 'Work carefully, one step at a time.' },
    { title: 'Check', text: 'Put the answer back into the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Using the digits <b>3</b> and <b>8</b> once each, what is the <b>biggest</b> 2-digit number you can make?',
      template: '{0}', blanks: [{ answer: 83 }], hint: 'Bigger digit in the tens place.', solution: ['8 in the tens place, 3 in the ones place: <b>83</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Make tens to add quickly.', template: '4 + 7 + 6 + 3 = {0}', blanks: [{ answer: 20 }],
      hint: '4 + 6 and 7 + 3.', solution: ['(4 + 6) + (7 + 3) = 10 + 10 = <b>20</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'What comes next? <b>2, 5, 8, 11, ?</b>', template: '{0}', blanks: [{ answer: 14 }],
      hint: 'Find the jump.', solution: ['The jump is +3.', '11 + 3 = <b>14</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'In the queue for the Hà Nội metro, Y Đăm is <b>5th</b> from the front and <b>4th</b> from the back. How many people are in the queue?',
      template: '{0} people', blanks: [{ answer: 8 }], hint: '5 + 4, but Y Đăm is counted twice.', solution: ['4 in front + Y Đăm + 3 behind.', '4 + 1 + 3 = <b>8</b> people.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>1</b> pineapple balances <b>4</b> apples. <b>1</b> durian balances <b>2</b> pineapples. How many apples balance <b>1</b> durian?',
      template: '{0} apples', blanks: [{ answer: 8 }], hint: 'Swap each pineapple for 4 apples.', solution: ['1 durian = 2 pineapples = 4 + 4 apples.', 'That is <b>8</b> apples.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Using two of the cards <b>1</b>, <b>5</b> and <b>7</b> (different cards), how many 2-digit numbers can you make?',
      template: '{0} numbers', blanks: [{ answer: 6 }], hint: 'Each card can be the tens digit; then 2 choices for the ones.', solution: ['15, 17, 51, 57, 71, 75.', '<b>6</b> numbers.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Mai thinks of a number. She takes away <b>7</b>, then adds <b>4</b>, and gets <b>12</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 15 }], hint: 'Undo + 4 first, then undo − 7.', solution: ['12 − 4 = 8. 8 + 7 = <b>15</b>.', 'Check: 15 − 7 = 8, 8 + 4 = 12 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'A strip of paper is divided into <b>5</b> squares in a row. How many rectangles of any size can you find? (A square is a rectangle too.)',
      template: '{0} rectangles', blanks: [{ answer: 15 }], hint: '5 + 4 + 3 + 2 + 1.', solution: ['1-piece: 5, 2-piece: 4, 3-piece: 3, 4-piece: 2, 5-piece: 1.', '5 + 4 + 3 + 2 + 1 = <b>15</b>.'] },
  ],
  adult: '<b>About this page:</b> a mixed review of the whole Grade 1 course, mostly Enrichment (higher-order thinking) problems built on GDPT 2018 Grade 1 content. The explore problem (sum and difference, then make equal) is a Grade 4 topic in Vietnam, met here with a bar model; e, f and h are olympiad-style (Violympic, Toán nâng cao) questions. The problems do not say which method to use, so pupils practise choosing one (Pólya\'s four steps: understand, plan, do, check).<br><b>Tip:</b> ask your child to explain which tool they chose and why before they start.',
};

export default { p1CZ: CZ };
