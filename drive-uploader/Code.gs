/**
 * Brain AutoSim -> Google Drive uploader (Google Apps Script web app).
 *
 * The app sends your submitted alphas here after you sign in; this script saves them as a CSV in
 * your Drive folder. It runs as YOU, so the file lands in your own Drive using your own storage.
 * Only requests that carry the TOKEN below are accepted.
 */
const FOLDER_ID = '1Ztg4awxxUICcgu0u689CvsjJAOdp6G4f';        // your Drive folder
const TOKEN = 'PUT_A_LONG_RANDOM_TEXT_HERE';                     // same value as the DRIVE_TOKEN GitHub secret

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (TOKEN === 'PUT_A_LONG_RANDOM_TEXT_HERE' || d.token !== TOKEN) return reply({ ok: false, error: 'unauthorized' });
    const name = String(d.filename || 'BrainAlphas_submitted.csv').replace(/[^A-Za-z0-9_.-]/g, '_').slice(0, 100);
    const folder = DriveApp.getFolderById(FOLDER_ID);
    const existing = folder.getFilesByName(name);
    if (existing.hasNext()) existing.next().setContent(String(d.csv || ''));   // same file, refreshed each login
    else folder.createFile(name, String(d.csv || ''), MimeType.CSV);
    return reply({ ok: true, count: d.count });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

function doGet() { return reply({ ok: true, info: 'Brain AutoSim uploader is running.' }); }

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
