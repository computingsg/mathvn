// Usage: node tools/i18n/extract.mjs js/content/p1/unit1.js [more files]  > en.json
// Prints {"<topicId>|<path>": "English text"} for every translatable string in those unit files.
import path from 'path';
import { walk } from './walk.mjs';
const out = {};
for (const f of process.argv.slice(2)) {
  const mod = await import(path.resolve(f));
  for (const [tid, t] of Object.entries(mod.default)) for (const [p, s] of walk(t, '', [])) out[tid + '|' + p] = s;
}
console.log(JSON.stringify(out, null, 1));
