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

## 4. FamilySearch (familysearch.org)
Tested 2026-11-29 on Valkininkai (Olkieniki) parish copies, 1795–1818. Points marked † come from FamilySearch's own help pages, terms or general knowledge (checked 2026-12-26), not from our research.

**When to use it**
- FamilySearch has films of LVIA books that are not in the EAIS or epaveldas catalogs. Example: consistory copies `604/10/180`, `604/11/29`, `604/11/38` and `604/13/87` were found only there. Other files of 604 inv. 10, 11 and 13 *are* on epaveldas.lt, so check both catalogs first.
- It does not have everything: the 1795 Valkininkai revision (`515/15/61`) was not in its catalog.

**Finding the right images**
- The user must be signed in to FamilySearch in the browser. Ask them to sign in; never handle the password.
- Search the catalog by place, trying the Lithuanian, Polish and Russian-transliterated names (Valkininkai = Olkieniki = "Olʹkeniki (Troki)"). The entry looks like "Roman Catholic Church. Olʹkeniki (Troki), Metrical books 1794–1875" and lists the LVIA file for each film (`604-11/38` = fond 604, inventory 11, file 38).
- Note the **DGS number** (image group number) of the film. † Image search has an "Image Group Number (DGS)" field under Advanced Search.
- One DGS can hold several archive files ("items"), and one file several parishes: `604/10/180` is images 303–~452 of DGS 7790287 (film 2438171, item 3); in DGS 7790344 the Valkininkai part of `604/11/38` starts only at about image 872. † Use the thumbnail view to find where an item starts.
- Catalog years can be slightly off (`604/13/87`: catalog 1799–1801, contents 1798–1801). Trust the pages.
- † A film with no camera icon, or a camera with a triangle, has viewing restrictions; the notes on the catalog entry say why.

**Reading**
- Look for a cover page with a year index (births / marriages / deaths by folio), then work out the image-to-folio offset. Re-check it as you go: in DGS 7790287 it moved from 304 to 305 within one file.
- The consistory copies are often fragments or quarterly reports. A missing entry in one copy does not prove the event is missing: a marriage known from another scan of 1800 was not in `604/13/87`.
- † Do not count on full-text search for Polish, Latin or Russian handwriting; FamilySearch's own description lists English, Spanish and Portuguese. Read the pages.

**Limits**
- † FamilySearch's terms forbid scraping and bulk download without written permission, and allow only personal, non-commercial use. Open pages one by one as a reader would. Do not use the EAIS download method or `tools/drive-uploader.js` here, and do not republish the images.

**Citing**
- Give the archive reference first, then where it was seen: `LVIA 604/10/180, folio 74 (FamilySearch DGS 7790287, image 379, ark 3:1:3Q9M-CS9M-CRGS)`. † The ark opens as `https://www.familysearch.org/ark:/61903/<ark>`.
- For negative results record the DGS, image range, record type and years read, and say if it was only a quick scan.

## 5. Record types — what each gives
- **Revision lists (515)**: men with ages at previous and current revision, deaths/recruits with year, relationships ("сын", "брат", "шурин", "зять", "пасынок"); women on separate pages (odd images of the spread). Supplementary lists ("добавочная ревизская сказка") added months later. Plebania (church estate) villages may be under the parish priest's estate.
- **Parishioner lists (3001/…/33–38)**: households with ages, wives' maiden names ("изъ Венцевъ", "z Wenców"); good for tracing families year by year (1852–1909).
- **Premarital exams (priešsantuokinės apklausos)**: both parents' names incl. mother's maiden name, ages, villages, witnesses (often relatives).
- **Deanery copies (604)**: marriages without ages/parents in early years; useful when originals are lost.
- Ages are often off by several years, especially old people; cross-check across 3+ sources.

## 6. Names and languages
- Same person appears as Lithuanian/Polish/Latin/Russian: Ignas = Ignotas = Ignacas = Ignacy = Игнатий/Игнаций = Ignatius; Jurgis = Jerzy = Георгий/Ерзый/Юрий; Laurynas = Wawrzyniec = Лаврентий/Вавржинец; Elžbieta = Alżbieta = Эльжбета/Елисавета.
- Surnames shift: Adžgauskas = Aczgowski = Acgowski = Azgowski = Ачговский/Аджговский. Village names too (Skraičionys = Skreyciany = Скрейцяны). Grep all variants.
- Gravestones: Polish inscriptions ("Ś.P.", "fundator", maiden name as "Wencow" = z Wenców); later replacement plates may carry misremembered dates.
- Watch for misreadings: an early mistake read Ачговский as "Лисовский" — re-check key surnames on a second crop.

## 7. Working rules learned
- Search systematically and record **negative results** with exact ranges (which book, images, years) — they prevent repeat work.
- Before claiming something is not online, check: catalog CSV, fond inventory, deanery copies, epaveldas, FamilySearch, and the researcher's own earlier extracts (spreadsheets, tree sites).
- Widowers/widows remarry, sometimes several times; a child may appear with a step-parent — check deaths and marriages before concluding parents.
- Keep one notes file per question (`notes/<topic>.md`), with a status/next-steps line; save after each finding. Report briefly in the user's language, with the next 1–2 options.
- Cite exact source refs: `LVIA fond/inv/file, image N, left/right page, entry no.`
