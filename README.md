# Lithuanian genealogy archives — research skill & tools

A Claude **skill**, method notes and small tools for family-history research in the
Lithuanian State Historical Archives (LVIA): metric books, revision lists (*revizijos*),
parishioner lists, premarital exams — as published on
[EAIS](https://eais.archyvai.lt) and [epaveldas.lt](https://www.epaveldas.lt).

*LT:* Claude įgūdis (skill), metodika ir įrankiai genealoginiams tyrimams LVIA šaltiniuose
(metrikų knygos, revizijos, parapijiečių sąrašai). Prisidėti kviečiami visi.

## What's inside
| Path | What it is |
|---|---|
| `skills/lithuanian-genealogy-archives/SKILL.md` | The skill: how Claude should find, read and interpret records |
| `skills/lithuanian-genealogy-archives/references/research-methods.md` | Full method: fonds, record types, reading scans, name variants, pitfalls |
| `skills/lithuanian-genealogy-archives/references/eais-download-method.md` | Getting full-resolution scans from EAIS (IIIF) and saving them to Google Drive |
| `catalog/` | Searchable list of LVIA files digitized in EAIS (29,565) and epaveldas.lt (4,581) |
| `tools/drive-uploader.js` | Browser snippet: fetch EAIS scans and upload them into a Drive folder |
| `tools/sort-scans-into-subfolders.gs` | Google Apps Script: sort many scans into subfolders by page number |

## Using the skill
- **Claude (claude.ai / desktop):** zip the folder `skills/lithuanian-genealogy-archives` and upload it in Claude's Skills settings, or ask Claude to add it for you.
- **Claude Code:** copy the folder to `~/.claude/skills/` (or `.claude/skills/` in a project).
- Keep the `catalog/` folder next to your research notes so Claude can filter it.
- Reading scans needs a browser tool (e.g. Claude in Chrome) with access to eais.archyvai.lt / epaveldas.lt.

Quick catalog search:
```bash
python3 -c "import csv;[print(r['fond'],r['inventory'],r['file_no'],r['file_title'][:90],r['url']) for r in csv.DictReader(open('catalog/lvia-eais.csv')) if 'Alytaus' in r['file_title'] and r['fond']=='3001']"
```

## Contributing
Corrections, new parishes' tips, better reading techniques and tools are welcome — see [CONTRIBUTING.md](CONTRIBUTING.md).
Please **do not add personal data of living people** (names with recent dates, private family trees).

## Licence
Code and texts: [MIT](LICENSE). The catalog is derived from LVIA's public list of digitized files (2026-07-13);
the archive records themselves belong to LVIA — follow the terms on EAIS and epaveldas.lt when reusing scans.
