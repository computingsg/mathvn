# Localising VN Maths Thinkers (from the Malaysian and Singapore versions)

This repo started as a copy of `computingsg/mathmy` (Malaysia, Year 1 to 6), which was itself adapted from
`computingsg/mathsg` (Singapore, P1 to Sec 1). We are turning it into a **Vietnamese** site for Grade 1 to Grade 6
(Lớp 1 to Lớp 6): English first, with a full **Tiếng Việt** toggle. Read `AUTHORING.md` for how a topic object is built.

The unit files you edit currently hold the **Malaysian** English (Rimau, Aisyah, RM, mamak stall, Hari Raya …).
The Singapore original of every file is at `/home/user/computingsg/mathsg/js/content/…` (same file names), read-only,
if you want to see the original wording.

Levels: Vietnamese primary school is Lớp 1 to 5. Level 6 (`p6`) is labelled Grade 6 / Lớp 6, which in Vietnam is the
first year of lower secondary (THCS). That is fine: say so in its adult notes where it matters.

## 1. The cast (already changed in `js/art.js`, keep the `who:` keys)
| key | name | who they are |
|---|---|---|
| `leo` | **Nghé** | the mascot, a water-buffalo calf (con nghé) with a red Young Pioneer scarf. Replace "Rimau" with "Nghé", "tiger cub" with "buffalo calf". In Vietnamese: "Nghé", "chú nghé". |
| `weiming` | **Minh** | Kinh boy from Hà Nội (was Wei Ming) |
| `aisyah` | **Mai** | Kinh girl from TP. Hồ Chí Minh (was Aisyah). She does not wear a headscarf. |
| `arjun` | **Y Đăm** | Ê Đê boy from Buôn Ma Thuột, Đắk Lắk (was Arjun). "Y Đăm's" in English. |
| `chloe` | **Mỷ** | H'Mông girl from Hà Giang (was Dayang). |
Replace the names everywhere in text (Wei Ming → Minh, Aisyah → Mai, Arjun → Y Đăm, Dayang → Mỷ, Rimau → Nghé).
Fix pronouns if needed (Mai and Mỷ are girls, Minh and Y Đăm are boys).

## 2. Localise the English (edit the unit `.js` files in place)
Change words and settings. Keep every question id, option order and the maths. **Numbers may change only for money**
(§2.1) and then every changed answer, hint, solution step, option, SVG label and verify script must change with it.

### 2.1 Money: Vietnamese đồng (no coins in use, no subunit)
Write amounts as `35,000 đồng` in English (or `35,000đ` in tables and tight SVG labels). Never "VND $". Notes in use:
1,000 · 2,000 · 5,000 · 10,000 · 20,000 · 50,000 · 100,000 · 200,000 · 500,000 đồng (500 đồng exists but is rare).
- **Default rule: × 10,000.** RM1 → 10,000 đồng, 50 sen → 5,000 đồng, 20 sen → 2,000, 10 sen → 1,000, RM2.50 → 25,000,
  RM12 → 120,000, RM5 note → 50,000 note, RM10 → 100,000, RM50 → 500,000. Notes map one to one onto real VN notes, and
  prices come out realistic (a bowl of phở 35,000 to 50,000 đồng, a bánh mì 15,000 to 25,000, a notebook 10,000).
  Scale **every** money amount in the question consistently (prices, totals, change, budgets). Counts, ratios and
  percentages do not scale. Re-check any step that is not linear (e.g. "money × money", digit puzzles on the amount,
  "the price has digits …"): if scaling breaks it, pick another rule below.
- **Small-number rule (Grade 1–2, or when the numbers themselves are the point):** keep the number and say
  "thousand đồng": RM3 → "3 thousand đồng" ("3 nghìn đồng" in Vietnamese). Fine for Grade 1 sums within 100.
- **Decimal money** (e.g. RM2.35 used to practise decimals): đồng has no decimals. Change the context to a measure
  that does (kg of rice, m of ribbon, l of juice, km) and keep the numbers, or apply × 10,000 if the decimal skill
  does not matter.
- Every answer that changes: update `answer`, options, hints, every solution step, `explore` steps, `keys`, SVG text,
  and the verify script (`tools/verify/...`) so it recomputes the new numbers. Large answers are fine (the parser
  accepts `125000`, `125,000`, `125.000`, `125 000` and a trailing `đ` / `đồng`).
- `$` or "dollars"/"cents"/"sen"/"ringgit"/"RM" must not remain.

### 2.2 School, places, life
- **Levels and school:** Year 4 / Tahun 4 → Grade 4 (Lớp 4). Form 1 / Secondary → Grade 6 / lower secondary (THCS).
  Teacher → "Ms Hạnh" / "Mr Long" style in English (cô Hạnh / thầy Long in Vietnamese). School year starts on
  5 September (lễ khai giảng). Recess (giờ ra chơi), the school canteen, Young Pioneers (Đội Thiếu niên), red scarf,
  the Phù Đổng sports festival (Hội khỏe Phù Đổng), class monitor (lớp trưởng). Ministry of Education and Training
  (Bộ GD&ĐT). No national primary exam; Grade 5 finishes primary school.
- **Names:** mix Kinh and ethnic minority names, north to south. Kinh: An, Bảo, Hùng, Hoa, Huy, Khang, Lan, Linh, Nam,
  Ngọc, Phương, Thảo, Tuấn, Vy; adults: Mr Tuấn, Mrs Lan, Grandma Tư, Uncle Ba (bác Ba), Auntie Hằng (cô Hằng).
  Tày: Nông Thị Hà, Hoàng Văn Sùng. H'Mông: Giàng A Páo, Sùng Thị Mỷ, Vàng A Dình. Dao: Triệu Thị Xuân. Thái: Lò Văn
  Pọm, Cầm Thị Ánh. Mường: Bùi Văn Khang. Ê Đê: H'Hen, H'Linh (girls), Y Khoa, Y Tâm (boys). Gia Rai: Siu H'Nhi,
  Rơ Châm Thuận. Ba Na: Đinh A Mi. Chăm: Đàng Năng Thọ, Thông Thị Hoa. Khmer: Thạch Sa Ri, Danh Út, Sơn Thị Mỹ.
  Hoa: Lâm Gia Hào. Always write names with full diacritics, in English too.
- **Places:** Malaysia / Singapore → Vietnam or a city. Use places across the country: Hà Nội (Hoàn Kiếm Lake, the Old
  Quarter, the Temple of Literature), Hạ Long Bay, Sa Pa, Hà Giang, Ninh Bình (Tràng An), Huế, Đà Nẵng (Dragon Bridge),
  Hội An, Nha Trang, Đà Lạt, Buôn Ma Thuột, Pleiku, Quy Nhơn, Cần Thơ (Cái Răng floating market), Phú Quốc,
  TP. Hồ Chí Minh (Bến Thành Market, Saigon Zoo / Thảo Cầm Viên), Vũng Tàu, Côn Đảo.
  Flats / taman / blocks → apartment block (chung cư) / tube house (nhà ống) / alley (hẻm, ngõ) / village (làng,
  bản, buôn), stilt house (nhà sàn). Unit numbers "B-05-12" → "apartment 512, block B" style. LRT / MRT / KTM →
  Hà Nội metro (Cát Linh–Hà Đông line) or Ho Chi Minh City metro (Bến Thành–Suối Tiên line), city bus, the
  North–South (Thống Nhất) train, a ferry, motorbike (xe máy), bicycle. Touch 'n Go → bus card. KLIA → Nội Bài /
  Tân Sơn Nhất airport. Langkawi / Redang → Phú Quốc / Côn Đảo. Petronas Towers → Landmark 81 or Hoàn Kiếm Lake.
  Zoo Negara → Thủ Lệ Zoo (Hà Nội) or Saigon Zoo. Petrosains → a science museum. Kampung → village (làng, bản, buôn).
- **Food:** phở, bánh mì, bún chả, cơm tấm, bún bò Huế, cao lầu, bánh xèo, gỏi cuốn (fresh spring rolls), nem rán /
  chả giò, xôi, chè, bánh bao, bánh chưng / bánh tét (Tết), mooncakes (bánh trung thu), iced tea (trà đá), sugarcane
  juice (nước mía), soy milk, cà phê sữa đá for adults. Fruit: mango, dragon fruit (thanh long), lychee (vải), longan,
  rambutan, pomelo (bưởi), jackfruit, coconut. Shops: the market (chợ), a grocery (tạp hóa), supermarket, night
  market, street-food stall. Mamak stall / kopitiam / hawker centre → street-food stall / food court / phở shop.
- **Festivals and days:** Tết (Lunar New Year: lì xì red envelopes, peach blossom in the north, apricot blossom in the
  south, bánh chưng), Mid-Autumn Festival (Tết Trung Thu: star lanterns, lion dance, mooncakes), Hùng Kings'
  Commemoration (Giỗ Tổ Hùng Vương), National Day (2 September), Vietnamese Teachers' Day (20 November), Children's Day
  (1 June), Hội An lantern nights, Central Highlands gong festival (cồng chiêng), Khmer Ok Om Bok boat races (đua ghe
  ngo), Chăm Katê festival, Bắc Hà market fair. Hari Raya / Deepavali / Gawai / Merdeka → one of these that fits.
- **Values (light touch, never preachy):** respect for teachers and elders (tôn sư trọng đạo), filial piety, solidarity
  (đoàn kết), helping others ("lá lành đùm lá rách"), "uống nước nhớ nguồn" (remember your roots), saving in a piggy
  bank (heo đất), diligence, caring for the environment and planting trees. No political content.
- **Weather:** the south is tropical (rainy and dry seasons); the north has a cool winter (no snow, except very rarely
  on high peaks); central Vietnam has typhoons and floods. No "monsoon haze".
- **Time and dates:** 24-hour times are fine ("14:30"). Dates day/month ("2 September").
- **Units:** km/h stays in English; Vietnamese writes km/giờ. Vietnam uses metric, °C.

### 2.3 Adult notes (`adult`), images, SVG
- **Adult notes:** replace KSSR references with the Vietnamese 2018 programme, e.g. "Within the GDPT 2018 Grade 4
  programme (fractions)", "Enrichment: uses Grade 3 content in a non-routine problem", "Beyond primary: integers are
  taught in Grade 6 (lower secondary)". Use §5. Keep the common-mistakes and tip parts. Bar model → "bar model
  (sơ đồ đoạn thẳng, the line-segment diagram used in Vietnamese textbooks)" the first time per unit.
- **Images:** for every `img`, look at the picture (convert with
  `python3 -c "from PIL import Image as I; I.open('img/p4/x.webp').convert('RGB').save('/tmp/<yourname>/x.jpg')"`
  then Read the jpg). **Delete the whole `img` property** (the SVG `art` fallback then shows) if it shows a girl in a
  headscarf (Mai does not wear one), a lion or tiger mascot, a Malaysian or Singapore landmark, flag, sign or
  building that would look wrong in Vietnam (mosque domes, Petronas, HDB-style signage, Malay/English shop signs),
  or snow. Otherwise keep it and rewrite the `alt` to fit (names, place). A modern apartment block, a school, a park,
  a market or a classroom is fine. Note how many you kept and deleted.
- **SVG text** inside drawings: change only words that are place-specific ("RM" → "đ" with the new number, "HDB").

## 3. Translate to Vietnamese (a JSON file, not the JS)
After your English edits, for each unit file run
`node tools/i18n/extract.mjs js/content/p1/unit1.js > /tmp/<yourname>/p1-unit1.en.json`
and write `i18n/vi/<level>-<unitfile>.json` (e.g. `i18n/vi/p1-unit1.json`; P4 files sit in `js/content/` and are named
`i18n/vi/p4-unit4b.json`) with **the same keys** and the Vietnamese text as values. Translate every key. Then run
`node tools/i18n/build.mjs --check i18n/vi/p1-unit1.json` and fix every MARKUP MISMATCH, UNKNOWN KEY and MISSING line.
Read every NUMBERS DIFFER line: a number may only differ when it is written in words on one side.
Write the JSON with a script or in several chunks if it is large; make sure it is valid UTF-8 JSON.

Rules:
- Standard Vietnamese with **full, correct diacritics** (precomposed Unicode, NFC), in the style of the GDPT 2018
  textbooks (Kết nối tri thức, Cánh diều, Chân trời sáng tạo): warm and simple. The narrator and Nghé address the
  pupil as **"em"** ("Em hãy tính…", "Em có biết…?"); the children talk to each other with "tớ / cậu" or "mình / bạn".
  Adult notes address parents and teachers ("Phụ huynh và thầy cô").
- **Numbers, the Vietnamese way:** decimal comma (`2.5` → `2,5`, `0.75` → `0,75`) and thousands grouped with a
  **non-breaking space** U+00A0 (`125,000` → `125 000`, `1,000,000` → `1 000 000`; four-digit numbers may stay
  `1000` or be `1 000`, be consistent). Write money as `35 000 đồng` or `35 000đ`. Do **not** change numbers inside
  `[[...]]` markup, `{0}` slots, or anything that is an answer option the checker compares (MCQ options are compared
  by index, so they may be written the Vietnamese way). Times: "14 giờ 30 phút" or "14:30". km/h → km/giờ.
- Keep **exactly**: `{0}`, `{f:0,1}`, `{m:0,1,2}`, `[[f:3/4]]`, `[[m:1 3/4]]`, `[[r:0.1(6)]]`, `**bold**` pairs, every HTML
  tag and attribute, names, symbols (+ − × ÷ = < >), unit symbols (cm, m, km, kg, g, l, ml).
- Maths terms (GDPT 2018 textbooks): hàng đơn vị / chục / trăm / nghìn, số chẵn, số lẻ, tổng, hiệu, tích, thương,
  số dư, số hạng, thừa số, số bị chia, số chia, phân số, tử số, mẫu số, hỗn số, phân số tối giản, số thập phân,
  tỉ số, tỉ số phần trăm, ước, bội, số nguyên tố, hợp số, chia hết, chu vi, diện tích, thể tích, góc vuông / nhọn /
  tù / bẹt, độ, hình vuông, hình chữ nhật, hình tam giác, hình tròn, tâm, bán kính, đường kính, hình bình hành,
  hình thoi, hình thang, khối lập phương / hình lập phương, khối hộp chữ nhật, hình trụ, hình nón, hình cầu, mặt,
  cạnh, đỉnh, trung bình cộng, sơ đồ đoạn thẳng (bar model), biểu đồ tranh, biểu đồ cột, biểu đồ hình quạt tròn,
  dãy số, quy luật, làm tròn, ước lượng, tia số, số âm, số nguyên, lũy thừa, số thập phân vô hạn tuần hoàn,
  vận tốc, quãng đường, thời gian, chuyển động ngược chiều / cùng chiều (gặp nhau, đuổi kịp), bài toán trồng cây,
  bài toán tính tuổi, tìm hai số khi biết tổng và hiệu, tổng và tỉ, hiệu và tỉ, giải bài toán bằng cách tính ngược
  từ cuối, phương pháp giả thiết tạm (supposition), thử chọn (guess and check), làm chung một công việc (work
  problems), sơ đồ Ven (Venn), trường hợp xấu nhất (worst case), nguyên lí Dirichlet (pigeonhole), kim giờ, kim phút,
  hình vẽ, quy tắc cộng, quy tắc nhân (counting principles).
- UI words like "Let's Explore" are handled elsewhere. Story and topic titles: short and child-friendly.
- A hint stays a hint (no answer), an option stays short.
- A `kind: 'text'` answer (a word typed in a box) is checked against the JS answer. If its answer is an English word
  (not a symbol or letter), add the Vietnamese word(s) to the JS answer as an array, with and without diacritics,
  e.g. `answer: ['even', 'chẵn', 'chan', 'số chẵn']`, and check that `node tests.mjs` still passes.

## 4. Check, then report
- `node tests.mjs` must print `0 problems` for your files (others may be mid-edit; ignore their files).
- Run your verify scripts (e.g. `python3 tools/verify/p1/all.py | tail -3`, P4: `python3 tools/verify/unit4b.py | tail -3`)
  and make them recompute every money answer you changed. Some verify scripts cover units owned by other helpers
  (`p1/all.py`, `p2/unit1_4.py`, `p2/unit5_10.py`, `p3/unit8_12.py`, `p5/unit9_13.py`): edit only the lines for your
  own units, with small exact replacements, and re-read the file just before each edit.
- `grep -niE "rimau|aisyah|wei ming|arjun|dayang|malaysia|singapore|\bRM ?[0-9]|ringgit|\bsen\b|cents?\b|\\$[0-9]|kssr|tahun|mamak|hari raya|merdeka|kampung|taman|lrt|ktm|leo\b|chloe|tudung" <your files>`
  should only show things you kept on purpose (e.g. the `who: 'aisyah'` keys are fine).
- Write `docs/gdpt/<level>-<unitfile>.md`: one table row per topic:
  `| topic id | English title | GDPT 2018 grade and content (or "Enrichment") | fit: Core / Partly / Enrichment / Beyond primary | note |`
  Note anything taught in a different grade in Vietnam, or not in the programme at all.
- Do not edit `catalog.js`, `app.js`, `engine.js`, `format.js`, `art.js`, `i18n.js`, `css`, other helpers' unit files,
  and do not run git.
- Report: files done, how many money questions you rescaled and with which rule, images kept/deleted, number of keys
  translated, check and test output, and anything you were unsure about.

## 5. Vietnam's 2018 General Education Programme, mathematics (Chương trình GDPT 2018, Thông tư 32/2018) at a glance
Strands: Numbers and operations (Số và phép tính), Geometry and measurement (Hình học và đo lường), Statistics and
probability (Thống kê và xác suất, from Grade 2). Vietnamese primary school is Grades 1–5; Grade 6 is lower secondary.
- **Grade 1:** numbers to 100 (tens and ones), compare and order; add and subtract within 100 without regrouping;
  mental + − within 10; square, circle, triangle, rectangle, cube, cuboid; positions; length in cm; o'clock times,
  days of the week, calendar.
- **Grade 2:** numbers to 1 000, place value, number line, rounding to hundreds; + − within 1 000 (with regrouping);
  meaning of × and ÷, times tables of 2 and 5; points, lines, curves, broken lines, quadrilaterals, cylinders and
  spheres; kg, l, dm, m, km; hours, minutes, days in a month; Vietnamese banknotes; pictographs; "certain / possible /
  impossible".
- **Grade 3:** numbers to 100 000, rounding; times tables 2–9, × and ÷ by one digit, remainders, expressions with
  brackets, finding unknowns; unit fractions (1/2 … 1/9); Roman numerals; midpoint, right angles, circle (centre,
  radius, diameter); perimeter of triangles, quadrilaterals, rectangles, squares; area of rectangles and squares
  (cm²); mm, g, ml, °C; months, years; money; data tables; possible outcomes.
- **Grade 4:** numbers in the millions (lớp triệu), rounding; four operations; average (trung bình cộng); "find two
  numbers from their sum and difference"; fractions (compare, reduce, + − × ÷); acute, obtuse and straight angles,
  measuring in degrees; parallel and perpendicular lines; parallelogram, rhombus; yến, tạ, tấn, dm², m², mm²,
  seconds, centuries; bar charts; repeating an experiment and counting outcomes.
- **Grade 5:** decimals (+ − × ÷), percentages, ratios, map scale, "sum and ratio / difference and ratio" problems,
  proportion; triangle and trapezium area, circumference and area of a circle (π ≈ 3,14); cuboid and cube surface
  area and volume (cm³, dm³, m³), recognising cylinders and spheres; km², ha; speed, distance, time (including two
  objects moving towards or after each other); pie charts; relative frequency.
- **Grade 6 (lower secondary):** natural numbers, divisibility, primes, prime factorisation, HCF and LCM, powers;
  integers (negative numbers); fractions and decimals including percentages and ratio; points, lines, rays, angles;
  equilateral triangle, regular hexagon, rectangle, rhombus, parallelogram, isosceles trapezium; symmetry; data
  and simple probability.
- **Not in the programme by Grade 5, so "Enrichment" or "Beyond primary":** negative numbers and powers (Grade 6),
  recurring decimals (Grade 7), algebraic equations with letters (Grade 7), cylinder and cone volume (Grade 9),
  permutations and combinations (upper secondary), pigeonhole principle, chickens-and-rabbits supposition (classic
  Vietnamese enrichment, "giả thiết tạm"), clock-hand angles, work-rate problems (common in enrichment), defined
  operations. Many classic Vietnamese enrichment books (e.g. "Toán nâng cao", Violympic, Trạng Nguyên Tiếng Việt)
  cover these as olympiad practice; say so where it helps.

## Words inside drawings

The content files draw pictures with `art()` functions, so their labels are not part of `i18n/vi/*.json`. They are in
`js/i18n/vi/labels.json` (edit it by hand, there is no build step): the English label with every number written as `#`,
then the Vietnamese with the same number of `#`, for example `"Tap A: # h": "Vòi A: # giờ"`. Keep labels short, because
they sit in small boxes. `node tools/i18n/test.mjs` lists any label without a Vietnamese entry.
