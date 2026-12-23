// Puts a mark made from its content on the address of every script and stylesheet, in index.html and in sw.js. node tools/stamp.js
// Without it a slow line can give the player a new page with an old engine. check.js says so when it has been forgotten.
const fs = require('fs'), path = require('path'), crypto = require('crypto'), root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const mark = f => `${f}?v=${crypto.createHash('md5').update(read(f)).digest('hex').slice(0, 8)}`;
const HREF = /((?:script src|stylesheet" href)=")([\w-]+\.(?:js|css))(?:\?v=\w+)?"/g;
function stamped() {
  const page = read('index.html').replace(HREF, (_, a, f) => `${a}${mark(f)}"`), code = [...page.matchAll(/(?:script src|stylesheet" href)="([\w-]+\.(?:js|css)\?v=\w+)"/g)].map(m => m[1]);
  return { 'index.html': page, 'sw.js': read('sw.js').replace(/^const CODE = .*$/m, () => `const CODE = [${code.map(f => `'${f}'`).join(', ')}]; // written by tools/stamp.js`) };
}
module.exports = { stamped, stale: () => Object.entries(stamped()).filter(([f, t]) => t !== read(f)).map(([f]) => f) };
if (require.main === module) for (const [f, t] of Object.entries(stamped())) if (t !== read(f)) { fs.writeFileSync(path.join(root, f), t); console.log(f, 'has new marks'); }
