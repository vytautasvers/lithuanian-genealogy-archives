# LVIA digitized files catalog

Generated from LVIA's list of digitized files "LVIA suskaitmenintos bylos EAIS ir E-pavelde" (2026-07-13).

- `lvia-eais.csv` — 29,565 files published in EAIS. `url` = direct link to the scans (`https://eais.archyvai.lt/repo-ext/view/<eais_id>`).
- `lvia-epaveldas.csv` — 4,581 files published on epaveldas.lt (mostly parish metric books). No links; find them on epaveldas.lt by fond / inventory / file number (object id `<fond>/<inventory>/<file>`).

Columns: `fond` = fondo nr., `inventory` = apyrašo nr., `file_no` = apsk. vnt. nr., `years` = chronologinės ribos, `images` = vaizdų sk.

Useful fonds: 3001–3007 (diocese metric books, parishioner lists), 604 (Vilnius consistory: deanery copies of metric books), 515 (Vilnius gubernija treasury: revision lists 1795–1858), 768 (1897 census), 1218 (Lutheran churches), 1236 (Suvalkai gubernija).

Search example: `grep -i "<parish>" lvia-eais.csv | grep -i "surašym"`
