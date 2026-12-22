// Grade 2 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in Vietnam.
// Topic ids carry a "p2" prefix so they never clash with other levels (progress is stored by id).
export const PARTS = [
  { id: 'A', title: 'Maths Abilities', blurb: 'Build your number sense, sense of size, symbol sense, calculation power, shape sense, logical thinking and modelling skills.', color: '#2c5577' },
  { id: 'B', title: 'Maths Methods', blurb: 'Learn two powerful methods: draw a diagram and work backwards.', color: '#b03a26' },
];
export const UNITS = [
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#2c5577',
    topics: [{ id: 'p2t01', n: 1, title: 'Odd and Even Numbers' }] },
  { id: 2, part: 'A', title: 'Sense of Size', icon: 'bar', color: '#2d6a6a',
    topics: [
      { id: 'p2t02', n: 2, title: 'Units of Length' },
      { id: 'p2t03', n: 3, title: 'Units of Mass' },
    ] },
  { id: 3, part: 'A', title: 'Symbol Sense', icon: 'logic', color: '#bf3565',
    topics: [
      { id: 'p2t04', n: 4, title: 'What × and ÷ Mean' },
      { id: 'p2t05', n: 5, title: 'Brackets Go First' },
    ] },
  { id: 4, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#b03a26',
    topics: [
      { id: 'p2t06', n: 6, title: 'Split and Make Tens' },
      { id: 'p2t07', n: 7, title: 'How Multiplication Works' },
      { id: 'p2t08', n: 8, title: 'How Division Works' },
      { id: 'p2S1', n: 'Story', title: 'Maths Story: The Magic Square Lantern', feature: true },
      { id: 'p2L1', n: 'Life', title: 'Maths in Life: Did Uncle Really Earn 15 Thousand Đồng?', feature: true },
    ] },
  { id: 5, part: 'A', title: 'Shape Sense', icon: 'geometry', color: '#9a5f08',
    topics: [
      { id: 'p2t09', n: 9, title: 'Perimeter and Area on a Grid' },
      { id: 'p2t10', n: 10, title: 'Adding and Taking Away Cubes' },
      { id: 'p2t11', n: 11, title: 'Moving Cubes' },
      { id: 'p2L2', n: 'Life', title: 'Maths in Life: A Big Ring Through a Small Hole', feature: true },
    ] },
  { id: 6, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#bf3565',
    topics: [
      { id: 'p2t12', n: 12, title: 'Missing Digits in Multiplication' },
      { id: 'p2t13', n: 13, title: 'Missing Digits in Division' },
      { id: 'p2t14', n: 14, title: 'Fill in the Signs' },
      { id: 'p2t15', n: 15, title: 'Number and Shape Patterns' },
      { id: 'p2t16', n: 16, title: 'Shapes That Stand for Numbers' },
      { id: 'p2L6', n: 'Life', title: 'Maths in Life: Patterns on Brocade', feature: true },
      { id: 'p2L3', n: 'Life', title: 'Maths in Life: Footprint Detectives', feature: true },
      { id: 'p2L4', n: 'Life', title: 'Maths in Life: The Hundred Birds Rhyme', feature: true },
    ] },
  { id: 7, part: 'A', title: 'Maths Modelling', icon: 'model', color: '#2f6f3e',
    topics: [
      { id: 'p2t17', n: 17, title: 'Planting Trees in a Row' },
      { id: 'p2t18', n: 18, title: 'Climbing Stairs' },
      { id: 'p2t19', n: 19, title: 'Cutting Logs' },
      { id: 'p2L7', n: 'Life', title: 'Maths in Life: Rain or Shine in Huế?', feature: true },
      { id: 'p2S2', n: 'Story', title: 'Maths Story: Counting Oranges in 3s, 5s and 7s', feature: true },
    ] },
  { id: 8, part: 'B', title: 'Draw a Diagram', icon: 'bar', color: '#2c5577',
    topics: [
      { id: 'p2t20', n: 20, title: 'Queue Problems' },
      { id: 'p2t21', n: 21, title: 'Sum and Times' },
      { id: 'p2t22', n: 22, title: 'Difference and Times' },
      { id: 'p2S3', n: 'Story', title: 'Maths Story: Crossing Every Bridge Once', feature: true },
      { id: 'p2L5', n: 'Life', title: 'Maths in Life: How Many Times Can You Fold Paper?', feature: true },
    ] },
  { id: 9, part: 'B', title: 'Work Backwards', icon: 'back', color: '#2d6a6a',
    topics: [
      { id: 'p2t23', n: 23, title: 'Half and Half Again' },
      { id: 'p2t24', n: 24, title: 'Fixing Mistakes in + and −' },
    ] },
  { id: 10, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#2f6f3e',
    topics: [{ id: 'p2CZ', n: '★', title: 'Mixed Challenge Problems', feature: true }] },
];
