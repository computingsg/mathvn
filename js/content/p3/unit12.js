// P3 Unit 12 · Challenge Zone — original content, Vietnamese context. Mixed review of the whole P3 (Grade 3) course.
import * as A from '../../art.js';

// banner (SVG): Nghé and friends under a big clock, shown since the AI banner had the old mascot
const czBanner = () => {
  let clock = `<circle cx="180" cy="62" r="46" fill="#fff" stroke="${A.ink}" stroke-width="4"/><circle cx="180" cy="62" r="3.5" fill="${A.ink}"/>`;
  for (let h = 1; h <= 12; h++) { const a = h * Math.PI / 6; clock += `<text x="${(180 + 35 * Math.sin(a)).toFixed(1)}" y="${(67 - 35 * Math.cos(a)).toFixed(1)}" font-size="12" font-weight="800" text-anchor="middle" font-family="Signika, sans-serif" fill="${A.ink}">${h}</text>`; }
  clock += `<path d="M180 62 V34 M180 62 L198 70" stroke="${A.ink}" stroke-width="4" stroke-linecap="round"/>`;
  return A.svg('0 0 360 220', `<rect width="360" height="220" rx="16" fill="#eaf6ff"/><rect y="168" width="360" height="52" fill="#cdeccf"/>${clock}${A.leo({ x: 60, y: 126, s: 0.62, pose: 'point' })}${A.kid('aisyah', { x: 150, y: 140, s: 0.5, mood: 'think' })}${A.kid('weiming', { x: 225, y: 140, s: 0.5 })}${A.kid('chloe', { x: 300, y: 138, s: 0.52, pose: 'cheer' })}`, 'Nghé the buffalo calf, Mai, Minh and Mỷ under a big clock');
};
// explore scene: the 12 strikes paired up into 6 pairs of 13
const pairArt = () => {
  let g = '<rect width="340" height="230" rx="16" fill="#fffaf0"/>';
  for (let i = 0; i < 6; i++) {
    const x = 16 + (i % 3) * 108, y = 24 + Math.floor(i / 3) * 100;
    g += `<rect x="${x}" y="${y}" width="96" height="80" rx="12" fill="${['#ffd27a', '#9fd8ff', '#b8e6c4'][i % 3]}" stroke="${A.ink}" stroke-width="2.5"/>`;
    g += `<text x="${x + 48}" y="${y + 34}" font-size="18" font-weight="800" text-anchor="middle" font-family="Signika, sans-serif" fill="${A.ink}">${i + 1} + ${12 - i}</text>`;
    g += `<text x="${x + 48}" y="${y + 62}" font-size="16" font-weight="800" text-anchor="middle" font-family="Signika, sans-serif" fill="#ff6b5b">= 13</text>`;
  }
  return A.svg('0 0 340 230', g, 'The numbers 1 to 12 paired up: 1 + 12, 2 + 11, 3 + 10, 4 + 9, 5 + 8 and 6 + 7, each making 13', 'style="max-width:340px"');
};
const CZ = {
  id: 'p3CZ',
  title: 'Mixed Challenge Problems',
  intro: 'You have a full Grade 3 toolbox now: decimals and fractions, clever calculation, perimeters and areas, logic tables, meeting and catching up, bar models, working backwards, counting cases and overlapping groups. These problems don\'t tell you which tool to use. Read carefully, choose a strategy, and check your answer.',
  skills: ['Choosing a strategy', 'Pairing numbers', 'Checking'],
  art: czBanner,
  explore: {
    img: { src: 'img/p3/cz-explore.webp', alt: 'In the courtyard of the neighbourhood cultural house, Mai, Minh and Mỷ look up past a flame tree in bloom; Mỷ points up.' },
    title: 'Pair Them Up',
    setup: 'The old clock at the community hall (nhà văn hóa) in our neighbourhood strikes <b>once</b> at 1 o\'clock, <b>twice</b> at 2 o\'clock, and so on, up to <b>12</b> times at 12 o\'clock. How many times does it strike from 1 o\'clock to 12 o\'clock?',
    art: pairArt,
    steps: [
      { who: 'leo', text: '<b>1. Understand.</b> We need 1 + 2 + 3 + … + 12.' },
      { who: 'aisyah', mood: 'think', text: '<b>2. Plan.</b> Adding one by one is slow. Can we pair numbers up?' },
      { who: 'weiming', text: '<b>3. Do it.</b> 1 + 12 = 13, 2 + 11 = 13, 3 + 10 = 13… There are 6 pairs, each 13.' },
      { who: 'chloe', mood: 'happy', text: '6 × 13 = <b>78</b> strikes!' },
      { who: 'leo', mood: 'teach', text: '<b>4. Check.</b> 1 + 2 + … + 6 = 21 and 7 + 8 + … + 12 = 57. 21 + 57 = 78 ✓' },
    ],
  },
  keys: [
    { title: 'Understand', text: 'What do you know? What must you find?' },
    { title: 'Plan', text: 'Draw a model, a table or a diagram. Look for a pattern.' },
    { title: 'Do it', text: 'Work carefully, one step at a time.' },
    { title: 'Check', text: 'Put the answer back into the problem.' },
  ],
  practice: [
    { id: 'a', level: 1, type: 'blanks', prompt: 'Find □.<br>□ ÷ 2 + □ ÷ 4 = 18',
      template: '□ = {0}', blanks: [{ answer: 24 }],
      hint: 'Cut □ into 4 parts.', solution: ['□ = 4 parts: 2 parts + 1 part = 3 parts = 18.', 'One part = 6, so □ = <b>24</b>.'] },
    { id: 'b', level: 1, type: 'blanks', prompt: 'Y Đăm and Mỷ have <b>54</b> marbles altogether. Y Đăm has <b>twice</b> as many as Mỷ. How many does Mỷ have?',
      template: '{0}', blanks: [{ answer: 18 }],
      hint: '3 units = 54.', solution: ['1 unit = 54 ÷ 3 = <b>18</b>'] },
    { id: 'c', level: 1, type: 'blanks', prompt: 'Find the next number: 1, 3, 6, 10, 15, ?',
      template: '{0}', blanks: [{ answer: 21 }],
      hint: 'The jumps are +2, +3, +4, …', solution: ['15 + 6 = <b>21</b>'] },
    { id: 'd', level: 2, type: 'mcq', prompt: 'Today is <b>Saturday</b>. What day of the week will it be in <b>100</b> days?',
      options: ['Sunday', 'Monday', 'Tuesday', 'Saturday'], answer: [1],
      hint: '100 ÷ 7 = ? remainder ?', solution: ['100 = 14 weeks + 2 days.', 'Saturday + 2 days = <b>Monday</b>'] },
    { id: 'e', level: 2, type: 'blanks', prompt: 'A mother is <b>32</b> and her daughter is <b>8</b>. In how many years will the mother be <b>3 times</b> as old as her daughter?',
      template: 'in {0} years', blanks: [{ answer: 4 }],
      hint: 'The gap of 24 years will be 2 units.', solution: ['2 units = 24, so the daughter will be 12.', '12 − 8 = <b>4</b> years'] },
    { id: 'f', level: 2, type: 'blanks', prompt: 'A staircase-shaped garden bed is <b>10 m</b> along the bottom and <b>7 m</b> up the left side, with steps on the right. What is its perimeter?',
      template: '{0} m', blanks: [{ answer: 34 }],
      hint: 'Slide the steps out to make a rectangle.', solution: ['2 × (10 + 7) = <b>34 m</b>'] },
    { id: 'g', level: 3, type: 'blanks', prompt: 'How many numbers from <b>1 to 40</b> are multiples of 3 <b>or</b> 5 (or both)?',
      template: '{0}', blanks: [{ answer: 19 }],
      hint: 'Multiples of both are multiples of 15.', solution: ['Multiples of 3: 13. Of 5: 8. Of 15: 2.', '13 + 8 − 2 = <b>19</b>'] },
    { id: 'h', level: 3, type: 'blanks', prompt: 'Flower pots are placed round a circular pond <b>60 m</b> round, every <b>5 m</b>. Then one extra pot is put halfway between each pair of pots. How many pots are there now?',
      template: '{0} pots', blanks: [{ answer: 24 }],
      hint: 'In a ring, pots = gaps. Each gap gets one extra pot.', solution: ['At first: 60 ÷ 5 = 12 pots and 12 gaps.', 'One extra in each gap: 12 + 12 = <b>24</b> pots'] },
    { id: 'i', level: 3, type: 'blanks', prompt: 'Work out 1 + 2 + 3 + … + 20 by pairing.',
      template: '{0}', blanks: [{ answer: 210 }],
      hint: '1 + 20, 2 + 19, … How many pairs?', solution: ['Each pair makes 21, and there are 10 pairs.', '10 × 21 = <b>210</b>'] },
  ],
  adult: '<b>GDPT 2018 link:</b> a mixed review of this Grade 3 course. Each question uses a strategy from an earlier unit; GDPT 2018 Grade 3 content (four operations, finding unknowns, days of the week, perimeter of rectangles) mixed with Enrichment strategies (bar models, "times as many" age problems, overlapping groups, the tree-planting problem).<br><b>Where the idea comes from:</b> the pairing trick for 1 + 2 + … + n is often told in a story about the young Carl Friedrich Gauss, who is said to have added 1 to 100 this way in school.<br><b>Tip:</b> before your child starts, ask "which unit does this remind you of?"',
};

export default { p3CZ: CZ };
