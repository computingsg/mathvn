// Language: English (default) or Tiếng Việt (Vietnamese).
//  - The choice is kept in localStorage ('vnmt-lang'); ?lang=vi or ?lang=en in the URL sets it once.
//  - t(english, ...args) returns the Vietnamese version of a UI string in Vietnamese mode ({0}, {1} are filled from args).
//  - Catalog titles and blurbs: i18n/vi/catalog.json (English → Vietnamese), applied once at startup.
//  - Topic content: js/i18n/vi/<level>.json (built by tools/i18n/build.mjs), applied to a topic just before it is shown.
//    Each entry is "<topicId>|<path>": [hash of the English, Vietnamese]; a stale or missing entry leaves the English in place.
import { labelTopic } from './labels.js?v=20261224d';
import { walk, hash } from './walk.js';

const KEY = 'vnmt-lang';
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
const ART = ['Nghé the buffalo calf', 'Nghé and friends', 'Pupils and Nghé the buffalo calf in a Vietnamese neighbourhood'];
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
const loadLabels = () => (files.labels ||= fetch('js/i18n/vi/labels.json')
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
  const labels = await loadLabels();
  if (done.has(id)) return;
  for (const [p, s] of walk(topic, '', [])) {
    const e = map[id + '|' + p];
    if (Array.isArray(e) && e[0] === hash(s) && typeof e[1] === 'string' && e[1].trim()) setAt(topic, p, e[1]);
  }
  labelTopic(topic, labels);
  done.add(id);
}

// ---------- the Vietnamese dictionary for the site shell ----------
export const VI = {
  // top bar, footer, levels
  'Skip to content': 'Chuyển đến nội dung',
  'VN Maths Thinkers home': 'Trang chủ VN Maths Thinkers',
  'Home': 'Trang chủ',
  'My Stars': 'Sao của em',
  'Think it through': 'Cùng nghĩ',
  'with Nghé!': 'với Nghé!',
  'A folk print of a village: children fly a kite beside a lotus pond with carp, and a hen and chicks peck by the village gate.': 'Tranh dân gian vẽ một ngôi làng: các bạn nhỏ thả diều bên ao sen có cá chép, gà mẹ và đàn con kiếm ăn bên cổng làng.',
  'Maths puzzles for <b>Grade 1</b> to <b>Grade 6</b>, set around Vietnam and built on the 2018 programme. Start anywhere: pick a grade, then any topic.': 'Những bài toán vui cho học sinh từ <b>lớp 1</b> đến <b>lớp 6</b>, gắn với cuộc sống ở Việt Nam và bám sát chương trình 2018. Bắt đầu ở đâu cũng được: chọn lớp, rồi chọn chủ đề.',
  'Choose your grade': 'Chọn lớp của em',
  'Maths in Vietnamese life': 'Toán trong đời sống Việt Nam',
  'Old games, festival cooking, market stalls and mountain fields, each with a puzzle inside.': 'Trò chơi dân gian, nồi bánh ngày Tết, sạp chợ và ruộng bậc thang, nơi nào cũng có một bài toán.',
  'Games and riddles': 'Trò chơi và câu đố',
  'Tết and full-moon nights': 'Ngày Tết và đêm trăng rằm',
  'Markets, mountains and weather': 'Chợ, núi rừng và thời tiết',
  'A mother hen with her chicks': 'Gà mẹ và đàn gà con',
  'A carp leaping beside a lotus': 'Cá chép vượt sóng bên hoa sen',
  'A mother pig with her piglets': 'Lợn mẹ và đàn lợn con',
  'A toad teacher with three pupils': 'Thầy đồ cóc và ba học trò',
  'Two mice playing a trumpet and a drum': 'Hai chú chuột thổi kèn, đánh trống',
  'A rooster crowing at the sunrise': 'Gà trống gáy đón mặt trời mọc',
  'For Adults': 'Dành cho người lớn',
  'Language': 'Ngôn ngữ',
  'Grade 1 to 6': 'Lớp 1 đến 6',
  'Grade 1': 'Lớp 1', 'Grade 2': 'Lớp 2', 'Grade 3': 'Lớp 3', 'Grade 4': 'Lớp 4', 'Grade 5': 'Lớp 5', 'Grade 6': 'Lớp 6',
  'Grade 1 to Grade 6': 'Lớp 1 đến lớp 6',
  'Free maths-thinking practice for pupils in Vietnam from Grade 1 to Grade 6, built on the 2018 general education programme. Questions and stories are set in Vietnam. Scene illustrations are AI-generated; Nghé and all maths diagrams are hand-drawn SVG.':
    'Luyện tư duy toán học miễn phí cho học sinh Việt Nam từ lớp 1 đến lớp 6, theo Chương trình giáo dục phổ thông 2018. Câu hỏi và câu chuyện lấy bối cảnh Việt Nam. Tranh cảnh vật được tạo bằng AI; chú nghé Nghé và mọi hình vẽ toán học được vẽ bằng SVG.',
  'Adapted from {0} by ComputingSG · Progress is saved on this device only.':
    'Chuyển thể từ {0} của ComputingSG · Tiến độ chỉ được lưu trên thiết bị này.',
  'Choose a grade': 'Chọn lớp',
  'All grades': 'Tất cả các lớp',
  'Loading…': 'Đang tải…',
  // lists
  'Coming soon': 'Sắp ra mắt',
  '{0} of 3 stars': '{0} trên 3 sao',
  'Unit {0}': 'Chương {0}',
  'Part {0}': 'Phần {0}',
  'Topic {0}': 'Bài {0}',
  'Topic {0}: {1}': 'Bài {0}: {1}',
  'Maths in Life': 'Toán trong cuộc sống',
  'Maths Story': 'Chuyện toán học',
  'Method': 'Phương pháp',
  'Investigation': 'Tìm tòi',
  'Challenge': 'Thử thách',
  // all-levels index
  'VN Maths Thinkers · Grade 1 to Grade 6': 'VN Maths Thinkers · Lớp 1 đến lớp 6',
  'Choose where to ': 'Chọn nơi để ',
  'start.': 'bắt đầu.',
  'Maths-thinking practice from <b>Grade 1</b> to <b>Grade 6</b>, set around Vietnam and built on the 2018 programme. Pick any grade, then jump straight to any topic: you do not have to begin at Topic 1.':
    'Luyện tư duy toán học từ <b>lớp 1</b> đến <b>lớp 6</b>, gắn với cuộc sống ở Việt Nam và theo chương trình 2018. Em hãy chọn một lớp bất kì, rồi đi thẳng tới bài em thích: không cần bắt đầu từ Bài 1.',
  'Grade': 'Lớp',
  'Topic': 'Bài',
  'Start here →': 'Bắt đầu →',
  'For parents & teachers': 'Dành cho phụ huynh & thầy cô',
  '{0} pages': '{0} trang',
  'Open': 'Mở',
  // level homes
  'Start with Topic {0} →': 'Bắt đầu với Bài {0} →',
  'Check your answers straight away, get hints, and see worked solutions.':
    'Kiểm tra đáp án ngay, nhận gợi ý và xem lời giải từng bước.',
  'Nghé the buffalo calf': 'Chú nghé Nghé',
  'Nghé and friends': 'Nghé và các bạn',
  'Pupils and Nghé the buffalo calf in a Vietnamese neighbourhood': 'Các bạn học sinh và chú nghé Nghé ở một khu phố Việt Nam',
  "Hello, I'm ": 'Xin chào, tớ là ',
  'Nghé!': 'Nghé!',
  "Let's think with ": 'Cùng suy nghĩ với ',
  'Puzzle time with ': 'Giải đố cùng ',
  'Think like a ': 'Suy nghĩ như một ',
  'maths detective!': 'thám tử toán học!',
  'Level up your ': 'Nâng tầm ',
  'maths thinking!': 'tư duy toán học!',
  'Ready for the ': 'Sẵn sàng cho ',
  'big leagues?': 'thử thách lớn?',
  'Grade 1 is here! Nghé the buffalo calf brings tens and ones, balances and races, shapes and patterns, counting puzzles and more, all set around Vietnam.':
    'Lớp 1 đây rồi! Chú nghé Nghé mang đến chục và đơn vị, cân thăng bằng và cuộc đua, hình và quy luật, câu đố đếm hình và nhiều điều thú vị nữa, tất cả đều ở Việt Nam.',
  'Grade 2 is here! Nghé the buffalo calf brings odd and even numbers, magic squares, cube puzzles, tree-planting problems, bar models and more, all set around Vietnam.':
    'Lớp 2 đây rồi! Chú nghé Nghé mang đến số chẵn và số lẻ, hình vuông kì diệu, câu đố khối lập phương, bài toán trồng cây, sơ đồ đoạn thẳng và nhiều điều thú vị nữa, tất cả đều ở Việt Nam.',
  'Grade 3 is here! Nghé the buffalo calf brings clever ways to add and multiply, magic number shapes, catch-up races, counting tricks and more, all set around Vietnam.':
    'Lớp 3 đây rồi! Chú nghé Nghé mang đến những cách cộng và nhân thông minh, hình số kì diệu, cuộc đua đuổi kịp, mẹo đếm và nhiều điều thú vị nữa, tất cả đều ở Việt Nam.',
  'Join Nghé the buffalo calf and friends for Grade 4 puzzles set around Vietnam: the street-food stall, the metro, the floating market and more.':
    'Cùng chú nghé Nghé và các bạn giải những câu đố lớp 4 khắp Việt Nam: quán ăn vỉa hè, tàu điện ngầm, chợ nổi và nhiều nơi khác.',
  'Grade 5 is here! Nghé the buffalo calf is back with new puzzles about factors, areas, journeys, clever counting and more, all set around Vietnam.':
    'Lớp 5 đây rồi! Chú nghé Nghé trở lại với những câu đố mới về ước số, diện tích, chuyển động, cách đếm thông minh và nhiều điều thú vị nữa, tất cả đều ở Việt Nam.',
  'Grade 6 is here! Nghé the buffalo calf brings numbers below zero, clever circle shortcuts, arrangements, clock hands, teamwork problems and more, all set around Vietnam.':
    'Lớp 6 đây rồi! Chú nghé Nghé mang đến số nhỏ hơn 0, mẹo tính nhanh với hình tròn, bài toán sắp xếp, kim đồng hồ, bài toán làm chung công việc và nhiều điều thú vị nữa, tất cả đều ở Việt Nam.',
  'Minh, Mai, Y Đăm and Mỷ build with wooden blocks on a mat beside Hoàn Kiếm Lake, with the Turtle Tower behind.':
    'Minh, Mai, Y Đăm và Mỷ xếp hình bằng những khối gỗ trên tấm chiếu bên hồ Hoàn Kiếm, phía sau là Tháp Rùa.',
  'Minh, Mai, Y Đăm and Mỷ spot the colour pattern in the rows of lanterns along a street in Hội An.':
    'Minh, Mai, Y Đăm và Mỷ tìm quy luật màu sắc của những dãy đèn lồng trên một con phố ở Hội An.',
  'Minh, Mai, Y Đăm and Mỷ sort fruit into baskets on a little boat at the Cái Răng floating market in Cần Thơ.':
    'Minh, Mai, Y Đăm và Mỷ xếp trái cây vào rổ trên một chiếc xuồng nhỏ ở chợ nổi Cái Răng, Cần Thơ.',
  'By the Hàn River in Đà Nẵng, with the Dragon Bridge behind, Minh, Mai, Y Đăm and Mỷ measure their shadows with a tape measure.':
    'Bên sông Hàn ở Đà Nẵng, phía sau là cầu Rồng, Minh, Mai, Y Đăm và Mỷ đo bóng của mình bằng thước dây.',
  'Minh, Mai, Y Đăm and Mỷ look out over the terraced rice fields of Hoàng Su Phì in Hà Giang, estimating with a clipboard.':
    'Minh, Mai, Y Đăm và Mỷ ngắm những thửa ruộng bậc thang ở Hoàng Su Phì, Hà Giang, cầm bảng kẹp giấy để ước lượng.',
  'In a riverside park in Ho Chi Minh City, Minh, Mai, Y Đăm and Mỷ look towards Landmark 81 and sketch in a notebook to estimate its height.':
    'Trong công viên ven sông ở TP. Hồ Chí Minh, Minh, Mai, Y Đăm và Mỷ nhìn về phía tòa Landmark 81 và vẽ phác vào sổ để ước lượng chiều cao của nó.',
  // topic page
  "That page isn't ready yet": 'Trang này chưa sẵn sàng',
  'Back to all grades': 'Quay lại tất cả các lớp',
  "Let's Explore": 'Cùng khám phá',
  'Remember': 'Ghi nhớ',
  'Example': 'Ví dụ',
  'On this page': 'Trong trang này',
  'Practise': 'Luyện tập',
  'Next step ▶': 'Bước tiếp theo ▶',
  'Show all': 'Hiện tất cả',
  'Step {0} of {1}': 'Bước {0} / {1}',
  'All done ✓': 'Xong rồi ✓',
  'Notes for parents & teachers': 'Ghi chú cho phụ huynh & thầy cô',
  'Back to all topics': 'Quay lại tất cả các bài',
  'Start again': 'Làm lại từ đầu',
  'Clear your answers for this topic?': 'Xóa các câu trả lời của em ở bài này?',
  // progress page
  'My Stars · VN Maths Thinkers': 'Sao của em · VN Maths Thinkers',
  'You have collected {0} star so far. Keep going!': 'Em đã thu được {0} sao. Cố lên nhé!',
  'You have collected {0} stars so far. Keep going!': 'Em đã thu được {0} sao. Cố lên nhé!',
  'Stars': 'Sao',
  'Clear all my progress': 'Xóa toàn bộ tiến độ của em',
  'Clear ALL progress on this device?': 'Xóa TOÀN BỘ tiến độ trên thiết bị này?',
  // about page title
  'For Parents & Teachers · VN Maths Thinkers': 'Dành cho phụ huynh & thầy cô · VN Maths Thinkers',
  // engine.js: questions
  '<b>Choose all</b> that are correct.': '<b>Chọn tất cả</b> các đáp án đúng.',
  'is less than': 'bé hơn',
  'is equal to': 'bằng',
  'is greater than': 'lớn hơn',
  'Write your working or proof here': 'Viết cách làm hoặc lập luận của em ở đây',
  'Write your argument here first. Then reveal the model answer and tick off what you covered.':
    'Em hãy viết lập luận của mình ở đây trước. Sau đó mở đáp án mẫu và đánh dấu những ý em đã có.',
  'For more than one answer, type them all, e.g. <code>3 or -5</code>.': 'Nếu có nhiều đáp án, em hãy gõ tất cả, ví dụ <code>3 và -5</code>.',
  'Type a pair like <code>(2, -1)</code>.': 'Gõ một cặp số như <code>(2, -1)</code>.',
  'Type an inequality like <code>m &lt; 2</code> or <code>-1 &lt;= x &lt; 3</code> (use &lt;= for ≤).':
    'Gõ một bất đẳng thức như <code>m &lt; 2</code> hoặc <code>-1 &lt;= x &lt; 3</code> (dùng &lt;= cho ≤).',
  'Type an expression like <code>3x - 4</code> or <code>a^2 + 2ab</code>.': 'Gõ một biểu thức như <code>3x - 4</code> hoặc <code>a^2 + 2ab</code>.',
  'Reveal model answer': 'Xem đáp án mẫu',
  'Check my answer': 'Kiểm tra đáp án',
  'Show me how': 'Chỉ cho em cách làm',
  '↻ Try it again': '↻ Làm lại',
  'Finish first!': 'Làm xong trước đã!',
  'Pick an answer, then press <b>Check</b>.': 'Chọn một đáp án, rồi bấm <b>Kiểm tra</b>.',
  'Fill in every answer first.': 'Em hãy điền hết các ô trước.',
  'Nearly there!': 'Gần đúng rồi!',
  'Your fraction has the right value, but it is not in its <b>simplest form</b>. Divide the numerator and the denominator by a common factor, then check again.':
    'Phân số của em có giá trị đúng, nhưng chưa <b>tối giản</b>. Em hãy chia cả tử số và mẫu số cho một ước chung, rồi kiểm tra lại.',
  '<b>Hint:</b> {0}': '<b>Gợi ý:</b> {0}',
  'Read the question again carefully.': 'Em hãy đọc kĩ lại đề bài.',
  'Model answer': 'Đáp án mẫu',
  '<b>Check your own answer:</b>': '<b>Tự kiểm tra bài của em:</b>',
  'Hide solution': 'Ẩn lời giải',
  'Show solution': 'Xem lời giải',
  "Let's look at it together": 'Cùng xem nhé',
  "Here's how to do it": 'Cách làm như sau',
  'Read the steps, then press <b>Try it again</b> to have another go.': 'Em đọc các bước, rồi bấm <b>Làm lại</b> để thử thêm lần nữa.',
  'Worked solution': 'Lời giải',
  'Self-check': 'Tự kiểm tra',
  'Not tried': 'Chưa làm',
  '✓ Self-checked': '✓ Đã tự kiểm tra',
  '✓ First try!': '✓ Đúng ngay lần đầu!',
  // solving, stars and difficulty
  '{0} of {1} questions solved': 'Đã giải đúng {0} / {1} câu',
  'Solve questions to earn stars. Your own first tries count most, and opening a solution earns none. ★★★ = 90% or more.':
    'Giải đúng để nhận sao. Câu em tự làm đúng ngay lần đầu được tính nhiều nhất, còn mở lời giải thì không được sao. ★★★ = từ 90% trở lên.',
  'Solved': 'Giải đúng',
  '{0} on your own': '{0} câu tự làm',
  '{0} with help': '{0} câu có trợ giúp',
  '{0} solution opened': '{0} câu đã mở lời giải',
  '{0} solutions opened': '{0} câu đã mở lời giải',
  '{0} left': 'còn {0} câu',
  'This is the work saved in this browser. If several children share this device, their work is mixed together here, so please do not use the stars as a report of what one child can do.':
    'Đây là bài làm được lưu trong trình duyệt này. Nếu nhiều bạn dùng chung một thiết bị thì bài làm của các bạn lẫn vào nhau, vì vậy xin đừng dùng số sao để đánh giá khả năng của một bạn.',
  'Question {0}': 'Câu {0}',
  'Question {0}, choices': 'Câu {0}, các lựa chọn',
  'answer': 'đáp án',
  'answer {0} of {1}': 'đáp án {0} trên {1}',
  'in {0}': 'tính bằng {0}',
  'whole number': 'phần nguyên',
  'numerator': 'tử số',
  'denominator': 'mẫu số',
  'Warm-up': 'Khởi động',
  'Practice': 'Luyện tập',
  'Check what you typed': 'Em xem lại chỗ vừa gõ nhé',
  'That is the same answer as before': 'Đáp án này giống lần trước',
  'It has not used up your second try. What would you like to do?': 'Em vẫn còn lượt thử thứ hai. Em muốn làm gì tiếp?',
  'Try a different answer': 'Thử đáp án khác',
  'See the working': 'Xem cách làm',
  'Have another go': 'Em thử lại nhé',
  '✓ Solved with help': '✓ Giải đúng, có trợ giúp',
  'Solution opened': 'Đã mở lời giải',
  'Not solved yet': 'Chưa giải được',
  // marking.js: what is wrong with an answer ({box}, {typed}, {unit} and {n} are filled in there)
  '{box} is not right yet.': '{box} chưa đúng.',
  '{typed} does not have the right value.': '{typed} chưa đúng giá trị.',
  '{box}: {typed} does not have the right value.': '{box}: {typed} chưa đúng giá trị.',
  '{box} has the right value, but it is not in its <b>simplest form</b>.': '{box} có giá trị đúng, nhưng chưa <b>tối giản</b>.',
  'Your fraction is equal to the answer, but the question asks for it in another form. Read the question again.': 'Phân số của em bằng đáp án, nhưng đề bài yêu cầu viết ở dạng khác. Em đọc lại đề nhé.',
  '{box} is equal to the answer, but the question asks for another form.': '{box} bằng đáp án, nhưng đề bài yêu cầu viết ở dạng khác.',
  'Your expression is equal to the answer, but it still has brackets. Expand and simplify it.': 'Biểu thức của em bằng đáp án, nhưng vẫn còn dấu ngoặc. Em hãy bỏ ngoặc và rút gọn.',
  '{box} is equal to the answer, but it still has brackets.': '{box} bằng đáp án, nhưng vẫn còn dấu ngoặc.',
  'Check the <b>unit</b>. This answer is in <b>{unit}</b>.': 'Em xem lại <b>đơn vị</b>. Đáp án này tính bằng <b>{unit}</b>.',
  'Check the <b>unit</b> of {box}. It is in <b>{unit}</b>.': 'Em xem lại <b>đơn vị</b> của {box}. Đáp án đó tính bằng <b>{unit}</b>.',
  'Check the <b>unit</b>. This answer does not use the one you typed.': 'Em xem lại <b>đơn vị</b>. Đáp án này không dùng đơn vị em vừa gõ.',
  'Check the <b>unit</b> of {box}. It does not use the one you typed.': 'Em xem lại <b>đơn vị</b> của {box}. Đáp án đó không dùng đơn vị em vừa gõ.',
  'The denominator cannot be <b>0</b>: nothing can be shared into zero equal parts.': 'Mẫu số không thể bằng <b>0</b>: không thể chia một vật thành 0 phần bằng nhau.',
  '{box}: the denominator cannot be <b>0</b>, because nothing can be shared into zero equal parts.': '{box}: mẫu số không thể bằng <b>0</b>, vì không thể chia một vật thành 0 phần bằng nhau.',
  'I cannot read that answer. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Tớ chưa đọc được đáp án này. Em chỉ cần gõ số, ví dụ <b>12</b>, <b>0,5</b> hoặc <b>3/4</b>.',
  'I cannot read {box}. Type just the number, like <b>12</b>, <b>0.5</b> or <b>3/4</b>.': 'Tớ chưa đọc được {box}. Em chỉ cần gõ số, ví dụ <b>12</b>, <b>0,5</b> hoặc <b>3/4</b>.',
  'I cannot read that answer. Look at the example under the box.': 'Tớ chưa đọc được đáp án này. Em xem ví dụ dưới ô trả lời nhé.',
  'I cannot read {box}. Look at the example under the boxes.': 'Tớ chưa đọc được {box}. Em xem ví dụ dưới các ô trả lời nhé.',
  '{box} is right.': '{box} đúng rồi.',
  'Answer {n}': 'Đáp án {n}',
  // units.js: names of units
  'đồng': 'đồng', 'thousand đồng': 'nghìn đồng', 'dollars': 'đô la', 'litres': 'lít', 'mL': 'ml', 'degrees': 'độ', '°C': '°C',
  'seconds': 'giây', 'minutes': 'phút', 'hours': 'giờ', 'days': 'ngày', 'weeks': 'tuần', 'months': 'tháng', 'years': 'năm',
  'tonnes': 'tấn', 'tạ': 'tạ', 'yến': 'yến', 'sào': 'sào',
  'km/h': 'km/giờ', 'm/s': 'm/giây', 'm/min': 'm/phút', 'cm/s': 'cm/giây', 'km/min': 'km/phút',
  // engine.js: thinking-skill labels
  'Spot the error': 'Tìm chỗ sai',
  'Explain your thinking': 'Giải thích cách nghĩ',
  'Compare methods': 'So sánh các cách',
  'Read the data': 'Đọc số liệu',
  'Work it out together': 'Cùng nhau giải',
  'Around the world': 'Khắp thế giới',
  'Invent your own': 'Tự đặt đề toán',
  'Does it make sense?': 'Có hợp lí không?',
  // explorer.js
  'Explore': 'Khám phá',
  'Play with it': 'Thử nghịch xem',
  'Both {0}': 'Cả hai {0}',
  'School': 'Trường',
  'Graph': 'Đồ thị',
  'Track': 'Đường chạy',
  'Progress bar': 'Thanh tiến độ',
};
// Praise and gentle "try again" lines (engine.js picks one at random).
export const PRAISE = isVi
  ? ['Giỏi lắm!', 'Chính xác!', 'Suy nghĩ tuyệt vời!', 'Đúng rồi, em giỏi quá!', 'Xuất sắc!', 'Đúng rồi, làm tốt lắm!', 'Tuyệt cú mèo! Đúng rồi!']
  : ['Well done!', 'Spot on!', 'Excellent thinking!', 'Great, you got it!', 'Brilliant!', 'Correct, great work!', 'Super! Correct!'];
export const TRY = isVi
  ? ['Chưa đúng rồi…', 'Gần đúng rồi! Thử lại nhé.', 'Hmm, em kiểm tra lại xem.', 'Cố gắng tốt lắm! Xem gợi ý nhé.']
  : ['Not quite yet…', 'Almost! Have another go.', 'Hmm, check again.', 'Good try! Look at the hint.'];
