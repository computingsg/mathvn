// The strip of section links that stays in view on a lesson page: worked example, key idea, current question.
// The site's router uses the address after "#", so these are buttons that move focus, not links.
import { t } from './i18n.js?v=20261224e';
let stop = null;

export function clearSectionNav() { stop?.(); stop = null; document.body.classList.remove('in-lesson'); }

const title = el => el.matches('.q') ? el : el.querySelector('h2, h3') || el;
export function goTo(el) {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  const f = title(el);
  if (!f.hasAttribute('tabindex')) f.setAttribute('tabindex', '-1');
  f.focus({ preventScroll: true });
}

// parts: [{ label, name?, el }]; name is the longer wording for screen readers. A part without a label gets no
// button of its own: while it is in view, the question button is the one marked.
// isOpen(questionElement) says whether a question still needs an answer.
export function sectionNav(main, parts, isOpen) {
  clearSectionNav();
  document.body.classList.add('in-lesson');
  const nav = document.createElement('nav');
  nav.className = 'lesson-nav'; nav.setAttribute('aria-label', t('On this page'));
  const btns = parts.map(p => {
    if (!p.label) return null;
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = p.label;
    if (p.name) b.setAttribute('aria-label', p.name);
    b.addEventListener('click', () => goTo(p.el));
    nav.append(b); return b;
  });
  const qs = [...main.querySelectorAll('.q')], qBtn = document.createElement('button');
  qBtn.type = 'button'; qBtn.className = 'now'; nav.append(qBtn);
  btns.forEach((b, i) => { if (!b) btns[i] = qBtn; });
  let last = null; // the question the pupil last worked on
  const current = () => last || qs.find(isOpen) || qs[0];
  const label = () => { const q = current(); if (q) qBtn.textContent = t('Question {0}', q.dataset.n); };
  const touch = e => { const q = e.target.closest?.('.q'); if (q && q !== last) { last = q; label(); } };
  qBtn.addEventListener('click', () => { const q = current(); if (q) goTo(q); });
  main.addEventListener('focusin', touch); main.addEventListener('pointerdown', touch);
  main.querySelector('.crumbs').after(nav);
  label(); qBtn.hidden = !qs.length;

  // Mark the section in view.
  let was = -2;
  const mark = () => {
    const line = nav.getBoundingClientRect().bottom + 40;
    let on = -1, top = -Infinity;
    parts.forEach((p, i) => { const y = p.el.getBoundingClientRect().top; if (y <= line && y > top) { on = i; top = y; } });
    if (on === was) return;
    was = on;
    btns.forEach((b, i) => i === on ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'));
    if (on >= 0 && btns[on] !== qBtn) nav.scrollLeft = btns[on].offsetLeft - 8; // keep the marked button in view on a phone
  };
  let due = 0;
  const onScroll = () => { if (!due) due = requestAnimationFrame(() => { due = 0; mark(); }); };
  addEventListener('scroll', onScroll, { passive: true });
  stop = () => { removeEventListener('scroll', onScroll); main.removeEventListener('focusin', touch); main.removeEventListener('pointerdown', touch); };
  mark();
}
