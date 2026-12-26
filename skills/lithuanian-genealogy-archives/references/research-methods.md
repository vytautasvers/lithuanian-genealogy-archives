# Genealogy research methods (Lithuanian archives, 18th–20th c.)

Know-how collected while researching families of Alytus, Pivašiūnai and Nemajūnai parishes (2026). Applies to any family or parish. Saving scans to Google Drive: see `eais-download-method.md`.

## 1. Find the sources first
- `catalog/lvia-eais.csv` (columns: fond, inventory, file_no, file_title, url, eais_id, images, year_from, year_to) and `catalog/lvia-epaveldas.csv`. Filter with Python by fond and years; grep titles for the parish name in several forms (Lithuanian, Polish, Russian).
- **Fond inventories (apyrašai) on EAIS are the most precise guide.** E.g. fond 515 inventory PDF is an attachment of the inventory record (`/repo-ext-api/inventories/attachments/<id>`); opening it downloads the PDF; extract text with `pdftotext -layout`. Never conclude "not digitized" before checking the inventory.
- Important fonds (LVIA): **3001** = Kaišiadorys diocese parish books (inv. 1 Alytus, 24 Nemajūnai, 28 Pivašiūnai, 29 Punia …: births, marriages, deaths, premarital exams, parishioner lists); **604** = Vilnius consistory deanery copies (inv. 38 Trakai, 28 Merkinė, 23 Jieznas, 10 single parishes) — fill gaps when originals are missing; **515** = revision lists (inv. 15; 1795, 1811, 1816, 1834, 1850, 1858). 1834 lists of clergy estates may be filed under another county ("perrašytų į Trakų apskritį").
- Parish books 1044/1 (Nemajūnai), 1437 (Alovė), 1442 (Punia), 1445 (Pivašiūnai) etc. are on **epaveldas.lt**, not EAIS.

## 2. Reading EAIS scans in the browser (a tab on eais.archyvai.lt)
- `GET /repo-ext-api/inventories/<eais_id>` → artifact id; manifest `/repo-ext-api/view/<eais_id>/<artifactId>/lt/iiif/manifest` (fetch from an eais.archyvai.lt page). Store image service URLs in `window.X`.
- IIIF crops: `<service>/pct:x,y,w,h/<width>,/0/default.jpg`. Build tiny HTML in `document.body` with crops, wait 8–10 s, screenshot.
- Efficient scanning patterns:
  - thumbnails of whole spreads (`/full/170,`) to find structure (index pages, year changes);
  - **header strips** (`pct:3,6,30,5`) of many pages at once to find village/year headings;
  - **margin strips** (`pct:1,0,10,100`) to read surnames written in the margin;
  - half pages at 1400 px to read entries.
- Keep `wait` ≤ 10 s. Return sanitized short text from JS (results with query strings get blocked). Loading remote JS libraries (pdf.js from CDN) is denied — don't.
- Many books have a **19th-c. alphabetical index** at the end (by year, by letter) — check it first (Alytus births 1802–12, Pivašiūnai births 1802–18, Alytus deaths 1827–41, marriages 1817–26).

## 3. epaveldas.lt
- Object id like `1044/1/1`. Image list: in a page on epaveldas.lt run `fetch('/vepis-api/internal/findById?id=1044/1/1')`, regex `arch-bucket[^"]+?\.jpg`, keep `/original/NNNN-…` → `/static/arch-bucket/…`. Display with `<img>` and CSS crop (negative offsets).
- Site search: `https://www.epaveldas.lt/search?term=<words>`; record pages sometimes fail ("Objektas neegzistuoja") — use `/preview?id=…` instead.

## 4. Record types — what each gives
- **Revision lists (515)**: men with ages at previous and current revision, deaths/recruits with year, relationships ("сын", "брат", "шурин", "зять", "пасынок"); women on separate pages (odd images of the spread). Supplementary lists ("добавочная ревизская сказка") added months later. Plebania (church estate) villages may be under the parish priest's estate.
- **Parishioner lists (3001/…/33–38)**: households with ages, wives' maiden names ("изъ Венцевъ", "z Wenców"); good for tracing families year by year (1852–1909).
- **Premarital exams (priešsantuokinės apklausos)**: both parents' names incl. mother's maiden name, ages, villages, witnesses (often relatives).
- **Deanery copies (604)**: marriages without ages/parents in early years; useful when originals are lost.
- Ages are often off by several years, especially old people; cross-check across 3+ sources.

## 5. Names and languages
- Same person appears as Lithuanian/Polish/Latin/Russian: Ignas = Ignotas = Ignacas = Ignacy = Игнатий/Игнаций = Ignatius; Jurgis = Jerzy = Георгий/Ерзый/Юрий; Laurynas = Wawrzyniec = Лаврентий/Вавржинец; Elžbieta = Alżbieta = Эльжбета/Елисавета.
- Surnames shift: Adžgauskas = Aczgowski = Acgowski = Azgowski = Ачговский/Аджговский. Village names too (Skraičionys = Skreyciany = Скрейцяны). Grep all variants.
- Gravestones: Polish inscriptions ("Ś.P.", "fundator", maiden name as "Wencow" = z Wenców); later replacement plates may carry misremembered dates.
- Watch for misreadings: an early mistake read Ачговский as "Лисовский" — re-check key surnames on a second crop.

## 6. Working rules learned
- Search systematically and record **negative results** with exact ranges (which book, images, years) — they prevent repeat work.
- Before claiming something is not online, check: catalog CSV, fond inventory, deanery copies, epaveldas, and the researcher's own earlier extracts (spreadsheets, tree sites).
- Widowers/widows remarry, sometimes several times; a child may appear with a step-parent — check deaths and marriages before concluding parents.
- Keep one notes file per question (`notes/<topic>.md`), with a status/next-steps line; save after each finding. Report briefly in the user's language, with the next 1–2 options.
- Cite exact source refs: `LVIA fond/inv/file, image N, left/right page, entry no.`
