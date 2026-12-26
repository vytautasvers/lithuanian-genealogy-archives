---
name: lithuanian-genealogy-archives
description: Use for family-history research in Lithuanian archives — LVIA/EAIS, epaveldas.lt and FamilySearch metric books, revision lists (revizijos), parishioner lists, premarital exams — finding, reading and interpreting 18th–20th c. records in Lithuanian, Polish, Latin and Russian.
---

# Lithuanian genealogy research

Helps a researcher trace families through records of the Lithuanian State Historical Archives (LVIA) published on **EAIS** (eais.archyvai.lt), **epaveldas.lt** and **FamilySearch** (familysearch.org). Reply in the user's language (often Lithuanian); keep notes and file structure in English, names in their original spelling.

## Start of a session
1. Read `references/research-methods.md` (the full method) and, if scans must be saved, `references/eais-download-method.md`.
2. Read the user's existing notes/tree for the family. Ask only for what is missing: surname(s) and their variants, parish, villages, known people with approximate dates, the open questions.
3. Find candidate sources in `catalog/lvia-eais.csv` and `catalog/lvia-epaveldas.csv` (filter with Python by fond, inventory, years and parish-name variants). Check the fond inventory (apyrašas) on EAIS, and the FamilySearch catalog, before concluding a record set is not online.

## Reading scans (needs a browser tool, e.g. Claude in Chrome)
- EAIS: `/repo-ext-api/inventories/<eais_id>` → artifact id → `/repo-ext-api/view/<eais_id>/<artifact_id>/lt/iiif/manifest` (fetch from a page on eais.archyvai.lt). Crop with IIIF `<service>/pct:x,y,w,h/<width>,/0/default.jpg`, show crops in a small HTML page in that tab, wait ≤10 s, screenshot.
- Scan efficiently: thumbnails → header strips (village/year headings) → margin strips (surnames in margins) → half pages at ~1400 px. Use a book's alphabetical index first if it has one.
- epaveldas: on an epaveldas.lt page, `fetch('/vepis-api/internal/findById?id=<fond>/<inv>/<file>')`, extract `arch-bucket/…/original/NNNN-*.jpg`, prefix with `/static/`.
- FamilySearch: use it for books missing from both catalogs (e.g. files of 604 inv. 10, 11, 13). The user signs in; search the catalog by place, note the DGS number, read page by page. No bulk download or scraping (site terms). Details: `references/research-methods.md`, section 4.
- Do not load remote JS libraries into pages; return short text from page JS.

## Interpreting
- Grep and read all name forms: Lithuanian / Polish / Latin / Russian (Ignas = Ignacy = Ignatius = Игнатий; Jurgis = Jerzy = Георгий/Ерзый; Laurynas = Wawrzyniec = Лаврентий). Surnames and village names vary in the same way.
- Ages drift by years; confirm with 3+ sources. Widows and widowers remarry; check deaths and marriages before fixing someone's parents.
- Re-read key surnames on a second, larger crop. Keep facts, readings and hypotheses clearly apart.

## Output
- Record each finding **and each negative result** (book, images, years searched) in a notes file per question.
- Cite exactly: `LVIA fond/inventory/file, image N, left/right page, entry no.` For FamilySearch add `DGS N, image N, ark`.
- Tell the user briefly: what was found, what it means, 1–2 next options. Do not publish, send or delete anything without the user's approval.
