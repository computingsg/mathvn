# MY Maths Thinkers · Year 1 to Year 6

Free, interactive maths-thinking (KBAT) practice for Malaysian pupils from Year 1 to Year 6 (Tahun 1 to 6), built on
KSSR Mathematics. In English, with a **Bahasa Melayu** toggle on every page.
**Live site:** https://computingsg.github.io/mathmy/ (the home page lists every year; pick any year and jump straight to any topic)

- 🔍 **Let's Explore** (Jom Teroka): worked examples revealed one step at a time
- 💡 **Remember** (Ingat): the key ideas in a few sentences
- ✏️ **Practise** (Latihan): questions rated ★ to ★★★ with instant checking, a hint after a wrong first try, and a worked solution after a second wrong try
- ⭐ **Stars** per topic, saved only in the child's browser (localStorage)

## Why
Malaysia scored 397 in mathematics in PISA 2025, down 11 points, and academics urged teaching that helps pupils grasp
"the why behind the how", with strong foundations in the early primary years
([The Star, 9 Sep 2026](https://www.thestar.com.my/news/nation/2026/09/09/academics-urge-mathematics-reforms-to-improve-pisa-literacy)).
These pages are higher-order-thinking problem solving that builds that understanding, set in everyday Malaysian life:
the mamak stall, the pasar malam, Hari Raya open houses, Gawai and Kaamatan, the LRT and the kampung. Pupils meet
Rimau the tiger cub and four friends: Aisyah, Wei Ming, Arjun and Dayang.

## Credits
Adapted from [SG Maths Thinkers](https://github.com/computingsg/mathsg) by ComputingSG (Singapore, Primary 1 to
Secondary 1): its Primary 1 to 6 pages were localised for Malaysia and translated into Bahasa Melayu. Questions and
stories are **original**. Each year's topic sequence is modelled on the contents list of a maths-thinking workbook; no
text or images from those books are reproduced. Scene illustrations are **AI-generated**; Rimau the mascot and all maths
diagrams are hand-coded SVG drawn to match each question.

## Contents
Routes keep the original level keys (`#/p1` … `#/p6`), and progress is stored by topic id.

| Year | Route | Pages | Questions | Topics include |
|---|---|---|---|---|
| Year 1 | `#/p1` | 32 | 262 | place value to 100, comparing length, mass and speed, missing signs, < and >, making tens, solids and flat shapes, patterns, counting shapes, queues, sum and difference, undoing number sentences |
| Year 2 | `#/p2` | 33 | 297 | odd and even, length and mass, the meaning of × and ÷, brackets, perimeter and area on grids, cube puzzles, missing digits, patterns, trees and intervals, sum and times, difference and times, working backwards |
| Year 3 | `#/p3` | 34 | 306 | decimals and fractions, units of area and volume, grouping to calculate, perimeters and areas, magic shapes, table reasoning, calendars, meeting and catching up, bar models, age problems, counting, overlapping groups |
| Year 4 | `#/p4` | 32 | 283 | number sense, calculation power, seeing shapes, logical thinking, maths modelling, draw a model, work backwards, make a supposition, addition and multiplication principles, overlapping groups, the worst case |
| Year 5 | `#/p5` | 34 | 299 | factors and primes, area and surface area, logical thinking, journey graphs, diagrams, supposition, equations, counting routes, colouring maps, overlapping, the worst case and the pigeonhole principle |
| Year 6 | `#/p6` | 29 | 261 | clever calculation, recurring decimals, defined operations, inequalities, powers, negative numbers, circles, cylinders and cones, arrangements, clock hands, work problems, equations, biggest and smallest |

Each year ends with a Challenge Zone, and has Maths Stories and Maths in Life pages along the way.

**KSSR fit.** The content follows KSSR Mathematics (Semakan 2017) for Years 1 to 6; from 2027 Year 1 follows KP2027.
Many pages are KBAT enrichment, and some deliberately go beyond primary KSSR (recurring decimals, negative numbers,
cylinders and cones, the pigeonhole principle, clock-hand problems). Each topic's "Notes for parents & teachers" says
where it fits; the topic-by-topic map is in [docs/KSSR-ALIGNMENT.md](docs/KSSR-ALIGNMENT.md) (per-unit tables in
`docs/kssr/`).

Every unit has an independent verification script in `tools/verify/` that recomputes each answer, by brute force where
possible, and checks that each puzzle has exactly one solution.

## English and Bahasa Melayu
The **EN | BM** switch in the top bar saves the choice in `localStorage` (`mmt-lang`) and reloads the page; a link with
`?lang=ms` (or `?lang=en`) sets it once. `<html lang>` is `en-MY` or `ms`. Answer checking is the same in both
languages: numbers never change, and the answer parser ignores units such as `RM`, `sen`, `cm`, `jam` and `minit`.

How the BM text gets to the page:

1. **Site shell** (buttons, headings, feedback, the For Adults page): the dictionary in `js/i18n.js`; `t('English')`
   returns the BM in BM mode.
2. **Catalog** (year, part and unit titles, blurbs, topic titles): `i18n/ms/catalog.json`, English → BM, fetched at startup.
3. **Topic content**: translators write `i18n/ms/<level>-<unitfile>.json` (keys from `node tools/i18n/extract.mjs <unit file>`),
   then
   ```
   node tools/i18n/build.mjs --check i18n/ms/p1-unit1.json   # check one file (markup, numbers, missing keys)
   node tools/i18n/build.mjs                                  # build js/i18n/ms/p1.json … p6.json
   ```
   Each built entry is `"<topicId>|<path>": [hash of the English, BM]`. Before a topic is shown in BM mode, the browser
   fetches that year's file once, walks the topic with `js/walk.js` (the same walker as `tools/i18n/walk.mjs`) and swaps
   in each string whose English hash still matches. A missing, stale or unreachable translation simply stays in English.

See `LOCALISE.md` for the localisation and translation rules.

## Develop
A plain static site, with no build step (only the BM content files are built, see above).
```
python3 -m http.server     # then open http://localhost:8000
node tests.mjs             # checks every answer key against the site's own checker
node tools/i18n/test.mjs   # BM layer: walker copies agree, catalog.json complete, built files have valid keys, every t() string has BM
for f in tools/verify/*.py tools/verify/p*/*.py; do python3 $f | tail -1; done   # independent recomputation
```
Content lives in `js/content/unitN.js` (Year 4) and `js/content/p1/` … `js/content/p6/` (the other years); each folder
has a `catalog.js` course map. SVG drawings (Rimau, the pupils and the maths diagrams) are in `js/art.js` and the unit
files; AI illustrations are in `img/p1/` … `img/p6/`. See `AUTHORING.md` before adding content.

### Question types
- `mcq`: one answer (`answer: 2`) or several (`answer: [0, 2]`)
- `compare`: rows of `[left, right, '<' | '=' | '>']`
- `blanks`: a template with `{0}` input boxes, `{f:0,1}` fraction boxes, and `{m:0,1,2}` mixed-number boxes

Maths markup in text: `[[f:7/4]]` fraction · `[[m:1 3/4]]` mixed number · `[[r:0.1(6)]]` recurring decimal.

## Licence
Code: MIT. Content and illustrations: CC BY-NC-SA 4.0, © ComputingSG, adapted from
[computingsg/mathsg](https://github.com/computingsg/mathsg).
