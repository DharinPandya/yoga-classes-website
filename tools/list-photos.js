// Lists the pictures inside /photos so the website can show them.
// GitHub runs this automatically whenever photos are added or removed.
const fs = require("fs"), path = require("path");
const root = path.join(__dirname, ".."), out = {};
for (const dir of fs.readdirSync(path.join(root, "photos")).sort()) {
  const full = path.join(root, "photos", dir);
  if (!fs.statSync(full).isDirectory()) continue;
  out[dir] = fs.readdirSync(full).filter(f => /\.(jpe?g|png|webp|gif)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true })).slice(0, 50);
}
fs.writeFileSync(path.join(root, "js/photos.js"), "window.PHOTOS = " + JSON.stringify(out, null, 1) + ";\n");
