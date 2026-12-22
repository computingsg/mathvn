// Grade 5 course map. The topic list follows the structure of the source workbook (topics only);
// all questions, stories and art in this site are original and set in Vietnam.
// Topic ids carry a "p5" prefix so they never clash with the Grade 4 topics (progress is stored by id).
export const PARTS = [
  { id: 'A', title: 'Maths Abilities', blurb: 'Grow your number sense, calculation power, spatial sense, logical thinking and modelling skills.', color: '#2c5577' },
  { id: 'B', title: 'Maths Methods', blurb: 'Master problem-solving methods: diagrams, supposition, equations, counting principles and worst-case thinking.', color: '#b03a26' },
];
export const UNITS = [
  { id: 1, part: 'A', title: 'Number Sense', icon: 'number', color: '#2c5577',
    topics: [
      { id: 'p5t01', n: 1, title: 'Whole Parts and Decimal Parts' },
    ] },
  { id: 2, part: 'A', title: 'Calculation Power', icon: 'calc', color: '#2d6a6a',
    topics: [
      { id: 'p5t02', n: 2, title: 'Factors and Multiples' },
      { id: 'p5t03', n: 3, title: 'Common Factors and Common Multiples' },
      { id: 'p5t04', n: 4, title: 'Prime and Composite Numbers' },
      { id: 'p5t05', n: 5, title: 'Breaking Numbers into Prime Factors' },
      { id: 'p5t06', n: 6, title: 'Divisibility Detective' },
      { id: 'p5t07', n: 7, title: 'Decimal Shortcuts' },
      { id: 'p5t08', n: 8, title: 'Make-Your-Own Operations' },
      { id: 'p5S1', n: 'Story', title: 'Maths Story: Climbing the Block Stairs', feature: true },
    ] },
  { id: 3, part: 'A', title: 'Seeing Shapes', icon: 'geometry', color: '#bf3565',
    topics: [
      { id: 'p5t09', n: 9, title: 'Cut and Fill to Find Area' },
      { id: 'p5t10', n: 10, title: 'Same Area, New Shape' },
      { id: 'p5t11', n: 11, title: 'Surface Area Shortcuts' },
      { id: 'p5L1', n: 'Life', title: 'Maths in Life: Packing with the Least Material', feature: true },
      { id: 'p5L4', n: 'Life', title: 'Maths in Life: Harvest on the Terraces', feature: true },
    ] },
  { id: 4, part: 'A', title: 'Logical Thinking', icon: 'logic', color: '#9a5f08',
    topics: [
      { id: 'p5t12', n: 12, title: 'Spreading the News Fastest' },
      { id: 'p5t13', n: 13, title: 'Winning Strategies' },
      { id: 'p5t14', n: 14, title: 'Number Patterns in Shapes' },
      { id: 'p5L2', n: 'Life', title: 'Maths in Life: Find the Odd One Out', feature: true },
    ] },
  { id: 5, part: 'A', title: 'Maths Modelling', icon: 'model', color: '#b03a26',
    topics: [
      { id: 'p5t15', n: 15, title: 'Reading Journey Graphs' },
      { id: 'p5t16', n: 16, title: 'Catching Up' },
      { id: 'p5L5', n: 'Life', title: 'Maths in Life: What Did You Have for Breakfast?', feature: true },
    ] },
  { id: 6, part: 'B', title: 'Draw a Diagram', icon: 'bar', color: '#2c5577',
    topics: [
      { id: 'p5t17', n: 17, title: 'Drawing Diagrams to Calculate' },
      { id: 'p5S2', n: 'Story', title: 'Maths Story: Sharing the Rambutans', feature: true },
    ] },
  { id: 7, part: 'B', title: 'Make a Supposition', icon: 'suppose', color: '#2d6a6a',
    topics: [
      { id: 'p5t18', n: 18, title: 'Taking the Whole Job as 1' },
      { id: 'p5t19', n: 19, title: 'Grass That Keeps Growing' },
      { id: 'p5S5', n: 'Story', title: 'Maths Story: A Hundred Buffaloes, a Hundred Bundles', feature: true },
    ] },
  { id: 8, part: 'B', title: 'Use an Equation', icon: 'suppose', color: '#bf3565',
    topics: [
      { id: 'p5t20', n: 20, title: 'Journey Problems with Equations' },
      { id: 'p5t21', n: 21, title: 'Heads and Legs with Equations' },
      { id: 'p5S3', n: 'Story', title: 'Maths Story: Counting Across the River', feature: true },
    ] },
  { id: 9, part: 'B', title: 'Addition Principle', icon: 'add', color: '#2f6f3e',
    topics: [
      { id: 'p5t22', n: 22, title: 'Counting Shortest Routes' },
      { id: 'p5t23', n: 23, title: 'Shortest Routes on Tricky Maps' },
    ] },
  { id: 10, part: 'B', title: 'Multiplication Principle', icon: 'mult', color: '#9a5f08',
    topics: [{ id: 'p5t24', n: 24, title: 'Colouring Maps' }] },
  { id: 11, part: 'B', title: 'Overlapping Groups', icon: 'venn', color: '#b03a26',
    topics: [
      { id: 'p5t25', n: 25, title: 'Overlapping Shapes' },
      { id: 'p5L3', n: 'Life', title: 'Maths in Life: How Many Kinds of Train Tickets?', feature: true },
    ] },
  { id: 12, part: 'B', title: 'Think About the Worst Case', icon: 'pigeon', color: '#2c5577',
    topics: [
      { id: 'p5t26', n: 26, title: 'Planning for the Worst Case' },
      { id: 'p5S4', n: 'Story', title: 'Maths Story: The Pigeonhole Principle at Recess', feature: true },
    ] },
  { id: 13, part: 'B', title: 'Challenge Zone', icon: 'star', color: '#bf3565',
    topics: [{ id: 'p5CZ', n: '★', title: 'Mixed Challenge Problems', feature: true }] },
];
