// Builds js/i18n/vi/<level>.json from the translator files in i18n/vi/*.json.
// Usage: node tools/i18n/build.mjs [--check i18n/vi/p1-unit1.json]   (--check validates one file and writes nothing)
// i18n/vi/catalog.json (level and topic titles, English -> Vietnamese) is not built: the site fetches it as is.
// Each output entry is key -> [hash of current English, Vietnamese]. The browser drops an entry whose hash no longer
// matches the English, so a later English edit falls back to English instead of showing a stale translation.
import fs from 'fs';
import path from 'path';
import { walk, hash } from './walk.mjs';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const { TOPICS } = await import(ROOT + '/js/content/index.js');
const en = {};
for (const [tid, t] of Object.entries(TOPICS)) for (const [p, s] of walk(t, '', [])) en[tid + '|' + p] = s;
const levelOf = tid => (tid.match(/^(p[1-6])/) || [, 'p4'])[1];
const tokens = s => [
  ...(s.match(/\{[^}]*\}/g) || []).map(x => x.replace(/(\d)[.,](?=\d)/g, '$1')), // {9.86} = {9,86}
  ...(s.match(/\[\[[^\]]*\]\]/g) || []),
  ...(s.match(/<\/?([a-z0-9]+)/gi) || []).map(x => x.toLowerCase()),
  ...(s.match(/\*\*/g) || []),
].sort().join(' ');
// Vietnamese writes 2,5 for 2.5 and 125 000 (or 125.000) for 125,000: compare digits with the separators taken out.
const nums = s => (s.replace(/<[^>]*>/g, '').replace(/(\d)[.,\u00a0\u202f ](?=\d)/g, '$1').match(/\d+/g) || []).sort().join(' ');
const args = process.argv.slice(2);
const check = args[0] === '--check' ? args[1] : null;
const files = check ? [check] : fs.readdirSync(ROOT + '/i18n/vi').filter(f => f.endsWith('.json') && f !== 'catalog.json').map(f => 'i18n/vi/' + f);
const out = {}; let ok = 0, bad = 0, warn = 0, missing = 0;
for (const f of files) {
  const file = JSON.parse(fs.readFileSync(path.resolve(ROOT, f), 'utf8'));
  const tids = new Set();
  for (const [k, tr] of Object.entries(file)) {
    const e = en[k];
    tids.add(k.split('|')[0]);
    if (e === undefined) { bad++; console.log(`UNKNOWN KEY ${f}: ${k}`); continue; }
    if (typeof tr !== 'string' || !tr.trim()) { bad++; console.log(`EMPTY ${f}: ${k}`); continue; }
    if (tokens(e) !== tokens(tr)) { bad++; console.log(`MARKUP MISMATCH ${f}: ${k}\n  en: ${tokens(e)}\n  vi: ${tokens(tr)}`); continue; }
    if (nums(e) !== nums(tr)) { warn++; if (check) console.log(`NUMBERS DIFFER (check) ${k}\n  en: ${nums(e)}\n  vi: ${nums(tr)}`); }
    ok++;
    (out[levelOf(k)] ||= {})[k] = [hash(e), tr];
  }
  for (const k of Object.keys(en)) if (tids.has(k.split('|')[0]) && !(k in file)) { missing++; if (check) console.log(`MISSING ${k}`); }
}
if (!check) {
  fs.mkdirSync(ROOT + '/js/i18n/vi', { recursive: true });
  for (const [lv, o] of Object.entries(out)) fs.writeFileSync(`${ROOT}/js/i18n/vi/${lv}.json`, JSON.stringify(o));
  const total = Object.keys(en).length;
  console.log(`coverage: ${ok} of ${total} strings translated (${(100 * ok / total).toFixed(1)}%)`);
}
console.log(`${ok} ok, ${bad} rejected, ${warn} number warnings, ${missing} missing`);
process.exit(bad ? 1 : 0);
