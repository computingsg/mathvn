import { fmt, parseNum, numReadings, sameNum, norm, parseSet, sameSet, parsePair, parseIneq, sameIneq, showIneq, parseExpr, sameExpr } from './format.js';
import { getQ, setQ } from './store.js';
import { leoFace } from './art.js';
import { t, artLabel, PRAISE, TRY } from './i18n.js';
const tr = t; // tag() below has a local `t`

const pick = a => a[Math.floor(Math.random() * a.length)];
const LETTERS = 'ABCDEF';

function h(tag, attrs = {}, html = '') {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  if (html) e.innerHTML = html;
  return e;
}

// ----- checking (pure; also used by the test script) -----
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
// A typed fraction ("10/24", "1 6/8") must be in its simplest form.
export function notSimplest(val) {
  const m = String(val ?? '').trim().match(/(\d+)\s*\/\s*(\d+)\s*$/);
  return !!m && +m[2] > 0 && gcd(+m[1], +m[2]) > 1;
}
// Separate numerator/denominator boxes: equal value but not reduced.
export function unreducedPair(q, resp) {
  const pairs = [...String(q.template || '').matchAll(/\{(?:f:|m:\d+,)(\d+),(\d+)\}/g)];
  return pairs.some(([, a, b]) => {
    const n = parseNum(resp[a]), d = parseNum(resp[b]);
    const an = [].concat(q.blanks[a].answer)[0], ad = [].concat(q.blanks[b].answer)[0];
    return Number.isInteger(n) && Number.isInteger(d) && d > 0 && n * ad === d * an && (n !== an || d !== ad);
  });
}
// What a blank's answer looks like when we print it (and what the tests type in).
export function answerText(b) {
  if (b.kind === 'set') return [].concat(b.answer).map(String).join(' or ');
  if (b.kind === 'pair') return `(${b.answer[0]}, ${b.answer[1]})`;
  if (b.kind === 'ineq' || b.kind === 'expr') return [].concat(b.answer)[0];
  return [].concat(b.answer)[0];
}
export function answerShow(b) {
  const t = String(answerText(b));
  if (b.show) return b.show;
  if (b.kind === 'ineq') return showIneq(parseIneq(t));
  return t.replace(/-/g, '−').replace(/\*/g, '×');
}
export function checkBlank(b, val) {
  if (b.kind === 'set') return sameSet(parseSet(val), [].concat(b.answer).map(a => typeof a === 'number' ? a : parseNum(a)));
  if (b.kind === 'pair') { const p = parsePair(val); return !!p && sameNum(p[0], parseNum(b.answer[0])) && sameNum(p[1], parseNum(b.answer[1])); }
  if (b.kind === 'ineq') return [].concat(b.answer).some(a => sameIneq(parseIneq(val), parseIneq(a)));
  if (b.kind === 'expr') {
    if (b.simplified && /[()]/.test(String(val))) return false;
    return [].concat(b.answer).some(a => sameExpr(String(val), String(a)));
  }
  const answers = Array.isArray(b.answer) ? b.answer : [b.answer];
  if (b.kind === 'text') return answers.some(a => norm(a) === norm(val));
  if (notSimplest(val)) return false;
  const vs = numReadings(val); // "2.5" and the Vietnamese "2,5" both count
  return answers.some(a => vs.some(v => sameNum(v, typeof a === 'number' ? a : parseNum(a))));
}
export function checkQuestion(q, resp) {
  if (q.type === 'mcq') {
    const ans = [].concat(q.answer).sort().join(',');
    return [...resp].sort().join(',') === ans;
  }
  if (q.type === 'compare') return q.pairs.every((p, i) => resp[i] === p[2]);
  if (q.type === 'blanks') return q.blanks.every((b, i) => checkBlank(b, resp[i]));
  if (q.type === 'proof') return true;
  return false;
}

// Template tokens: {0}  simple input;  {f:0,1} fraction input;  {m:0,1,2} mixed-number input
export function renderTemplate(tpl, blanks) {
  return fmt(tpl)
    .replace(/\{m:(\d+),(\d+),(\d+)\}/g, (_, a, b, c) => `<span class="mixin">${inp(a, blanks, 'sm')}<span class="fin">${inp(b, blanks, 'sm')}<span class="bar"></span>${inp(c, blanks, 'sm')}</span></span>`)
    .replace(/\{f:(\d+),(\d+)\}/g, (_, a, b) => `<span class="fin">${inp(a, blanks, 'sm')}<span class="bar"></span>${inp(b, blanks, 'sm')}</span>`)
    .replace(/\{(\d+)\}/g, (_, a) => inp(a, blanks, blanks[a]?.size || ''));
}
function inp(i, blanks, size) {
  const b = blanks[i] || {};
  const mode = b.kind || b.signed ? 'text' : 'decimal'; // signed: answers may be negative, and the decimal keypad has no minus key on iPhones
  if (b.kind && b.kind !== 'text' && !size) size = b.kind === 'expr' || b.kind === 'ineq' ? 'wide' : 'mid';
  return `<input class="blank ${size}" data-i="${i}" inputmode="${mode}" autocomplete="off" aria-label="${b.label || t('answer {0}', +i + 1)}">`;
}

// Thinking-skill labels (KBAT and 21st-century skills), shown as a small chip on a question that sets `think`.
// The English text is the key for t(), so the chip shows in BM in Vietnamese mode.
export const THINK = {
  error: ['🔍', 'Spot the error'], explain: ['💬', 'Explain your thinking'], compare: ['⚖️', 'Compare methods'],
  data: ['📊', 'Read the data'], team: ['🤝', 'Work it out together'], world: ['🌏', 'Around the world'],
  create: ['💡', 'Invent your own'], check: ['✅', 'Does it make sense?'],
};

export function renderQuestion(q, n, topicId, onChange) {
  const el = h('article', { class: 'q', id: 'q-' + q.id });
  const lv = q.level || 1;
  el.innerHTML = `<div class="q-head"><div class="q-num">${n}</div>
    <div class="q-level" title="${t('Difficulty {0} of 3', lv)}">${'★'.repeat(lv)}<span class="off">${'★'.repeat(3 - lv)}</span></div>
    <span class="q-tag"></span></div>
    ${THINK[q.think] ? `<div class="q-think">${THINK[q.think][0]} ${t(THINK[q.think][1])}</div>` : ''}
    <div class="q-prompt">${fmt(q.prompt)}</div>
    ${q.art ? `<div class="q-art">${typeof q.art === "function" ? q.art() : q.art}</div>` : ''}`;
  const body = h('div', { class: 'q-body' });
  el.append(body);
  let resp;          // current response
  let tries = 0;
  let nudged = false; // typed an equal but unsimplified fraction
  let locked = false;

  // ---- build interaction ----
  if (q.type === 'mcq') {
    const multi = Array.isArray(q.answer);
    resp = new Set();
    if (multi) body.append(h('p', { class: 'q-sub' }, '<small>' + t('<b>Choose all</b> that are correct.') + '</small>'));
    const box = h('div', { class: 'opts' });
    q.options.forEach((o, i) => {
      const b = h('button', { class: 'opt' + (multi ? ' multi' : ''), type: 'button', 'aria-pressed': 'false' },
        `<span class="mark">${LETTERS[i]}</span><span>${fmt(o)}</span>`);
      b.addEventListener('click', () => {
        if (locked) return;
        if (multi) { resp.has(i) ? resp.delete(i) : resp.add(i); }
        else { resp.clear(); resp.add(i); }
        box.querySelectorAll('.opt').forEach((x, j) => { x.classList.toggle('sel', resp.has(j)); x.setAttribute('aria-pressed', resp.has(j)); x.classList.remove('wrong'); });
      });
      box.append(b);
    });
    body.append(box);
  } else if (q.type === 'compare') {
    resp = q.pairs.map(() => null);
    q.pairs.forEach((p, i) => {
      const row = h('div', { class: 'cmp-row' }, `<span class="cmp-side">${fmt(p[0])}</span><span class="cmp-btns"></span><span class="cmp-side">${fmt(p[1])}</span>`);
      const btns = row.querySelector('.cmp-btns');
      ['<', '=', '>'].forEach(sym => {
        const b = h('button', { class: 'cmp-btn', type: 'button', 'aria-label': t({ '<': 'is less than', '=': 'is equal to', '>': 'is greater than' }[sym]) }, sym === '<' ? '&lt;' : sym === '>' ? '&gt;' : '=');
        b.dataset.sym = sym;
        b.addEventListener('click', () => {
          if (locked) return;
          resp[i] = sym;
          btns.querySelectorAll('.cmp-btn').forEach(x => { x.classList.toggle('sel', x.dataset.sym === sym); x.classList.remove('wrong'); });
        });
        btns.append(b);
      });
      body.append(row);
    });
  } else if (q.type === 'proof') {
    body.append(h('textarea', { class: 'proof-box', rows: '5', 'aria-label': t('Write your working or proof here'), placeholder: t('Write your argument here first. Then reveal the model answer and tick off what you covered.') }));
  } else if (q.type === 'blanks') {
    body.append(h('div', { class: 'blanks' }, renderTemplate(q.template, q.blanks)));
    const HELP = { set: 'For more than one answer, type them all, e.g. <code>3 or -5</code>.', pair: 'Type a pair like <code>(2, -1)</code>.', ineq: 'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).', expr: 'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.' };
    const kinds = [...new Set(q.blanks.map(b => b.kind).filter(k => HELP[k]))];
    if (kinds.length) body.append(h('p', { class: 'q-sub fmt-help' }, '<small>' + kinds.map(k => t(HELP[k])).join(' ') + '</small>'));
    body.querySelectorAll('.blank').forEach(i => {
      i.addEventListener('input', () => i.classList.remove('bad', 'ok'));
      i.addEventListener('keydown', e => { if (e.key === 'Enter') check(); });
    });
  }

  const actions = h('div', { class: 'q-actions' });
  const checkBtn = h('button', { class: 'btn', type: 'button' }, t(q.type === 'proof' ? 'Reveal model answer' : 'Check my answer'));
  const showBtn = h('button', { class: 'btn alt small', type: 'button' }, t('Show me how'));
  const againBtn = h('button', { class: 'btn alt small', type: 'button', style: 'display:none' }, t('↻ Try it again'));
  actions.append(checkBtn, showBtn, againBtn);
  el.append(actions);
  const fb = h('div', { class: 'feedback', role: 'status', 'aria-live': 'polite' });
  el.append(fb);

  checkBtn.addEventListener('click', check);
  showBtn.addEventListener('click', () => { if (!locked) finish('shown'); else toggleSolution(); });
  againBtn.addEventListener('click', resetQ);

  function readResp() {
    if (q.type === 'blanks') return [...body.querySelectorAll('.blank')].sort((a, b) => a.dataset.i - b.dataset.i).map(i => i.value);
    if (q.type === 'mcq') return [...resp];
    return resp;
  }
  function incomplete(r) {
    if (q.type === 'mcq') return r.length === 0;
    if (q.type === 'compare') return r.some(x => !x);
    return r.some(x => String(x).trim() === '');
  }
  function check() {
    if (locked) return;
    if (q.type === 'proof') { revealProof(); return; }
    const r = readResp();
    if (incomplete(r)) { say('try', t('Finish first!'), t(q.type === 'mcq' ? 'Pick an answer, then press <b>Check</b>.' : 'Fill in every answer first.')); return; }
    if (checkQuestion(q, r)) { finish(tries === 0 && !nudged ? 'first' : 'later'); return; }
    if (q.type === 'blanks' && (r.some(notSimplest) || unreducedPair(q, r))) {
      nudged = true;
      markWrong(r);
      say('try', t('Nearly there!'), t('Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.'));
      return;
    }
    tries++;
    markWrong(r);
    if (tries >= 2) { finish('shown', true); return; }
    say('try', pick(TRY), q.hint ? t('<b>Hint:</b> {0}', fmt(q.hint)) : t('Read the question again carefully.'));
  }
  function revealProof() {
    locked = true;
    setQ(topicId, q.id, { status: 'proof', tries: 0 });
    checkBtn.style.display = 'none'; showBtn.style.display = 'none';
    const list = (q.checklist || []).map((c, j) => `<label class="chk"><input type="checkbox"> ${fmt(c)}</label>`).join('');
    say('sol', t('Model answer'), solutionHTML(), list ? `${t('<b>Check your own answer:</b>')}</p><div class="checklist">${list}</div><p>` : '');
    tag(); onChange && onChange();
  }
  function markWrong(r) {
    if (q.type === 'mcq') body.querySelectorAll('.opt').forEach((x, j) => x.classList.toggle('wrong', r.includes(j) && ![].concat(q.answer).includes(j)));
    if (q.type === 'compare') body.querySelectorAll('.cmp-row').forEach((row, i) => row.querySelectorAll('.cmp-btn').forEach(b => b.classList.toggle('wrong', b.dataset.sym === r[i] && r[i] !== q.pairs[i][2])));
    if (q.type === 'blanks') body.querySelectorAll('.blank').forEach(i => { const ok = checkBlank(q.blanks[i.dataset.i], i.value); i.classList.toggle('bad', !ok); i.classList.toggle('ok', ok); });
  }
  function showAnswers() {
    if (q.type === 'mcq') body.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; x.classList.toggle('right', [].concat(q.answer).includes(j)); });
    if (q.type === 'compare') body.querySelectorAll('.cmp-row').forEach((row, i) => row.querySelectorAll('.cmp-btn').forEach(b => { b.disabled = true; if (b.dataset.sym === q.pairs[i][2]) { b.classList.add('right'); b.classList.remove('wrong'); } }));
    if (q.type === 'blanks') body.querySelectorAll('.blank').forEach(i => {
      const b = q.blanks[i.dataset.i];
      if (!checkBlank(b, i.value)) { i.value = String(answerText(b)).replace(/<=/g, '≤').replace(/>=/g, '≥'); i.classList.remove('bad'); i.classList.add('ok'); i.style.fontStyle = 'italic'; }
      else i.classList.add('ok');
      i.readOnly = true;
    });
  }
  function finish(status, afterTwo = false) {
    locked = true;
    const prev = getQ(topicId, q.id);
    // never downgrade a better earlier result
    const rank = { first: 3, later: 2, shown: 1 };
    const keep = prev && rank[prev.status] > rank[status] ? prev.status : status;
    setQ(topicId, q.id, { status: keep, tries });
    showAnswers();
    checkBtn.style.display = 'none';
    againBtn.style.display = status === 'first' ? 'none' : '';
    showBtn.textContent = t('Hide solution');
    if (status === 'shown') {
      say('sol', t(afterTwo ? 'Let\'s look at it together' : 'Here\'s how to do it'), solutionHTML(), afterTwo ? t('Read the steps, then press <b>Try it again</b> to have another go.') : '');
    } else {
      say('good', pick(PRAISE), (q.explain ? fmt(q.explain) : '') + solutionHTML(), '');
    }
    tag();
    onChange && onChange();
    if (status === 'first') burst();
  }
  function solutionHTML() {
    const s = q.solution;
    if (!s) return '';
    let inner;
    if (Array.isArray(s)) {
      // a picture/table given as its own item is attached to the step before it, not numbered
      const items = [];
      for (const x of s) { const t = String(x).trim(); if (items.length && /^<(svg|table|div)/i.test(t)) items[items.length - 1] += t; else items.push(fmt(x)); }
      inner = `<ol>${items.map(x => `<li>${x}</li>`).join('')}</ol>`;
    } else inner = fmt(s);
    return `<div class="solution"><b>${t('Worked solution')}</b>${inner}</div>`;
  }
  function toggleSolution() {
    const s = fb.querySelector('.solution');
    if (s) { const hid = s.style.display === 'none'; s.style.display = hid ? '' : 'none'; showBtn.textContent = t(hid ? 'Hide solution' : 'Show solution'); }
  }
  function say(kind, title, html, extra = '') {
    const mood = kind === 'good' ? 'happy' : kind === 'try' ? 'think' : 'teach';
    fb.className = 'feedback show ' + kind;
    fb.innerHTML = `<div class="fb-ico">${artLabel(leoFace(mood))}</div><div><h4>${title}</h4>${html}${extra ? `<p>${extra}</p>` : ''}</div>`;
  }
  function resetQ() {
    locked = false; tries = Math.max(tries, 1); // a retry never counts as a first try
    checkBtn.style.display = ''; againBtn.style.display = 'none'; showBtn.textContent = t('Show me how');
    fb.className = 'feedback'; fb.innerHTML = '';
    if (q.type === 'mcq') { resp.clear(); body.querySelectorAll('.opt').forEach(x => { x.disabled = false; x.className = 'opt' + (Array.isArray(q.answer) ? ' multi' : ''); }); }
    if (q.type === 'compare') { resp = q.pairs.map(() => null); body.querySelectorAll('.cmp-btn').forEach(b => { b.disabled = false; b.className = 'cmp-btn'; }); }
    if (q.type === 'blanks') body.querySelectorAll('.blank').forEach(i => { i.value = ''; i.readOnly = false; i.className = i.className.replace(/\b(ok|bad)\b/g, '').trim(); i.style.fontStyle = ''; });
    el.classList.remove('correct', 'revealed');
  }
  function tag() {
    const r = getQ(topicId, q.id);
    const t = el.querySelector('.q-tag');
    el.classList.toggle('correct', !!r && r.status !== 'shown');
    el.classList.toggle('revealed', !!r && r.status === 'shown');
    if (!r) { t.className = 'q-tag'; t.textContent = tr(q.type === 'proof' ? 'Self-check' : 'Not tried'); return; }
    if (r.status === 'proof') { t.className = 'q-tag done'; t.textContent = tr('✓ Self-checked'); return; }
    t.className = 'q-tag ' + (r.status === 'shown' ? 'seen' : 'done');
    t.textContent = tr(r.status === 'first' ? '✓ First try!' : r.status === 'later' ? '✓ Solved' : 'Solution seen');
  }
  tag();
  return el;
}

function burst() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = h('div', { class: 'confetti' });
  const cols = ['#ff6b5b', '#ffc94a', '#3dbb6b', '#4aa8ff', '#7b61ff', '#0f9d94'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('i');
    p.style.left = Math.random() * 100 + 'vw';
    p.style.background = pick(cols);
    p.style.animationDelay = Math.random() * 0.3 + 's';
    p.style.animationDuration = 1 + Math.random() * 0.8 + 's';
    c.append(p);
  }
  document.body.append(c);
  setTimeout(() => c.remove(), 2200);
}
