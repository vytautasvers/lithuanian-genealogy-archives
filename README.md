# Lithuanian genealogy archives — research skill & tools

**[English](#english) · [Lietuvių](#lietuviškai)**

---

## English

A Claude **skill**, method notes and small tools for family-history research in the
Lithuanian State Historical Archives (LVIA): metric books, revision lists (*revizijos*),
parishioner lists, premarital exams — as published on
[EAIS](https://eais.archyvai.lt), [epaveldas.lt](https://www.epaveldas.lt) and, for some books, [FamilySearch](https://www.familysearch.org).

### What's inside
| Path | What it is |
|---|---|
| `skills/lithuanian-genealogy-archives/SKILL.md` | The skill: how Claude should find, read and interpret records |
| `skills/lithuanian-genealogy-archives/references/research-methods.md` | Full method: fonds, record types, reading scans, name variants, pitfalls |
| `skills/lithuanian-genealogy-archives/references/eais-download-method.md` | Getting full-resolution scans from EAIS (IIIF) and saving them to Google Drive |
| `catalog/` | Searchable list of LVIA files digitized in EAIS (29,565) and epaveldas.lt (4,581) |
| `tools/drive-uploader.js` | Browser snippet: fetch EAIS scans and upload them into a Drive folder |
| `tools/sort-scans-into-subfolders.gs` | Google Apps Script: sort many scans into subfolders by page number |

### Using the skill
- **Claude (claude.ai / desktop):** zip the folder `skills/lithuanian-genealogy-archives` and upload it in Claude's Skills settings, or ask Claude to add it for you.
- **Claude Code:** copy the folder to `~/.claude/skills/` (or `.claude/skills/` in a project).
- Keep the `catalog/` folder next to your research notes so Claude can filter it.
- Reading scans needs a browser tool (e.g. Claude in Chrome) with access to eais.archyvai.lt / epaveldas.lt.

Quick catalog search:
```bash
python3 -c "import csv;[print(r['fond'],r['inventory'],r['file_no'],r['file_title'][:90],r['url']) for r in csv.DictReader(open('catalog/lvia-eais.csv')) if 'Alytaus' in r['file_title'] and r['fond']=='3001']"
```

### Contributing
Corrections, tips for new parishes, better reading techniques and tools are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Please **do not add personal data of living people** (names with recent dates, private family trees).

### Licence
Code and texts: [MIT](LICENSE). The catalog is derived from LVIA's public list of digitized files (2026-07-13);
the archive records themselves belong to LVIA — follow the terms on EAIS and epaveldas.lt when reusing scans.

---

## Lietuviškai

Claude **įgūdis** (skill), metodikos aprašai ir nedideli įrankiai giminės istorijos tyrimams
Lietuvos valstybės istorijos archyvo (LVIA) šaltiniuose: metrikų knygose, revizijose,
parapijiečių sąrašuose, priešsantuokinėse apklausose — tokiuose, kokie paskelbti
[EAIS](https://eais.archyvai.lt), [epaveldas.lt](https://www.epaveldas.lt) ir, kai kurių knygų atveju, [FamilySearch](https://www.familysearch.org).

### Kas viduje
| Kelias | Kas tai |
|---|---|
| `skills/lithuanian-genealogy-archives/SKILL.md` | Pats įgūdis: kaip Claude turi rasti, skaityti ir interpretuoti įrašus |
| `skills/lithuanian-genealogy-archives/references/research-methods.md` | Visa metodika: fondai, įrašų tipai, skenų skaitymas, vardų ir pavardžių variantai, spąstai |
| `skills/lithuanian-genealogy-archives/references/eais-download-method.md` | Kaip parsisiųsti pilnos raiškos skenus iš EAIS (IIIF) ir išsaugoti juos Google Drive |
| `catalog/` | Paieškai tinkamas LVIA bylų sąrašas: suskaitmenintos EAIS (29 565) ir epaveldas.lt (4 581) |
| `tools/drive-uploader.js` | Naršyklės skriptas: paima EAIS skenus ir įkelia juos į Drive aplanką |
| `tools/sort-scans-into-subfolders.gs` | Google Apps Script: išrūšiuoja daug skenų į poaplankius pagal puslapio numerį |

### Kaip naudoti įgūdį
- **Claude (claude.ai / desktop):** suarchyvuokite aplanką `skills/lithuanian-genealogy-archives` į .zip ir įkelkite Claude Skills nustatymuose arba paprašykite Claude, kad jį pridėtų.
- **Claude Code:** nukopijuokite aplanką į `~/.claude/skills/` (arba į projekto `.claude/skills/`).
- Laikykite `catalog/` aplanką šalia savo tyrimo užrašų, kad Claude galėtų jį filtruoti.
- Skenams skaityti reikia naršyklės įrankio (pvz., Claude in Chrome) su prieiga prie eais.archyvai.lt / epaveldas.lt.

Greita paieška kataloge:
```bash
python3 -c "import csv;[print(r['fond'],r['inventory'],r['file_no'],r['file_title'][:90],r['url']) for r in csv.DictReader(open('catalog/lvia-eais.csv')) if 'Alytaus' in r['file_title'] and r['fond']=='3001']"
```

### Kaip prisidėti
Laukiami pataisymai, patarimai apie naujas parapijas, geresni skaitymo būdai ir įrankiai — žr. [CONTRIBUTING.md](CONTRIBUTING.md).
Prašome **nekelti gyvų žmonių asmens duomenų** (vardų su naujomis datomis, privačių giminės medžių).

### Licencija
Kodas ir tekstai: [MIT](LICENSE). Katalogas sudarytas iš viešo LVIA suskaitmenintų bylų sąrašo (2026-07-13);
patys archyviniai dokumentai priklauso LVIA — pakartotinai naudodami skenus, laikykitės EAIS ir epaveldas.lt sąlygų.
