// Runs automatically on Render / Vercel each time you upload. You never need to edit it.
// It lists every photo and video in assets/Dec_17/ and writes photos.json for the page.
// Add or remove files in that folder, push, and the site picks up the change on its own.
// (Testing on your own computer? Run "node build.js" after adding photos.)
//
// File names (all parts optional):  0815_robotics_robot-arm-picks-a-block.jpg
//   0815        -> time 08:15
//   robotics    -> station: robotics, computing, iaet or day (default: day)
//   the rest    -> caption "Robot arm picks a block"
// Plain camera names such as IMG_1234.jpg work too (no caption).
const fs = require('fs');
const path = require('path');

const FOLDERS = ['assets/Dec_17', 'images'];   // images/ still works if you used it before
const STATIONS = ['robotics', 'computing', 'iaet', 'day'];
const IMG = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif'];
const VID = ['.mp4', '.webm', '.mov', '.m4v'];

const items = [];
for (const folder of FOLDERS) {
  const dir = path.join(__dirname, folder);
  if (!fs.existsSync(dir)) continue;
  for (const file of fs.readdirSync(dir).sort()) {
    if (file.startsWith('.')) continue;
    const ext = path.extname(file).toLowerCase();
    const type = IMG.includes(ext) ? 'image' : VID.includes(ext) ? 'video' : null;
    if (ext === '.heic' || ext === '.heif') console.warn(`WARNING ${file}: HEIC does not show in browsers. Re-save as JPG.`);
    if (!type) continue;
    const full = path.join(dir, file);
    if (!fs.statSync(full).isFile()) continue;
    if (fs.statSync(full).size > 25 * 1048576) console.warn(`WARNING ${file}: over 25 MB, will load slowly.`);

    let parts = path.basename(file, path.extname(file)).split(/[_]+/);
    let time = null, station = 'day';
    if (/^\d{4}$/.test(parts[0]) && +parts[0].slice(0, 2) < 24 && +parts[0].slice(2) < 60) {
      time = parts[0].slice(0, 2) + ':' + parts[0].slice(2); parts = parts.slice(1);
    }
    if (parts.length && STATIONS.includes(parts[0].toLowerCase())) { station = parts[0].toLowerCase(); parts = parts.slice(1); }
    let caption = parts.join(' ').replace(/-+/g, ' ').replace(/\s+/g, ' ').trim();
    if (/^(img|dsc|dscn|pxl|vid|mov|photo|image)?\s?[\d\s]+$/i.test(caption)) caption = '';
    if (caption) caption = caption[0].toUpperCase() + caption.slice(1);

    items.push({ src: folder + '/' + encodeURIComponent(file), type, station, time, caption });
  }
}
// newest first: by time in the name, then by file name
items.sort((a, b) => (b.time || '').localeCompare(a.time || '') || b.src.localeCompare(a.src));

fs.writeFileSync(path.join(__dirname, 'photos.json'), JSON.stringify({ updated: new Date().toISOString(), items }, null, 1));
console.log(`photos.json: ${items.length} photo(s) and video(s) from ${FOLDERS.join(', ')}`);
