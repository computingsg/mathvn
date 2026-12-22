// P1 Unit 9 · Work Backwards — original content, Vietnamese context.
// Topic: undoing number sentences (start from the end, undo each step).
import { flow } from '../p2/unit9.js';

// ---------- t25 · Undoing number sentences ----------
const t25 = {
  id: 'p1t25',
  title: 'Undoing Number Sentences',
  intro: 'If you know the <b>end</b> of a story but not the start, work <b>backwards</b>. Undo each step in reverse order: the opposite of <b>+</b> is <b>−</b>, and the opposite of <b>−</b> is <b>+</b>. Then check by going forwards.',
  skills: ['Start at the end', '+ undoes −, − undoes +', 'Check forwards'],
  img: { src: 'img/p1/t25-banner.webp', alt: 'Children work with tangram pieces and pictures of animals made from shapes.' },
  explore: {
    img: { src: 'img/p1/t25-explore.webp', alt: 'In the evening, Minh scratches his head over his workbook while Mai points to a page.' },
    setup: 'Minh thinks of a number. He <b>adds 5</b>, then <b>takes away 3</b>, and gets <b>10</b>. What number did he think of?',
    art: () => flow([['+ 5', '− 5'], ['− 3', '+ 3']], 10, { label: 'Flow chart: a number, add 5, take away 3, gives 10; undo by adding 3 then taking away 5' }),
    steps: [
      { who: 'weiming', mood: 'think', text: 'Guess and check? Maybe 6? 6 + 5 = 11, 11 − 3 = 8. No…' },
      { who: 'leo', mood: 'teach', text: 'Start at the <b>end</b>: 10. The last step was "take away 3". Undo it: <b>add 3</b>. 10 + 3 = 13.' },
      { who: 'aisyah', text: 'Before that he added 5. Undo it: <b>take away 5</b>. 13 − 5 = <b>8</b>.' },
      { who: 'leo', mood: 'teach', text: 'Check forwards: 8 + 5 = 13, 13 − 3 = 10 ✓. His number was <b>8</b>.' },
      { who: 'weiming', mood: 'happy', text: 'Like walking home the same way you came, but backwards!' },
    ],
  },
  keys: [
    { title: 'Start at the end', text: 'Begin with the answer you know.' },
    { title: 'Undo', text: 'Change + into −, and − into +.' },
    { title: 'Reverse order', text: 'Undo the last step first.' },
    { title: 'Check', text: 'Go forwards with your answer.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find the missing number.', template: '{0} + 4 = 11', blanks: [{ answer: 7 }],
      hint: 'Undo + 4: 11 − 4.', solution: ['11 − 4 = <b>7</b>. Check: 7 + 4 = 11 ✓.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Find the missing number.', template: '{0} − 6 = 9', blanks: [{ answer: 15 }],
      hint: 'Undo − 6: 9 + 6.', solution: ['9 + 6 = <b>15</b>. Check: 15 − 6 = 9 ✓.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Mỷ gave away <b>5</b> corn cakes from the hill market. Now she has <b>8</b> left. How many did she have at first?',
      template: '{0} cakes', blanks: [{ answer: 13 }], hint: 'Undo giving away: add them back.', solution: ['8 + 5 = <b>13</b> cakes.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Y Đăm thinks of a number. He adds <b>3</b>, then takes away <b>2</b>, and gets <b>9</b>. What is his number?',
      art: flow([['+ 3', '− 3'], ['− 2', '+ 2']], 9), template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Undo − 2 first, then undo + 3.', solution: ['9 + 2 = 11. 11 − 3 = <b>8</b>.', 'Check: 8 + 3 = 11, 11 − 2 = 9 ✓.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Some people are on a city bus in Hà Nội. At the first stop, <b>4</b> get off and <b>6</b> get on. Now there are <b>15</b> people. How many were on the bus at first?',
      template: '{0} people', blanks: [{ answer: 13 }], hint: 'Undo: 6 get off, then 4 get back on.', solution: ['15 − 6 = 9. 9 + 4 = <b>13</b>.', 'Check: 13 − 4 = 9, 9 + 6 = 15 ✓.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Mai thinks of a number. She adds <b>7</b>, then takes away <b>3</b>, and gets <b>12</b>. What is her number?',
      template: '{0}', blanks: [{ answer: 8 }], hint: '12 + 3, then − 7.', solution: ['12 + 3 = 15. 15 − 7 = <b>8</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Minh thinks of a number. He adds <b>5</b>, adds <b>5</b> again, then takes away <b>4</b>. He gets <b>14</b>. What is his number?',
      art: flow([['+ 5', '− 5'], ['+ 5', '− 5'], ['− 4', '+ 4']], 14), template: '{0}', blanks: [{ answer: 8 }],
      hint: 'Undo in reverse order: + 4, − 5, − 5.', solution: ['14 + 4 = 18. 18 − 5 = 13. 13 − 5 = <b>8</b>.', 'Check: 8 + 5 + 5 − 4 = 14 ✓.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mỷ plays marbles. She wins <b>6</b>, loses <b>9</b>, then wins <b>2</b>. Now she has <b>10</b>. How many marbles did she have at the start?',
      template: '{0} marbles', blanks: [{ answer: 11 }], hint: 'Start at 10 and undo each step, last one first.', solution: ['Undo "wins 2": 10 − 2 = 8. Undo "loses 9": 8 + 9 = 17. Undo "wins 6": 17 − 6 = 11.', 'She had <b>11</b> marbles. Check: 11 + 6 − 9 + 2 = 10 ✓.'] },
  ],
  adult: '<b>Syllabus link:</b> Within the GDPT 2018 Grade 1 programme (addition and subtraction within 100, finding a missing number); sums that cross 10, such as 9 + 6, are practised in Grade 2. Multi-step working backwards (giải bài toán bằng cách tính ngược từ cuối) is enrichment.<br><b>Common mistakes:</b> undoing the steps in the same order instead of reverse order; forgetting to change + into −.<br><b>Tip:</b> draw the flow chart with arrows going forwards on top and backwards underneath.',
};

export default { p1t25: t25 };
