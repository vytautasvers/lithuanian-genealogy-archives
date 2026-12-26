/**
 * Google Apps Script (example): move scans named <prefix>_NNNN.jpg from one Drive folder into section subfolders.
 * Configured here for LVIA 515/15/919 (1850 revision, Trakai county) — change PARENT_ID, FILE_RE and SECTIONS for your file.
 *
 * How to run: script.google.com → New project → paste → save → run `sortScans` (you approve Drive access yourself).
 * If the log says "Time limit reached, run again", run it again until it says "Done". Safe to re-run.
 */
const PARENT_ID = 'PUT_YOUR_DRIVE_FOLDER_ID_HERE'; // parent Drive folder that holds the scans
const FILE_RE = /^lvia-515-15-919_(\d{4})\.jpg$/; // file name pattern; group 1 = page number

// [subfolder name prefix, first image, last image]
const SECTIONS = [
  ['00 ', 1, 11],
  ['01 ', 12, 382],
  ['02 ', 383, 413],
  ['03 ', 414, 424],
  ['04 ', 425, 836],
  ['05 ', 837, 852],
  ['06 ', 853, 1209],
  ['07 ', 1210, 1268],
  ['08 ', 1269, 1705],
  ['09 ', 1706, 1734],
  ['10 ', 1735, 2176],
  ['11 ', 2177, 2183],
  ['12 ', 2184, 2567],
  ['13 ', 2568, 2599],
  ['14 ', 2600, 2611],
  ['15 ', 2612, 2626],
  ['16 ', 2627, 2661],
];

function sortScans() {
  const start = Date.now();
  const parent = DriveApp.getFolderById(PARENT_ID);

  // Find the subfolders by their "NN " prefix.
  const folders = {};
  const it = parent.getFolders();
  while (it.hasNext()) {
    const f = it.next();
    const prefix = f.getName().slice(0, 3);
    folders[prefix] = f;
  }
  for (const [prefix] of SECTIONS) {
    if (!folders[prefix]) throw new Error('Missing subfolder starting with "' + prefix + '"');
  }

  let moved = 0, skipped = 0;
  const files = parent.getFiles();
  while (files.hasNext()) {
    if (Date.now() - start > 5 * 60 * 1000) {
      Logger.log('Time limit reached after moving ' + moved + ' files. Run again.');
      return;
    }
    const file = files.next();
    const m = file.getName().match(FILE_RE);
    if (!m) { skipped++; continue; }
    const n = parseInt(m[1], 10);
    const section = SECTIONS.find(([, a, b]) => n >= a && n <= b);
    if (!section) { skipped++; continue; }
    file.moveTo(folders[section[0]]);
    moved++;
  }
  Logger.log('Done. Moved ' + moved + ' files, skipped ' + skipped + '.');
}

/** Optional check: counts files per subfolder and lists missing image numbers. */
function checkScans() {
  const parent = DriveApp.getFolderById(PARENT_ID);
  const seen = new Set();
  const it = parent.getFolders();
  while (it.hasNext()) {
    const f = it.next();
    let count = 0;
    const files = f.getFiles();
    while (files.hasNext()) {
      const m = files.next().getName().match(/_(\d{4})\.jpg$/);
      if (m) { seen.add(parseInt(m[1], 10)); count++; }
    }
    Logger.log(f.getName() + ': ' + count);
  }
  const loose = parent.getFiles();
  let looseCount = 0;
  while (loose.hasNext()) { loose.next(); looseCount++; }
  const missing = [];
  for (let i = 1; i <= 2661; i++) if (!seen.has(i)) missing.push(i);
  Logger.log('Files still in parent folder: ' + looseCount);
  Logger.log('Missing image numbers (' + missing.length + '): ' + missing.join(','));
}
