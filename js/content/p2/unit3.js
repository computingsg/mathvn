// P2 Unit 3 · Symbol Sense — original content, Vietnamese context.
// Topics: what × and ÷ mean (groups, arrays, sharing, grouping); brackets and order of operations.
import { svg, T, INK } from './draw.js';

// an array of r rows and c columns of dots (optionally boxed into groups by row)
export function dots(r, c, { label = '', color = '#ffb347', box = true } = {}) {
  const s = 26, W = c * s + 24, H = r * s + 20;
  let g = '';
  for (let i = 0; i < r; i++) {
    if (box) g += `<rect x="6" y="${8 + i * s}" width="${c * s + 12}" height="${s - 4}" rx="10" fill="#fff7e8" stroke="#c9a96b" stroke-width="1.4"/>`;
    for (let j = 0; j < c; j++) g += `<circle cx="${12 + j * s + s / 2}" cy="${8 + i * s + (s - 4) / 2}" r="8" fill="${color}" stroke="${INK}" stroke-width="1.4"/>`;
  }
  return svg(`0 0 ${W} ${H}`, g, label || `${r} rows of ${c} dots`, `style="max-width:${Math.min(W, 380)}px"`);
}
// sharing: total items dealt into k plates
function plates(k, each, { label = '' } = {}) {
  const pw = 92, W = k * pw + 12;
  let g = '';
  for (let p = 0; p < k; p++) {
    const cx = 8 + p * pw + pw / 2;
    g += `<ellipse cx="${cx}" cy="46" rx="${pw / 2 - 6}" ry="24" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
    for (let i = 0; i < each; i++) g += `<circle cx="${cx - 22 + (i % 4) * 15}" cy="${40 + Math.floor(i / 4) * 13}" r="6" fill="#ff6b5b" stroke="${INK}" stroke-width="1.2"/>`;
  }
  return svg(`0 0 ${W} 80`, g, label || `${k * each} sweets shared equally onto ${k} plates, ${each} on each`, `style="max-width:${Math.min(W, 420)}px"`);
}

// ---------- t04 · What × and ÷ mean ----------
const t04 = {
  id: 'p2t04',
  title: 'What × and ÷ Mean',
  intro: '<b>×</b> is a quick way to add <b>equal groups</b>: 4 groups of 3 is 3 + 3 + 3 + 3 = 4 × 3 = 12. <b>÷</b> undoes it. It can mean <b>sharing equally</b> (12 shared by 4 is 3 each) or <b>making groups</b> (how many 3s are in 12? 4).',
  skills: ['Equal groups', 'Rows and columns', 'Sharing and grouping'],
  img: { src: 'img/p2/t04-banner.webp', alt: 'An auntie in her kitchen uses tongs to pack crispy fried pastries (bánh gối) from a big basket into paper boxes.' },
  explore: {
    img: { src: 'img/p2/t04-explore.webp', alt: 'At Tết, Mỷ\'s aunt packs crispy pastries into gift boxes while Mỷ, Mai and Y Đăm wait excitedly round the table.' },
    setup: 'Mỷ\'s aunt packs crispy fried pastries (bánh gối) into boxes to share with the neighbours at Tết. There are <b>4</b> boxes and each box holds <b>3</b> pastries. How many pastries are there? Then the <b>12</b> pastries are shared equally by <b>4</b> children. How many does each child get?',
    art: () => dots(4, 3, { label: '4 rows of 3 dots standing for 4 boxes of 3 pastries' }),
    steps: [
      { who: 'chloe', text: 'I can count them: 3, 6, 9, 12. That\'s 3 + 3 + 3 + 3.' },
      { who: 'leo', mood: 'teach', text: 'Adding the <b>same number</b> again and again is what <b>×</b> is for: 4 groups of 3 = <b>4 × 3 = 12</b>.' },
      { who: 'arjun', mood: 'think', text: 'What if I turn the picture sideways? Then it\'s 3 rows of 4.' },
      { who: 'leo', mood: 'teach', text: 'Still 12! <b>4 × 3 = 3 × 4</b>. Now share the 12 pastries equally by 4 children: <b>12 ÷ 4 = 3</b> each.' },
      { who: 'aisyah', mood: 'happy', text: 'And 12 − 3 − 3 − 3 − 3 = 0. Taking away 3 four times empties the boxes, so there are four 3s in 12.' },
    ],
  },
  keys: [
    { title: 'Equal groups', text: '5 groups of 2 = 2 + 2 + 2 + 2 + 2 = 5 × 2.' },
    { title: 'Turn it round', text: 'An array of 4 rows of 3 is also 3 rows of 4: 4 × 3 = 3 × 4.' },
    { title: 'Sharing', text: '15 ÷ 3: share 15 equally into 3 groups. Each group gets 5.' },
    { title: 'Grouping', text: '15 ÷ 3: how many 3s make 15? Take 3 away again and again: 5 times.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Write the addition as a multiplication.',
      template: '5 + 5 + 5 + 5 = {0} × 5 = {1}', blanks: [{ answer: 4, label: 'number of groups' }, { answer: 20, label: 'total' }],
      hint: 'Count how many 5s there are.', solution: ['There are four 5s: 4 × 5 = <b>20</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'How many stickers are on the sheet?',
      art: dots(3, 6, { label: '3 rows of 6 dots', color: '#4aa8ff' }),
      template: '{0} rows of {1} = {2}', blanks: [{ answer: 3, label: 'rows' }, { answer: 6, label: 'in each row' }, { answer: 18, label: 'total' }],
      hint: 'Count the rows, then count one row.', solution: ['3 rows of 6: 3 × 6 = <b>18</b> stickers.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'For the Mid-Autumn Festival, Mai\'s mum shares <b>12</b> small mooncakes equally on <b>3</b> plates for visitors. How many mooncakes are on each plate?',
      art: plates(3, 4, { label: '12 mooncakes shared equally onto 3 plates' }),
      template: '12 ÷ 3 = {0}', blanks: [{ answer: 4 }],
      hint: 'Deal the mooncakes out one at a time to each plate.', solution: ['12 shared equally into 3 groups: <b>4</b> on each plate.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Minh takes 5 away again and again: 20 − 5 − 5 − 5 − 5 = 0. Write this as a division.',
      template: '20 ÷ 5 = {0}', blanks: [{ answer: 4 }],
      hint: 'How many times did he take away 5?', solution: ['He took away 5 four times, so there are four 5s in 20: 20 ÷ 5 = <b>4</b>.'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Which story matches <b>15 ÷ 3</b>?',
      options: ['15 children and 3 more join.', '15 pencils are put into boxes of 3. How many boxes?', '3 bags each have 15 marbles.', 'Y Đăm had 15 stamps and lost 3.'], answer: 1,
      hint: '÷ means sharing equally or making equal groups.',
      solution: ['Putting 15 pencils into groups of 3 is grouping: 15 ÷ 3 = 5 boxes.', 'The others are 15 + 3, 3 × 15 and 15 − 3.'] },
    { id: 'f', level: 2, type: 'mcq', prompt: 'Which have the <b>same answer</b> as 6 groups of 4? Choose all of them.',
      options: ['4 + 4 + 4 + 4 + 4 + 4', '6 × 4', '4 × 6', '6 + 4'], answer: [0, 1, 2],
      hint: '6 groups of 4 is 24.', solution: ['4 + 4 + 4 + 4 + 4 + 4 = 24, 6 × 4 = 24 and 4 × 6 = 24.', '6 + 4 = 10, so it is not the same.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Fill in <b>×</b> or <b>÷</b> to make each sentence true.',
      template: '24 {0} 4 = 6 &nbsp;&nbsp; 3 {1} 8 = 24', blanks: [{ answer: ['÷', '/', ':'], kind: 'text', label: 'first sign' }, { answer: ['×'], kind: 'text', label: 'second sign' }],
      hint: 'If the answer is smaller than the first number, it is probably ÷. If it is much bigger, it is ×.',
      solution: ['24 ÷ 4 = 6, because four 6s make 24.', '3 × 8 = 24.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Write it as <b>one</b> multiplication: 8 + 8 + 8 + 8 + 8 − 8',
      template: '{0} × 8', blanks: [{ answer: 4 }],
      hint: 'Five 8s, then take one 8 away.', solution: ['Five 8s take away one 8 leaves four 8s: <b>4</b> × 8 = 32.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'For a water-puppet show (<i>múa rối nước</i>), there are <b>30</b> chairs in rows of <b>6</b> by the village pond. A helper takes away <b>2</b> rows. How many chairs are left?',
      template: '{0} chairs', blanks: [{ answer: 18 }],
      hint: 'First find the number of rows: 30 ÷ 6.', solution: ['30 ÷ 6 = 5 rows.', '5 − 2 = 3 rows are left: 3 × 6 = <b>18</b> chairs.'] },
  ],
  adult: '<b>Syllabus link:</b> Within the GDPT 2018 <b>Grade 2</b> programme (the meaning of multiplication as equal groups and repeated addition, division as sharing and grouping, the tables of 2 and 5). Facts from the tables of 3, 4, 6 and 8 (such as 3 × 6 and 3 × 8) are Grade 3. This builds on addition and subtraction in Grade 1.<br><b>Common mistakes:</b> thinking ÷ only means sharing; mixing up "4 groups of 3" and "4 + 3".<br><b>Tip:</b> act out both meanings of ÷ with real objects: deal them out one by one (sharing), or scoop them up in equal handfuls (grouping).',
};

// ---------- t05 · Brackets go first ----------
const t05 = {
  id: 'p2t05',
  title: 'Brackets Go First',
  intro: 'When a number sentence has more than one sign, follow the rules. Work out what is inside <b>brackets ( )</b> first. Then do <b>×</b> and <b>÷</b>, from left to right. Then do <b>+</b> and <b>−</b>, from left to right. Big <b>square brackets [ ]</b> go around round ones: do the round brackets first, then the square ones.',
  skills: ['Brackets first', '× and ÷ before + and −', 'Left to right'],
  img: { src: 'img/p2/t05-banner.webp', alt: 'A girl points at a blank whiteboard while a puzzled boy scratches his head and classmates watch from their desks.' },
  explore: {
    setup: 'Y Đăm and Mỷ both work out <b>20 − 4 × 3</b>. Y Đăm gets <b>48</b>. Mỷ gets <b>8</b>. Who is right?',
    img: { src: 'img/p2/t05-explore.webp', alt: 'Y Đăm scratches his head over his workbook while Mỷ smiles and points at her own working on the next desk.' },
    steps: [
      { who: 'arjun', mood: 'think', text: 'I went from left to right: 20 − 4 = 16, then 16 × 3 = 48.' },
      { who: 'leo', mood: 'teach', text: 'There\'s a rule: <b>× and ÷ go before + and −</b>. So first 4 × 3 = 12, then 20 − 12 = <b>8</b>. Mỷ is right.' },
      { who: 'arjun', text: 'But what if I really want to subtract first?' },
      { who: 'leo', mood: 'teach', text: 'Then use <b>brackets</b>. Brackets say "do me first!": (20 − 4) × 3 = 16 × 3 = <b>48</b>.' },
      { who: 'chloe', mood: 'happy', text: 'And square brackets go around round ones: 60 ÷ [2 × (1 + 2)] = 60 ÷ [2 × 3] = 60 ÷ 6 = <b>10</b>.' },
    ],
  },
  keys: [
    { title: 'Brackets first', text: 'Always work out ( ) first. If there are [ ] too, do the ( ) inside them first.' },
    { title: '× ÷ before + −', text: 'In 2 + 3 × 4, do 3 × 4 first: 2 + 12 = 14.' },
    { title: 'Left to right', text: 'When the signs are all + and −, or all × and ÷, go from left to right: 12 ÷ 2 × 3 = 6 × 3 = 18.' },
    { title: 'Brackets change answers', text: '(2 + 3) × 4 = 20 but 2 + 3 × 4 = 14.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Work out the brackets first.',
      template: '18 − (6 + 2) = {0} &nbsp;&nbsp; 3 × (4 + 1) = {1}', blanks: [{ answer: 10 }, { answer: 15 }],
      hint: 'Do the part inside ( ) first.', solution: ['18 − 8 = <b>10</b>', '3 × 5 = <b>15</b>'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Remember: ÷ comes before +.',
      template: '12 + 8 ÷ 4 = {0}', blanks: [{ answer: 14 }],
      hint: 'Work out 8 ÷ 4 first.', solution: ['8 ÷ 4 = 2.', '12 + 2 = <b>14</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Only + and − here, so go from left to right.',
      template: '30 − 10 + 5 = {0}', blanks: [{ answer: 25 }],
      hint: 'Do 30 − 10 first.', solution: ['30 − 10 = 20, then 20 + 5 = <b>25</b>.'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Which number sentences give <b>20</b>? Choose all of them.',
      options: ['4 + 4 × 4', '(4 + 4) × 4', '4 × 4 + 4', '4 × (4 + 4)'], answer: [0, 2],
      hint: 'Work each one out carefully. × comes before +, unless there are brackets.',
      solution: ['4 + 4 × 4 = 4 + 16 = 20 ✓', '(4 + 4) × 4 = 8 × 4 = 32', '4 × 4 + 4 = 16 + 4 = 20 ✓', '4 × (4 + 4) = 4 × 8 = 32'] },
    { id: 'e', level: 2, type: 'mcq', prompt: 'Where should the brackets go to make <b>6 + 4 × 2 = 20</b> true?',
      options: ['(6 + 4) × 2', '6 + (4 × 2)', 'No brackets needed'], answer: 0,
      hint: 'Without brackets, 6 + 4 × 2 = 6 + 8 = 14.', solution: ['(6 + 4) × 2 = 10 × 2 = <b>20</b> ✓', '6 + (4 × 2) = 14, the same as no brackets.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Round brackets first, then square brackets.',
      template: '40 ÷ [2 × (3 + 2)] = {0}', blanks: [{ answer: 4 }],
      hint: '3 + 2 first, then the square brackets.', solution: ['3 + 2 = 5.', '2 × 5 = 10.', '40 ÷ 10 = <b>4</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Work it out step by step.',
      template: '[30 − (4 + 6)] ÷ 5 = {0}', blanks: [{ answer: 4 }],
      hint: '(4 + 6) first, then the square brackets, then ÷ 5.', solution: ['4 + 6 = 10.', '30 − 10 = 20.', '20 ÷ 5 = <b>4</b>'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Mai buys <b>3</b> bags of <b>5</b> steamed buns (bánh bao) at the night market. The family eats <b>2</b> buns. Which number sentence tells how many buns are left?',
      options: ['3 × 5 − 2', '3 × (5 − 2)', '(3 + 5) − 2', '3 + 5 × 2'], answer: 0,
      hint: 'First find how many buns she bought. Then take away the 2 that were eaten.',
      solution: ['She bought 3 × 5 = 15 buns, then 2 were eaten: 3 × 5 − 2 = 13.', '3 × (5 − 2) would mean 2 were eaten from <b>every</b> bag.'] },
    { id: 'i', level: 3, type: 'mcq', prompt: 'Minh can put brackets anywhere in <b>2 + 3 × 4 − 1</b>. Which gives the <b>biggest</b> answer?',
      options: ['2 + 3 × 4 − 1', '(2 + 3) × 4 − 1', '2 + 3 × (4 − 1)', '(2 + 3) × (4 − 1)'], answer: 1,
      hint: 'Work out all four.', solution: ['2 + 12 − 1 = 13', '5 × 4 − 1 = <b>19</b>', '2 + 3 × 3 = 11', '5 × 3 = 15', 'The biggest is (2 + 3) × 4 − 1 = 19.'] },
  ],
  adult: '<b>Syllabus link:</b> Enrichment: beyond the GDPT 2018 Grade 2 content. Expressions with brackets and the order of operations (tính giá trị biểu thức) are taught in Grade 3, and square brackets [ ] are not used at primary level (they appear in Grade 6, lower secondary). This page uses only small numbers.<br><b>Common mistakes:</b> always working from left to right; doing the square brackets before the round brackets inside them.<br><b>Tip:</b> underline the part to work out first, rewrite the sentence with that part replaced by its answer, and repeat.',
};

export default { p2t04: t04, p2t05: t05 };
