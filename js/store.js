import { t } from './i18n.js?v=20261224e';
// Progress kept on this device (localStorage, falls back to memory).
const KEY = 'vnctmath:v1'; // own key: the country editions share one web address
let mem = {};
function load() {
  try { const s = localStorage.getItem(KEY); return s ? JSON.parse(s) : {}; } catch { return mem; }
}
function save(d) {
  mem = d;
  try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* private mode etc. */ }
}
// What a pupil's saved work means. One record per question:
//   status  'first'  right at the first attempt, with no help
//           'later'  right after a wrong attempt, a hint or the solution
//           'shown'  solution opened, never solved      'tried'  attempted, not solved
//           'proof'  self-checked proof (not scored)
//   first   what happened first: 'right' | 'wrong' | 'nearly' | 'shown'
//   help    most help used: 'hint' | 'solution'
//   last    latest result: 'right' | 'wrong' | 'nearly' | 'shown'
//   tries   wrong attempts so far
// Records saved before 24 Dec 2026 have only status and tries, and still count.
export function getQ(topicId, qid) { return (load()[topicId] || {})[qid]; }
export function setQ(topicId, qid, rec) {
  const d = load(); d[topicId] = d[topicId] || {}; d[topicId][qid] = rec; save(d);
}
const solved = r => r?.status === 'first' || r?.status === 'later';
export function noteMiss(topicId, qid, how = 'wrong') {
  const r = getQ(topicId, qid) || {};
  setQ(topicId, qid, { ...r, status: r.status || 'tried', first: r.first || (r.status ? undefined : how), help: r.help || 'hint', last: how, tries: (r.tries || 0) + (how === 'wrong' ? 1 : 0) });
}
export function noteShown(topicId, qid) {
  const r = getQ(topicId, qid) || {};
  setQ(topicId, qid, { ...r, status: solved(r) ? r.status : 'shown', first: r.first || (r.status ? undefined : 'shown'), help: 'solution', last: 'shown', tries: r.tries || 0 });
}
// Returns true only when this is the first thing the pupil ever did on the question.
export function noteSolved(topicId, qid) {
  const r = getQ(topicId, qid), fresh = !r;
  setQ(topicId, qid, { ...r, status: fresh || r.status === 'first' ? 'first' : 'later', first: fresh ? 'right' : r.first, last: 'right', tries: r?.tries || 0 });
  return fresh;
}

// Every marked question on a page: the follow-ups under each type card, then the topic practice.
// Proof questions are self-checked and carry no stars.
export const scoredQs = topic => [...(topic.types || []).flatMap(x => x.practice || []), ...(topic.practice || [])].filter(q => q.type !== 'proof');
// Stars come only from solved questions: opening a solution earns nothing.
export function topicScore(topic) {
  const recs = load()[topic.id] || {}, n = { first: 0, later: 0, shown: 0, tried: 0 };
  const qs = scoredQs(topic);
  for (const q of qs) { const s = recs[q.id]?.status; if (s in n) n[s]++; }
  const done = n.first + n.later, total = qs.length, pts = n.first + 0.6 * n.later, pct = total ? pts / total : 0;
  return { pts, done, total, pct, stars: !done ? 0 : pct >= 0.9 ? 3 : pct >= 0.6 ? 2 : 1,
    independent: n.first, helped: n.later, viewed: n.shown, tried: n.tried, left: total - done - n.shown };
}
// "3 on your own · 2 with help · 1 solution opened · 4 left"
export function scoreLine(sc) {
  return [t('{0} on your own', sc.independent), t('{0} with help', sc.helped), sc.viewed ? t(sc.viewed === 1 ? '{0} solution opened' : '{0} solutions opened', sc.viewed) : '', t('{0} left', sc.left)].filter(Boolean).join(' · ');
}
export function resetTopic(topicId) { const d = load(); delete d[topicId]; save(d); }
export function resetAll() { save({}); }
