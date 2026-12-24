import { fmt, numVi } from './format.js?v=20261224d';
import { getQ, setQ, noteMiss, noteShown, noteSolved } from './store.js?v=20261224d';
import { checkBlank, checkQuestion, diagnose, feedback, answerText, answerShow, notSimplest } from './marking.js?v=20261224d';
import { boxContext, showUnit } from './units.js?v=20261224d';
import { leoFace } from './art.js';
import { t, isVi, artLabel, PRAISE, TRY } from './i18n.js?v=20261224d';
const tr = t; // tag() below has a local `t`

const pick = a => a[Math.floor(Math.random() * a.length)];
const LETTERS = 'ABCDEF';
export const LEVEL = ['', 'Warm-up', 'Practice', 'Challenge']; // difficulty in words: stars are only for earned stars

export { checkBlank, checkQuestion, answerText, answerShow, notSimplest };

function h(tag, attrs = {}, html = '') {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') e.className = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v);
  }
  if (html) e.innerHTML = html;
  return e;
}

// Template tokens: {0}  simple input;  {f:0,1} fraction input;  {m:0,1,2} mixed-number input
// n (optional) is the question number, spoken first by a screen reader.
export function renderTemplate(tpl, blanks, n) {
  const names = boxNames(tpl, blanks, n), inp = (i, size) => input(i, blanks, size, names[i]);
  return fmt(tpl)
    .replace(/\{m:(\d+),(\d+),(\d+)\}/g, (_, a, b, c) => `<span class="mixin">${inp(a, 'sm')}<span class="fin">${inp(b, 'sm')}<span class="bar"></span>${inp(c, 'sm')}</span></span>`)
    .replace(/\{f:(\d+),(\d+)\}/g, (_, a, b) => `<span class="fin">${inp(a, 'sm')}<span class="bar"></span>${inp(b, 'sm')}</span>`)
    .replace(/\{(\d+)\}/g, (_, a) => inp(a, blanks[a]?.size || ''));
}
// "Question 3, Boys: numerator, answer 1 of 2, in kg"
function boxNames(tpl, blanks, n) {
  const ctx = boxContext({ template: tpl, blanks }), part = {};
  for (const m of tpl.matchAll(/\{([fm]):([\d,]+)\}/g)) m[2].split(',').forEach((i, k, a) => { part[i] = (a.length === 3 ? [t('whole number'), t('numerator'), t('denominator')] : [t('numerator'), t('denominator')])[k]; });
  return blanks.map((b, i) => {
    const c = ctx[i] || { before: '', after: '', unit: '' };
    const near = c.before.replace(/\s+$/, '').split(/\n|\s{3,}|[;.]\s/).pop().replace(/[\s:=]+$/, '').trim();
    const noun = c.unit ? '' : (c.after.split('\n')[0].match(/^\s*(\p{L}[\p{L}'-]*(?: \p{L}[\p{L}'-]*){0,3})(?![\p{L}'-]| *\p{L}*[^.;,\n]*:)/u) || [])[1];
    return [n ? t('Question {0}', n) : '', b.label || near, part[i] === b.label ? '' : part[i] || '', blanks.length > 1 ? t('answer {0} of {1}', i + 1, blanks.length) : t('answer'), c.unit ? t('in {0}', showUnit(c.unit)) : noun || '']
      .filter(Boolean).join(', ').replace(/"/g, '&quot;');
  });
}
function input(i, blanks, size, name) {
  const b = blanks[i] || {};
  const mode = b.kind || b.signed ? 'text' : 'decimal'; // signed: answers may be negative, and the decimal keypad has no minus key on iPhones
  if (b.kind && b.kind !== 'text' && !size) size = b.kind === 'expr' || b.kind === 'ineq' ? 'wide' : 'mid';
  return `<input class="blank ${size}" data-i="${i}" inputmode="${mode}" autocomplete="off" aria-label="${name}">`;
}

// Thinking-skill labels (HOTS and 21st-century skills), shown as a small chip on a question that sets `think`.
// The English text is the key for t(), so the chip shows in Vietnamese in Vietnamese mode.
export const THINK = {
  error: ['🔍', 'Spot the error'], explain: ['💬', 'Explain your thinking'], compare: ['⚖️', 'Compare methods'],
  data: ['📊', 'Read the data'], team: ['🤝', 'Work it out together'], world: ['🌏', 'Around the world'],
  create: ['💡', 'Invent your own'], check: ['✅', 'Does it make sense?'],
};

export function renderQuestion(q, n, topicId, onChange) {
  const el = h('article', { class: 'q', id: 'q-' + q.id, 'data-n': n, 'aria-label': t('Question {0}', n) });
  const lv = q.level || 1;
  el.innerHTML = `<div class="q-head"><div class="q-num">${n}</div>
    <div class="q-level l${lv}">${t(LEVEL[lv])}</div>
    <span class="q-tag"></span></div>
    ${THINK[q.think] ? `<div class="q-think">${THINK[q.think][0]} ${t(THINK[q.think][1])}</div>` : ''}
    <div class="q-prompt">${fmt(q.prompt)}</div>
    ${q.art ? `<div class="q-art">${typeof q.art === "function" ? q.art() : q.art}</div>` : ''}`;
  const body = h('div', { class: 'q-body' });
  el.append(body);
  let resp;          // current response
  let tries = 0;     // wrong attempts since the page opened; the saved record remembers earlier visits
  let lastWrong = ''; // the same wrong answer again does not use up the second try
  let locked = false;

  // ---- build interaction ----
  if (q.type === 'mcq') {
    const multi = Array.isArray(q.answer);
    resp = new Set();
    if (multi) body.append(h('p', { class: 'q-sub' }, '<small>' + t('<b>Choose all</b> that are correct.') + '</small>'));
    const box = h('div', { class: 'opts', role: 'group', 'aria-label': t('Question {0}, choices', n) });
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
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', () => {
          if (locked) return;
          resp[i] = sym;
          btns.querySelectorAll('.cmp-btn').forEach(x => { x.classList.toggle('sel', x.dataset.sym === sym); x.setAttribute('aria-pressed', x.dataset.sym === sym); x.classList.remove('wrong'); });
        });
        btns.append(b);
      });
      body.append(row);
    });
  } else if (q.type === 'proof') {
    body.append(h('textarea', { class: 'proof-box', rows: '5', 'aria-label': t('Write your working or proof here'), placeholder: t('Write your argument here first. Then reveal the model answer and tick off what you covered.') }));
  } else if (q.type === 'blanks') {
    body.append(h('div', { class: 'blanks' }, renderTemplate(q.template, q.blanks, n)));
    const HELP = { set: 'For more than one answer, type them all, e.g. <code>3 or -5</code>.', pair: 'Type a pair like <code>(2, -1)</code>.', ineq: 'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).', expr: 'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.' };
    const kinds = [...new Set(q.blanks.map(b => b.kind).filter(k => HELP[k]))];
    if (kinds.length) body.append(h('p', { class: 'q-sub fmt-help' }, '<small>' + kinds.map(k => t(HELP[k])).join(' ') + '</small>'));
    body.querySelectorAll('.blank').forEach(i => {
      i.addEventListener('input', () => { i.classList.remove('bad', 'ok'); i.removeAttribute('aria-invalid'); });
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
    const d = diagnose(q, r);
    if (d.ok) { finish('solved'); return; }
    if (d.kind === 'entry') { markWrong(d, r); say('try', t('Check what you typed'), feedback(q, r, d)); return; }
    if (d.kind === 'nearly') { noteMiss(topicId, q.id, 'nearly'); markWrong(d, r); say('try', t('Nearly there!'), feedback(q, r, d)); tag(); onChange && onChange(); return; }
    const same = JSON.stringify(q.type === 'mcq' ? r.sort() : r);
    if (tries && same === lastWrong) { sameAgain(); return; }
    lastWrong = same;
    tries++;
    noteMiss(topicId, q.id);
    markWrong(d, r);
    if (tries >= 2) { finish('shown', true); return; }
    const what = q.type === 'blanks' ? feedback(q, r, d) : '';
    say('try', pick(TRY), (what ? `<p class="fb-what">${what}</p>` : '') + (q.hint ? t('<b>Hint:</b> {0}', fmt(q.hint)) : t('Read the question again carefully.')));
    tag(); onChange && onChange();
  }
  function sameAgain() {
    say('try', t('That is the same answer as before'), t('It has not used up your second try. What would you like to do?'));
    const row = h('div', { class: 'q-actions' });
    const again = h('button', { class: 'btn small', type: 'button' }, t('Try a different answer')), see = h('button', { class: 'btn alt small', type: 'button' }, t('See the working'));
    again.addEventListener('click', () => { say('try', t('Have another go'), q.hint ? t('<b>Hint:</b> {0}', fmt(q.hint)) : t('Read the question again carefully.')); (body.querySelector('.blank.bad, .blank, .opt, .cmp-btn') || checkBtn).focus(); });
    see.addEventListener('click', () => { finish('shown'); againBtn.focus(); });
    row.append(again, see);
    fb.lastElementChild.append(row);
  }
  function revealProof() {
    locked = true;
    setQ(topicId, q.id, { status: 'proof', tries: 0 });
    checkBtn.style.display = 'none'; showBtn.style.display = 'none';
    const list = (q.checklist || []).map((c, j) => `<label class="chk"><input type="checkbox"> ${fmt(c)}</label>`).join('');
    say('sol', t('Model answer'), solutionHTML(), list ? `${t('<b>Check your own answer:</b>')}</p><div class="checklist">${list}</div><p>` : '');
    tag(); onChange && onChange();
  }
  function markWrong(d, r) {
    if (q.type === 'mcq') body.querySelectorAll('.opt').forEach((x, j) => x.classList.toggle('wrong', r.includes(j) && ![].concat(q.answer).includes(j)));
    if (q.type === 'compare') body.querySelectorAll('.cmp-row').forEach((row, i) => row.querySelectorAll('.cmp-btn').forEach(b => b.classList.toggle('wrong', b.dataset.sym === r[i] && r[i] !== q.pairs[i][2])));
    if (q.type === 'blanks') body.querySelectorAll('.blank').forEach(i => { const ok = !d.whys[i.dataset.i]; i.classList.toggle('bad', !ok); i.classList.toggle('ok', ok); i.setAttribute('aria-invalid', !ok); });
  }
  function showAnswers() {
    if (q.type === 'mcq') body.querySelectorAll('.opt').forEach((x, j) => { x.disabled = true; x.classList.toggle('right', [].concat(q.answer).includes(j)); });
    if (q.type === 'compare') body.querySelectorAll('.cmp-row').forEach((row, i) => row.querySelectorAll('.cmp-btn').forEach(b => { b.disabled = true; if (b.dataset.sym === q.pairs[i][2]) { b.classList.add('right'); b.classList.remove('wrong'); } }));
    if (q.type === 'blanks') { const d = diagnose(q, readResp()); body.querySelectorAll('.blank').forEach(i => {
      const b = q.blanks[i.dataset.i];
      if (d.whys[i.dataset.i]) { const a = String(answerText(b)).replace(/<=/g, '≤').replace(/>=/g, '≥'); i.value = isVi ? numVi(a) : a; i.classList.remove('bad'); i.classList.add('ok'); i.style.fontStyle = 'italic'; }
      else i.classList.add('ok');
      i.readOnly = true; i.removeAttribute('aria-invalid');
    }); }
  }
  function finish(status, afterTwo = false) {
    locked = true;
    const alone = status === 'solved' && noteSolved(topicId, q.id);
    if (status === 'shown') noteShown(topicId, q.id);
    showAnswers();
    checkBtn.style.display = 'none';
    againBtn.style.display = alone ? 'none' : '';
    showBtn.textContent = t('Hide solution');
    if (status === 'shown') {
      say('sol', t(afterTwo ? 'Let\'s look at it together' : 'Here\'s how to do it'), solutionHTML(), afterTwo ? t('Read the steps, then press <b>Try it again</b> to have another go.') : '');
    } else {
      say('good', pick(PRAISE), (q.explain ? fmt(q.explain) : '') + solutionHTML(), '');
    }
    tag();
    onChange && onChange();
    if (alone) burst();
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
    locked = false; tries = 0; lastWrong = ''; // the saved record already says help was used
    checkBtn.style.display = ''; againBtn.style.display = 'none'; showBtn.textContent = t('Show me how');
    fb.className = 'feedback'; fb.innerHTML = '';
    if (q.type === 'mcq') { resp.clear(); body.querySelectorAll('.opt').forEach(x => { x.disabled = false; x.className = 'opt' + (Array.isArray(q.answer) ? ' multi' : ''); }); }
    if (q.type === 'compare') { resp = q.pairs.map(() => null); body.querySelectorAll('.cmp-btn').forEach(b => { b.disabled = false; b.className = 'cmp-btn'; }); }
    if (q.type === 'blanks') body.querySelectorAll('.blank').forEach(i => { i.value = ''; i.readOnly = false; i.className = i.className.replace(/\b(ok|bad)\b/g, '').trim(); i.style.fontStyle = ''; i.removeAttribute('aria-invalid'); });
    el.classList.remove('correct', 'revealed');
  }
  function tag() {
    const r = getQ(topicId, q.id);
    const t = el.querySelector('.q-tag');
    const s = r?.status, done = ['first', 'later', 'proof'].includes(s);
    el.classList.toggle('correct', done);
    el.classList.toggle('revealed', s === 'shown');
    t.className = 'q-tag' + (done ? ' done' : s ? ' seen' : '');
    t.textContent = tr({ first: '✓ First try!', later: '✓ Solved with help', proof: '✓ Self-checked', shown: 'Solution opened', tried: 'Not solved yet' }[s] || (q.type === 'proof' ? 'Self-check' : 'Not tried'));
  }
  tag();
  return el;
}

function burst() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = h('div', { class: 'confetti' });
  const cols = ['#bf3565', '#e9ae2e', '#2f6f3e', '#2c5577', '#b03a26'];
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
