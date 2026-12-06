# VN Maths Thinkers · Grade 1 to Grade 6

Free, interactive maths-thinking practice for pupils in Vietnam from Grade 1 to Grade 6 (Lớp 1–6), mapped to the 2018
General Education Programme for Mathematics (Chương trình GDPT 2018). In English, with a full **Tiếng Việt** toggle on
every page.
**Live site:** https://computingsg.github.io/mathvn/ (once GitHub Pages is enabled for this repository)

- 🔍 **Let's Explore** (Cùng khám phá): worked examples revealed one step at a time
- 💡 **Remember** (Ghi nhớ): the key ideas in a few sentences
- ✏️ **Practise** (Luyện tập): questions rated ★ to ★★★ with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser (localStorage)

Questions and stories are set in everyday Vietnamese life, north to south: the phở stall and the Cái Răng floating
market, Tết and the Mid-Autumn Festival, the metro in Hà Nội and Ho Chi Minh City, village life in Hà Giang and the
Central Highlands. Money is in đồng. Pupils meet **Nghé** the water-buffalo calf and four friends: **Minh** (Hà Nội),
**Mai** (Ho Chi Minh City), **Y Đăm** (Ê Đê, Đắk Lắk) and **Mỷ** (H'Mông, Hà Giang).

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG (Singapore, Primary 1 to
Secondary 1), by way of its Malaysian edition [MY Maths Thinkers](https://github.com/computingsg/mathmy). Its Primary 1
to 6 pages were localised for Vietnam and translated into Vietnamese. Questions and stories are **original**. Each
level's topic sequence is modelled on the contents list of a maths-thinking workbook; no text or images from those
books are reproduced. Scene illustrations are **AI-generated**; Nghé and all maths diagrams are hand-coded SVG. Where an
AI picture did not fit Vietnam (the original cast, Singapore or Malaysian settings), it was removed and the page shows
an SVG drawing instead.

## Contents
Routes keep the original level keys (`#/p1` … `#/p6`): 194 topics and 1,708 practice questions. Each grade ends with a
Challenge Zone, and has Maths Stories and Maths in Life pages along the way.

**Fit with the 2018 programme.** Vietnamese primary school is Grades 1 to 5; **Grade 6 here is the first year of lower
secondary (THCS)**. Many pages are enrichment, and some deliberately go beyond the grade (recurring decimals, negative
numbers, cylinders and cones, the pigeonhole principle, clock-hand problems). Each topic's "Notes for parents &
teachers" says where it fits. The topic-by-topic map, with the gaps and timing differences, is in
[docs/GDPT-ALIGNMENT.md](docs/GDPT-ALIGNMENT.md) (per-unit tables in `docs/gdpt/`).

**Money.** Amounts from the original were converted to đồng, mostly at × 10,000 (so the original 50-cent, 1, 2, 5 and
10 units map onto real 5,000, 10,000, 20,000, 50,000 and 100,000 đồng notes). Grade 1–3 questions where small numbers
are the point say "thousand đồng" instead. Decimal-price questions moved to measures (kg, m). Every changed answer is
recomputed by the scripts in `tools/verify/`.

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where
possible, and checks that each puzzle has exactly one solution.

## English and Tiếng Việt
The **EN | VI** switch in the top bar saves the choice in `localStorage` (`vnmt-lang`) and reloads the page; a link with
`?lang=vi` (or `?lang=en`) sets it once. `<html lang>` is `en` or `vi`. The Vietnamese text writes numbers the
Vietnamese way (2,5 and 125 000). Answer boxes accept both styles (`2.5`, `2,5`, `125000`, `125.000`, `125 000`) and
ignore units such as `đồng`, `đ`, `cm`, `giờ` and `phút`.

How the Vietnamese text gets to the page:

1. **Site shell** (buttons, headings, feedback, the For Adults page): the dictionary in `js/i18n.js`; `t('English')`
   returns the Vietnamese in Vietnamese mode.
2. **Catalog** (grade, part and unit titles, blurbs, topic titles): `i18n/vi/catalog.json`, English → Vietnamese.
3. **Topic content**: translators write `i18n/vi/<level>-<unitfile>.json` (keys from `node tools/i18n/extract.mjs <unit file>`),
   then
   ```
   node tools/i18n/build.mjs --check i18n/vi/p1-unit1.json   # check one file (markup, numbers, missing keys)
   node tools/i18n/build.mjs                                  # build js/i18n/vi/p1.json … p6.json
   ```
   Each built entry is `"<topicId>|<path>": [hash of the English, Vietnamese]`. A missing or stale translation (the
   English changed after it was written) simply stays in English, so **re-run the build after editing English text**.

Labels inside SVG drawings stay in English in both languages. See `LOCALISE.md` for the localisation and translation rules.

## Develop
A plain static site, with no build step (only the Vietnamese content files are built, see above).
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # checks every answer key against the site's own checker
node tools/i18n/test.mjs   # Vietnamese layer: walker copies agree, catalog.json complete, built files have valid keys, every t() string has a translation
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # independent recomputation
```
Content lives in `js/content/unitN.js` (Grade 4) and `js/content/p1/` … `js/content/p6/` (the other grades); each folder
has a `catalog.js` course map. SVG drawings (Nghé, the pupils and the maths diagrams) are in `js/art.js` and the unit
files; AI illustrations are in `img/p1/` … `img/p6/`. See `AUTHORING.md` before adding content.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG, adapted from
[computingsg/mathsg](https://github.com/computingsg/mathsg) via [computingsg/mathmy](https://github.com/computingsg/mathmy).
