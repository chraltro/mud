// Puts a mark made from its content on the address of every script, stylesheet and picture, wherever it is named. node tools/stamp.js
// Without it a slow line can give the player a new page with an old engine. check.js says so when it has been forgotten.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const md5 = b => crypto.createHash('md5').update(b).digest('hex').slice(0, 8), seen = {};
// The pictures have marks too, everywhere they are named: a picture is asked for once, and again only when it has been painted anew
const PIC = /\b((?:icons|scenes)\/[\w-]+\.webp)(?:\?v=\w+)?/g, there = f => fs.existsSync(path.join(root, f)), pics = t => t.replace(PIC, (_, f) => there(f) ? `${f}?v=${seen[f] = seen[f] || md5(fs.readFileSync(path.join(root, f)))}` : f);
const HREF = /((?:script src|stylesheet" href)=")([\w-]+\.(?:js|css))(?:\?v=\w+)?"/g;
function stamped() {
  const out = Object.fromEntries(fs.readdirSync(root).filter(f => /\.(js|css)$/.test(f) && f !== 'sw.js').map(f => [f, pics(read(f))])), mark = f => `${f}?v=${md5(out[f])}`;
  const page = pics(read('index.html')).replace(HREF, (_, a, f) => `${a}${mark(f)}"`), code = [...page.matchAll(/(?:script src|stylesheet" href)="([\w-]+\.(?:js|css)\?v=\w+)"/g)].map(m => m[1]);
  return { ...out, 'index.html': page, 'sw.js': pics(read('sw.js')).replace(/^const CODE = .*$/m, () => `const CODE = [${code.map(f => `'${f}'`).join(', ')}]; // written by tools/stamp.js`) };
}
module.exports = { stamped, stale: () => Object.entries(stamped()).filter(([f, t]) => t !== read(f)).map(([f]) => f) };
if (require.main === module) for (const [f, t] of Object.entries(stamped())) if (t !== read(f)) { fs.writeFileSync(path.join(root, f), t); console.log(f, 'has new marks'); }
