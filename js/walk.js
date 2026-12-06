// Shared walker: lists every translatable string in a topic object as [path, text].
// Browser copy of tools/i18n/walk.mjs (identical logic; tools/i18n/test.mjs checks they agree). Used by js/i18n.js.
export const SKIP = new Set(['art', 'src', 'id', 'answer', 'type', 'who', 'mood', 'kind', 'size', 'level', 'think', 'icon', 'color', 'part', 'n', 'nudge', 'simplified']);
export const wanted = s => /[A-Za-z]{2}/.test(s) && !s.trim().startsWith('<svg');
export function walk(v, path, out, key = '') {
  if (typeof v === 'string') { if (!SKIP.has(key) && wanted(v)) out.push([path, v]); return out; }
  if (Array.isArray(v)) { v.forEach((x, i) => walk(x, path + '.' + i, out, key)); return out; }
  if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) if (!SKIP.has(k)) walk(x, path ? path + '.' + k : k, out, k);
  return out;
}
// FNV-1a 32-bit hash of the English text, stored with each translation so stale ones are dropped.
export function hash(s) { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h.toString(36); }
