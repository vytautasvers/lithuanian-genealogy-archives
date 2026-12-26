# How to download full-resolution scans from EAIS

Tested 2026-11 on LVIA 3001/1/33–38 and fond 515 revision lists. Needs a browser that can run page JavaScript (e.g. Claude in Chrome).

1. EAIS file page: `https://eais.archyvai.lt/repo-ext/view/<eais_id>` (from `catalog/lvia-eais.csv` in this repo).
2. Artifact (book) id: `GET https://eais.archyvai.lt/repo-ext-api/inventories/<eais_id>` → `artifact.id`.
   If `artifact` is null, the file has no online viewer (e.g. 3001/1/37), even if the catalog lists it.
3. IIIF v3 manifest: `GET https://eais.archyvai.lt/repo-ext-api/view/<eais_id>/<artifact_id>/lt/iiif/manifest`
   (fetch from an eais.archyvai.lt page; the manifest API has no CORS for other origins).
4. Each canvas → image service id, e.g. `.../iiif/2/102%2F...%2FPREVIEW_COPY%2F2%2FLVIA_KV_3001_1_38_0001.jp2`.
   Full-resolution JPG: `<service>/full/full/0/default.jpg` (same as `max`; ~1–2.5 MB per page, e.g. 5374×4263).
   Image URLs DO allow CORS, so they can be fetched from any page (e.g. a Google Drive tab).
5. Upload to Google Drive: open the target Drive folder in the browser, fetch images in page JS and
   dispatch a synthetic drop (DataTransfer with File objects) on the folder view. Drive queues the uploads;
   keep the tab open until "uploads complete", then verify the file list against the expected page numbers.

File naming: `lvia-<fond>-<inventory>-<file>_<page4>.jpg`, e.g. `lvia-3001-1-38_0001.jpg`.

## Throttled multi-tab version (2026-11-26)
`tools/drive-uploader.js` (repo root) — paste into a Drive folder tab, then call
`eaisToDrive({key:'515-15-62', folderTitle:'LVIA 515-15-62', base:'<service base ending in %2F>', stem:'LVIA_515_15_62', pad:5, from:1, to:126})`.
- Waits while Drive shows more than 24 pending uploads (keeps browser memory low).
- Uses a Web Worker timer, so background tabs are not throttled.
- Fond 515 files use 5-digit page numbers in the image names (`..._00001.jp2`); fond 3001 uses 4 digits.
- A big file can be split across several tabs pointing at the same Drive folder (different `from`/`to`).
- Verify: scroll the Drive list to the end (Drive loads 50 rows at a time), then compare file names against 1..N.

## Lessons (2026-11-26, revision lists run)
- Chrome freezes background tabs: 9 parallel Drive tabs stalled and became unreachable for the extension. Use ONE visible tab.
- From a parent Drive folder, dropping files onto a subfolder row uploads into that subfolder — one in-page loop can fill many folders without navigating.
- If a dropped file name already exists, Drive shows an "Upload options" dialog; drops made while it is open are lost. Auto-click "Upload" (Replace) in the loop, then re-verify.
- EAIS image fetches can fail for a stretch (hundreds of pages); retry with back-off and re-run the failed pages.
- Verify with a full scroll inventory per folder (Drive lazy-loads ~50 rows); spot-check with Drive search for the exact file name.

## Moving many files inside Drive (2026-11-27)
- Drive's web list is not reliably in name order for files uploaded at different times (e.g. 0457 is followed by 0600), so Shift-click range selection picks the wrong files. Selecting files one by one while scrolling is too slow for thousands of files.
- Use a small Google Apps Script instead (`tools/sort-scans-into-subfolders.gs`): it moves files by their page number and can also list missing pages. The Drive owner runs it, because it needs their Drive permission.
