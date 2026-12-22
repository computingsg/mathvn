// Grade 1 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in Vietnam.
// Topic ids carry a "p1" prefix so they never clash with other levels (progress is stored by id).
export const PARTS = [
  { id: 'A', title: 'Maths Abilities', blurb: 'Build your number sense, sense of size, symbol sense, calculation power, shape sense, logical thinking and modelling skills.', color: '#0f9d94' },
  { id: 'B', title: 'Maths Methods', blurb: 'Learn two powerful methods: draw a diagram and work backwards.', color: '#ff6b5b' },
];
export const UNITS = [
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#0f9d94',
    topics: [
      { id: 'p1t01', n: 1, title: 'Tens and Ones: Place Value' },
      { id: 'p1t02', n: 2, title: 'Writing Numbers' },
      { id: 'p1t03', n: 3, title: 'Reading Numbers' },
    ] },
  { id: 2, part: 'A', title: 'Sense of Size', icon: 'bar', color: '#4aa8ff',
    topics: [
      { id: 'p1t04', n: 4, title: 'Longer or Shorter?' },
      { id: 'p1t05', n: 5, title: 'Heavier or Lighter?' },
      { id: 'p1t06', n: 6, title: 'Faster or Slower?' },
      { id: 'p1S1', n: 'Story', title: 'Maths Story: Weighing the Baby Elephant', feature: true },
      { id: 'p1S2', n: 'Story', title: 'Maths Story: Breakfast in Record Time', feature: true },
    ] },
  { id: 3, part: 'A', title: 'Symbol Sense', icon: 'logic', color: '#7b61ff',
    topics: [
      { id: 'p1t07', n: 7, title: 'Using + and − Signs' },
      { id: 'p1t08', n: 8, title: 'Filling In with > and <' },
    ] },
  { id: 4, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#ff6b5b',
    topics: [
      { id: 'p1t09', n: 9, title: 'How Adding Works' },
      { id: 'p1t10', n: 10, title: 'Making Tens' },
      { id: 'p1L1', n: 'Life', title: 'Maths in Life: Why Is There No 3,000-đồng Note?', feature: true },
      { id: 'p1L5', n: 'Life', title: 'Maths in Life: The Ô Ăn Quan Game', feature: true },
    ] },
  { id: 5, part: 'A', title: 'Shape Sense', icon: 'geometry', color: '#f2a516',
    topics: [
      { id: 'p1t11', n: 11, title: 'Points, Lines, Faces and Solids' },
      { id: 'p1t12', n: 12, title: 'Solid Shapes' },
      { id: 'p1t13', n: 13, title: 'Counting Cubes' },
      { id: 'p1t14', n: 14, title: 'Flat Shapes' },
      { id: 'p1t15', n: 15, title: 'Cutting and Joining Shapes' },
      { id: 'p1L2', n: 'Life', title: 'Maths in Life: Why Are Wheels Round?', feature: true },
      { id: 'p1L3', n: 'Life', title: 'Maths in Life: The Strong Triangle', feature: true },
    ] },
  { id: 6, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#7b61ff',
    topics: [
      { id: 'p1t16', n: 16, title: 'Number Patterns' },
      { id: 'p1t17', n: 17, title: 'Shape Patterns' },
      { id: 'p1t18', n: 18, title: 'Missing Digits in + and −' },
    ] },
  { id: 7, part: 'A', title: 'Maths Modelling', icon: 'model', color: '#3dbb6b',
    topics: [
      { id: 'p1t19', n: 19, title: 'Counting Shapes' },
      { id: 'p1t20', n: 20, title: 'Counting Line Segments' },
      { id: 'p1t21', n: 21, title: 'Making Numbers with Cards' },
      { id: 'p1L4', n: 'Life', title: 'Maths in Life: How Many Games?', feature: true },
      { id: 'p1L6', n: 'Life', title: 'Maths in Life: Sorting Fruit from the Market', feature: true },
    ] },
  { id: 8, part: 'B', title: 'Draw a Diagram', icon: 'bar', color: '#0f9d94',
    topics: [
      { id: 'p1t22', n: 22, title: 'Queue Problems' },
      { id: 'p1t23', n: 23, title: 'Give and Make Equal' },
      { id: 'p1t24', n: 24, title: 'Sum and Difference' },
    ] },
  { id: 9, part: 'B', title: 'Work Backwards', icon: 'back', color: '#4aa8ff',
    topics: [
      { id: 'p1t25', n: 25, title: 'Undoing Number Sentences' },
    ] },
  { id: 10, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#3dbb6b',
    topics: [{ id: 'p1CZ', n: '★', title: 'Mixed Challenge Problems', feature: true }] },
];
