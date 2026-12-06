// Checks the Bahasa Melayu layer. Usage: node tools/i18n/test.mjs
//  1. js/walk.js (browser) and tools/i18n/walk.mjs (build) find the same strings and hashes.
//  2. i18n/vi/catalog.json has a Vietnamese entry for every catalog title and blurb, and no stale ones.
//  3. Every js/i18n/vi/<level>.json (if built) parses, and each key names a real string of a topic in that level.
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
if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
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
for (const f of ['js/app.js', 'js/engine.js', 'js/explorer.js']) {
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
const { THINK } = await import(ROOT + '/js/engine.js');
for (const [, label] of Object.values(THINK)) used.add(label);
for (const s of used) if (!(s in VI)) fail(`js/i18n.js has no Vietnamese for t('${s}')`);

console.log(`i18n: ${want.size} catalog strings, ${used.size} UI strings, ${files} content files (${keys} keys, ${stale} stale), ${bad} problems`);
process.exit(bad ? 1 : 0);
