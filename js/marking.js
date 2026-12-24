// Marking: pure functions, no page needed (tests.mjs uses the same ones).
// diagnose() says what is wrong with each answer box; feedback() turns that into words for the pupil.
import { parseNum, readNums, sameNum, norm, parseSet, sameSet, parsePair, parseIneq, sameIneq, showIneq, parseExpr, sameExpr } from './format.js?v=20261224d';
import { splitUnit, boxContext, unitClash, showUnit, isMoney, moneySize } from './units.js?v=20261224d';
import { t } from './i18n.js?v=20261224d';

const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
// A typed fraction ("10/24", "1 6/8") must be in its simplest form.
export function notSimplest(val) {
  const m = String(val ?? '').trim().match(/(\d+)\s*\/\s*(\d+)\s*$/);
  return !!m && +m[2] > 0 && gcd(+m[1], +m[2]) > 1;
}
// What a blank's answer looks like when we print it (and what the tests type in).
export function answerText(b) {
  if (b.reveal) return b.reveal;
  if (b.kind === 'set') return [].concat(b.answer).map(a => String(niceNumber(a))).join(' or ');
  if (b.kind === 'pair') return `(${b.answer[0]}, ${b.answer[1]})`;
  if (b.kind === 'ineq' || b.kind === 'expr') return [].concat(b.answer)[0];
  return niceNumber([].concat(b.answer)[0]);
}
// A stored value such as -4/3 is a long decimal in JavaScript. Print it as the fraction it came from.
export function niceNumber(a) {
  if (typeof a !== 'number' || !isFinite(a) || !/\.\d{7,}|e-/.test(String(a))) return a;
  for (let d = 2; d <= 5000; d++) { const n = Math.round(a * d); if (Math.abs(a * d - n) < 1e-10) return `${n}/${d}`; }
  return a;
}
export function answerShow(b) {
  const t = String(answerText(b));
  if (b.show) return b.show;
  if (b.kind === 'ineq') return showIneq(parseIneq(t));
  return t.replace(/-/g, '−').replace(/\*/g, '×');
}

const num = a => (typeof a === 'number' ? a : parseNum(a));
// One box. why: '' right · 'value' wrong value · 'form' equal but not simplest · 'brackets' equal but not expanded
//               'unit' contradicts the unit asked for · 'zero' denominator 0 · 'syntax' cannot be read
export function diagnoseBlank(b, val, box) {
  const answers = [].concat(b.answer);
  if (b.kind === 'text') return answers.some(a => norm(a) === norm(val)) ? '' : 'value';
  if (b.kind === 'pair') {
    const p = parsePair(val);
    return !p ? 'syntax' : sameNum(p[0], num(b.answer[0])) && sameNum(p[1], num(b.answer[1])) ? '' : 'value';
  }
  if (b.kind === 'ineq') { const t = parseIneq(val); return !t ? 'syntax' : answers.some(a => sameIneq(t, parseIneq(a))) ? '' : 'value'; }
  if (b.kind === 'expr') {
    if (!parseExpr(val)) return 'syntax';
    if (!answers.some(a => sameExpr(String(val), String(a)))) return 'value';
    return b.simplified && /[()]/.test(String(val)) ? 'brackets' : '';
  }
  if (/\/\s*0+(?:\.0*)?(?!\.?\d)/.test(String(val))) return 'zero';
  if (b.kind === 'set') {
    const v = parseSet(val);
    if (!v) return 'syntax';
    if (String(val).split(/,|;|\bor\b|\band\b|\s(?:và|hoặc|hay)\s/).some(p => unitClash(splitUnit(p), box) === 'unit')) return 'unit';
    return sameSet(v, answers.map(num)) ? '' : 'value';
  }
  // "2,5" and "2.5" are both read as 2.5, and "1,125" can be 1125 or 1.125 (see readNums).
  // Money is compared in the size printed beside the box: "30 000 đồng" is right for "{0} nghìn đồng" when the answer is 30.
  const typed = splitUnit(val), clash = unitClash(typed, box), by = (typed.scale || 1) / (isMoney(typed.unit) || typed.scale ? moneySize(box?.unit) : 1);
  const got = readNums(typed.num, typed.unit === 'đồng' && !typed.scale).map(v => v * by);
  if (!got.length || clash === 'word') return 'syntax';
  if (clash) return 'unit';
  if (!answers.some(a => got.some(v => sameNum(v, num(a))))) return 'value';
  return notSimplest(typed.num) ? 'form' : '';
}
export const checkBlank = (b, val, box) => diagnoseBlank(b, val, box) === '';

// All boxes of a question, including numerator and denominator boxes that belong together.
export function diagnose(q, resp) {
  if (q.type !== 'blanks') return { ok: checkQuestion(q, resp), whys: [], kind: 'value' };
  const ctx = boxContext(q), whys = q.blanks.map((b, i) => diagnoseBlank(b, resp[i], ctx[i]));
  for (const [, a, b] of String(q.template || '').matchAll(/\{(?:f:|m:\d+,)(\d+),(\d+)\}/g)) {
    const n = parseNum(resp[a]), d = parseNum(resp[b]);
    if (d === 0) { whys[b] = 'zero'; continue; }
    if (!whys[a] && !whys[b]) continue;
    const an = num([].concat(q.blanks[a].answer)[0]), ad = num([].concat(q.blanks[b].answer)[0]);
    if (Number.isInteger(n) && Number.isInteger(d) && n !== 0 && sameNum(n * ad, d * an)) whys[a] = whys[b] = Math.abs(d) > Math.abs(ad) && gcd(an, ad) === 1 ? 'form' : 'equal';
  }
  const has = w => whys.includes(w);
  // Only a wrong value uses up a try. The rest can be put right without new thinking about the question.
  const kind = !whys.some(Boolean) ? '' : has('value') ? 'value' : has('zero') || has('syntax') ? 'entry' : 'nearly';
  return { ok: !kind, whys, kind, units: ctx.map(c => c?.unit || '') };
}
export function checkQuestion(q, resp) {
  if (q.type === 'mcq') return [...resp].sort().join(',') === [].concat(q.answer).sort().join(',');
  if (q.type === 'compare') return q.pairs.every((p, i) => resp[i] === p[2]);
  if (q.type === 'blanks') return diagnose(q, resp).ok;
  return q.type === 'proof';
}

// Words for the pupil. {box} is "Answer 2" or the label of the box; the one-box wording is used when there is only one.
export const SAY = {
  value: ['', '{box} is not right yet.'],
  fraction: ['{typed} does not have the right value.', '{box}: {typed} does not have the right value.'],
  form: ['Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.', '{box} has the right value, but it is not in its <b>simplest form</b>.'],
  equal: ['Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.', '{box} is equal to the answer, but the question asks for another form.'],
  brackets: ['Your expression is equal to the answer, but it still has brackets. Expand and simplify it.', '{box} is equal to the answer, but it still has brackets.'],
  unit: ['Check the <b>unit</b>. This answer is in <b>{unit}</b>.', 'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.'],
  noUnit: ['Check the <b>unit</b>. This answer does not use the one you typed.', 'Check the <b>unit</b> of {box}. It does not use the one you typed.'],
  zero: ['The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.', '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.'],
  syntax: ['I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.', 'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.'],
  syntaxKind: ['I cannot read that answer. Look at the example under the box.', 'I cannot read {box}. Look at the example under the boxes.'],
  right: ['', '{box} is right.'],
  box: 'Answer {n}',
};
export function feedback(q, resp, d) {
  const many = q.blanks.length > 1 ? 1 : 0, lines = [];
  const pairOf = i => { const m = [...String(q.template).matchAll(/\{(?:f:|m:\d+,)(\d+),(\d+)\}/g)].find(p => p[1] == i || p[2] == i); return m && [+m[1], +m[2]]; };
  // a fraction split over two boxes is one answer to the pupil
  const onlyPair = q.blanks.length === 2 && pairOf(0);
  const seen = new Set();
  d.whys.forEach((why, i) => {
    const p = pairOf(i);
    if (p && ['form', 'equal'].includes(why)) { if (seen.has(p + '')) return; seen.add(p + ''); }
    const typed = String(resp[i]).trim();
    let key = why || 'right';
    if (why === 'value' && /^[-−]?[\d\s]+\/\s*\d+$/.test(typed)) key = 'fraction';
    if (why === 'unit' && !d.units[i]) key = 'noUnit';
    if (why === 'syntax' && q.blanks[i].kind) key = 'syntaxKind';
    const text = t(SAY[key][onlyPair && p && ['form', 'equal', 'zero'].includes(why) ? 0 : many]);
    if (text) lines.push(text.replace(/\{box\}/g, q.blanks[i].label || t(SAY.box).replace('{n}', i + 1)).replace('{typed}', typed).replace('{unit}', showUnit(d.units[i])));
  });
  return lines.map(l => l[0].toUpperCase() + l.slice(1)).join(' ');
}
