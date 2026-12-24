# Authoring guide: SG Maths Thinkers

Read this whole file before writing a unit. **`js/content/unit1.js` is the gold standard.** Read it fully and match its depth, tone, structure and polish.

## 1. What we are building
An interactive, self-checking web version of a P4 maths-thinking course for Singapore pupils (age 9–10).
- The topic list comes from a copyrighted Chinese workbook. **Do not translate or copy its text, questions, numbers, stories or pictures.** Use its pages (`/home/claude/bookpages/NNN.jpg`) only to understand **which skills and problem types** each topic covers and how hard they get. Then write **your own** explanations, stories and questions with **different numbers and situations**, set in Singapore.
- Maths Story pages must be **original Singapore stories** too (the owner's decision): Sports Day relay plan (S1), counting the NDP contingent (S2), and HDB addresses like #05-12 as "two numbers, one place" (S3). Do not retell foreign history or legends.

## 2. Files you may touch
(Your lead tells you which file is yours, e.g. `unit4b.js`. Use that file name for the verify script too: `tools/verify/unit4b.py`.)
- **Only** your own `js/content/unitN.js` (it currently exports `{}`) and your own verification script `tools/verify/unitN.py`.
- Do **not** edit `js/art.js`, `js/engine.js`, `js/app.js`, `css/style.css`, `js/content/catalog.js`, `index.js` or other units. Other authors are working in parallel. Unit-specific SVG helpers go **inside your unit file** (build on the exports of `js/art.js`).
- Do **not** run git commands (no commit/push). The lead integrates.
- If you truly need an engine or CSS change, don't make it. Describe it in your final report and use a workaround.

## 3. Topic object (see unit1.js)
```js
const t05 = {
  id: 't05',                // must match catalog.js
  title: '…',               // may refine the catalog title, keep it short and child-friendly
  intro: '…',               // 1–2 sentences, inviting
  skills: ['…','…','…'],    // 3 chips
  img: { src: 'img/p4/t05-banner.webp', alt: '…' },  // AI banner (all levels now, see §8 and §13)
  art: () => svg(...),      // SVG banner: fallback only when there is no img (~360×220 viewBox)
  explore: {
    setup: '…',             // the situation
    art: () => svg(...),    // a DIFFERENT scene from the banner (~340×300 viewBox)
    steps: [ { who: 'leo'|'weiming'|'aisyah'|'arjun'|'chloe', mood?: 'happy'|'think'|'teach', text: '…', art?: () => html/svg }, … ]  // 4–7 steps, a dialogue that teaches
  },
  keys: [ {title, text} ×4 ],   // exactly 4 "Remember" cards
  practice: [ … 7–9 questions … ],
  adult: '…',               // notes for parents/teachers: syllabus link (within P4 / P5–6 / enrichment), common mistakes, a tip
};
export default { t05, t06 };    // export every topic of your unit by id
```
Topic ids come from `js/content/catalog.js` (e.g. Unit 3 = t07, t08, L2; Unit 4 = t09–t13, S1; Unit 6 = t16–t19, S2; Unit 8 = t21, t22, S3; Unit 13 = CZ).

## 4. Question types (engine.js)
Every question has `id` ('a','b',… unique within the topic), `level` 1–3, `prompt`, `hint`, `solution` (string or array of steps), and optionally `art` (an SVG string, **not** a function) and `explain`.
- `mcq`: `options: [...]`, `answer: 2` (single) or `answer: [0,3]` (choose all). Options may contain HTML/markup. Make distractors **plausible**: each should be a typical mistake.
- `compare`: `pairs: [[left, right, '<'|'='|'>'], …]`
- `blanks`: `template` with `{0}` input, `{f:0,1}` fraction (numerator, denominator), `{m:0,1,2}` mixed number; `blanks: [{answer, size?:'sm', kind?:'text', label?}]`. Number answers accept equivalent typed forms (0.5 = 1/2), but a typed fraction must be in its **simplest form** (10/24 is rejected with a "simplify" nudge). Store fraction answers in simplest form. `answer` may be an array of acceptable values. Use `kind:'text'` only for short words/letters (case-insensitive, spaces ignored).
- The checker needs **one unambiguous answer**. Avoid open-ended questions, or questions where several answers are correct but only one is accepted. If several are correct, list them all in `answer: [..]`, or rephrase (e.g. "the smallest possible…").

Markup in any text: `[[f:3/4]]` fraction · `[[m:2 1/3]]` mixed number · `[[r:0.1(6)]]` recurring decimal · `**bold**` · plain HTML (`<b>`, `<i>`, tables with `class="tbl"`, `<span class="hl">` highlight). Inside `[[f:..]]` do not put HTML containing `/`. Use `frac(a,b)` from `../format.js` instead.

## 5. Quality bar (non-negotiable)
**Maths accuracy**
- Every answer must be correct. Write `tools/verify/unitN.py`, which **independently recomputes** every numeric answer (brute force or simulation where possible: digit puzzles by search, pigeonhole and Venn by formula plus a check, scheduling by enumeration). Print each question id with the computed and the stored answer. All must match.
- Check that every puzzle has a **unique** solution (search all possibilities).
- Run `node tests.mjs` (all answer keys must pass the site's own checker).
- Units, money (`$12.50`), time (24-h or a.m./p.m. used consistently) and measurement must be realistic.

**Pedagogy**
- Explore: a short story dialogue that **builds** the idea (problem → attempt → insight → method → check). Use worked visuals: bar models, tables, number lines, diagrams.
- Practice difficulty: about 3 × ★, 3 × ★★, 2–3 × ★★★. Start gentle, end with a genuine challenge.
- Hints nudge without giving the answer. Solutions are clear numbered steps that a 10-year-old can follow, ending with the answer in **bold**.
- Use Singapore methods and terms: **model drawing / bar model**, **supposition method**, **working backwards**, **remainder**, "units and parts".
- Mark honestly in `adult` whether the topic is within the P4 MOE syllabus or enrichment (P5/P6/olympiad style).

**Singapore localisation**
- British spelling (colour, metre, litre, practise as a verb, centre). Money in $ and cents. Metric units.
- Contexts: HDB estates, void decks, hawker centres, kopitiam, MRT/LRT/buses, Sentosa, Gardens by the Bay, East Coast Park, Botanic Gardens, Jurong Bird Park/zoo, community centres, CCAs, school canteen, Racial Harmony Day, Hari Raya, Deepavali, Chinese New Year, Christmas, National Day, NDP. Food: chicken rice, prata, nasi lemak, satay, kaya toast, laksa, kueh, curry puffs, ice kachang, teh/kopi.
- Names: a diverse Singaporean mix (Chinese, Malay, Indian, Eurasian), e.g. Mei Ling, Hafiz, Priya, Ravi, Siti, Jun Jie, Nurul, Kumar, Daniel, Farah, Mdm Lim, Mr Rahman, Mrs Pillai, Uncle Tan. The recurring cast: **Leo** (red-and-white lion-cub mascot, the teacher voice), **Wei Ming**, **Aisyah** (wears a tudung), **Arjun**, **Chloe**.
- Keep it warm and inclusive. Light Singlish ("Shiok!", "Can lah!") is fine in dialogue but rare.

**Singapore adaptation checklist (the user's top priority; check every topic before reporting)**
- [ ] The explore story and the banner/explore art are set somewhere recognisably Singaporean.
- [ ] At least 6 of the 7–9 practice questions have a Singapore setting (place, food, transport, school life, festival or national event). Bare-number drills only where the skill is pure technique.
- [ ] Names cover a diverse Singaporean mix across the topic (not all one ethnicity); titles like Mdm/Mr/Uncle/Auntie are used naturally.
- [ ] Money is in $/cents at realistic Singapore prices. Units are metric. Spelling is British.
- [ ] Nothing reads as translated from another country (no yuan/jin/li, no mainland place names, no foreign school customs) (this applies to Maths Story pages too).
- [ ] The adult notes link to the Singapore MOE syllabus (P4 / P5–P6 / enrichment) and use SG terms (model drawing, units and parts, supposition).

**Visual quality**
- Every topic needs a **unique banner** and a **different explore scene** (at every level these are now AI pictures, see §8 and §13; the SVG rules below apply to Leo and the diagrams), plus question diagrams wherever a picture helps (geometry **must** have accurate diagrams drawn to match the numbers: angles look like their size, lengths in proportion).
- Use `js/art.js` exports: `svg, leo, leoFace, kid(key,{x,y,s,mood,pose:'stand'|'wave'|'cheer'|'think',flip}), kidFace, cloud, tree, hdb (a row of tube houses), mrt, fractionCircle(s), prata, cup, bottle, matchSquares, matchPattern, bars (bar models), balance, kopi, kayaToast, eggs, mysteryBox, KUEH, kuehBox, table, puddle, ink, stroke`. Build new unit-specific helpers inside your unit file in the **same style**: flat colours, `stroke="#2b211b" stroke-width="3"`, rounded joins, palette teal `#0f9d94`, coral `#ff6b5b`, sun `#ffc94a`, grape `#7b61ff`, leaf `#3dbb6b`, sky `#4aa8ff`. Text in SVG: `font-family="Signika, sans-serif"`, weight 700 or 800.
- Kids are about 150 units tall at s=1 (head centre at y=0, feet at about y=115). Leo is similar.
- SVG `viewBox` is required. For question diagrams add `style="max-width:NNNpx"` so small diagrams are not blown up (pass it as the 4th arg of `svg()`).

## 6. Workflow (take your time, quality over speed)
1. Read `AUTHORING.md` and `js/content/unit1.js` in full. Skim `js/art.js` and `js/engine.js`.
2. Look at the book pages for your topics (Read the jpgs) **only to understand the skills and the difficulty ladder**. Then close them and design your own.
3. Plan each topic: the key idea, the explore story, 4 keys, and a question list with answers. Solve every question yourself.
4. Write `unitN.js`. Write `tools/verify/unitN.py` and run it. Run `node tests.mjs`.
5. Render: a server is already running on port 8765 at the repo root (if `curl -s localhost:8765 >/dev/null` fails, start `cd /home/claude/sgctmath && nohup python3 -m http.server 8765 &`). Run `python3 tools/pages.py <ids> 1100 1 uN_` and also at width 390 (scale 2) for mobile. Use `python3 tools/crop.py` to split tall screenshots, and **Read the images**. Check every illustration, diagram, fraction and table. Fix anything ugly, overlapping, cut off or mismatched with the numbers.
6. Click through at least two questions per topic with Playwright (wrong answer → hint, wrong again → solution; right answer → praise) to make sure the template inputs work.
7. Final self-review: re-read every prompt, hint and solution for typos, ambiguity, spelling and maths. Then report back.

## 7. Final report (your last message)
Topic ids done, number of questions, a one-line summary per topic, the verify output summary, any requested engine/CSS changes, and anything you're unsure about.

## 8. Primary 5 (added 2026-11-30)
Everything above applies to P5 too, with these differences.
- **Files:** `js/content/p5/catalog.js` (course map), `js/content/p5/index.js` (imports the unit files), `js/content/p5/unitN.js`, and `tools/verify/p5/unitN.py`. Images go in `img/p5/`.
- **Ids** carry a `p5` prefix (`p5t01`, `p5S1`, `p5L1`, `p5CZ`), because progress is stored by topic id and P4 already uses `t01`, `S1` and so on. Each unit file exports `{ p5t01: t01, … }`.
- **Routes:** P4 home stays at `#/` (old links keep working), P5 home is `#/p5`, and topic pages are `#/t/<id>` for both levels.
- **Source pages:** `/home/claude/bookpages5/NNN.jpg`. Book page p is image p + 8 (book p.2 = `010.jpg`). Use them only for the skill list and the difficulty ladder, never for text, numbers or pictures.
- **Pupils' age:** 10–11. The syllabus fit in `adult` refers to the MOE P5 syllabus (and says honestly when a topic is P6, secondary or enrichment).
- **Illustrations:** the owner asked for AI-generated scene illustrations for P5. Each topic has `img` (banner) and `explore.img` (a different scene that matches the explore story): `{ src: 'img/p5/tNN-banner.webp', alt: '…' }`. Leo stays the hand-drawn SVG mascot, used in the dialogue and the hero. **Maths diagrams stay hand-coded SVG** so that they match the numbers exactly. An AI picture must never carry numbers or facts that a question depends on.
- **AI image pipeline** (Canva connector): `generate-image` (16:9, flat vector style, Singapore setting, diverse SG pupils in school uniform, "no text") → `create-design` with the media ids as references ("each page contains only the referenced illustration, edge to edge") → `export-design` as PNG, width 1300 → open each export URL in the cloud browser at 1600×992 → `python3 tools/grab_ai.py <screenshot> img/p5/<name>.webp` crops the backdrop and saves WebP. The sandbox cannot download from Canva directly. Check every image: no garbled text, no wrong flags or uniforms, characters drawn respectfully, and it matches the story.

## 9. Primary 6 (added 2026-11-30)
Same as P5 (section 8), with these differences.
- **Files:** `js/content/p6/` (catalog, index, `draw.js`, `unitN.js`) and `tools/verify/p6/unitN.py`. Images in `img/p6/`. Ids use the `p6` prefix (`p6t01`, `p6S1`, `p6L1`, `p6CZ`). Home is `#/p6`.
- **Source pages:** `/home/claude/bookpages6/NNN.jpg` (book page p = image p + 8). Topic sequence only.
- **Pupils' age:** 11–12; `adult` notes refer to the MOE P6 syllabus and say honestly when a topic is secondary or enrichment.
- **Negative answers:** add `signed: true` to a blank so the phone keyboard can type a minus sign.
- **`p6/draw.js`** adds `numberLine(a, b, {…})` on top of the P5 helpers.
- **Image pipeline (faster):** generate images, then `insert_fill` each media id onto one of the 10 pages of the scratch Canva design `DAHcXslrzrY` (left 0, top 0, 1920 × 1080), commit, export PNG width 1300, open each URL in the cloud browser and run `grab_ai.py`. If Canva adds a small sparkle mark in a corner, run `python3 tools/desparkle.py img/p6/<name>.webp [r0 b0 r1 b1]` and check `/home/claude/scratch/corner.png`.
- **Diagram check:** `python3 tools/svgsheet.py <ids> out.png` makes one contact sheet of every diagram; also check that no page is wider than 390 px.

## 10. Primary 3 (added 2026-11-30)
Same as P5 and P6 (sections 8–9), with these differences.
- **Files:** `js/content/p3/` (catalog, index, `draw.js`, `unit1.js` … `unit12.js`) and `tools/verify/p3/` (`unit1.py` … `unit7.py`, `unit8_12.py`). Images in `img/p3/`. Ids use the `p3` prefix (`p3t01`–`p3t26`, `p3S1`–`p3S3`, `p3L1`–`p3L4`, `p3CZ`). Home is `#/p3`.
- **Source pages:** `/home/claude/bookpages3/NNN.jpg`. Topic sequence only.
- **Pupils' age:** about 9. Keep sentences short, numbers small and contexts familiar (school, HDB, hawker centre, parks). `adult` notes refer to the MOE P3 syllabus and say honestly when a topic is enrichment.
- **Fractions:** only answers in simplest form count.
- **`p3/draw.js`** re-exports the P6 helpers; unit files keep their own small helpers (`bars`, `beads`, `piles`, `graph`, `grid`, `venn` and so on).
- **Stories and pictures:** every explore setup must agree with its picture (who is in it, the setting, the time of day). Rewrite the story, or regenerate the picture, when they disagree.
- **Downloading exports:** first try `curl -sS -o out.png "<export url>"` in the workspace, then convert it straight to WebP with PIL (resize to width 1200 if wider, quality 84). Don't use `grab_ai.py` on it, because that script crops a browser backdrop. Gi has asked for `export-download.canva.com` to be allowed. If curl gets a 403 from the proxy, fall back to opening each URL in the cloud browser. Don't export many pages as one combined image for the browser route, because the browser shrinks it to fit the window.

## 11. Primary 2 (added 2026-12-01)
Same as P3 (section 10), with these differences.
- **Files:** `js/content/p2/` (catalog, index, `draw.js`, `unit1.js` … `unit10.js`) and `tools/verify/p2/` (`unit1_4.py`, `unit5_10.py`). Images in `img/p2/`. Ids use the `p2` prefix (`p2t01`–`p2t24`, `p2S1`–`p2S3`, `p2L1`–`p2L5`, `p2CZ`). Home is `#/p2`.
- **Source:** the P2 workbook scans (`p2a.pdf` on Gi's PC; page images in `/home/claude/bookpages2/`). Topic sequence only.
- **Pupils' age:** about 8. Use whole numbers within 1000, times tables to 10, and very short sentences.
- **Cube drawings:** `unit5.js` has its own oblique `isoCubes` (`towers`, rows[0] = back row, column 0 = left) so that no cube is hidden. Say "no cubes are hidden behind" in the setup when it matters.
- **Pictures decide the numbers:** when a picture shows a countable amount (books in a stack, kueh left on a tray, fruit on a balance), change the story's numbers to match it, then update the verifier. In P2 this changed t03 (3 oranges = 1 mango), t22 (4 times, 9 more) and t23 (4 kueh left).
- **Canva page limit:** Canva refuses to edit a design with 102 pages or more. Keep each scratch design to about 35 pages and start a new one (copy a blank design) when it fills up.
- **Signs and menus:** AI pictures sometimes add prices or poster words. Paint them out with PIL (fill with the nearby colour, then blur lightly) and check a zoomed crop.

## 12. Primary 1 (added 2026-12-01)
Same as P2 (section 11), with these differences.
- **Files:** `js/content/p1/` (catalog, index, `draw.js` re-exporting `../p6/draw.js`, `unit1.js` … `unit10.js`) and `tools/verify/p1/all.py`. Images in `img/p1/`. Ids use the `p1` prefix (`p1t01`–`p1t25`, `p1S1`–`p1S2`, `p1L1`–`p1L4`, `p1CZ`). Home is `#/p1`.
- **Source:** the P1 workbook scans (`p1a.pdf` on Gi's PC; page images in `/home/claude/bookpages1/`). Topic sequence only.
- **Pupils' age:** about 7. Use whole numbers within 100 (place value to 3 digits only in unit 1 and the digit-card page), adding and taking away only, and very short sentences.
- **Shared drawings:** P1 borrows `isoCubes`, `towers`, `wall`, `gridShape`, `column`, `bars`, `queue` and `flow` from the P2 units instead of copying them.
- **Getting pictures out of Canva:** downloads from `export-download.canva.com` are blocked in the workspace. The reliable route is the desktop browser pane: open the export URL, run a script in the page that draws the PNG on a canvas, saves it as a 1200-px WebP download, then copy it from Downloads into the connected WDY folder and stage it. Export links expire after a few hours, so export again (one page at a time is fine) if a link returns 403.
- **Painting out text:** use OpenCV inpainting (`cv2.inpaint`, Telea) for small marks on plain or patterned areas, and a feathered patch copied from just beside the mark for larger areas such as the corner sparkle watermark. Keep the untouched originals in a scratch folder so each fix starts clean.


## 13. Primary 4 illustrations (added 2026-12-06)
P4 now matches the other levels: each topic has an AI `img` banner and `explore.img` scene in `img/p4/` (plus `img/p4/hero.webp`), made with the same Canva pipeline as section 12.
- The old SVGs are backed up in `img/p4/svg-backup/` (see its README). Banner `art()` code is kept as a fallback.
- Explore SVGs that carry maths (menus, prices, number cards, diagrams, the relay board, the attendance clues) still show next to the story as `explore.art`. Purely decorative scenes were renamed `explore.svgArt` and no longer render.
- Downloads from `export-download.canva.com` are blocked both in the cloud workspace and in the device shell. Export the pages as one PDF and have a Remote Control session on Gi's PC save it into the WDY folder, then extract the page images with PyMuPDF.

## 14. Engaging Sec pages (pilot on Sec 1 Topic 13, added 2026-12-06)
Topic 13 (`js/content/s1/ch3b.js`) pilots three ideas. Other Sec pages can adopt them one topic at a time; nothing changes for a page that leaves the new fields out.
- **Opening puzzle (`hook`):** a real decision a 13–15-year-old might face (class T-shirt quotes, pocket money, EZ-Link student fares, NAPFA, CCA, games), never adult-only settings such as carpark fees. Fields: `kicker`, `title`, `story`, optional `cards` (quotes or facts shown as cards) and `talk` (cast lines that disagree), then `try`, `explorer`, `build` (expressions the pupil types, checked live with `kind: 'expr'`), `decide` (a normal question, not counted in the stars) and `wrap` (cast lines; show R3ICH values through what they do).
- **Try it first (`master.try`):** `{ template, blanks, hint? | nudge?(values) }`. The worked steps stay hidden until the pupil checks an attempt or presses "I've had a go, show me"; two wrong tries open them anyway. A `nudge` function should say which way to adjust (more/fewer, higher/lower), never the answer. Attempts are not scored.
- **Explorers (`type.explorer`, `hook.explorer`):** `{ title, intro, slider: { min, max, step, value, label, unit }, view: x => ({ svg, readout, note }) }` using `lineGraph`, `track` and `fillBar` from `js/explorer.js`. Graphs can be dragged as well as slid. Use `note` to mark the moment worth noticing (the crossing, the catch-up), and pick numbers so that moment lands on a slider step.
- **Checks:** `tests.mjs` checks every `try` and `hook` answer; `tools/verify/s1/dump.mjs` exports them as `<topic>/tryN`, `<topic>/hook-try` and `<topic>/hook`, so add them to the chapter's verify script.

## 15. 21st Century Competencies in Sec pages (added 2026-12-06)
Gi asked that Sec 1–3 build in MOE's 21st Century Competencies framework (https://www.moe.gov.sg/education-in-sg/21st-century-competencies): core values (R3ICH) at the centre, social-emotional competencies, and the three emerging competencies: **critical, adaptive and inventive thinking**; **communication, collaboration and information skills**; **civic, global and cross-cultural literacy**. Build them in through the tasks themselves, never as a lecture or a moral.
- **The `think` label.** Any practice question may set `think` to one of the keys of `THINK` in `js/engine.js`. It shows as a small chip above the prompt. Use it only where the task really asks for that kind of thinking.

  | `think` | Chip | 21CC strand | Typical task |
  |---|---|---|---|
  | `error` | 🔍 Spot the error | Critical thinking | A cast member's working with one slip: find the line, or give the correct answer |
  | `explain` | 💬 Explain your thinking | Communication | A `proof` self-check (counterexample, "why does this always work?"), or an MCQ of reasons |
  | `compare` | ⚖️ Compare methods | Adaptive thinking | Two or more methods or formulas: which are right, which is quicker and why |
  | `data` | 📊 Read the data | Information skills | A table or record to read and question (signed changes, sales records, data plans, binary) |
  | `team` | 🤝 Work it out together | Collaboration | Each person holds part of the answer or does part of the job; combine them |
  | `world` | 🌏 Around the world | Global and cross-cultural literacy | Partner schools abroad, time zones, exchange rates, grid cities elsewhere |
  | `create` | 💡 Invent your own | Inventive thinking | Design an operation, equation or pattern with a given property, then test it |
  | `check` | ✅ Does it make sense? | Critical thinking | Is the answer sensible in context: round up for buses or fencing, test a pattern, distrust an impossible record |

- **How many.** At least **2 per topic**, ids `w1` and `w2`, in the Topic Practice, usually ★★. Spread the labels across a chapter so that every strand appears; don't give every topic the same pair.
- **Still checkable.** Each task is a normal `mcq`, `blanks` or `proof` item with one unambiguous answer (or a self-check checklist), a hint and a solution, and goes into the chapter's verify script. Open-ended "explain" and "invent" tasks use `type: 'proof'` with a 3-point `checklist`.
- **Values through actions.** Let the cast show R3ICH in what they do: Arjun owns up to a copying mistake, Chloe posts the class-fund receipt, the class rechecks a receipt instead of rounding an impossible answer, a beach clean-up, a Teachers' Day gift, a community garden for the residents' committee. Never add a closing moral.
- **Age 13–15.** Contexts teenagers live: NAPFA, CCAs (Robotics, Infocomm, Art, Enterprise Club), phone data plans, screen time, games, class funds, learning journeys, partner schools, family trips across the Causeway. No adult-only settings.
- **Teachers' notes.** End `adult` with `<b>21st Century Competencies.</b>` and one sentence naming the strands the page's tasks build.
- **Sec 1** retrofits them from `js/content/s1/think.js` (merged in `s1/index.js`; checks in `tools/verify/s1/think21.py`). **Sec 2 and Sec 3** write them inline in each topic's `practice` and `adult`, together with the §14 features (opening puzzle, try-first, explorers), which already practise the same competencies.

## Look and lettering
The site is styled after Đông Hồ folk woodblock prints: flat natural pigments, ink outlines and a double printed border on warm điệp paper.
- Colours are the variables at the top of `css/style.css` (lotus pink and leaf green lead; hòe yellow, sỏi red and indigo support). Unit colours in the catalogs use the same pigments.
- Phudu has capitals only, so it is used for names, `h1` and `h2`. Everything else, including any text with units or variables, is in Signika. Both cover all Vietnamese accents.
- Scene pictures in the print style: "Original Vietnamese Đông Hồ folk woodblock print", thick black carved outlines, flat pigments, cream paper, no text. Do not copy a historical print.

## Marking, saved progress and lesson links (December 2026)
Shared with the Singapore site (its AUTHORING.md, sections 17a and 17b), adapted here:
- `js/marking.js` decides what a wrong answer is told; `js/units.js` reads the unit printed beside each box, in English and Vietnamese. A typed unit must agree with it. Set `unit` on a blank when the text doesn't show it. Money may be typed as `30 nghìn đồng`, `30k` or `30 000 đồng`.
- Only a wrong value uses up a try. Opening a solution earns no star. The storage key `vnctmath:v1` must not change.
- `js/lesson.js` draws the links that stay in view on a lesson page. `js/datatable.js` adds the table under a chart: put in only what the chart shows, never the answer.
- After changing a file imported with `?v=`, raise that value everywhere at once, including `index.html`. After a deploy, wait a minute before opening the site, or a "missing file" reply may be cached.
