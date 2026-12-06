// P2 Unit 10 · Challenge Zone — original content, Malaysian context. Mixed problems from the whole Year 2 (P2) course.
import { treeRow } from './unit7.js';
import * as A from '../../art.js';

// banner fallback: Rimau and the four friends cheering under a star
const czBanner = () => A.svg('0 0 360 220', `<rect width="360" height="220" rx="18" fill="#e6f4ff"/>${A.cloud(60, 40)}${A.cloud(280, 30, .8)}<path d="M180 18 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3z" fill="#ffd200" stroke="#2b2d42" stroke-width="2.5"/><rect x="0" y="190" width="360" height="30" fill="#b8e6c4"/>${A.kid('aisyah', { x: 50, y: 96, s: .8, pose: 'cheer' })}${A.kid('weiming', { x: 115, y: 98, s: .8, pose: 'wave' })}${A.leo({ x: 180, y: 98, s: .82, pose: 'wave' })}${A.kid('arjun', { x: 245, y: 98, s: .8, pose: 'wave', flip: true })}${A.kid('chloe', { x: 310, y: 96, s: .8, pose: 'cheer' })}`, 'Rimau the tiger cub and four friends cheer under a shining star');

const CZ = {
  id: 'p2CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have a full Year 2 toolbox now: odd and even numbers, units of length and mass, brackets, clever adding, cube puzzles, number patterns, tree-planting gaps, bar models and working backwards. These problems don\'t tell you which tool to use. Read carefully, choose a strategy, and check your answer.',
  skills: ['Choosing a strategy', 'Drawing a picture', 'Checking'],
  art: czBanner,
  explore: {
    title: 'Which Tool?',
    setup: 'Along one side of the covered walkway at an <b>MRT station</b> in Kuala Lumpur, there is a bench at <b>both ends</b> and a bench every <b>6 m</b>. There are <b>8</b> benches. Aisyah walks from the first bench to the last. Then she walks back to the <b>middle</b> of the walkway. How far does she walk altogether?',
    img: { src: 'img/p2/cz-explore.webp', alt: 'Aisyah walks happily with her backpack along a covered walkway lined with benches beside an MRT station, as a train passes on the viaduct above.' },
    art: () => treeRow(8, { ends: 'both', gapText: '6 m', label: '8 benches along a walkway with 7 gaps of 6 m' }),
    steps: [
      { who: 'leo', mood: 'teach', text: '1. Understand. We need the length of the walkway first, then add the walk back to the middle.' },
      { who: 'aisyah', mood: 'think', text: '2. Plan. Benches at both ends: it\'s a gaps problem! 8 benches have <b>7</b> gaps.' },
      { who: 'weiming', text: '3. Do it. The walkway is 7 × 6 = <b>42 m</b>. Back to the middle is half of 42 = <b>21 m</b>.' },
      { who: 'chloe', text: 'Altogether: 42 + 21 = <b>63 m</b>.' },
      { who: 'leo', mood: 'happy', text: '4. Check. 8 benches, 7 gaps ✓. Half of 42 is 21 ✓. Choosing the right tool is half the job!' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'What do you know? What must you find?' },
    { title: 'Plan', text: 'Draw a model, a row of trees, a table or a flow chart.' },
    { title: 'Do it', text: 'Work carefully, one step at a time.' },
    { title: 'Check', text: 'Put the answer back into the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'What is the sum of all the <b>even</b> numbers from 2 to 10?',
      template: '{0}', blanks: [{ answer: 30 }], hint: '2 + 4 + 6 + 8 + 10. Pair them up!', solution: ['(2 + 8) + (4 + 6) + 10 = 10 + 10 + 10 = <b>30</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A ribbon <b>1 m</b> long is cut into pieces of <b>20 cm</b>. How many cuts are needed?',
      template: '{0} cuts', blanks: [{ answer: 4 }], hint: '1 m = 100 cm. How many pieces?', solution: ['100 ÷ 20 = 5 pieces.', '5 − 1 = <b>4</b> cuts.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Work it out.',
      template: '(25 − 5) ÷ 4 + 3 × 2 = {0}', blanks: [{ answer: 11 }], hint: 'Brackets first, then × and ÷, then +.', solution: ['(20) ÷ 4 = 5 and 3 × 2 = 6.', '5 + 6 = <b>11</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Dayang and Arjun have <b>36</b> stamps altogether. Dayang has <b>2 times</b> as many as Arjun. Dayang gives Arjun <b>6</b> stamps. How many does Arjun have now?',
      template: '{0}', blanks: [{ answer: 18 }], hint: 'First find how many Arjun had: 3 units = 36.', solution: ['1 unit = 12: Arjun had 12, Dayang had 24.', 'After: Arjun has 12 + 6 = <b>18</b> (and Dayang 18, the same!).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Wei Ming climbs from level 2 to level 6 in <b>8</b> minutes. At the same speed, how long does it take to climb from level 1 to level 10?',
      template: '{0} minutes', blanks: [{ answer: 18 }], hint: 'Level 2 to 6 is 4 flights.', solution: ['4 flights in 8 minutes: 2 minutes per flight.', 'Level 1 to 10 is 9 flights: 9 × 2 = <b>18</b> minutes.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'What comes next? <b>1, 3, 7, 15, 31, ?</b>',
      template: '{0}', blanks: [{ answer: 63 }], hint: 'The steps are +2, +4, +8, +16… or: double and add 1.', solution: ['Each number is double the one before, plus 1: 31 × 2 + 1 = <b>63</b>.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Aisyah spends <b>half</b> of her pocket money on a book, then <b>RM3</b> on a snack. Then she spends <b>half</b> of what is left on a gift. She has <b>RM4</b> left. How much pocket money did she have?',
      template: 'RM{0}', blanks: [{ answer: 22 }], hint: 'Work backwards: × 2, + RM3, × 2.', solution: ['RM4 × 2 = RM8 (before the gift).', 'RM8 + RM3 = RM11 (before the snack).', 'RM11 × 2 = <b>RM22</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>3</b> papayas weigh the same as <b>6</b> mangoes. <b>1</b> mango weighs <b>250 g</b>. How much do <b>2</b> papayas weigh?',
      template: '{0} g', blanks: [{ answer: 1000 }], hint: '1 papaya = 2 mangoes.', solution: ['1 papaya = 2 mangoes = 500 g.', '2 papayas = <b>1000 g</b> = 1 kg.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Put + or − between <b>1 2 3 4 5 6</b> (the 1 has + in front). Can you make <b>0</b>? If not, what is the <b>smallest</b> total you can make that is 0 or more?',
      template: '{0}', blanks: [{ answer: 1 }], hint: '1 + 2 + … + 6 = 21, which is odd. Changing signs keeps the total odd.', solution: ['The total is always odd, so 0 is impossible.', 'Can we make 1? We need the numbers with − to add up to 10: 4 + 6 = 10. 1 + 2 + 3 − 4 + 5 − 6 = 1 ✓', 'The smallest is <b>1</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> a review of the whole Year 2 course. Several questions (brackets, gaps, bar models with two steps, number sequences) go beyond KSSR Mathematics Year 2 and are Enrichment (KBAT); mixed operations with brackets come in Year 4.<br><b>Tip:</b> before solving, ask your child "which topic does this remind you of?" Naming the tool is a big part of problem solving.',
};

export default { p2CZ: CZ };
