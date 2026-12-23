// Content check: node tools/check.js. data.js itself throws on an unknown name or a recipe used twice.
const d = require('../data.js'), b = require('../below.js'), bad = [];
const real = (x, where) => { if (!d.BY[x]) bad.push(`${where}: no such thing as ${x}`); };
if (d.ITEMS.length % 32) bad.push(`${d.ITEMS.length} things, which does not fill whole sheets of 32`);
d.ITEMS.forEach(i => { if (!d.FAM[i.fam]) bad.push(`${i.id}: unknown family ${i.fam}`); if (i.depth > 90) bad.push(`${i.id}: cannot be reached`); i.tags.forEach(t => { if (!d.WANTS[t] && !['hot', 'booze'].includes(t)) bad.push(`${i.id}: tag ${t} has no requests`); }); });
Object.keys(d.RIDDLES).forEach(x => real(x, 'riddle'));
d.PEOPLE.forEach(p => { if (!['stranger', 'nisse'].includes(p.id) && !d.STORIES[p.id]) bad.push(`${p.name} has no story`); });
Object.entries(d.STORIES).forEach(([k, s]) => s.steps.forEach(q => q[1].forEach(x => real(x, 'story of ' + k))));
Object.keys(d.WANTS).forEach(t => { if (!d.AFTER[t] || !d.AFTER2[t] || !d.TAGNAME[t] || !d.ALSO[t]) bad.push(`tag ${t}: missing an aftermath or a name`); });
d.EVENTS.forEach(e => { if (!d.WANTS[e[1]]) bad.push(`event ${e[0]}: unknown tag`); });
// the cellar: every lost thing has a voice and something it was last seen with, and no bait fits two of them
const bait = {}; Object.entries(b.LOST).forEach(([x, l]) => { real(x, 'lost'); if (d.BY[x] && d.BY[x].fam !== 'lost') bad.push(`${x} is not in the family lost`); l[1].forEach(q => { real(q, 'bait of ' + x); if (bait[q]) bad.push(`${q} brings up both ${bait[q]} and ${x}`); bait[q] = x; }); if (l[2] && !(l[3] && l[4])) bad.push(`${x}: the owner has nothing to say`); });
d.ITEMS.forEach(i => { if (i.fam === 'lost' && !b.LOST[i.id]) bad.push(`${i.id}: lost, but nobody is looking for it`); });
d.PEOPLE.forEach(p => { if (d.STORIES[p.id] && !Object.values(b.LOST).some(l => l[2] === p.id)) bad.push(`${p.name} has not lost anything`); });
Object.entries(b.QUIP).forEach(([p, q]) => { if (!d.PEOPLE.some(z => z.id === p)) bad.push(`quip: no such person ${p}`); Object.keys(q).forEach(x => real(x, 'quip of ' + p)); });
Object.keys(b.PAIR).forEach(k => k.split('+').forEach(x => real(x, 'pair ' + k))); Object.keys(b.LINES).forEach(x => real(x, 'changed line')); b.NOBODY.forEach(n => n[2].forEach(x => real(x, 'Nobody'))); b.NISSE.any.forEach(x => real(x, 'nisse'));
const wasted = Object.keys(b.PAIR).filter(k => { const r = d.R[d.key(...k.split('+'))]; return r && !d.START.includes(r); }); if (wasted.length) console.log('These pairs are recipes, their lines are never shown: ' + wasted.join(', '));
const text = JSON.stringify([b.LOST, b.QUIP, b.PAIR, b.DAYS, b.NOBODY, b.BODY, d.ITEMS.map(i => i.line)]); if (/\u2014|\u2013/.test(text)) bad.push('a long dash in the text');
console.log(bad.length ? bad.join('\n') : `Fine. ${d.ITEMS.length} things, ${Object.keys(d.R).length} recipes, ${d.PEOPLE.length} people, ${d.DEEDS.length} deeds.`); process.exit(bad.length ? 1 : 0);
