// Content check: node tools/check.js. data.js itself throws on an unknown name or a recipe used twice.
const d = require('../data.js'), bad = [];
const real = (x, where) => { if (!d.BY[x]) bad.push(`${where}: no such thing as ${x}`); };
if (d.ITEMS.length % 32) bad.push(`${d.ITEMS.length} things, which does not fill whole sheets of 32`);
d.ITEMS.forEach(i => { if (!d.FAM[i.fam]) bad.push(`${i.id}: unknown family ${i.fam}`); if (i.depth > 90) bad.push(`${i.id}: cannot be reached`); i.tags.forEach(t => { if (!d.WANTS[t] && !['hot', 'booze'].includes(t)) bad.push(`${i.id}: tag ${t} has no requests`); }); });
Object.keys(d.RIDDLES).forEach(x => real(x, 'riddle'));
d.PEOPLE.forEach(p => { if (p.id !== 'stranger' && !d.STORIES[p.id]) bad.push(`${p.name} has no story`); });
Object.entries(d.STORIES).forEach(([k, s]) => s.steps.forEach(q => q[1].forEach(x => real(x, 'story of ' + k))));
Object.keys(d.WANTS).forEach(t => { if (!d.AFTER[t] || !d.AFTER2[t] || !d.TAGNAME[t]) bad.push(`tag ${t}: missing an aftermath or a name`); });
d.EVENTS.forEach(e => { if (!d.WANTS[e[1]]) bad.push(`event ${e[0]}: unknown tag`); });
console.log(bad.length ? bad.join('\n') : `Fine. ${d.ITEMS.length} things, ${Object.keys(d.R).length} recipes, ${d.PEOPLE.length} people, ${d.DEEDS.length} deeds.`); process.exit(bad.length ? 1 : 0);
