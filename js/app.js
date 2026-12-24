import { PARTS, UNITS } from './content/catalog.js';
import { PARTS as P5_PARTS, UNITS as P5_UNITS } from './content/p5/catalog.js';
import { PARTS as P6_PARTS, UNITS as P6_UNITS } from './content/p6/catalog.js';
import { PARTS as P3_PARTS, UNITS as P3_UNITS } from './content/p3/catalog.js';
import { PARTS as P1_PARTS, UNITS as P1_UNITS } from './content/p1/catalog.js';
import { PARTS as P2_PARTS, UNITS as P2_UNITS } from './content/p2/catalog.js';
import { TOPICS } from './content/index.js';
import { fmt } from './format.js?v=20261224e';
// The ?v= makes returning visitors load a matching set of files. Change it whenever engine.js, store.js or i18n.js changes.
import { renderQuestion } from './engine.js?v=20261224e';
import { getQ, topicScore, scoreLine, resetTopic, resetAll } from './store.js?v=20261224e';
import { t as tr, isVi, setLang, artLabel, translateCatalogs, translateTopic, isTranslated } from './i18n.js?v=20261224e';
import { sectionNav, clearSectionNav } from './lesson.js?v=20261224e';
import * as A from './art.js';

const main = document.getElementById('main');
const SITE = 'VN Maths Thinkers';

// Levels: #/ is the all-levels index; each level has its own home (#/p1 … #/p6). Topic links (#/t/id) work from anywhere.
// Routes keep the p1…p6 keys (and progress is stored by topic id), but every label says Grade / Lớp.
const LEVELS = {
  p1: { key: 'p1', label: tr('Grade 1'), home: '#/p1', parts: P1_PARTS, units: P1_UNITS },
  p2: { key: 'p2', label: tr('Grade 2'), home: '#/p2', parts: P2_PARTS, units: P2_UNITS },
  p3: { key: 'p3', label: tr('Grade 3'), home: '#/p3', parts: P3_PARTS, units: P3_UNITS },
  p4: { key: 'p4', label: tr('Grade 4'), home: '#/p4', parts: PARTS, units: UNITS },
  p5: { key: 'p5', label: tr('Grade 5'), home: '#/p5', parts: P5_PARTS, units: P5_UNITS },
  p6: { key: 'p6', label: tr('Grade 6'), home: '#/p6', parts: P6_PARTS, units: P6_UNITS },
};
await translateCatalogs(Object.values(LEVELS)); // Vietnamese titles and blurbs, before anything copies them
const allTopics = Object.values(LEVELS).flatMap(L => L.units.flatMap(u => u.topics.map(t => ({ ...t, unit: u, level: L.key }))));
let current = LEVELS.p4;

// ---------- the static shell (index.html) ----------
function shell() {
  document.getElementById('brandLogo').innerHTML = artLabel(A.leoFace('happy'));
  document.querySelector('.skip').textContent = tr('Skip to content');
  document.querySelector('.brand').setAttribute('aria-label', tr('VN Maths Thinkers home'));
  document.querySelector('.brand-text small').textContent = tr('Grade 1 to 6');
  const nav = document.querySelector('.topnav');
  nav.querySelector('a[href="#/"]').textContent = tr('Home');
  nav.querySelector('a[href="#/progress"]').textContent = tr('My Stars');
  nav.querySelector('a[href="#/about"]').textContent = tr('For Adults');
  // Language toggle: two buttons, the current language pressed. Choosing the other saves it and reloads.
  const box = document.createElement('span');
  box.className = 'lang-toggle';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', isVi ? 'Ngôn ngữ / Language' : 'Language / Ngôn ngữ');
  box.innerHTML = [['en', 'EN', 'English', 'en'], ['vi', 'VI', 'Tiếng Việt', 'vi']].map(([code, short, name, lang]) => {
    const on = (code === 'vi') === isVi;
    return `<button type="button" lang="${lang}" data-lang="${code}" aria-pressed="${on}" aria-label="${name}" title="${name}">${short}</button>`;
  }).join('');
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-lang]');
    if (b && b.getAttribute('aria-pressed') !== 'true') setLang(b.dataset.lang);
  });
  nav.append(box);
  const foot = document.querySelector('.foot');
  foot.innerHTML = `<p>${tr('Free maths-thinking practice for pupils in Vietnam from Grade 1 to Grade 6, built on the 2018 general education programme. Questions and stories are set in Vietnam. Scene illustrations are AI-generated; Nghé and all maths diagrams are hand-drawn SVG.')}</p>
  <p>${tr('Adapted from {0} by ComputingSG · Progress is saved on this device only.', '<a href="https://github.com/computingsg/mathsg" rel="noopener">SG Maths Thinkers</a>')}</p>`;
}
shell();

function setLevel(L) {
  current = L;
  document.querySelector('.brand-text small').textContent = L ? L.label : tr('Grade 1 to 6');
  document.body.dataset.level = L ? L.key : 'all';
}
const levelSwitch = () => `<nav class="level-switch" aria-label="${tr('Choose a grade')}">${Object.values(LEVELS).map(L =>
  `<a href="${L.home}" class="${L === current ? 'on' : ''}" ${L === current ? 'aria-current="page"' : ''}>${L.label}</a>`).join('')}<a href="#/">${tr('All grades')}</a></nav>`;
const starStr = n => `${'★'.repeat(n)}<span class="off">${'★'.repeat(3 - n)}</span>`;

let routeNo = 0;
async function route() {
  clearSectionNav();
  const no = ++routeNo;
  const hash = location.hash || '#/';
  const [, page, arg] = hash.split('/');
  if (page === 't' && arg) {
    const m = allTopics.find(x => x.id === arg);
    if (m) setLevel(LEVELS[m.level]);
    if (TOPICS[arg] && !isTranslated(arg)) {
      main.setAttribute('aria-busy', 'true');
      main.innerHTML = `<div class="card loading"><p>${tr('Loading…')}</p></div>`;
      await translateTopic(arg, TOPICS[arg], m ? m.level : (arg.match(/^(p[1-6])/) || [, 'p4'])[1]);
      main.removeAttribute('aria-busy');
      if (no !== routeNo) return; // the reader has moved on
    }
    renderTopic(arg);
  }
  else if (page === 'progress') { setLevel(null); renderProgress(); }
  else if (page === 'about') { setLevel(null); renderAbout(); }
  else if (LEVELS[page]) { setLevel(LEVELS[page]); renderHome(); }
  else { setLevel(null); renderIndex(); }
  const here = page === 'progress' || page === 'about' ? '#/' + page : (page === 't' ? null : '#/');
  document.querySelectorAll('.topnav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === here));
  main.focus({ preventScroll: true });
  if (!location.hash.includes('#q-')) window.scrollTo({ top: 0 });
}
window.addEventListener('hashchange', route);

// Small line drawings in place of emoji, so they print in the ink of the page.
const mark = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const LOTUS = 'M12 4q4 5 0 13q-4-8 0-13zM12 17q-7-1-8-8q5 0 8 8q3-8 8-8q-1 7-8 8zM5 20h14';
const FEAT = {
  Life: mark(`<path d="${LOTUS}"/>`),
  Story: mark('<path d="M7 4h11v13a3 3 0 0 1-3 3H6a3 3 0 0 0 3-3V6a2 2 0 0 0-4 0v2h4M12 9h3M12 13h3"/>'),
  Method: mark('<path d="M4 16L16 4l4 4L8 20zM8 12l2 2M12 8l2 2"/>'),
  Explore: mark('<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>'),
  Challenge: '★',
};
const ICO = { explore: FEAT.Explore, keys: mark(`<path d="${LOTUS}"/>`), practice: mark('<path d="M20 4q-7 2-11 9l2 2q7-4 9-11zM9 13q-4 0-4 4q0 2-2 3q6 1 8-5"/>') };
const FEAT_LABEL = { Life: tr('Maths in Life'), Story: tr('Maths Story'), Method: tr('Method'), Explore: tr('Investigation'), Challenge: tr('Challenge') };
const unitKicker = u => u.kicker || tr('Unit {0}', u.id);
function topicLink(t) {
  const ready = !!TOPICS[t.id];
  const num = `<span class="num ${t.feature ? 'feat' : ''}" style="color:${t.unit.color}">${t.feature ? (FEAT[t.n] || '★') : t.n}</span>`;
  if (!ready) return `<li><span class="soon">${num}<span>${t.title}</span><em>${tr('Coming soon')}</em></span></li>`;
  const sc = topicScore(TOPICS[t.id]);
  return `<li><a href="#/t/${t.id}">${num}<span>${t.title}</span><span class="stars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</span></a></li>`;
}

// A feature page shows its kind in the kicker, so the heading drops a repeated "Maths Story:" prefix (English or Vietnamese).
const bareTitle = s => String(s).replace(/^(Maths Story|Maths in Life|Method|Investigation|Kisah Matematik|Matematik dalam Kehidupan|Kaedah|Penyiasatan|Chuyện toán học|Câu chuyện toán học|Chuyện kể toán học|Toán học quanh em|Toán trong cuộc sống|Phương pháp|Tìm tòi): /i, '');
const topicLabel = t => (t.feature ? (FEAT_LABEL[t.n] || t.n) + ': ' : tr('Topic {0}', t.n) + ': ') + bareTitle(t.title);
const btnAdults = () => `<a class="btn alt" href="#/about">${tr('For parents & teachers')}</a>`;

// The front page: the village print with a picker, six grade scrolls, and a "fair" of pages about Vietnamese life.
const SCROLLS = {
  p1: 'A mother hen with her chicks', p2: 'A carp leaping beside a lotus', p3: 'A mother pig with her piglets',
  p4: 'A toad teacher with three pupils', p5: 'Two mice playing a trumpet and a drum', p6: 'A rooster crowing at the sunrise',
};
const FAIR = [
  { title: tr('Games and riddles'), from: 'p5S5', ids: ['p1L5', 'L4', 'p5S5', 'p6L5'] },
  { title: tr('Tết and full-moon nights'), from: 'L3', ids: ['p3L6', 'L3', 'L5'] },
  { title: tr('Markets, mountains and weather'), from: 'p2L6', ids: ['p1L6', 'p2L6', 'p2L7', 'p3L5', 'p5L4', 'p5L5'] },
];
const nghe = () => `<div class="hero-leo float">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Nghé the buffalo calf'))}</div>`;
function renderIndex() {
  document.title = tr('VN Maths Thinkers · Grade 1 to Grade 6');
  const ready = Object.values(LEVELS).map(L => ({ L, topics: allTopics.filter(t => t.level === L.key && TOPICS[t.id]) }));
  const opts = L => ready.find(r => r.L === L).topics.map(t => `<option value="${t.id}">${unitKicker(t.unit) + ' · ' + topicLabel(t)}</option>`).join('');
  main.innerHTML = `
  <section class="village">
    <h1>${tr('Think it through')} <span>${tr('with Nghé!')}</span></h1>
    <img class="village-print" src="img/home/village.webp" width="1600" height="800" alt="${tr('A folk print of a village: children fly a kite beside a lotus pond with carp, and a hen and chicks peck by the village gate.')}">
    <div class="plate">
      <p>${tr('Maths puzzles for <b>Grade 1</b> to <b>Grade 6</b>, set around Vietnam and built on the 2018 programme. Start anywhere: pick a grade, then any topic.')}</p>
      <form class="picker" id="picker">
        <label>${tr('Grade')} <select id="pkLevel">${Object.values(LEVELS).map(L => `<option value="${L.key}">${L.label}</option>`).join('')}</select></label>
        <label>${tr('Topic')} <select id="pkTopic">${opts(LEVELS.p1)}</select></label>
        <button class="btn main" type="submit">${tr('Start here →')}</button>
      </form>
      ${nghe()}
    </div>
  </section>

  <div class="home-title"><h2>${tr('Choose your grade')}</h2></div>
  <ul class="scrolls">${ready.map(({ L, topics }, k) => {
    const stars = topics.reduce((s, t) => s + topicScore(TOPICS[t.id]).stars, 0);
    return `<li><a class="scroll" href="${L.home}" style="--c:${['#b03a26', '#2c5577', '#bf3565', '#2f6f3e', '#9a5f08', '#2d6a6a'][k]}">
      <span class="scroll-no">${L.label}</span>
      <img src="img/home/${L.key}.webp" width="480" height="480" alt="${tr(SCROLLS[L.key])}">
      <span class="scroll-meta">${tr('{0} pages', topics.length)}<br><b>${stars}</b>/${topics.length * 3} ★</span></a></li>`;
  }).join('')}</ul>

  <div class="home-title"><h2>${tr('Maths in Vietnamese life')}</h2><p>${tr('Old games, festival cooking, market stalls and mountain fields, each with a puzzle inside.')}</p></div>
  <div class="fair">${FAIR.map(f => `<section><img src="${TOPICS[f.from].img.src}" width="1200" height="675" alt="" loading="lazy"><h3>${f.title}</h3><ul>${f.ids.map(id => {
    const t = allTopics.find(x => x.id === id);
    return `<li><a href="#/t/${id}"><span>${bareTitle(t.title)}</span><small>${LEVELS[t.level].label}</small></a></li>`;
  }).join('')}</ul></section>`).join('')}</div>`;
  const lv = main.querySelector('#pkLevel'), tp = main.querySelector('#pkTopic');
  lv.addEventListener('change', () => { tp.innerHTML = opts(LEVELS[lv.value]); });
  main.querySelector('#picker').addEventListener('submit', e => { e.preventDefault(); if (tp.value) location.hash = '#/t/' + tp.value; });
}

// Grade page heroes: one folk print for each grade.
const HEROES = {
  p1: { h: ["Hello, I'm ", 'Nghé!'], p: 'Grade 1 is here! Nghé the buffalo calf brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Vietnam.', img: { src: 'img/p1/hero.webp', h: 675, alt: 'Minh, Mai, Y Đăm and Mỷ build with wooden blocks on a mat beside Hoàn Kiếm Lake, with the Turtle Tower behind.' } },
  p2: { h: ["Let's think with ", 'Nghé!'], p: 'Grade 2 is here! Nghé the buffalo calf brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Vietnam.', img: { src: 'img/p2/hero.webp', h: 675, alt: 'Minh, Mai, Y Đăm and Mỷ spot the colour pattern in the rows of lanterns along a street in Hội An.' } },
  p3: { h: ['Puzzle time with ', 'Nghé!'], p: 'Grade 3 is here! Nghé the buffalo calf brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Vietnam.', img: { src: 'img/p3/hero.webp', h: 675, alt: 'Minh, Mai, Y Đăm and Mỷ sort fruit into baskets on a little boat at the Cái Răng floating market in Cần Thơ.' } },
  p4: { h: ['Think like a ', 'maths detective!'], p: 'Join Nghé the buffalo calf and friends for Grade 4 puzzles set around Vietnam: the street-food stall, the metro, the floating market and more.', img: { src: 'img/p4/hero.webp', h: 675, alt: 'By the Hàn River in Đà Nẵng, with the Dragon Bridge behind, Minh, Mai, Y Đăm and Mỷ measure their shadows with a tape measure.' } },
  p5: { h: ['Level up your ', 'maths thinking!'], p: 'Grade 5 is here! Nghé the buffalo calf is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Vietnam.', img: { src: 'img/p5/hero.webp', h: 675, alt: 'Minh, Mai, Y Đăm and Mỷ look out over the terraced rice fields of Hoàng Su Phì in Hà Giang, estimating with a clipboard.' } },
  p6: { h: ['Ready for the ', 'big leagues?'], p: 'Grade 6 is here! Nghé the buffalo calf brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Vietnam.', img: { src: 'img/p6/hero.webp', h: 675, alt: 'In a riverside park in Ho Chi Minh City, Minh, Mai, Y Đăm and Mỷ look towards Landmark 81 and sketch in a notebook to estimate its height.' } },
};
function renderHome() {
  const L = current, H = HEROES[L.key];
  document.title = `${SITE} · ${L.label}`;
  const first = allTopics.find(t => t.level === L.key && TOPICS[t.id]);
  const hero = `
  <section class="hero">
    <div class="hero-photo"><img src="${H.img.src}" width="1200" height="${H.img.h}" alt="${tr(H.img.alt)}"></div>
    <div class="plate">
      <h1>${tr(H.h[0])}<span>${tr(H.h[1])}</span></h1>
      <p>${tr(H.p)} ${tr('Check your answers straight away, get hints, and see worked solutions.')}</p>
      <div class="hero-acts">${first ? `<a class="btn main" href="#/t/${first.id}">${tr('Start with Topic {0} →', first.feature ? 1 : first.n)}</a>` : ''}${btnAdults()}</div>
      ${nghe()}
    </div>
  </section>`;
  main.innerHTML = `${levelSwitch()}${hero}
  ${L.parts.map(p => `
    <div class="part-head"><span class="tag" style="background:${p.color}">${p.tag || tr('Part {0}', p.id)}</span><div><h2>${p.title}</h2><p>${p.blurb}</p></div></div>
    <div class="units">${L.units.filter(u => u.part === p.id).map(u => `
      <section class="unit">
        <div class="unit-top" style="background:${u.color}">${A.UNIT_ICONS[u.icon]()}<div><small>${unitKicker(u)}</small><h3>${u.title}</h3></div></div>
        <ol>${u.topics.map(t => topicLink({ ...t, unit: u })).join('')}</ol>
      </section>`).join('')}</div>`).join('')}`;
}

const WHO = {
  leo: m => artLabel(A.leoFace(m || 'teach')),
  weiming: m => A.kidFace('weiming', m), aisyah: m => A.kidFace('aisyah', m),
  arjun: m => A.kidFace('arjun', m), chloe: m => A.kidFace('chloe', m),
};

function renderTopic(id) {
  const t = TOPICS[id];
  const meta = allTopics.find(x => x.id === id);
  if (!t || !meta) { main.innerHTML = `<div class="card"><h2>${tr("That page isn't ready yet")}</h2><p><a href="#/">${tr('Back to all grades')}</a></p></div>`; return; }
  document.title = `${meta.title} · ${SITE}`;
  const u = meta.unit;
  const ready = allTopics.filter(x => x.level === meta.level && TOPICS[x.id]);
  const i = ready.findIndex(x => x.id === id);
  const prev = ready[i - 1], next = ready[i + 1];
  const label = meta.feature ? (FEAT_LABEL[meta.n] || tr('Challenge')) : tr('Topic {0}', meta.n);

  main.innerHTML = `
  <div class="crumbs"><a href="${LEVELS[meta.level].home}">${LEVELS[meta.level].label}</a> › ${unitKicker(u)}: ${u.title}</div>
  <section class="topic-hero">
    <div class="words">
      <div class="kicker" style="background:${u.color}">${label}</div>
      <h1>${bareTitle(t.title || meta.title)}</h1>
      <p>${fmt(t.intro)}</p>
      <div class="chips">${(t.skills || []).map(s => `<span class="chip">${s}</span>`).join('')}</div>
    </div>
    <div class="art${t.img ? ' photo' : ''}">${t.img ? pic(t.img) : t.art ? t.art() : artLabel(A.castScene((t.explore?.steps || []).map(x => x.who)))}</div>
  </section>

  <section class="section" id="explore">
    <div class="section-title"><div class="ico" style="background:var(--yellow-l)">${ICO.explore}</div><h2>${t.explore.title || tr("Let's Explore")}</h2></div>
    <div class="card"><div class="story">
      <div><p style="margin-top:0">${fmt(t.explore.setup)}</p>${t.explore.img && t.explore.art ? `<div class="art-inline setup-art">${t.explore.art()}</div>` : ''}<div class="steps" id="steps"></div>
        <div class="step-controls"><button class="btn sun" id="nextStep">${tr('Next step ▶')}</button><button class="btn alt small" id="allSteps">${tr('Show all')}</button><span class="step-count" id="stepCount"></span></div></div>
      <div class="art${t.explore.img ? ' photo' : ''}">${t.explore.img ? pic(t.explore.img) : t.explore.art ? t.explore.art() : artLabel(A.castScene(t.explore.steps.map(x => x.who).reverse()))}</div>
    </div></div>
  </section>

  <section class="section" id="keys">
    <div class="section-title"><div class="ico" style="background:var(--pink-l)">${ICO.keys}</div><h2>${tr('Remember')}</h2></div>
    <div class="keys">${t.keys.map((k, j) => { const c = ['#2f6f3e', '#bf3565', '#2c5577', '#9a5f08'][j % 4]; return `<div class="key"><h4 style="background:${c}">${k.title}</h4><p>${fmt(k.text)}</p></div>`; }).join('')}</div>
  </section>

  <section class="section" id="practice">
    <div class="section-title"><div class="ico" style="background:var(--green-l)">${ICO.practice}</div><h2>${tr('Practise')}</h2></div>
    <div class="card score-card" id="score" style="margin-bottom:18px"></div>
    <div class="qlist" id="qlist"></div>
  </section>

  ${t.adult ? `<details class="adult card"><summary>${tr('Notes for parents & teachers')}</summary><div>${fmt(t.adult)}</div></details>` : ''}

  <div class="navrow">
    ${prev ? `<a class="btn alt" href="#/t/${prev.id}">← ${prev.feature ? prev.title : tr('Topic {0}', prev.n)}</a>` : '<span></span>'}
    ${next ? `<a class="btn" href="#/t/${next.id}">${next.feature ? next.title : tr('Topic {0}: {1}', next.n, next.title)} →</a>` : `<a class="btn" href="${LEVELS[meta.level].home}">${tr('Back to all topics')}</a>`}
  </div>`;

  // explore steps
  const stepsEl = main.querySelector('#steps');
  let shown = 0;
  const steps = t.explore.steps;
  const addStep = () => {
    if (shown >= steps.length) return;
    const s = steps[shown++];
    const who = WHO[s.who] ? WHO[s.who](s.mood) : '';
    stepsEl.insertAdjacentHTML('beforeend', `<div class="step"><div class="who">${who}</div><div class="bubble">${fmt(s.text)}${s.art ? `<div class="art-inline">${s.art()}</div>` : ''}</div></div>`);
    main.querySelector('#stepCount').textContent = tr('Step {0} of {1}', shown, steps.length);
    if (shown >= steps.length) { main.querySelector('#nextStep').disabled = true; main.querySelector('#nextStep').textContent = tr('All done ✓'); main.querySelector('#allSteps').style.display = 'none'; }
  };
  addStep();
  main.querySelector('#nextStep').addEventListener('click', addStep);
  main.querySelector('#allSteps').addEventListener('click', () => { while (shown < steps.length) addStep(); });

  // practice
  const ql = main.querySelector('#qlist');
  const update = () => {
    const sc = topicScore(t);
    main.querySelector('#score').innerHTML = `<div class="bigstars" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</div>
      <div style="flex:1;min-width:200px"><b>${tr('{0} of {1} questions solved', sc.done, sc.total)}</b><div>${scoreLine(sc)}</div><div class="meter" style="margin-top:6px"><i style="width:${sc.total ? Math.round(100 * sc.done / sc.total) : 0}%"></i></div>
      <small style="color:var(--ink-soft)">${tr('Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.')}</small></div>
      <button class="btn alt small" id="resetT">${tr('Start again')}</button>`;
    main.querySelector('#resetT').onclick = () => { if (confirm(tr('Clear your answers for this topic?'))) { resetTopic(t.id); renderTopic(id); } };
  };
  t.practice.forEach((q, k) => ql.append(renderQuestion(q, k + 1, t.id, update)));
  update();
  sectionNav(main, [
    { label: tr('Example'), el: main.querySelector('#explore') },
    { label: tr('Remember'), el: main.querySelector('#keys') },
    { el: main.querySelector('#practice') },
  ], el => !['first', 'later', 'proof'].includes(getQ(t.id, el.id.slice(2))?.status)); // does this question still need an answer?
}

// AI illustration: { src, alt, w, h }
const pic = p => `<img src="${p.src}" alt="${p.alt}" width="${p.w || 1200}" height="${p.h || 676}" loading="lazy" decoding="async">`;

function renderProgress() {
  document.title = tr('My Stars · VN Maths Thinkers');
  const rows = Object.values(LEVELS).map(L => {
    const ts = allTopics.filter(t => t.level === L.key && TOPICS[t.id]);
    if (!ts.length) return '';
    return `<tr class="lvl-row"><th colspan="3" style="text-align:left">${L.label}</th></tr>` + ts.map(t => {
      const sc = topicScore(TOPICS[t.id]);
      return `<tr><td style="text-align:left"><a href="#/t/${t.id}">${t.feature ? t.title : tr('Topic {0}: {1}', t.n, t.title)}</a></td><td>${sc.done}/${sc.total}${sc.done ? `<br><small>${tr('{0} on your own', sc.independent)}</small>` : ''}</td><td style="color:var(--yellow-d);font-size:22px;white-space:nowrap" aria-label="${tr('{0} of 3 stars', sc.stars)}">${starStr(sc.stars)}</td></tr>`;
    }).join('');
  }).join('');
  const total = allTopics.filter(t => TOPICS[t.id]).reduce((a, t) => a + topicScore(TOPICS[t.id]).stars, 0);
  const big = `<b style="font-size:26px;color:var(--green)">${total}</b>`;
  main.innerHTML = `<div class="card" style="display:flex;gap:20px;align-items:center;flex-wrap:wrap">
    <div style="width:120px">${A.svg('-80 -70 160 200', A.leo({ pose: 'wave', mood: 'happy' }), tr('Nghé the buffalo calf'))}</div>
    <div><h1 style="margin:0">${tr('My Stars')}</h1><p style="margin:0">${tr(total === 1 ? 'You have collected {0} star so far. Keep going!' : 'You have collected {0} stars so far. Keep going!', big)}</p><p style="margin:6px 0 0"><small>${tr('This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.')}</small></p></div></div>
    <div class="card" style="margin-top:18px;overflow-x:auto"><table class="tbl" style="width:100%"><thead><tr><th style="text-align:left">${tr('Topic')}</th><th>${tr('Solved')}</th><th>${tr('Stars')}</th></tr></thead><tbody>${rows}</tbody></table>
    <p><button class="btn alt small" id="resetAll">${tr('Clear all my progress')}</button></p></div>`;
  main.querySelector('#resetAll').onclick = () => { if (confirm(tr('Clear ALL progress on this device?'))) { resetAll(); renderProgress(); } };
}

// ---------- For parents & teachers (English and Vietnamese versions) ----------
const GDPT_DOC = 'https://github.com/computingsg/mathvn/blob/main/docs/GDPT-ALIGNMENT.md';
const ORIGINAL = 'https://github.com/computingsg/mathsg';
const MY_SITE = 'https://github.com/computingsg/mathmy';
const LICENCE = 'https://creativecommons.org/licenses/by-nc-sa/4.0/';
const ISSUES = 'https://github.com/computingsg/mathvn/issues';
const ABOUT_EN = `
  <h1>For parents &amp; teachers</h1>
  <p><b>VN Maths Thinkers</b> is free, interactive maths-thinking practice for pupils from <b>Grade 1</b> to <b>Grade 6</b> in Vietnam. It is in English, with a <b>Vietnamese</b> version of every page: press <b>VI</b> at the top. Questions and stories are set in everyday Vietnamese life, from the phở stall and the floating market to Tết, the Mid-Autumn Festival, the metro and village life from Hà Giang to Cần Thơ. Pupils meet Nghé the buffalo calf and four friends: Minh, Mai, Y Đăm and Mỷ.</p>
  <h3>Why this site</h3>
  <p>The pages are non-routine problem solving that builds understanding, not drill: children reason, draw a bar model (the line-segment diagram of Vietnamese textbooks), make a guess and test it, work backwards and explain, instead of memorising steps. This matches the 2018 programme's aim of developing mathematical thinking, reasoning, modelling and problem solving.</p>
  <h3>How it works</h3>
  <ul>
    <li><b>Let's Explore</b>: a short worked example, revealed one step at a time, so children think before they see the next step.</li>
    <li><b>Remember</b>: the key ideas in a few sentences.</li>
    <li><b>Practise</b>: questions marked Warm-up, Practice or Challenge. A wrong first try gives a <i>hint</i>; a second, different wrong try shows the <i>worked solution</i>, and the child can try again. Children can also press "Show me how" at any time.</li>
    <li><b>Stars</b>: earned per topic for solved questions (★★★ for 90% or more, with first tries counting most). Opening a solution earns no star, and a question solved after a hint or a solution is counted separately as "with help". Stars are encouragement, not an assessment: to check understanding, ask your child to explain an answer or solve a similar question with new numbers. Progress is stored only in this browser, so nothing is sent anywhere, and children who share a device share one record.</li>
  </ul>
  <h3>Fit with the 2018 programme</h3>
  <p>The topics are mapped to the <b>2018 General Education Programme for Mathematics</b> (Chương trình GDPT 2018, Thông tư 32/2018/TT-BGDĐT): numbers and operations, geometry and measurement, and statistics and probability. Primary school in Vietnam is Grades 1 to 5; <b>Grade 6 here matches the first year of lower secondary</b> (lớp 6, THCS).</p>
  <p>Many pages are <b>enrichment</b>: they use the grade's content in non-routine problems, like the "toán nâng cao" practice many Vietnamese families know. Some go <b>beyond the grade</b> on purpose for curious pupils, for example recurring decimals, negative numbers, the volume of cylinders and cones, arrangements, the pigeonhole principle and clock-hand problems. Each topic has a "Notes for parents &amp; teachers" box saying where it fits in the programme, common mistakes and a tip. The full topic-by-topic map is in <a href="${GDPT_DOC}" rel="noopener">docs/GDPT-ALIGNMENT.md</a>.</p>
  <h3>Typing answers</h3>
  <p>Answer boxes accept whole numbers, decimals (<code>0.625</code> or <code>0,625</code>), large numbers (<code>125000</code>, <code>125 000</code>, <code>125.000</code>), fractions (<code>7/4</code>), mixed numbers (<code>1 3/4</code>) and negative numbers (<code>-5</code>). Fractions must be in their <b>simplest form</b>: an equal but unsimplified fraction such as <code>10/24</code> gets a gentle "simplify it" nudge. You can leave the unit out. If your child types one, in English or in Vietnamese, it must be the unit the question asks for, so <code>80 kg</code> is not accepted for a length in centimetres. For money, <code>30 nghìn đồng</code> and <code>30 000 đồng</code> are read as the same amount.</p>
  <h3>Credits and licence</h3>
  <p>VN Maths Thinkers is adapted from <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> by ComputingSG, a Singapore site for Primary 1 to Secondary 1, by way of its Malaysian edition <a href="${MY_SITE}" rel="noopener">MY Maths Thinkers</a>. Its Primary 1 to 6 pages were localised for Vietnam and translated into Vietnamese. Money is in đồng, with amounts rescaled and every changed answer re-checked by a script. Each level's topic sequence follows the contents list of a maths-thinking workbook; no text or images from those books are reproduced. The <b>scene illustrations are AI-generated</b>; Nghé the buffalo calf and all maths diagrams are hand-coded SVG, and every diagram is drawn to match the numbers in its question. Content and illustrations are shared under <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; the code is MIT.</p>
  <p class="note">Spotted a mistake or have an idea? Let us know via the <a href="${ISSUES}" rel="noopener">GitHub project page</a>.</p>`;
const ABOUT_VI = `
  <h1>Dành cho phụ huynh &amp; thầy cô</h1>
  <p><b>VN Maths Thinkers</b> là trang luyện tư duy toán học tương tác, miễn phí, dành cho học sinh từ <b>lớp 1</b> đến <b>lớp 6</b> ở Việt Nam. Trang viết bằng tiếng Anh và có <b>bản tiếng Việt</b> cho mọi trang: bấm <b>VI</b> hoặc <b>EN</b> ở phía trên. Các câu hỏi và câu chuyện gắn với cuộc sống hằng ngày ở Việt Nam, từ quán phở, chợ nổi đến ngày Tết, Tết Trung Thu, tàu điện ngầm và cuộc sống ở bản làng từ Hà Giang đến Cần Thơ. Các em sẽ gặp chú nghé Nghé và bốn người bạn: Minh, Mai, Y Đăm và Mỷ.</p>
  <h3>Vì sao có trang này</h3>
  <p>Các trang là những bài toán không theo khuôn mẫu, giúp các em hiểu bản chất chứ không chỉ luyện thuộc: các em lập luận, vẽ sơ đồ đoạn thẳng, thử và kiểm tra, tính ngược từ cuối và giải thích cách nghĩ của mình, thay vì học thuộc các bước. Điều này phù hợp với mục tiêu của chương trình 2018 là phát triển năng lực tư duy và lập luận, mô hình hóa và giải quyết vấn đề toán học.</p>
  <h3>Cách sử dụng</h3>
  <ul>
    <li><b>Cùng khám phá</b>: một ví dụ giải mẫu ngắn, mở ra từng bước một, để các em suy nghĩ trước khi xem bước tiếp theo.</li>
    <li><b>Ghi nhớ</b>: những ý chính trong vài câu.</li>
    <li><b>Luyện tập</b>: các câu hỏi được ghi Khởi động, Luyện tập hoặc Thử thách. Trả lời sai lần đầu sẽ có <i>gợi ý</i>; sai lần thứ hai với một đáp án khác sẽ hiện <i>lời giải</i>, và các em có thể làm lại. Các em cũng có thể bấm "Chỉ cho em cách làm" bất cứ lúc nào.</li>
    <li><b>Sao</b>: nhận theo từng chủ đề cho các câu đã giải đúng (★★★ khi đạt từ 90% trở lên, câu đúng ngay lần đầu được tính nhiều nhất). Mở lời giải thì không được sao, còn câu giải đúng sau khi xem gợi ý hoặc lời giải được đếm riêng là "có trợ giúp". Sao là để khích lệ, không phải để đánh giá: muốn biết con đã hiểu chưa, hãy nhờ con giải thích một đáp án hoặc làm một câu tương tự với số khác. Tiến độ chỉ lưu trong trình duyệt này, không gửi đi đâu cả, và các em dùng chung một thiết bị thì dùng chung một bản ghi.</li>
  </ul>
  <h3>Đối chiếu với chương trình 2018</h3>
  <p>Các chủ đề được đối chiếu với <b>Chương trình giáo dục phổ thông 2018 môn Toán</b> (Thông tư 32/2018/TT-BGDĐT): số và phép tính, hình học và đo lường, thống kê và xác suất. Ở Việt Nam, tiểu học gồm lớp 1 đến lớp 5; <b>lớp 6 ở đây tương ứng với năm đầu của trung học cơ sở</b>.</p>
  <p>Nhiều trang là bài <b>nâng cao</b>: dùng kiến thức của lớp trong những bài toán không quen thuộc, giống như phần "toán nâng cao" mà nhiều gia đình đã biết. Một số trang cố ý <b>vượt chương trình của lớp</b> dành cho các em ham tìm tòi, ví dụ số thập phân vô hạn tuần hoàn, số âm, thể tích hình trụ và hình nón, bài toán sắp xếp, nguyên lí Dirichlet và bài toán kim đồng hồ. Mỗi chủ đề có mục "Ghi chú cho phụ huynh &amp; thầy cô" cho biết chủ đề nằm ở đâu trong chương trình, những lỗi thường gặp và một mẹo nhỏ. Bảng đối chiếu đầy đủ theo từng chủ đề có trong <a href="${GDPT_DOC}" rel="noopener">docs/GDPT-ALIGNMENT.md</a>.</p>
  <h3>Cách gõ đáp án</h3>
  <p>Ô trả lời nhận số tự nhiên, số thập phân (<code>0,625</code> hoặc <code>0.625</code>), số lớn (<code>125000</code>, <code>125 000</code>, <code>125.000</code>), phân số (<code>7/4</code>), hỗn số (<code>1 3/4</code>) và số âm (<code>-5</code>). Phân số phải ở dạng <b>tối giản</b>: một phân số bằng đáp án nhưng chưa rút gọn như <code>10/24</code> sẽ nhận được lời nhắc "hãy rút gọn". Không cần gõ đơn vị. Nếu gõ, bằng tiếng Việt hay tiếng Anh, thì phải đúng đơn vị đề bài hỏi, vì vậy <code>80 kg</code> không được chấp nhận cho một độ dài tính bằng xăng-ti-mét. Với tiền, <code>30 nghìn đồng</code> và <code>30 000 đồng</code> được hiểu là cùng một số tiền.</p>
  <h3>Nguồn và giấy phép</h3>
  <p>VN Maths Thinkers được chuyển thể từ <a href="${ORIGINAL}" rel="noopener">SG Maths Thinkers</a> của ComputingSG, một trang của Singapore cho lớp 1 đến năm đầu trung học, qua phiên bản Malaysia <a href="${MY_SITE}" rel="noopener">MY Maths Thinkers</a>. Các trang lớp 1 đến lớp 6 đã được bản địa hóa cho Việt Nam và dịch sang tiếng Việt. Tiền dùng đơn vị đồng; các số tiền đã được quy đổi và mọi đáp án thay đổi đều được kiểm tra lại bằng chương trình. Trình tự chủ đề của mỗi lớp theo mục lục của một cuốn sách luyện tư duy toán; không sao chép chữ hay hình nào từ các sách đó. <b>Tranh minh họa cảnh vật được tạo bằng AI</b>; chú nghé Nghé và mọi hình vẽ toán học được vẽ bằng mã SVG, và mỗi hình đều khớp với số liệu trong câu hỏi. Nội dung và tranh minh họa được chia sẻ theo giấy phép <a href="${LICENCE}" rel="noopener">CC BY-NC-SA 4.0</a>; mã nguồn theo giấy phép MIT.</p>
  <p class="note">Phát hiện lỗi hay có ý tưởng? Hãy cho chúng tôi biết qua <a href="${ISSUES}" rel="noopener">trang dự án trên GitHub</a>.</p>`;
function renderAbout() {
  document.title = tr('For Parents & Teachers · VN Maths Thinkers');
  main.innerHTML = `<div class="card about" lang="${isVi ? 'vi' : 'en'}">${isVi ? ABOUT_VI : ABOUT_EN}</div>`;
}

route();
