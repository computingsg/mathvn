// Verifies every practice question: answer keys parse, MCQ indexes valid, compare symbols valid,
// and the stored answers pass the same checker the site uses.
import { TOPICS } from './js/content/index.js';
import { checkQuestion, checkBlank, answerText, THINK } from './js/engine.js';
let n = 0, bad = 0;
const fail = (t, q, m) => { bad++; console.log(`FAIL ${t}/${q.id}: ${m}`); };
for (const [tid, t] of Object.entries(TOPICS)) {
  const ids = new Set();
  const all = [...(t.types || []).flatMap(x => x.practice || []), ...(t.practice || [])];
  if (t.types) for (const ty of t.types) { const m = ty.master; if (!m || !m.prompt || !m.steps?.length) console.log(`FAIL ${tid}: type "${ty.title}" has no worked master problem`), bad++; }
  for (const q of all) {
    n++;
    if (ids.has(q.id)) fail(tid, q, 'duplicate id'); ids.add(q.id);
    if (q.think !== undefined && !THINK[q.think]) fail(tid, q, 'unknown think label ' + q.think);
    if (!q.hint) fail(tid, q, 'no hint'); if (!q.solution) fail(tid, q, 'no solution');
    if (q.type === 'mcq') {
      const ans = [].concat(q.answer);
      if (ans.some(a => a < 0 || a >= q.options.length)) fail(tid, q, 'answer index out of range');
      if (!checkQuestion(q, ans)) fail(tid, q, 'own answer fails');
      if (new Set(q.options).size !== q.options.length) fail(tid, q, 'duplicate options');
    } else if (q.type === 'compare') {
      if (q.pairs.some(p => !['<', '=', '>'].includes(p[2]))) fail(tid, q, 'bad symbol');
      if (!checkQuestion(q, q.pairs.map(p => p[2]))) fail(tid, q, 'own answer fails');
    } else if (q.type === 'blanks') {
      const slots = new Set([...q.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
      if (slots.size !== q.blanks.length) fail(tid, q, `template has ${slots.size} slots, ${q.blanks.length} blanks`);
      if (!checkQuestion(q, q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails');
    } else if (q.type === 'proof') {
      if (!q.checklist || q.checklist.length < 2) fail(tid, q, 'proof needs a checklist');
    } else fail(tid, q, 'unknown type ' + q.type);
  }
}
// Pilot features: try-first answers, the opening puzzle, and its expression checks.
for (const [tid, t] of Object.entries(TOPICS)) {
  const tries = (t.types || []).map((ty, k) => [`try${k + 1}`, ty.master?.try]).filter(x => x[1]);
  if (t.hook) {
    tries.push(['hook-try', t.hook.try]);
    for (const r of t.hook.build?.rows || []) { n++; if (!checkBlank({ kind: 'expr', answer: r.answer }, r.show || r.answer)) { bad++; console.log(`FAIL ${tid}/hook build: ${r.answer}`); } }
    const q = t.hook.decide;
    if (q) { n++; if (!q.hint || !q.solution) fail(tid, q, 'hook question needs hint and solution'); if (!checkQuestion(q, q.type === 'mcq' ? [].concat(q.answer) : q.blanks.map(b => answerText(b)))) fail(tid, q, 'own answer fails'); }
  }
  for (const [name, spec] of tries) {
    n++;
    const slots = new Set([...spec.template.matchAll(/\{(?:[mf]:)?([\d,]+)\}/g)].flatMap(m => m[1].split(',').map(Number)));
    if (slots.size !== spec.blanks.length) { bad++; console.log(`FAIL ${tid}/${name}: template slots`); }
    if (!spec.blanks.every(b => checkBlank(b, answerText(b)))) { bad++; console.log(`FAIL ${tid}/${name}: own answer fails`); }
    if (spec.nudge && typeof spec.nudge(spec.blanks.map(() => '1')) !== 'string') { bad++; console.log(`FAIL ${tid}/${name}: nudge`); }
  }
}
// parser sanity
const pc = [[{ answer: 0.625 }, '.625', true], [{ answer: 0.625 }, '5/8', true], [{ answer: 2.75 }, '2 3/4', true], [{ answer: 30 }, '30 cm', true], [{ answer: 30 }, '$30', true], [{ answer: 30 }, '3O', false], [{ answer: 7 }, '', false], [{ answer: -5 }, '-5', true], [{ answer: -5 }, '−5', true], [{ answer: -5 }, '5', false], [{ answer: -1.75 }, '-1 3/4', true], [{ answer: -0.75 }, '-3/4', true]];
pc.push([{ kind: 'set', answer: [3, 5] }, '5 or 3', true], [{ kind: 'set', answer: [3, 5] }, '3', false], [{ kind: 'set', answer: [-0.5, 4] }, 'x=-1/2, x=4', true],
  [{ kind: 'pair', answer: [2, -1] }, '(2, −1)', true], [{ kind: 'pair', answer: [2, -1] }, '(-1, 2)', false],
  [{ kind: 'ineq', answer: 'm<2' }, '2>m', true], [{ kind: 'ineq', answer: 'm<2' }, 'm<=2', false], [{ kind: 'ineq', answer: '-1<=x<3' }, '-1 ≤ x < 3', true],
  [{ kind: 'expr', answer: '3x-4' }, '-(4-3x)', true], [{ kind: 'expr', answer: '3x-4', simplified: true }, '-(4-3x)', false], [{ kind: 'expr', answer: '3x-4' }, '3x+4', false]);
pc.push([{ answer: 2.5 }, '2,5', true], [{ answer: 125000 }, '125.000', true], [{ answer: 125000 }, '125 000 đồng', true], [{ answer: 125000 }, '125,000đ', true], [{ answer: 1.25 }, '1,25', true], [{ answer: 1200 }, '1,200', true], [{ answer: 45 }, '45 phút', true], [{ answer: 3.5 }, '3,5 km', true], [{ kind: 'set', answer: [3, 5] }, '3 và 5', true],
  // A decimal comma is not a thousands comma: "2,5" is never 25.
  [{ answer: 25 }, '2,5', false], [{ answer: 125 }, '1,25', false], [{ answer: 1250000 }, '1,250,000', true], [{ answer: 1250000 }, '1.250.000', true],
  // Counting words, and short ways to write đồng.
  [{ answer: 7 }, '7 quả', true], [{ answer: 7 }, '7 quả táo', true], [{ answer: 3 }, '3 cách', true], [{ answer: 24 }, '24 cm³', true],
  [{ answer: 30000 }, '30 nghìn', true], [{ answer: 30 }, '30 nghìn đồng', true], [{ answer: 35000 }, '35k', true], [{ answer: 1500000 }, '1,5 triệu', true], [{ answer: 7 }, '8 quả', false]);
for (const [b, v, exp] of pc) if (checkBlank(b, v) !== exp) { bad++; console.log('PARSER FAIL', b, v); }
console.log(`${n} questions checked, ${bad} problems`);
process.exit(bad ? 1 : 0);
