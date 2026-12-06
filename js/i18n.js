// Language: English (default) or Tiếng Việt (Vietnamese).
//  - The choice is kept in localStorage ('mmt-lang'); ?lang=vi or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Vietnamese version of a UI string in BM mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/vi/catalog.json (English → Vietnamese), applied once at startup.
//  - Topic content: js/i18n/vi/<level>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Vietnamese]; a stale or missing entry leaves the English in place.
import { walk, hash } from './walk.js';

const KEY = 'mmt-lang';
const browser = typeof window !== 'undefined' && typeof document !== 'undefined';
function detect() {
  if (!browser) return 'en';
  let lang = null;
  try {
    const u = new URL(location.href), q = u.searchParams.get('lang');
    if (q === 'vi' || q === 'en') {
      lang = q;
      try { localStorage.setItem(KEY, q); } catch { /* private mode */ }
      u.searchParams.delete('lang');
      history.replaceState(null, '', u.pathname + u.search + u.hash);
    }
  } catch { /* old browser */ }
  if (!lang) { try { lang = localStorage.getItem(KEY); } catch { /* private mode */ } }
  return lang === 'vi' ? 'vi' : 'en';
}
export const LANG = detect();
export const isVi = LANG === 'vi';
if (browser) document.documentElement.lang = isVi ? 'vi' : 'en';

export function setLang(lang) {
  try { localStorage.setItem(KEY, lang); } catch { /* private mode: the reload falls back to ?lang= */ }
  const u = new URL(location.href);
  u.searchParams.set('lang', lang);
  location.replace(u.pathname + u.search + u.hash);
}

const fill = (s, a) => (a.length ? s.replace(/\{(\d+)\}/g, (m, i) => (a[i] !== undefined ? a[i] : m)) : s);
export function t(s, ...a) { return fill(isVi && VI[s] !== undefined ? VI[s] : s, a); }

// SVG drawings from art.js carry English labels; swap the ones the shell shows.
const ART = ['Nghé the buffalo calf', 'Pupils and Nghé the buffalo calf in a Vietnamese neighbourhood'];
export function artLabel(html) {
  if (!isVi) return html;
  for (const s of ART) html = html.split(`aria-label="${s}"`).join(`aria-label="${VI[s]}"`).split(`<title>${s}</title>`).join(`<title>${VI[s]}</title>`);
  return html;
}

// ---------- catalog (level pages, topic lists) ----------
export async function translateCatalogs(levels) {
  if (!isVi) return;
  let d;
  try { const r = await fetch('i18n/vi/catalog.json'); if (!r.ok) return; d = await r.json(); } catch { return; }
  const tr = (o, k) => { if (typeof o[k] === 'string' && typeof d[o[k]] === 'string' && d[o[k]].trim()) o[k] = d[o[k]]; };
  for (const L of levels) {
    for (const p of L.parts) { tr(p, 'title'); tr(p, 'blurb'); tr(p, 'tag'); }
    for (const u of L.units) {
      tr(u, 'title'); tr(u, 'kicker'); tr(u, 'chapter');
      for (const x of u.topics) tr(x, 'title');
    }
  }
}

// ---------- topic content ----------
const files = {};
const done = new Set();
const loadLevel = level => (files[level] ||= fetch(`js/i18n/vi/${level}.json`)
  .then(r => (r.ok ? r.json() : {})).catch(() => ({})));
export const isTranslated = id => !isVi || done.has(id);
function setAt(obj, path, val) {
  const ks = path.split('.');
  let o = obj;
  for (let i = 0; i < ks.length - 1; i++) { o = o[ks[i]]; if (o == null) return; }
  if (typeof o[ks[ks.length - 1]] === 'string') o[ks[ks.length - 1]] = val;
}
// Swap the Vietnamese into one topic object (once). Resolves quietly to English if the file is missing.
export async function translateTopic(id, topic, level) {
  if (!isVi || !topic || done.has(id)) return;
  let map = {};
  try { map = (await loadLevel(level)) || {}; } catch { map = {}; }
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  done.add(id);
}

// ---------- the Vietnamese dictionary for the site shell ----------
export const VI = {
  // top bar, footer, levels
  'Skip to content': 'Langkau ke kandungan',
  'MY Maths Thinkers home': 'Laman utama MY Maths Thinkers',
  'Home': 'Laman Utama',
  'My Stars': 'Bintang Saya',
  'For Adults': 'Untuk Dewasa',
  'Language': 'Bahasa',
  'Year 1 to 6': 'Tahun 1 hingga 6',
  'Year 1': 'Tahun 1', 'Year 2': 'Tahun 2', 'Year 3': 'Tahun 3', 'Year 4': 'Tahun 4', 'Year 5': 'Tahun 5', 'Year 6': 'Tahun 6',
  'Year 1 to Year 6': 'Tahun 1 hingga Tahun 6',
  'Free maths-thinking practice for Malaysian pupils from Year 1 to Year 6, built on KSSR. Questions and stories are set in Malaysia. Scene illustrations are AI-generated; Rimau and all maths diagrams are hand-drawn SVG.':
    'Latihan pemikiran matematik percuma untuk murid Malaysia dari Tahun 1 hingga Tahun 6, berasaskan KSSR. Soalan dan cerita berlatarkan Malaysia. Ilustrasi pemandangan dijana oleh AI; Rimau dan semua rajah matematik dilukis dengan SVG.',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.':
    'Diadaptasi daripada {0} oleh ComputingSG · Kemajuan disimpan pada peranti ini sahaja.',
  'Choose a year': 'Pilih tahun',
  'All years': 'Semua tahun',
  'Loading…': 'Sedang dimuatkan…',
  // lists
  'Coming soon': 'Akan datang',
  '{0} of 3 stars': '{0} daripada 3 bintang',
  'Unit {0}': 'Unit {0}',
  'Part {0}': 'Bahagian {0}',
  'Topic {0}': 'Topik {0}',
  'Topic {0}: {1}': 'Topik {0}: {1}',
  'Maths in Life': 'Matematik dalam Kehidupan',
  'Maths Story': 'Kisah Matematik',
  'Method': 'Kaedah',
  'Investigation': 'Penyiasatan',
  'Challenge': 'Cabaran',
  // all-levels index
  'MY Maths Thinkers · Year 1 to Year 6': 'MY Maths Thinkers · Tahun 1 hingga Tahun 6',
  'Choose where to ': 'Pilih tempat untuk ',
  'start.': 'bermula.',
  'Maths-thinking practice from <b>Year 1</b> to <b>Year 6</b>, set around Malaysia and built on KSSR. Pick any year, then jump straight to any topic: you do not have to begin at Topic 1.':
    'Latihan pemikiran matematik dari <b>Tahun 1</b> hingga <b>Tahun 6</b>, berlatarkan kehidupan di Malaysia dan berasaskan KSSR. Pilih mana-mana tahun, kemudian terus ke mana-mana topik: kamu tidak perlu bermula dari Topik 1.',
  'Year': 'Tahun',
  'Topic': 'Topik',
  'Start here →': 'Mula di sini →',
  'For parents & teachers': 'Untuk ibu bapa & guru',
  '{0} pages': '{0} halaman',
  'Open': 'Buka',
  // level homes
  'Start with Topic {0} →': 'Mula dengan Topik {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'Semak jawapan kamu serta-merta, dapatkan petunjuk dan lihat penyelesaian langkah demi langkah.',
  'Rimau the tiger cub': 'Rimau si anak harimau',
  'Pupils and Rimau the tiger cub in a Malaysian neighbourhood': 'Murid-murid dan Rimau si anak harimau di sebuah kawasan perumahan di Malaysia',
  "Hello, I'm ": 'Hai, saya ',
  'Rimau!': 'Rimau!',
  "Let's think with ": 'Jom berfikir bersama ',
  'Puzzle time with ': 'Masa teka-teki bersama ',
  'Think like a ': 'Berfikir seperti ',
  'maths detective!': 'detektif matematik!',
  'Level up your ': 'Tingkatkan ',
  'maths thinking!': 'pemikiran matematik kamu!',
  'Ready for the ': 'Sedia untuk ',
  'big leagues?': 'cabaran besar?',
  'Year 1 is here! Rimau the tiger cub brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Malaysia.':
    'Tahun 1 sudah tiba! Rimau si anak harimau membawa puluh dan sa, neraca dan perlumbaan, bentuk dan pola, teka-teki membilang dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Year 2 is here! Rimau the tiger cub brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Malaysia.':
    'Tahun 2 sudah tiba! Rimau si anak harimau membawa nombor ganjil dan genap, segi empat ajaib, teka-teki kubus, masalah menanam pokok, model bar dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Year 3 is here! Rimau the tiger cub brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Malaysia.':
    'Tahun 3 sudah tiba! Rimau si anak harimau membawa cara bijak untuk menambah dan mendarab, bentuk nombor ajaib, perlumbaan kejar-mengejar, helah membilang dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Join Rimau the tiger cub and friends for Year 4 puzzles set around Malaysia: the mamak stall, the LRT, the pasar malam and more.':
    'Sertai Rimau si anak harimau dan kawan-kawan untuk teka-teki Tahun 4 di sekitar Malaysia: kedai mamak, LRT, pasar malam dan banyak lagi.',
  'Year 5 is here! Rimau the tiger cub is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Malaysia.':
    'Tahun 5 sudah tiba! Rimau si anak harimau kembali dengan teka-teki baharu tentang faktor, luas, perjalanan, cara membilang yang bijak dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Year 6 is here! Rimau the tiger cub brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Malaysia.':
    'Tahun 6 sudah tiba! Rimau si anak harimau membawa nombor di bawah sifar, jalan pintas bulatan yang bijak, susunan, jarum jam, masalah kerja berpasukan dan banyak lagi, semuanya berlatarkan kehidupan di Malaysia.',
  'Four pupils in school uniform playing hopscotch on a grid of coloured shapes in a park beside blocks of flats':
    'Empat orang murid berpakaian seragam sekolah bermain ting-ting di atas petak bentuk berwarna di taman berhampiran blok rumah pangsa',
  'Wei Ming, Aisyah, Arjun and Dayang solving maths puzzles together at a picnic table under a tree near blocks of flats':
    'Wei Ming, Aisyah, Arjun dan Dayang menyelesaikan teka-teki matematik bersama-sama di meja kayu di bawah pokok berhampiran blok rumah pangsa',
  'Four pupils in school uniform solving number puzzles at a round stone table on the ground floor of a block of flats':
    'Empat orang murid berpakaian seragam sekolah menyelesaikan teka-teki nombor di meja batu bulat di tingkat bawah sebuah blok rumah pangsa',
  'Four pupils in school uniform solving shape puzzles at a round table in a sunny rooftop garden among blocks of flats':
    'Empat orang murid berpakaian seragam sekolah menyelesaikan teka-teki bentuk di meja bulat di taman atas bumbung yang cerah, dikelilingi blok rumah pangsa',
  // topic page
  "That page isn't ready yet": 'Halaman itu belum siap',
  'Back to all years': 'Kembali ke semua tahun',
  "Let's Explore": 'Jom Teroka',
  'Remember': 'Ingat',
  'Practise': 'Latihan',
  'Next step ▶': 'Langkah seterusnya ▶',
  'Show all': 'Tunjuk semua',
  'Step {0} of {1}': 'Langkah {0} daripada {1}',
  'All done ✓': 'Selesai ✓',
  'Notes for parents & teachers': 'Nota untuk ibu bapa & guru',
  'Back to all topics': 'Kembali ke semua topik',
  '{0} of {1} questions done': '{0} daripada {1} soalan selesai',
  'Get it right on your first try to earn the most stars. ★★★ = 90% or more.':
    'Jawab dengan betul pada cubaan pertama untuk mendapat paling banyak bintang. ★★★ = 90% atau lebih.',
  'Start again': 'Mula semula',
  'Clear your answers for this topic?': 'Padam jawapan kamu untuk topik ini?',
  // progress page
  'My Stars · MY Maths Thinkers': 'Bintang Saya · MY Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'Kamu sudah mengumpul {0} bintang setakat ini. Teruskan usaha!',
  'You have collected {0} stars so far. Keep going!': 'Kamu sudah mengumpul {0} bintang setakat ini. Teruskan usaha!',
  'Done': 'Selesai',
  'Stars': 'Bintang',
  'Clear all my progress': 'Padam semua kemajuan saya',
  'Clear ALL progress on this device?': 'Padam SEMUA kemajuan pada peranti ini?',
  // about page title
  'For Parents & Teachers · MY Maths Thinkers': 'Untuk Ibu Bapa & Guru · MY Maths Thinkers',
  // engine.js: questions
  'Difficulty {0} of 3': 'Tahap kesukaran {0} daripada 3',
  'answer {0}': 'jawapan {0}',
  '<b>Choose all</b> that are correct.': '<b>Pilih semua</b> jawapan yang betul.',
  'is less than': 'kurang daripada',
  'is equal to': 'sama dengan',
  'is greater than': 'lebih daripada',
  'Write your working or proof here': 'Tulis jalan kerja atau bukti kamu di sini',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'Tulis hujah kamu di sini dahulu. Kemudian buka jawapan contoh dan tandakan perkara yang sudah kamu tulis.',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'Jika ada lebih daripada satu jawapan, taip semuanya, contohnya <code>3 or -5</code>.',
  'Type a pair like <code>(2, -1)</code>.': 'Taip pasangan seperti <code>(2, -1)</code>.',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'Taip ketaksamaan seperti <code>m &lt; 2</code> atau <code>-1 &lt;= x &lt; 3</code> (guna &lt;= untuk ≤).',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'Taip ungkapan seperti <code>3x - 4</code> atau <code>a^2 + 2ab</code>.',
  'Reveal model answer': 'Tunjukkan jawapan contoh',
  'Check my answer': 'Semak jawapan saya',
  'Show me how': 'Tunjukkan caranya',
  '↻ Try it again': '↻ Cuba sekali lagi',
  'Finish first!': 'Lengkapkan dahulu!',
  'Pick an answer, then press <b>Check</b>.': 'Pilih satu jawapan, kemudian tekan <b>Semak</b>.',
  'Fill in every answer first.': 'Isi semua jawapan dahulu.',
  'Nearly there!': 'Hampir berjaya!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'Nilai pecahan kamu betul, tetapi pecahan itu belum dalam <b>bentuk termudah</b>. Bahagikan pengangka dan penyebut dengan faktor sepunya, kemudian semak sekali lagi.',
  '<b>Hint:</b> {0}': '<b>Petunjuk:</b> {0}',
  'Read the question again carefully.': 'Baca soalan sekali lagi dengan teliti.',
  'Model answer': 'Jawapan contoh',
  '<b>Check your own answer:</b>': '<b>Semak jawapan kamu sendiri:</b>',
  'Hide solution': 'Sembunyikan penyelesaian',
  'Show solution': 'Tunjukkan penyelesaian',
  "Let's look at it together": 'Jom lihat bersama-sama',
  "Here's how to do it": 'Begini caranya',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'Baca langkah-langkahnya, kemudian tekan <b>Cuba sekali lagi</b> untuk mencuba semula.',
  'Worked solution': 'Penyelesaian',
  'Self-check': 'Semak sendiri',
  'Not tried': 'Belum dicuba',
  '✓ Self-checked': '✓ Sudah disemak sendiri',
  '✓ First try!': '✓ Cubaan pertama!',
  '✓ Solved': '✓ Selesai',
  'Solution seen': 'Penyelesaian dilihat',
  // engine.js: thinking-skill labels
  'Spot the error': 'Cari kesilapan',
  'Explain your thinking': 'Terangkan pemikiran kamu',
  'Compare methods': 'Bandingkan kaedah',
  'Read the data': 'Baca data',
  'Work it out together': 'Selesaikan bersama-sama',
  'Around the world': 'Di seluruh dunia',
  'Invent your own': 'Cipta soalan sendiri',
  'Does it make sense?': 'Adakah ia munasabah?',
  // explorer.js
  'Explore': 'Teroka',
  'Play with it': 'Cuba main-main',
  'Both {0}': 'Kedua-duanya {0}',
  'School': 'Sekolah',
  'Graph': 'Graf',
  'Track': 'Laluan',
  'Progress bar': 'Bar kemajuan',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isVi
  ? ['Syabas!', 'Tepat sekali!', 'Pemikiran yang hebat!', 'Pandai! Betul!', 'Bagus sekali!', 'Betul, kerja yang hebat!', 'Mantap! Jawapan kamu betul!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Shiok! You got it!', 'Brilliant!', 'Correct, great work!', 'Steady lah! Correct!'];
export const TRY = isVi
  ? ['Belum tepat lagi…', 'Hampir! Cuba sekali lagi.', 'Hmm, semak semula.', 'Cubaan yang baik! Lihat petunjuk.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
