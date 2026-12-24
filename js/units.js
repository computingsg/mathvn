import { t } from './i18n.js?v=20261224d';
// Units a pupil may type after (or, for money, before) a number.
// A bare number is always fine. A typed unit must be the one the answer box asks for:
// the unit is read from the text printed next to the box, or from `unit` on the blank.
// English and Vietnamese words are both accepted in both languages ("20 phút", "20 minutes").
export const UNITS = {
  'đồng': ['đồng', 'đ', '₫', 'vnđ', 'vnd', 'dong'], 'nghìn đồng': ['nghìn đồng', 'ngàn đồng', 'thousand đồng', 'thousand dong'], $: ['$', 'us$', 'usd', 'dollar', 'dollars', 'đô la'],
  '%': ['%', 'percent', 'per cent', 'phần trăm'],
  mm: ['mm', 'millimetre', 'millimetres', 'millimeter', 'millimeters', 'mi-li-mét'], cm: ['cm', 'centimetre', 'centimetres', 'centimeter', 'centimeters', 'xăng-ti-mét', 'xen-ti-mét'], dm: ['dm', 'decimetre', 'decimetres', 'đề-xi-mét'],
  m: ['m', 'metre', 'metres', 'meter', 'meters', 'mét'], km: ['km', 'kilometre', 'kilometres', 'kilometer', 'kilometers', 'ki-lô-mét', 'cây số'],
  'mm²': ['mm²'], 'cm²': ['cm²'], 'dm²': ['dm²'], 'm²': ['m²'], 'km²': ['km²'], 'mm³': ['mm³'], 'cm³': ['cm³'], 'dm³': ['dm³'], 'm³': ['m³'], ha: ['ha', 'hectare', 'hectares', 'héc-ta'], 'sào': ['sào'],
  g: ['g', 'gram', 'grams', 'gam'], kg: ['kg', 'kilo', 'kilogram', 'kilograms', 'ki-lô-gam', 'cân', 'ký', 'kí'], 'yến': ['yến'], 'tạ': ['tạ'], tonnes: ['tonne', 'tonnes', 'tấn'],
  ml: ['ml', 'millilitre', 'millilitres', 'milliliter', 'milliliters', 'mi-li-lít'], l: ['l', 'litre', 'litres', 'liter', 'liters', 'lít'],
  s: ['s', 'sec', 'secs', 'second', 'seconds', 'giây'], min: ['min', 'mins', 'minute', 'minutes', 'phút'], h: ['h', 'hr', 'hrs', 'hour', 'hours', 'giờ', 'tiếng'],
  days: ['day', 'days', 'ngày'], weeks: ['week', 'weeks', 'tuần'], months: ['month', 'months', 'tháng'], years: ['year', 'years', 'years old', 'năm', 'tuổi'],
  'km/h': ['km/h', 'kmh', 'kph', 'km/giờ', 'km/g'], 'm/s': ['m/s', 'm/giây'], 'm/min': ['m/min', 'm/phút'], 'cm/s': ['cm/s', 'cm/giây'], 'km/min': ['km/min', 'km/phút'],
  '°': ['°', 'degree', 'degrees', 'độ'], '°c': ['°c', 'độ c'],
};
// English names; showUnit() gives them in the language of the page.
export const SHOW = { 'đồng': 'đồng', 'nghìn đồng': 'thousand đồng', $: 'dollars', l: 'litres', ml: 'mL', '°': 'degrees', '°c': '°C', s: 'seconds', min: 'minutes', h: 'hours', days: 'days', weeks: 'weeks', months: 'months', years: 'years', tonnes: 'tonnes', 'tạ': 'tạ', 'yến': 'yến', 'sào': 'sào', 'km/h': 'km/h', 'm/s': 'm/s', 'm/min': 'm/min', 'cm/s': 'cm/s', 'km/min': 'km/min' };
export const showUnit = u => (SHOW[u] ? t(SHOW[u]) : u);
export const isMoney = u => u === 'đồng' || u === 'nghìn đồng';
export const moneySize = u => (u === 'nghìn đồng' ? 1000 : 1);

const ALIAS = new Map(Object.entries(UNITS).flatMap(([k, names]) => names.map(n => [n, k])));
const LONGEST = [...ALIAS.keys()].sort((a, b) => b.length - a.length);
// Words that begin like a unit but are something else: đồng xu (a coin), độ dài (a length), phần trăm (hundredths), năm bạn (five friends).
const NOT_UNIT = /^(?:đồng (?:xu|hồ)|độ dài|phần trăm|năm (?:bạn|con|cái|chiếc)|cân (?:nặng|bằng)|tiếng (?:anh|việt))(?!\p{L})/u;
const MONEY_BEFORE = /^([-−–]?)\s*(vnđ|vnd|đ|₫|(?:us)?\$)\.?\s*(?=[\d.,])/;
const SCALE = { 'nghìn': 1e3, 'ngàn': 1e3, k: 1e3, thousand: 1e3, 'triệu': 1e6, million: 1e6 };
const LEN = 'xăng-ti-mét|xen-ti-mét|mi-li-mét|đề-xi-mét|ki-lô-mét|mét|(?:centi|milli|deci|kilo)?met(?:re|er)s?|[cdkm]?m';
const tidy = s => s.toLowerCase().normalize('NFC')
  .replace(new RegExp(`(?<!\\p{L})(${LEN})\\s+(vuông|khối)(?!\\p{L})`, 'gu'), (_, w, p) => ALIAS.get(w) + (p === 'vuông' ? '²' : '³'))
  .replace(new RegExp(`(?<!\\p{L})(sq\\.?|square|cu\\.?|cubic)\\s+(${LEN})(?!\\p{L})`, 'gu'), (_, p, w) => ALIAS.get(w) + (p[0] === 's' ? '²' : '³'))
  .replace(/(?<!\p{L})([cdkm]?m)\s*(?:\^\s*|<sup>)?([23])(?:<\/sup>)?(?!\d)/gu, (_, u, p) => u + (p === '2' ? '²' : '³'))
  .replace(/\s*\/\s*(?=\p{L})/gu, '/');

// "30 cm" -> { num: '30', unit: 'cm' }   "8 quả" -> { num: '8', word: 'quả' }
// "30 nghìn đồng", "35k", "1,5 triệu" -> { scale: 1000 or 1000000 }, with unit 'đồng' if đồng was typed
export function splitUnit(raw) {
  let s = tidy(String(raw ?? '').trim()).replace(/(\d)\s*\.$/, '$1'), unit = '';
  const money = s.match(MONEY_BEFORE);
  if (money) { unit = ALIAS.get(money[2]); s = money[1] + s.slice(money[0].length); }
  const m = s.match(/^(.*\d\.?)\s*([^\d\s.,/][^\d]*)$/);
  if (!m) return { num: s, unit, word: '', scale: 0 };
  let word = m[2].replace(/[\s.]+$/, ''), scale = 0;
  const big = word.match(/^(nghìn|ngàn|k|thousand|triệu|million)(?!\p{L})\s*/u);
  if (big) { scale = SCALE[big[1]]; word = word.slice(big[0].length); }
  const known = ALIAS.get(word);
  if (unit && word && known !== unit) return { num: s, unit, word, scale };
  return { num: m[1], unit: known || unit, word: known ? '' : word, typed: word, scale };
}

// The unit at the start of a printed text: the longest name that fits, as a whole word.
function unitAt(text) {
  const s = tidy(text).replace(/^[\s(]+/, '');
  if (NOT_UNIT.test(s)) return '';
  const u = LONGEST.find(n => s.startsWith(n) && !/^[\p{L}\p{M}\d²³/]/u.test(s.slice(n.length)));
  return u ? ALIAS.get(u) : '';
}
const plain = s => s.replace(/<sup>([23])<\/sup>/g, (_, p) => (p === '2' ? '²' : '³')).replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&[a-z]+;/g, ' ');
// What is printed around each answer box: { before, after, unit } by blank number.
// `after` stops at a wide gap or a line break, where the next part begins: in "{0} &nbsp; <b>m</b> = {1}", m is not a unit.
export function boxContext(q) {
  const tpl = String(q.template || ''), out = [];
  const toks = [...tpl.matchAll(/\{(?:[fm]:)?([\d,]+)\}/g)];
  toks.forEach((tok, k) => {
    const prevEnd = k ? toks[k - 1].index + toks[k - 1][0].length : 0;
    const before = plain(tpl.slice(prevEnd, tok.index));
    const after = plain(tpl.slice(tok.index + tok[0].length, toks[k + 1]?.index ?? tpl.length).replace(/^&nbsp;(?!\s|&nbsp;)/, ' ').split(/&nbsp;|<(?!\/?sup)/)[0]);
    const unit = /^s\b/.test(after) ? '' : unitAt(after); // "five {0}s" is a plural, not seconds
    for (const i of tok[1].split(',')) out[+i] = { before, after, unit: q.blanks?.[i]?.unit ?? unit };
  });
  return out;
}
// Does what was typed after the number agree with the box? '' = yes, 'unit' = another unit, 'word' = not a unit we know.
// With no box to compare with, any known unit passes.
export function unitClash(typed, box) {
  if (!box) return typed.word ? 'word' : '';
  if (typed.unit && box.unit) return typed.unit === box.unit || (isMoney(typed.unit) && isMoney(box.unit)) ? '' : 'unit';
  if (typed.typed) { // the words printed after the box are always fine: "8 quả" for "{0} quả chanh", "3 phần trăm" for hundredths
    const words = s => s.toLowerCase().normalize('NFC').split(/[^\p{L}\p{M}'-]+/u).filter(Boolean).map(w => w.replace(/(?<=[a-z]{2})s$/, ''));
    const near = words(box.after || '').slice(0, 5), mine = words(typed.typed);
    if (typed.word) return mine.length && mine.every(w => near.includes(w)) ? '' : 'word';
    if (mine.length && mine.every((w, i) => w === near[i])) return '';
  }
  return typed.unit ? 'unit' : '';
}
