// P5 Unit 13 · Challenge Zone — original mixed problems, Vietnamese context.
import { T, INK, svg } from './draw.js';

function stairs(n) {
  let g = '', s = 30;
  for (let i = 0; i < n; i++) g += `<rect x="${10 + i * s}" y="${10 + (n - 1 - i) * 22}" width="${s}" height="${(i + 1) * 22}" fill="#ffe9c9" stroke="${INK}" stroke-width="2"/>` + T(25 + i * s, 6 + (n - 1 - i) * 22 + 22, String(i + 1), { size: 12 });
  return svg(`0 0 ${20 + n * s} ${20 + n * 22}`, g, `A staircase of ${n} steps`, `style="max-width:${Math.min(300, 30 + n * s)}px"`);
}
function ringWheel() {
  const c = 90, r1 = 32, r2 = 80, n = 5; let g = `<circle cx="${c}" cy="${c}" r="${r2}" fill="#fffaf0" stroke="${INK}" stroke-width="2.5"/><circle cx="${c}" cy="${c}" r="${r1}" fill="#fff" stroke="${INK}" stroke-width="2.5"/>`;
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / n; g += `<line x1="${(c + r1 * Math.cos(a)).toFixed(1)}" y1="${(c + r1 * Math.sin(a)).toFixed(1)}" x2="${(c + r2 * Math.cos(a)).toFixed(1)}" y2="${(c + r2 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="2.5"/>`; }
  return svg('0 0 180 180', g, 'A centre circle with a ring of 5 parts around it', 'style="max-width:180px"');
}

const cz = {
  id: 'p5CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have learnt a whole toolbox this year: patterns, diagrams, supposition, equations, counting routes, colouring, overlapping and the worst case. Now the problems don\'t tell you which tool to use!',
  skills: ['Choosing a strategy', 'Spotting patterns', 'Checking'],
  img: { src: 'img/p5/cz-banner.webp', alt: 'Pupils helping each other climb a staircase of giant puzzle blocks towards a golden trophy' },
  explore: {
    title: 'How to Tackle a Tough Problem',
    setup: 'Mai climbs the <b>5</b> steps up to the lift lobby of her apartment block in Hồ Chí Minh City. Each time she climbs <b>1</b> step or <b>2</b> steps. In how many different ways can she reach the top?',
    img: { src: 'img/p5/cz-explore.webp', alt: 'Mai in her school uniform walks towards the steps up to the lift lobby of her apartment block' },
    art: () => stairs(5),
    steps: [
      { who: 'leo', text: '<b>1. Understand.</b> "1, 2, 2" and "2, 2, 1" are different ways (the order matters). We need every possible order.' },
      { who: 'arjun', mood: 'think', text: '<b>2. Plan.</b> Listing all of them could get messy. Let\'s start with smaller staircases and look for a pattern.' },
      { who: 'chloe', text: '<b>3. Do it.</b> 1 step: 1 way. 2 steps: 2 ways (1+1, 2). 3 steps: 3 ways. 4 steps: 5 ways… Each answer is the sum of the two before!' },
      { who: 'weiming', text: 'That makes sense: her <b>last</b> move is either 1 step (from step 4) or 2 steps (from step 3). So ways(5) = ways(4) + ways(3) = 5 + 3 = <b>8</b>.' },
      { who: 'leo', mood: 'think', text: '<b>4. Check.</b> List the 8 to be sure: 11111, 1112, 1121, 1211, 2111, 122, 212, 221 ✓. These numbers 1, 2, 3, 5, 8, 13… are the <b>Fibonacci numbers</b>, and they are just the addition principle again.' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'Read twice. What is given? What is asked? Does order matter?' },
    { title: 'Plan', text: 'Which tool fits? Try a smaller case, draw a diagram, suppose, or write an equation.' },
    { title: 'Do it', text: 'Work neatly and systematically so you can find mistakes.' },
    { title: 'Check', text: 'Does the answer make sense? Test it in the story.' },
  ],
  practice: [
    { id: 'a', level: 2, type: 'blanks', prompt: 'Mai\'s friend Y Khoa lives in an apartment block in Buôn Ma Thuột with <b>8</b> steps to the lift lobby. Climbing 1 or 2 steps at a time, in how many ways can he reach the top?',
      art: stairs(8), template: '{0} ways', blanks: [{ answer: 34 }],
      hint: 'Continue the pattern 1, 2, 3, 5, 8, …',
      solution: '1, 2, 3, 5, 8, 13, 21, <b>34</b> (each number is the sum of the two before).' },
    { id: 'b', level: 3, type: 'blanks', prompt: 'Same <b>8</b> steps, 1 or 2 at a time, but he never takes two 2-steps <b>in a row</b>. How many ways now?',
      template: '{0} ways', blanks: [{ answer: 19 }],
      hint: 'Count by the number of 2-steps: 0, 1, 2, 3 or 4. The 2-steps must be separated by 1-steps.',
      solution: ['0 twos: 1 way. 1 two (with six 1s): 7 positions → 7 ways.', '2 twos and four 1s: place the 2s in the 5 gaps around the 1s, not together: 10 ways.', '3 twos and two 1s: the 2s need 1s between them: 2 1 2 1 2 → 1 way. 4 twos: impossible.', '1 + 7 + 10 + 1 = <b>19</b> ways.'] },
    { id: 'c', level: 2, type: 'blanks', prompt: 'What is the remainder when 2<sup>50</sup> (fifty 2s multiplied together) is divided by <b>7</b>?',
      template: 'remainder {0}', blanks: [{ answer: 4 }],
      hint: 'Find the remainders of 2, 4, 8, 16, 32, 64 ÷ 7. Do you see a repeating pattern?',
      solution: ['Remainders of 2¹, 2², 2³, … ÷ 7: 2, 4, 1, 2, 4, 1, … (repeating every 3).', '50 ÷ 3 = 16 remainder 2, so 2<sup>50</sup> gives the 2nd number in the pattern: <b>4</b>.'] },
    { id: 'd', level: 2, type: 'blanks', prompt: 'How many whole numbers <b>below 50</b> have exactly <b>3</b> factors?',
      template: '{0} numbers', blanks: [{ answer: 4 }],
      hint: 'Try 4: factors 1, 2, 4. Try 9. What kind of numbers are they?',
      solution: ['A number with exactly 3 factors is a prime number times itself (1, p, p × p).', '4, 9, 25, 49: <b>4</b> numbers.'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'Add up the <b>number of factors</b> of each whole number from 1 to 10. What is the total?',
      template: '{0}', blanks: [{ answer: 27 }],
      hint: 'Make a table: 1 has 1 factor, 2 has 2, 3 has 2, 4 has 3, …',
      solution: ['1, 2, 2, 3, 2, 4, 2, 4, 3, 4.', 'Total: <b>27</b>. (Another way: 1 is a factor of 10 numbers, 2 of 5, 3 of 3, 4 of 2, 5 of 2, and 6–10 of 1 each: 10 + 5 + 3 + 2 + 2 + 5 = 27.)'] },
    { id: 'f', level: 3, type: 'blanks', prompt: 'A badge has a centre circle and a ring of <b>5</b> parts. Touching parts must be different colours. With <b>4</b> colours, how many ways?',
      art: ringWheel(), template: '{0} ways', blanks: [{ answer: 120 }],
      hint: 'Centre first: 4 choices. The ring of 5 then uses 3 colours. In a row of 5 there are 3 × 2⁴ ways, but the last part also touches the first…',
      solution: ['Centre: 4 ways. Ring with 3 colours, neighbours different:', 'As a row: 3 × 2 × 2 × 2 × 2 = 48. Rows whose ends match are like a ring of 4: 18. So the ring has 48 − 18 = 30 ways.', '4 × 30 = <b>120</b> ways.'] },
    { id: 'g', level: 1, type: 'blanks', prompt: 'In a class of <b>40</b>, <b>25</b> pupils like durian, <b>22</b> like mango and <b>10</b> like both. How many like <b>neither</b>?',
      template: '{0} pupils', blanks: [{ answer: 3 }],
      hint: 'Like at least one = 25 + 22 − 10.',
      solution: ['Like at least one: 25 + 22 − 10 = 37.', 'Neither: 40 − 37 = <b>3</b>.'] },
    { id: 'h', level: 2, type: 'blanks', prompt: 'On a 4 by 4 grid of paths, how many shortest routes from the bottom-left corner to the top-right corner pass through the <b>centre</b> point?',
      template: '{0} routes', blanks: [{ answer: 36 }],
      hint: 'Corner to centre is a 2 by 2 grid. Centre to corner is another.',
      solution: '6 routes to the centre × 6 routes on = <b>36</b>.' },
    { id: 'i', level: 1, type: 'blanks', prompt: 'If each pupil gets <b>3</b> lychees, <b>8</b> are left. If each gets <b>5</b>, there are <b>4</b> too few. How many pupils and how many lychees?',
      template: '{0} pupils, {1} lychees', blanks: [{ answer: 6, label: 'pupils' }, { answer: 26, label: 'lychees' }],
      hint: 'Giving 2 more to each pupil needs 8 + 4 = 12 more lychees.',
      solution: ['12 ÷ 2 = <b>6</b> pupils.', '6 × 3 + 8 = <b>26</b> lychees. Check: 6 × 5 = 30 = 26 + 4 ✓'] },
  ],
  adult: '<b>About the Challenge Zone:</b> mixed problems ask your child to <b>choose</b> the strategy, which is the real skill behind non-routine questions in school tests and enrichment contests such as Violympic. Encourage the 4 steps: Understand, Plan, Do, Check (Pólya\'s problem-solving process, which matches the mathematical problem-solving competence, năng lực giải quyết vấn đề toán học, in the GDPT 2018 programme).<br><b>GDPT 2018 link:</b> mixed review of the Grade 5 enrichment topics; the questions on remainders of powers (powers are Grade 6) and on colouring a ring go beyond the Grade 5 programme. Question g (Venn) and question i use Grade 4–5 skills.<br><b>Tip:</b> if your child is stuck, ask "Which topic does this remind you of?" rather than giving the method.',
};

export default { p5CZ: cz };
