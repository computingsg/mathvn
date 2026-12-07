// P5 Unit 12 · Think About the Worst Case — original content, Vietnamese context.
import { T, INK, svg } from './draw.js';

// boxes (drawers) with items listed inside
function drawers(items, { w = 70, label = 'boxes', size = 13 } = {}) {
  let g = ''; items.forEach((it, i) => { const x = 10 + i * (w + 12);
    g += `<rect x="${x}" y="20" width="${w}" height="60" rx="8" fill="#fff6e4" stroke="${INK}" stroke-width="2.2"/><rect x="${x + w / 2 - 10}" y="72" width="20" height="5" rx="2" fill="${INK}"/>` + T(x + w / 2, 55, it, { size }); });
  const W = 20 + items.length * (w + 12);
  return svg(`0 0 ${W} 90`, g, label, `style="max-width:${Math.min(360, W)}px"`);
}
function socks(cols) {
  let g = '', x = 14;
  cols.forEach(([n, c]) => { for (let i = 0; i < n; i++) { g += `<path d="M${x} 20 v28 q0 10 10 10 h10 v-10 h-4 v-28 z" fill="${c}" stroke="${INK}" stroke-width="1.6"/>`; x += 26; } x += 8; });
  return svg(`0 0 ${x + 6} 70`, g, 'Socks in a drawer', `style="max-width:${Math.min(360, x + 10)}px"`);
}

/* ===================== Topic 26: Planning for the Worst Case ===================== */
const t26 = {
  id: 'p5t26',
  title: 'Planning for the Worst Case',
  intro: '"At least how many must I take to be <b>sure</b>?" To be sure, imagine you are as <b>unlucky</b> as possible. Count the worst case, then add one more.',
  skills: ['Worst case', 'Guarantees', 'Making "boxes"'],
  img: { src: 'img/p5/t26-banner.webp', alt: 'A boy reaching into a lucky dip box of coloured balls at a school Children\'s Day fair while friends cheer' },
  explore: {
    img: { src: 'img/p5/t26-explore.webp', alt: 'A sleepy boy in school uniform searching a drawer of white and black socks with a torch' },
    setup: 'It is early morning and the light in Minh\'s room is broken. His drawer has <b>5 white</b> and <b>5 black</b> school socks, all mixed up. How many socks must he take out to be <b>sure</b> of getting a matching pair?',
    art: () => socks([[5, '#ffffff'], [5, '#333a48']]),
    steps: [
      { who: 'weiming', mood: 'think', text: 'If I\'m lucky, 2 socks is enough. But I need to be <b>sure</b>.' },
      { who: 'leo', text: 'Imagine the unluckiest picks. The first two could be one white and one black: no pair yet.' },
      { who: 'chloe', text: 'The third sock must be white or black, so it matches one of them. <b>3 socks</b> make sure!' },
      { who: 'aisyah', text: 'What if he needs two <b>different</b> colours instead? Worst case: he pulls out all 5 of one colour first. So he needs <b>6</b>.' },
      { who: 'leo', mood: 'think', text: 'The recipe: <b>worst case + 1</b>. Ask "how badly could it go?" and then take one more.' },
    ],
  },
  keys: [
    { title: 'Be unlucky on purpose', text: 'Imagine every pick goes as badly as possible.' },
    { title: 'Worst case + 1', text: 'Count the most you could take WITHOUT success, then add 1.' },
    { title: 'Make boxes', text: 'Group things so each box can hold at most one "safe" item, e.g. pairs that add to 10.' },
    { title: 'Small groups first', text: 'When the colours have different amounts, the unlucky picks use up small groups completely.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'A jar has lots of marbles in <b>4</b> colours. How many must you take, without looking, to be sure of <b>2</b> of the same colour?',
      template: '{0} marbles', blanks: [{ answer: 5 }],
      hint: 'Worst case: one of each colour first.',
      solution: '4 different colours first (unlucky!), then the next one must match: 4 + 1 = <b>5</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'A bag has <b>3</b> red, <b>5</b> green and <b>7</b> blue counters. How many must you take to be sure of having <b>all three</b> colours?',
      template: '{0} counters', blanks: [{ answer: 13 }],
      hint: 'Worst case: you take every counter of the two biggest colours first.',
      solution: '7 blue + 5 green = 12 with no red. The next one must be red: <b>13</b>.' },
    { id: 'c', level: 2, type: 'blanks', prompt: 'A pack of <b>54</b> cards has 4 suits of 13 cards plus <b>2 jokers</b>. How many cards must you draw to be sure of <b>4</b> cards of the same suit?',
      template: '{0} cards', blanks: [{ answer: 15 }],
      hint: 'Worst case: the 2 jokers, and 3 of every suit.',
      solution: '2 jokers + 3 × 4 = 14 cards without 4 of a suit. One more: <b>15</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: 'A bag has <b>2</b> yellow, <b>4</b> blue, <b>10</b> white and <b>12</b> black balls. How many must you take to be sure of <b>7</b> balls of the same colour?',
      template: '{0} balls', blanks: [{ answer: 19 }],
      hint: 'Yellow and blue can never give 7. Take them all. Then 6 white and 6 black.',
      solution: '2 + 4 + 6 + 6 = 18 without 7 of a colour. The next ball gives 7 white or 7 black: <b>19</b>.' },
    { id: 'e', level: 2, type: 'blanks', prompt: 'From the numbers <b>1 to 9</b>, how many must you pick to be sure that two of them add up to <b>10</b>?',
      art: drawers(['1, 9', '2, 8', '3, 7', '4, 6', '5'], { w: 56, label: 'Five boxes: 1 and 9, 2 and 8, 3 and 7, 4 and 6, and 5 alone' }), template: '{0} numbers', blanks: [{ answer: 6 }],
      hint: 'Make "boxes" of numbers that add to 10. Worst case: one number from each box.',
      solution: ['Boxes: {1, 9}, {2, 8}, {3, 7}, {4, 6}, {5}.', 'Unlucky: one number from each box (5 numbers), e.g. 1, 2, 3, 4, 5.', 'The 6th number completes a pair: <b>6</b>.'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'The school buys potted plants for <b>20</b> classes. To be sure that at least one class gets <b>6 or more</b> pots, at least how many pots must it buy?',
      template: '{0} pots', blanks: [{ answer: 101 }],
      hint: 'Worst case: every class gets 5.',
      solution: '20 × 5 = 100 pots could be shared with nobody getting 6. So <b>101</b>.' },
    { id: 'g', level: 2, type: 'blanks', prompt: 'Mr Long shares <b>168</b> lollipops among his class at the end-of-year class party. However he shares them, some pupil will get at least <b>6</b>. At most how many pupils are in the class?',
      template: '{0} pupils', blanks: [{ answer: 33 }],
      hint: 'If there were enough pupils, everyone could get 5 or fewer. How many pupils does that need?',
      solution: ['If each pupil got at most 5, the class would need at least 168 ÷ 5 = 33.6, so 34 pupils.', 'So the class has at most <b>33</b> pupils.'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'From the numbers <b>1 to 20</b>, Mai wants to pick as many as possible so that <b>no two</b> of her numbers differ by <b>4</b>. What is the most she can pick?',
      template: '{0} numbers', blanks: [{ answer: 12 }],
      hint: 'Make chains where neighbours differ by 4: 1, 5, 9, 13, 17. In each chain she can\'t pick two neighbours.',
      solution: ['Four chains: 1-5-9-13-17, 2-6-10-14-18, 3-7-11-15-19, 4-8-12-16-20.', 'In a chain of 5, she can pick at most 3 (1st, 3rd, 5th).', '4 × 3 = <b>12</b> numbers, e.g. 1, 9, 17, 2, 10, 18, 3, 11, 19, 4, 12, 20.'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'At a lucky dip at the school\'s Children\'s Day (1 June) fair, a box has lots of red, yellow and blue balls. Each child takes <b>2</b> balls. How many children must play to be sure that at least <b>4</b> children get exactly the same colour combination?',
      template: '{0} children', blanks: [{ answer: 19 }],
      hint: 'List the combinations first: red-red, red-yellow, … How many are there?',
      solution: ['Combinations: RR, YY, BB, RY, RB, YB: 6 kinds.', 'Worst case: 3 children for each kind: 18 children.', 'The 19th child makes 4 of one kind: <b>19</b>.'] },
  ],
  adult: '<b>GDPT 2018 link:</b> Enrichment: beyond the GDPT 2018 Grade 5 programme. "Worst case" reasoning (xét trường hợp xấu nhất) is a problem-solving heuristic, common in Vietnamese enrichment books, Violympic and mathematics olympiad papers.<br><b>Common mistakes:</b> answering with the lucky case; forgetting the "+1"; in uneven groups, not using up the small groups completely.<br><b>Tip:</b> act it out with real socks or coloured pencils in a bag.',
};

/* ===================== Maths Story 4: The Pigeonhole Principle at Recess ===================== */
const s4 = {
  id: 'p5S4',
  title: 'Maths Story: The Pigeonhole Principle at Recess',
  intro: 'At recess, Auntie Hằng at the school canteen puts <b>8</b> steamed buns (bánh bao) onto <b>3</b> plates. Mỷ says: "However you do it, one plate will have at least 3!" Is she right?',
  skills: ['Pigeonhole principle', 'Sharing as evenly as possible', 'Rounding up'],
  img: { src: 'img/p5/s4-banner.webp', alt: 'A busy school canteen at recess with pupils queueing at four stalls' },
  explore: {
    setup: 'Auntie Hằng has <b>8</b> steamed buns and <b>3</b> plates. Mỷ claims that <b>however</b> they are placed, some plate gets at least 3. How can she be so sure?',
    img: { src: 'img/p5/s4-explore.webp', alt: 'The canteen auntie lifts the lid of a steamer full of bánh bao while three pupils watch eagerly at the counter' },
    art: () => drawers(['● ● ●', '● ● ●', '● ●'], { w: 84, size: 20, label: 'Three plates with 3, 3 and 2 steamed buns' }),
    steps: [
      { who: 'arjun', mood: 'think', text: 'Auntie Hằng could put 6 on one plate… then it definitely has at least 3.' },
      { who: 'chloe', text: 'Try to <b>beat</b> my claim: spread them out as evenly as you can. 2 on each plate uses 6. There are 2 left over…' },
      { who: 'aisyah', text: 'Those 2 must go somewhere, so some plate gets a 3rd bun. Mỷ wins!' },
      { who: 'leo', text: 'This is the <b>pigeonhole principle</b>. 8 ÷ 3 = 2 remainder 2, so some plate has at least 2 + 1 = <b>3</b>.' },
      { who: 'leo', mood: 'think', text: 'The German mathematician Peter Dirichlet used this idea nearly 200 years ago. It sounds simple, but it can prove surprising things, like "two people in Vietnam have exactly the same number of hairs on their heads"!' },
    ],
  },
  keys: [
    { title: 'Share evenly first', text: 'Divide the items by the number of boxes. The quotient is what every box can get.' },
    { title: 'Leftovers push one up', text: 'If there is any remainder, some box gets (quotient + 1).' },
    { title: 'No remainder', text: 'If it divides exactly, some box has at least the quotient.' },
    { title: 'Find the boxes', text: 'The hard part is deciding what the "boxes" are: months, colours, hand signs…' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: '<b>17</b> pigeons fly back into <b>5</b> pigeonholes. At least how many pigeons must be in the fullest pigeonhole?',
      template: 'at least {0} pigeons', blanks: [{ answer: 4 }],
      hint: '17 ÷ 5 = 3 remainder 2.',
      solution: '17 ÷ 5 = 3 remainder 2, so some hole has at least 3 + 1 = <b>4</b>.' },
    { id: 'b', level: 1, type: 'blanks', prompt: 'What is the smallest number of pupils in a group that makes <b>sure</b> two of them were born in the same month?',
      template: '{0} pupils', blanks: [{ answer: 13 }],
      hint: 'The months are the boxes.',
      solution: 'With 12 pupils, each could be born in a different month. <b>13</b> makes sure.' },
    { id: 'c', level: 1, type: 'blanks', prompt: 'At recess, some friends play "scissors, paper, stone". Each person shows one sign. At least how many people are needed to be sure that <b>3</b> of them show the same sign?',
      template: '{0} people', blanks: [{ answer: 7 }],
      hint: 'There are 3 signs. Worst case: 2 people for each sign.',
      solution: '3 signs × 2 people = 6 without 3 the same. The 7th makes sure: <b>7</b>.' },
    { id: 'd', level: 2, type: 'blanks', prompt: '<b>50</b> pupils buy drinks from <b>4</b> canteen stalls at recess. At least how many pupils buy from the busiest stall?',
      template: 'at least {0} pupils', blanks: [{ answer: 13 }],
      hint: '50 ÷ 4 = 12 remainder 2.',
      solution: '50 ÷ 4 = 12 remainder 2, so the busiest stall has at least <b>13</b>.' },
    { id: 'e', level: 2, type: 'blanks', prompt: '<b>100</b> sweets are shared among <b>15</b> children. However they are shared, at least one child gets at least how many?',
      template: '{0} sweets', blanks: [{ answer: 7 }],
      hint: '100 ÷ 15 = 6 remainder 10.',
      solution: '15 × 6 = 90, with 10 left over, so some child gets at least <b>7</b>.' },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A school has <b>1000</b> pupils. A year has at most 366 days. At least how many pupils must share a birthday (same day and month)?',
      template: 'at least {0} pupils', blanks: [{ answer: 3 }],
      hint: '1000 ÷ 366 = 2 remainder ….',
      solution: '366 × 2 = 732, and 1000 − 732 = 268 left over. So some birthday is shared by at least <b>3</b> pupils.' },
    { id: 'g', level: 3, type: 'blanks', prompt: 'The library puts <b>100</b> books into <b>12</b> shelves. Each shelf holds <b>at most 10</b> books. At least how many shelves must have <b>8 or more</b> books?',
      template: 'at least {0} shelves', blanks: [{ answer: 6 }],
      hint: 'Worst case: as many shelves as possible have only 7. The others are full with 10.',
      solution: ['Suppose k shelves have 8 or more (at most 10 each) and the rest have at most 7.', 'Then 100 ≤ 10k + 7(12 − k) = 84 + 3k, so 3k ≥ 16 and k ≥ 6.', 'With 6 shelves of 10 and 6 shelves of 7 (= 102 places) it works, so the answer is <b>6</b>.'] },
    { id: 'h', level: 3, type: 'mcq', prompt: 'Five dots are drawn inside a square of side 2 cm. Which must be true?',
      options: ['Some two dots are at most about 1.42 cm apart.', 'All five dots are at least 1 cm apart.', 'Some three dots lie on a straight line.'], answer: 0,
      hint: 'Cut the square into 4 small squares of side 1 cm. These are the boxes.',
      solution: ['4 small squares, 5 dots: some small square holds 2 dots.', 'Two dots in a 1 cm square are at most one diagonal apart (about 1.42 cm). So the <b>first</b> statement must be true.'] },
  ],
  adult: '<b>About this story:</b> the pigeonhole principle ("drawer principle") was first used clearly by Peter Gustav Lejeune Dirichlet in the 1800s. This page retells the idea at a Vietnamese school canteen at recess (giờ ra chơi).<br><b>GDPT 2018 link:</b> Enrichment: the pigeonhole principle (nguyên lí Dirichlet) is not in the GDPT 2018 programme, but it only needs division with remainder (Grade 3), and it is a favourite of Vietnamese enrichment books and olympiad papers.<br><b>Common mistakes:</b> giving the quotient instead of quotient + 1 when there is a remainder; mixing up "at least" and "at most".',
};

export default { p5t26: t26, p5S4: s4 };
