// Vietnamese for the words inside drawings. The content files draw their pictures with art() functions, so the English
// labels never pass through js/walk.js. js/i18n/vi/labels.json maps each label to Vietnamese, with every number written as #:
//   "Tap A: # h" → "Vòi A: # giờ"
const NUM = /\d+(?:,\d{3})*(?:\.\d+)?/g;
const ENT = { '&nbsp;': '\u00a0', '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"' };
const decode = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&(?:nbsp|amp|lt|gt|quot);/g, m => ENT[m]);
const encode = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// "1,250.5" → "1 250,5". Addresses such as B-05.12 are not decimals and stay as they are.
const viNum = (n, before) => (/[A-Za-z][-\u2010\u2011]$/.test(before) || /^0\d/.test(n) ? n : n.replace(/,/g, '\u00a0').replace('.', ','));
export const labelKey = raw => decode(raw).replace(/\s+/g, ' ').trim().replace(NUM, '#');

export function labelText(raw, dict) {
  const s = decode(raw), body = s.replace(/\s+/g, ' ').trim();
  if (!body) return raw;
  const nums = [];
  const key = body.replace(NUM, (n, i) => { nums.push(viNum(n, body.slice(0, i))); return '#'; });
  let i = 0;
  const out = (dict[key] ?? key).replace(/#/g, () => nums[i++] ?? '#');
  return encode(s.match(/^\s*/)[0] + out + s.match(/\s*$/)[0]);
}

// A much longer Vietnamese label gets slightly smaller letters, so that it still fits its box.
function shrink(tag, was, now) {
  const r = decode(now).trim().length / Math.max(4, decode(was).trim().length);
  if (r <= 1.2) return tag;
  return tag.replace(/(font-size=")([\d.]+)"/, (_, a, n) => `${a}${Math.max(Math.min(+n, 10), +(n * Math.max(0.76, 1.15 / r)).toFixed(1))}"`);
}

const labelDrawing = (html, dict) => html
  .replace(/(<text\b[^>]*>|<[a-z][^>]*>|<\/[a-z]+>|^)([^<>]+)(?=<|$)/gi, (m, tag, raw) => {
    if (/^<(title|desc|style)\b/i.test(tag)) return m;
    const now = labelText(raw, dict);
    return (/^<text\b/i.test(tag) ? shrink(tag, raw, now) : tag) + now;
  })
  // The long English description stays for screen readers, marked as English, but no longer pops up as a tooltip.
  .replace(/aria-label="[^"]*"([^>]*)><title>([\s\S]*?)<\/title>/g, 'aria-label="Hình vẽ"$1><desc lang="en">$2</desc>');

// Put the labels into one topic object: art() results, and drawings written inside texts.
export function labelTopic(o, dict) {
  for (const k of Object.keys(o)) {
    const v = o[k];
    if (typeof v === 'function') { if (k === 'art' && !v.length) o[k] = () => labelDrawing(v(), dict); }
    else if (typeof v === 'string') { if (v.includes('<svg')) o[k] = v.replace(/<svg[\s\S]*?<\/svg>|<details class="data-table">[\s\S]*?<\/details>/g, s => labelDrawing(s, dict)); }
    else if (v && typeof v === 'object') labelTopic(v, dict);
  }
}
