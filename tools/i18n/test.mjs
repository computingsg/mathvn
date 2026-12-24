// Checks the Vietnamese layer. Usage: node tools/i18n/test.mjs
//  1. js/walk.js (browser) and tools/i18n/walk.mjs (build) find the same strings and hashes.
//  2. i18n/vi/catalog.json has a Vietnamese entry for every catalog title and blurb, and no stale ones.
//  3. Every js/i18n/vi/<level>.json (if built) parses, and each key names a real string of a topic in that level.
//  5. Every word inside a drawing has a Vietnamese entry in js/i18n/vi/labels.json.
//  4. Every UI string the shell passes to t('…') has a Vietnamese entry in js/i18n.js.
import fs from 'fs';
import path from 'path';
import * as W1 from './walk.mjs';
import * as W2 from '../../js/walk.js';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const { TOPICS } = await import(ROOT + '/js/content/index.js');
const { VI } = await import(ROOT + '/js/i18n.js');
let bad = 0;
const fail = m => { bad++; console.log('FAIL ' + m); };

// 1. same walk, same hash
const en = {};
for (const [tid, t] of Object.entries(TOPICS)) {
  const a = W1.walk(t, '', []), b = W2.walk(t, '', []);
  if (JSON.stringify(a) !== JSON.stringify(b)) fail(`walk differs for ${tid}`);
  for (const [p, s] of a) { en[tid + '|' + p] = s; if (W1.hash(s) !== W2.hash(s)) fail(`hash differs for ${tid}|${p}`); }
}

// 2. catalog
const cat = JSON.parse(fs.readFileSync(ROOT + '/i18n/vi/catalog.json', 'utf8'));
const want = new Set();
const levelOfTopic = {};
for (const [lv, f] of [['p1', 'p1/catalog.js'], ['p2', 'p2/catalog.js'], ['p3', 'p3/catalog.js'], ['p4', 'catalog.js'], ['p5', 'p5/catalog.js'], ['p6', 'p6/catalog.js']]) {
  const { PARTS, UNITS } = await import(ROOT + '/js/content/' + f);
  for (const p of PARTS) for (const k of ['title', 'blurb', 'tag']) if (p[k]) want.add(p[k]);
  for (const u of UNITS) {
    for (const k of ['title', 'kicker', 'chapter']) if (u[k]) want.add(u[k]);
    for (const t of u.topics) { want.add(t.title); levelOfTopic[t.id] = lv; }
  }
}
for (const s of want) if (typeof cat[s] !== 'string' || !cat[s].trim()) fail(`catalog.json has no Vietnamese for "${s}"`);
for (const k of Object.keys(cat)) if (!want.has(k)) console.log(`note: catalog.json entry not used: "${k}"`);

// 3. built content files
const dir = ROOT + '/js/i18n/vi';
let files = 0, keys = 0, stale = 0;
if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json') && f !== 'labels.json')) {
  files++;
  const lv = f.replace(/\.json$/, '');
  let d;
  try { d = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); } catch (e) { fail(`${f} does not parse: ${e.message}`); continue; }
  for (const [k, v] of Object.entries(d)) {
    keys++;
    const tid = k.split('|')[0];
    if (!(k in en)) { fail(`${f}: unknown key ${k}`); continue; }
    if ((levelOfTopic[tid] || (tid.match(/^(p[1-6])/) || [, 'p4'])[1]) !== lv) fail(`${f}: ${k} belongs to another level`);
    if (!Array.isArray(v) || v.length !== 2 || typeof v[1] !== 'string' || !v[1].trim()) { fail(`${f}: ${k} is not [hash, text]`); continue; }
    if (v[0] !== W1.hash(en[k])) stale++;
  }
}

// 4. UI strings
const used = new Set();
for (const f of ['js/app.js', 'js/engine.js', 'js/store.js', 'js/explorer.js', 'js/lesson.js']) {
  const src = fs.readFileSync(path.join(ROOT, f), 'utf8');
  // every quoted string inside t( … ) or tr( … ), including both sides of a ternary
  for (const m of src.matchAll(/\b(?:tr|t)\(/g)) {
    let i = m.index + m[0].length, depth = 1, q = null, cur = '';
    for (; i < src.length && depth; i++) {
      const c = src[i];
      if (q) { if (c === '\\') { cur += src[++i]; continue; } if (c === q) { const after = src.slice(i + 1, i + 4), before = src.slice(0, i - cur.length - 1); if (!/^[:\]]|^\s*\?/.test(after) && !/===\s*$/.test(before)) used.add(cur); q = null; cur = ''; } else cur += c; continue; }
      if (c === "'" || c === '"') q = c; else if (c === '`') break; else if (c === '(') depth++; else if (c === ')') depth--; else if (c === ',' && depth === 1) break;
    }
  }
}

// 5. words inside drawings
const { labelKey } = await import(ROOT + '/js/labels.js');
const labels = JSON.parse(fs.readFileSync(dir + '/labels.json', 'utf8'));
const NAMES = /^(An|Bảo|Hùng|Hoa|Huy|Khang|Lan|Linh|Nam|Ngọc|Phương|Thảo|Tuấn|Vy|Minh|Mai|Mỷ|Y Đăm|Nghé|Hào|Gia Hào|Sa Ri|Y Khoa|Thuận|Bình|Chi|H'Nhi|H'Linh|H'Hen|Pọm|Ánh|Y Tâm|Đức|Phong|Danh Út|Sóc|Bắc|cm|km|kg|ml|mm)$/;
const seenLabels = new Set();
const drawn = (id, html) => {
  for (const m of ('>' + html.replace(/<(title|desc|style)[\s\S]*?<\/\1>/g, '') + '<').matchAll(/>([^<>]+)(?=<)/g)) {
    const k = labelKey(m[1]);
    if (!/[A-Za-z]{2}/.test(k) || NAMES.test(k) || seenLabels.has(k)) continue;
    seenLabels.add(k);
    if (!(k in labels)) fail(`labels.json has no Vietnamese for "${k}" (${id})`);
    else if ((labels[k].match(/#/g) || []).length !== (k.match(/#/g) || []).length) fail(`labels.json: "${k}" has a different number of # in Vietnamese`);
  }
};
const drawings = (id, v, key) => {
  if (typeof v === 'function') { if (key === 'art' && !v.length) drawn(id, v()); }
  else if (typeof v === 'string') { for (const s of v.match(/<svg[\s\S]*?<\/svg>/g) || []) drawn(id, s); }
  else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) drawings(id, x, k);
};
for (const [id, t] of Object.entries(TOPICS)) drawings(id, t, '');

const { THINK, LEVEL } = await import(ROOT + '/js/engine.js');
const { SAY } = await import(ROOT + '/js/marking.js');
const { UNITS, SHOW } = await import(ROOT + '/js/units.js');
for (const [, label] of Object.values(THINK)) used.add(label);
for (const s of [...LEVEL, ...Object.values(SAY).flat(), ...Object.values(SHOW)]) if (s) used.add(s);
for (const u of Object.keys(UNITS)) if (/\p{L}{3}|\//u.test(u) && !SHOW[u]) fail(`js/units.js: SHOW has no name for ${u}`);
for (const s of used) if (!(s in VI)) fail(`js/i18n.js has no Vietnamese for t('${s}')`);

console.log(`i18n: ${want.size} catalog strings, ${used.size} UI strings, ${files} content files (${keys} keys, ${stale} stale), ${seenLabels.size} drawing labels, ${bad} problems`);
process.exit(bad ? 1 : 0);
