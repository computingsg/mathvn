// P1 Unit 8 · Draw a Diagram — original content, Vietnamese context.
// Topics: queue problems; giving to make equal; sum and difference.
import { bars, queue } from '../p2/unit8.js';

const U = (n, fill, text = '') => ({ n, fill, text });

// ---------- t22 · Queue problems ----------
const t22 = {
  id: 'p1t22',
  title: 'Queue Problems',
  intro: 'In a queue, draw each person as a circle. "4th from the front" means 3 people are in front. If you count from the front <b>and</b> from the back, the person in the middle gets counted <b>twice</b>, so take 1 away.',
  skills: ['Draw the queue', 'In front and behind', 'Don\'t count anyone twice'],
  img: { src: 'img/p1/t22-banner.webp', alt: 'An uncle at an ice-cream cart under a big umbrella serves a family in the park.' },
  explore: {
    setup: 'At the ice-cream cart in Thống Nhất Park, Mỷ waits patiently for her turn. She is <b>4th from the front</b> and <b>3rd from the back</b> of the queue. How many people are in the queue?',
    img: { src: 'img/p1/t22-explore.webp', alt: 'Six children queue at an ice-cream cart in the shade of the trees. The uncle cuts a block of ice cream.' },
    art: () => queue(6, { hl: [4], label: 'A queue of 6 people; the 4th from the front, Mỷ, is in red' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '4 + 3 = 7 people?' },
      { who: 'leo', mood: 'teach', text: 'Let\'s draw it. From the front: 1, 2, 3, then Mỷ is <b>4th</b>. From the back: 1, 2, then Mỷ is <b>3rd</b>.' },
      { who: 'arjun', text: 'So 3 people in front of Mỷ, Mỷ herself, and 2 people behind her.' },
      { who: 'leo', mood: 'teach', text: '3 + 1 + 2 = <b>6</b>. When you did 4 + 3, Mỷ was counted twice. 7 − 1 = 6 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'I am only one person, so I should be counted once!' },
    ],
  },
  keys: [
    { title: 'Draw it', text: 'One circle for each person.' },
    { title: '4th from the front', text: 'means 3 people are in front.' },
    { title: 'Counted twice', text: 'Front place + back place − 1 = everyone.' },
    { title: 'People between', text: 'Between the 3rd and the 8th: 8 − 3 − 1 = 4 people.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Minh is <b>5th</b> from the front of a queue. How many people are in front of him?',
      art: queue(7, { hl: [5], label: 'A queue of 7 with the 5th from the front in red' }),
      template: '{0} people', blanks: [{ answer: 4 }], hint: 'Count the people before him.', solution: ['1st, 2nd, 3rd and 4th are in front of him.', '<b>4</b> people.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Mai is queuing for bánh mì. <b>3</b> people are in front of her and <b>2</b> people are behind her. How many people are in the queue?',
      template: '{0} people', blanks: [{ answer: 6 }], hint: 'Don\'t forget Mai!', solution: ['3 + 1 + 2 = <b>6</b> people.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: '<b>9</b> children stand in a row. Y Đăm is <b>4th</b> from the left. What place is he from the right?',
      art: queue(9, { hl: [4], label: '9 children in a row; the 4th from the left is in red' }),
      template: '{0}th', blanks: [{ answer: 6 }], hint: 'How many are to his right? Then add 1.', solution: ['To his right: 9 − 4 = 5 children.', 'So he is 5 + 1 = <b>6th</b> from the right.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'Mỷ is <b>3rd</b> from the front. Y Đăm is <b>8th</b> from the front. How many people are <b>between</b> them?',
      art: queue(9, { hl: [3, 8], label: 'A queue with the 3rd and the 8th from the front in red' }),
      template: '{0} people', blanks: [{ answer: 4 }], hint: 'The 4th, 5th, 6th and 7th.', solution: ['Between them: 4th, 5th, 6th, 7th.', '<b>4</b> people (8 − 3 − 1 = 4).'] },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>10</b> people queue for bánh mì at a street stall. Mai is <b>3rd</b> from the front. How many people are <b>behind</b> her?',
      template: '{0} people', blanks: [{ answer: 7 }], hint: 'Take away Mai and the people in front.', solution: ['In front: 2. Mai: 1.', '10 − 2 − 1 = <b>7</b> people behind.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Minh queues for tickets at the Temple of Literature (<i>Văn Miếu</i>). He is <b>6th</b> from the front and <b>6th</b> from the back. How many people are in the queue?',
      template: '{0} people', blanks: [{ answer: 11 }], hint: '6 + 6, but he is counted twice.', solution: ['5 in front + Minh + 5 behind.', '5 + 1 + 5 = <b>11</b> people.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: '<b>12</b> pupils line up. Mỷ is <b>5th</b> from the front. Y Đăm is <b>5th</b> from the back. How many pupils are between them?',
      template: '{0} pupils', blanks: [{ answer: 2 }], hint: 'What place is Y Đăm from the front?', solution: ['Y Đăm is 12 − 5 + 1 = 8th from the front.', 'Between the 5th and the 8th: 6th and 7th, <b>2</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: '<b>15</b> children stand in a row to sing at the Mid-Autumn show. Minh is <b>7th</b> from the left. Mai is <b>4</b> places to his right. What place is Mai from the <b>right</b>?',
      template: '{0}th', blanks: [{ answer: 5 }], hint: 'First find Mai\'s place from the left.', solution: ['Mai is 7 + 4 = 11th from the left.', 'From the right: 15 − 11 + 1 = <b>5th</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Uses GDPT 2018 Grade 1 content (counting, numbers and addition and subtraction within 100). Position words (thứ nhất, thứ hai, …) and counting from both ends of a queue (bài toán xếp hàng) are enrichment.<br><b>Common mistakes:</b> adding the two positions without taking away the person counted twice; forgetting the person themselves.<br><b>Tip:</b> line up soft toys and act out each question.',
};

// ---------- t23 · Give and make equal ----------
const t23 = {
  id: 'p1t23',
  title: 'Give and Make Equal',
  intro: 'If one person has <b>more</b> and wants to share so that both have the <b>same</b>, they do not give away all the extra. They give away <b>half of the difference</b>. Draw two bars to see it: cut the extra part into two equal halves.',
  skills: ['Find the difference', 'Give half of the difference', 'Check both are the same'],
  img: { src: 'img/p1/t23-banner.webp', alt: 'A girl shares sweets from a jar with a younger boy on the living-room floor.' },
  explore: {
    setup: 'Y Đăm has <b>12</b> sweets. His sister has <b>6</b> sweets. How many sweets should Y Đăm give her so that they have the <b>same</b>?',
    img: { src: 'img/p1/t23-explore.webp', alt: 'Y Đăm sits on the floor sharing sweets with his little sister, with a tin of sweets between them.' },
    art: () => bars([{ name: 'Sister', segs: [U(6, '#4aa8ff', '6')] }, { name: 'Y Đăm', segs: [U(6, '#4aa8ff', '6'), U(3, '#ff6b5b', '3'), U(3, '#ffd27a', '3')] }], { u: 20, braces: [{ row: 1, from: 6, to: 12, text: '6 more' }], label: 'Bar model: sister 6; Y Đăm 12, with his extra 6 split into 3 and 3' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'I have 6 more than her. Do I give her all 6?' },
      { who: 'leo', mood: 'teach', text: 'Then you would have 6 and she would have 12. Now <b>she</b> has more! Look at the bars.' },
      { who: 'aisyah', text: 'The extra part is 6. Cut it into two halves: 3 and 3. Give her <b>one half</b>.' },
      { who: 'leo', mood: 'teach', text: 'Y Đăm gives <b>3</b>. Then Y Đăm has 12 − 3 = 9 and his sister has 6 + 3 = 9.' },
      { who: 'arjun', mood: 'happy', text: '9 and 9. Fair and square!' },
    ],
  },
  keys: [
    { title: 'Difference', text: 'Bigger − smaller = the extra part.' },
    { title: 'Half of it', text: 'Give away half of the extra part.' },
    { title: 'Check', text: 'Both should end up with the same number.' },
    { title: 'Middle', text: 'They both end up halfway between: 6 and 12 meet at 9.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Minh has <b>8</b> stickers. Mỷ has <b>4</b>. How many should Minh give Mỷ so that they have the same?',
      art: bars([{ name: 'Mỷ', segs: [U(4, '#4aa8ff', '4')] }, { name: 'Minh', segs: [U(4, '#4aa8ff', '4'), U(2, '#ff6b5b'), U(2, '#ffd27a')] }], { u: 24, braces: [{ row: 1, from: 4, to: 8, text: '4 more' }], label: 'Bar model: Mỷ 4, Minh 8 with an extra 4 split in two' }),
      template: '{0} stickers', blanks: [{ answer: 2 }], hint: 'The difference is 4. Give half.', solution: ['8 − 4 = 4. Half of 4 is 2.', 'He gives <b>2</b>: then both have 6.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'For Tết, Y Đăm\'s mum fills two plates with coconut sweets (mứt dừa) for the neighbours. One plate has <b>10</b> and the other has <b>6</b>. After moving some so that both plates are the same, how many sweets are on each plate?',
      template: '{0} sweets', blanks: [{ answer: 8 }], hint: 'Altogether 16. Half each.', solution: ['10 + 6 = 16 sweets altogether.', 'Half of 16 is <b>8</b> on each plate (move 2).'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Y Đăm has <b>9</b> spinning tops (<i>con quay</i>) and Mai has <b>3</b>. How many should Y Đăm give Mai so that they have the same?',
      template: '{0} tops', blanks: [{ answer: 3 }], hint: 'The difference is 6.', solution: ['9 − 3 = 6. Half of 6 is 3.', 'He gives <b>3</b>: both have 6.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'After Mỷ gives Minh <b>2</b> shuttlecocks (<i>quả cầu</i>) for playing đá cầu, they each have <b>7</b>. How many did each of them have at first?',
      template: 'Mỷ {0}, Minh {1}', blanks: [{ answer: 9 }, { answer: 5 }], hint: 'Undo it: Mỷ takes the 2 back.', solution: ['Mỷ had 7 + 2 = 9.', 'Minh had 7 − 2 = <b>5</b>.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Y Đăm has <b>6</b> more rambutans than Mỷ. How many should he give her so that they have the same?',
      template: '{0} rambutans', blanks: [{ answer: 3 }], hint: 'Half of the difference.', solution: ['The difference is 6.', 'Half of 6 is <b>3</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Three friends have <b>5</b>, <b>7</b> and <b>9</b> stickers. The friend with 9 gives some to the friend with 5 so that <b>all three</b> have the same. How many does she give?',
      template: '{0} stickers', blanks: [{ answer: 2 }], hint: 'Everyone should end up with the middle number.', solution: ['5 + 7 + 9 = 21, and 21 shared by 3 is 7 each.', 'The friend with 9 gives <b>2</b> to the friend with 5.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Minh gives Mai <b>4</b> cards. Now they have the <b>same</b>. How many <b>more</b> cards did Minh have than Mai at first?',
      art: bars([{ name: 'Mai', segs: [U(5, '#4aa8ff')] }, { name: 'Minh', segs: [U(5, '#4aa8ff'), U(4, '#ff6b5b', '4'), U(4, '#ffd27a', '4')] }], { u: 20, label: 'Bar model: Minh had two parts of 4 more than Mai' }),
      template: '{0} more', blanks: [{ answer: 8 }], hint: 'The 4 he gave is only half of the difference.', solution: ['Giving 4 makes them equal, so 4 is half of the difference.', 'The difference was 4 + 4 = <b>8</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'For Tết, three jars hold <b>12</b>, <b>8</b> and <b>4</b> cookies. Grandma Tư moves cookies so all three jars are the same. What is the <b>fewest</b> number of cookies she must move?',
      template: '{0} cookies', blanks: [{ answer: 4 }], hint: 'Each jar should have 8.', solution: ['12 + 8 + 4 = 24, so each jar needs 8.', 'Move 4 cookies from the first jar to the third: <b>4</b> cookies.'] },
  ],
  adult: '<b>Syllabus link:</b> Within the GDPT 2018 Grade 1 programme (comparing two quantities, addition and subtraction within 100, "how many more"). Equalising by giving half the difference is enrichment and a first bar model (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks) idea.<br><b>Common mistakes:</b> giving the whole difference; forgetting that the giver also loses what they give.<br><b>Tip:</b> act it out with two piles of buttons or bottle caps and move them one at a time.',
};

// ---------- t24 · Sum and difference ----------
const t24 = {
  id: 'p1t24',
  title: 'Sum and Difference',
  intro: 'If you know how many two people have <b>altogether</b> (the sum) and how many <b>more</b> one has (the difference), draw two bars. Take away the extra part: what is left is <b>two equal parts</b>. Halve it to find the smaller amount, then add the extra for the bigger amount.',
  skills: ['Draw two bars', 'Take away the extra', 'Halve, then add back'],
  img: { src: 'img/p1/t24-banner.webp', alt: 'Children play marbles in a chalk circle under a tree near apartment blocks.' },
  explore: {
    setup: 'Mỷ and Y Đăm have <b>10</b> marbles altogether. Mỷ has <b>2 more</b> than Y Đăm. How many marbles does each of them have?',
    img: { src: 'img/p1/t24-explore.webp', alt: 'Mỷ and Y Đăm kneel on the floor, each with a heap of marbles.' },
    art: () => bars([{ name: 'Y Đăm', segs: [U(4, '#4aa8ff', '?')] }, { name: 'Mỷ', segs: [U(4, '#4aa8ff', '?'), U(2, '#ff6b5b', '2')] }], { u: 26, braces: [{ row: 1, from: 4, to: 6, text: '2 more', top: true }], label: 'Bar model: Y Đăm one part; Mỷ one part and 2 more; 10 altogether' }),
    steps: [
      { who: 'chloe', mood: 'think', text: '10 altogether… 5 and 5? But then I wouldn\'t have 2 more.' },
      { who: 'leo', mood: 'teach', text: 'Look at the bars. Take away Mỷ\'s <b>extra 2</b>: 10 − 2 = 8.' },
      { who: 'arjun', text: 'Now the bars are the same. 8 shared into 2 equal parts is <b>4</b> each. So I have 4.' },
      { who: 'leo', mood: 'teach', text: 'Mỷ has 4 + 2 = <b>6</b>. Check: 6 + 4 = 10 ✓ and 6 − 4 = 2 ✓.' },
      { who: 'chloe', mood: 'happy', text: 'Take away the extra, halve it, then add the extra back!' },
    ],
  },
  keys: [
    { title: 'Two bars', text: 'The bigger bar has an extra piece.' },
    { title: 'Take away the extra', text: 'Sum − difference = two equal parts.' },
    { title: 'Halve', text: 'Half of that is the smaller amount.' },
    { title: 'Add back', text: 'Smaller + difference = bigger. Then check the sum.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Two numbers add up to <b>8</b>. One is <b>2 more</b> than the other. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 5 }, { answer: 3 }], hint: '8 − 2 = 6. Half of 6?', solution: ['8 − 2 = 6, and half of 6 is 3.', 'Smaller <b>3</b>, bigger 3 + 2 = <b>5</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Minh and Mai have <b>12</b> stickers altogether. Minh has <b>4 more</b> than Mai. How many does each have?',
      art: bars([{ name: 'Mai', segs: [U(4, '#4aa8ff', '?')] }, { name: 'Minh', segs: [U(4, '#4aa8ff', '?'), U(4, '#ff6b5b', '4')] }], { u: 22, label: 'Bar model: Mai one part; Minh one part and 4 more; 12 altogether' }),
      template: 'Minh {0}, Mai {1}', blanks: [{ answer: 8 }, { answer: 4 }], hint: '12 − 4 = 8. Half of 8?', solution: ['12 − 4 = 8. Half of 8 is 4: Mai has 4.', 'Minh has 4 + 4 = <b>8</b>.'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Two baskets hold <b>15</b> mangosteens altogether. The red basket has <b>3 more</b> than the blue basket. How many in each?',
      template: 'red {0}, blue {1}', blanks: [{ answer: 9 }, { answer: 6 }], hint: '15 − 3 = 12.', solution: ['15 − 3 = 12, half is 6: blue has 6.', 'Red has 6 + 3 = <b>9</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'There are <b>20</b> pupils in a quan họ singing club in Bắc Ninh. There are <b>6 more</b> girls than boys. How many girls and how many boys?',
      template: 'girls {0}, boys {1}', blanks: [{ answer: 13 }, { answer: 7 }], hint: '20 − 6 = 14.', solution: ['20 − 6 = 14, half is 7: 7 boys.', '7 + 6 = <b>13</b> girls.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Y Đăm is <b>2 years older</b> than his sister. Their ages add up to <b>12</b>. How old is each of them?',
      template: 'Y Đăm {0}, sister {1}', blanks: [{ answer: 7 }, { answer: 5 }], hint: '12 − 2 = 10.', solution: ['12 − 2 = 10, half is 5: his sister is 5.', 'Y Đăm is 5 + 2 = <b>7</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'Two numbers add up to <b>17</b>. Their difference is <b>5</b>. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 11 }, { answer: 6 }], hint: '17 − 5 = 12.', solution: ['17 − 5 = 12, half is 6.', 'Smaller <b>6</b>, bigger <b>11</b>. Check: 11 + 6 = 17 ✓.'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'Two numbers add up to <b>30</b>. One is <b>10 more</b> than the other. What are they?',
      template: 'bigger {0}, smaller {1}', blanks: [{ answer: 20 }, { answer: 10 }], hint: '30 − 10 = 20.', solution: ['30 − 10 = 20, half is 10.', 'Smaller <b>10</b>, bigger <b>20</b>.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Mai and Mỷ have <b>24</b> beads altogether. If Mai gives Mỷ <b>2</b> beads, they will have the <b>same</b>. How many did each have at first?',
      template: 'Mai {0}, Mỷ {1}', blanks: [{ answer: 14 }, { answer: 10 }], hint: 'After giving, each has half of 24.', solution: ['After giving, each has 12.', 'At first Mai had 12 + 2 = <b>14</b> and Mỷ had 12 − 2 = <b>10</b>.'] },
  ],
  adult: '<b>Syllabus link:</b> Uses GDPT 2018 Grade 1 content (addition and subtraction within 100, word problems). Sum-and-difference problems with bar models are enrichment: "tìm hai số khi biết tổng và hiệu" is taught formally in Grade 4.<br><b>Common mistakes:</b> halving the total straight away; forgetting to add the difference back for the bigger amount.<br><b>Tip:</b> draw the two bars every time, even when the numbers are small.',
};

export default { p1t22: t22, p1t23: t23, p1t24: t24 };
