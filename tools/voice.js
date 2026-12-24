// How the texts are written, measured against games written by people. See VOICE.md
// node tools/voice.js                 every kind of text, and what is off
// node tools/voice.js lines.json      a list of { t, k } or a map from old to new
// node tools/voice.js deal            deals a form to every text, to rewrite by. Writes voice.json where it is told: deal <file>
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const words = s => (s.match(/[\w'’{}]+/g) || []).length, sents = t => t.replace(/\s+/g, ' ').trim().split(/(?<=[.!?]["']?)\s+(?=["'A-Z{])/).filter(Boolean);
const KINDS = { talk: /(^|\.)(WANTS|ALSO|ALSOS|AFTER|AFTER2|AFTERS|PLEAS|JOBS|SEASON|STORIES|ERRANDS|ASIDES|QUIP|CALLS|LOST|KINLINES|SUNDRY|HARBOURS|QUARTERS|POSTS|NOBODY|BODY)\b/, riddle: /(^|\.)RIDDLES\b/, tag: /^ITEM / };
const kindOf = p => Object.keys(KINDS).find(k => KINDS[k].test(p)) || 'told';
// [least, most] in per cent of the lines, or in words. From the games written by people, with some room
const WANT = {
  talk: { kicker: [0, 14], several: [15, 62], long: [12, 60], short: [0, 24], mean: [8.5, 16], short_forms: [38, 90], body: [0, 4], number: [0, 7], ask: [15, 50] },
  tag: { kicker: [0, 9], several: [8, 38], long: [8, 50], short: [0, 32], mean: [6.5, 15], short_forms: [3, 30], body: [0, 2], number: [0, 6] },
  told: { kicker: [0, 14], several: [12, 55], long: [15, 60], short: [0, 22], mean: [8.5, 17], short_forms: [18, 70], body: [0, 4], number: [0, 6] },
  riddle: { kicker: [0, 12], several: [5, 50], long: [25, 80], short: [0, 12], mean: [10, 20], body: [0, 4] }
};
const NAMES = { kicker: 'ends on a short punchline', several: 'more than one sentence', long: 'sentences over 15 words', short: 'sentences of 5 words or fewer', mean: 'words in a sentence', short_forms: "says I'm, don't, it's", body: 'nobody, somebody, everybody', number: 'a number', ask: 'asks something' };
const NEVER = [[/\u2014|\u2013/, 'long dash'], [/\b(?:is not|isn't|was not|wasn't|are not|aren't)\b[^.;!?]{1,50}[.;,] (?:it's|it is|it was|they're|he's|she's|that's)\b/i, 'not X, it is Y'], [/\bnot (?:just|only|merely)\b[^.;!?]{1,50}\bbut\b/i, 'not only X but Y'], [/\btime flies\b|\bdoes(?:n't| not) count\b|\bscrape\b.*\b(?:black|burnt)|\bmake out ["']Dear\b|\bI'm sat\b|\bcome to that\b|\bsmells? (?:a bit )?of sheep\b/i, 'on one of the two lists'], [/\b(?:He|She|It|They) (?:has|have) (?:never|always)\b/, 'He has never']];
function measure(L) { const n = L.length || 1, S = L.map(sents), all = S.flat().map(words), pc = f => 100 * L.filter(f).length / n;
  const m = { kicker: 100 * S.filter(s => s.length > 1 && words(s.at(-1)) <= 7 && words(s.at(-1)) <= .75 * Math.max(...s.slice(0, -1).map(words))).length / n, several: 100 * S.filter(s => s.length > 1).length / n, long: 100 * all.filter(w => w > 15).length / (all.length || 1), short: 100 * all.filter(w => w <= 5).length / (all.length || 1), mean: all.reduce((a, b) => a + b, 0) / (all.length || 1),
    short_forms: pc(t => /[a-z]['’](?:s|t|re|ve|ll|d|m)\b/i.test(t)), body: pc(t => /\b(?:nobody|somebody|everybody|someone|everyone|no one)\b/i.test(t)), number: pc(t => /\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|forty|fifty|sixty|seventy|ninety)\b/i.test(t)), ask: pc(t => /\?/.test(t)) };
  const c = {}; L.forEach(t => { const k = (t.toLowerCase().match(/[a-z']+/g) || []).slice(0, 2).join(' '); c[k] = (c[k] || 0) + 1; }); m.first = Object.entries(c).filter(([, v]) => v > 3 && v / n > .03).map(([k, v]) => `${v} begin with "${k}"`); return m; }
const off = (k, m) => Object.entries(WANT[k] || {}).filter(([x, [a, b]]) => m[x] < a || m[x] > b).map(([x, [a, b]]) => `${NAMES[x]}: ${m[x].toFixed(x === 'mean' ? 1 : 0)}, wanted ${a} to ${b}`);
const never = t => NEVER.filter(([r]) => r.test(t)).map(x => x[1]);
function texts() { const E = require(root + '/engine.js'), where = {}, seen = new Set(), add = (t, p) => { (where[t] = where[t] || []).includes(p) || where[t].push(p); };
  const walk = (o, p, d) => { if (typeof o === 'string') return add(o, p); if (!o || typeof o !== 'object' || d > 7 || (d && seen.has(o))) return; if (d) seen.add(o); if (Array.isArray(o)) o.forEach((x, i) => walk(x, p + '.' + (x && x.id || i), d + 1)); else for (const k in o) walk(o[k], p + '.' + k, d + 1); };
  ITEMS.forEach(i => add(i.line, `ITEM ${i.at} ${i.id} [${i.fam}; ${i.tags.join(',')}]`)); for (const p in PLACE) walk(PLACE[p], p, 0);
  const files = ['data', 'below', 'places', 'kin', 'city', 'sea', 'night', 'finds', 'asks', 'city-asks', 'sea-asks', 'night-asks', 'helper', 'view'].map(f => f + '.js').filter(f => fs.existsSync(path.join(root, f)));
  for (const f of files) { let m = {}; try { m = require(path.join(root, f)); } catch (e) {} for (const k in m) if (!['ITEMS', 'BY', 'R', 'PLACE'].includes(k)) walk(m[k], k, 1); }
  const U = [], real = t => /[a-z]{2}.*\s.*[a-z]/i.test(t) && /^["“'A-Z{$<]|^\W/.test(t.trim()) && (/[.!?:"]$/.test(t.trim()) || t.split(' ').length > 4);
  for (const f of files) { const s = fs.readFileSync(path.join(root, f), 'utf8'), re = /\/\/ [^\n]*|'((?:[^'\\\n]|\\.)*)'|"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g, done = {}; let m;
    while (m = re.exec(s)) { if (m[0].startsWith('//')) continue; const q = m[0][0], b = m[1] ?? m[2] ?? m[3];
      if (q === '`' && (b.match(/\|/g) || []).length > 60) { for (const l of b.split('\n')) { const c = l.split('|'), t = c.length >= 7 && c[6].trim(); if (t && !done[t]) { done[t] = 1; U.push({ f, q: '|', t, p: (where[t] || ['ITEM ? ' + c[0].trim()])[0], r: c[5].trim() }); } } continue; }
      const t = b.replace(/\\(['"`\\])/g, '$1'); if (done[t] || !real(t) || /=>|\.png|\.webp|^\w+\+\w+$/.test(t)) continue; done[t] = 1; U.push({ f, q, t, p: (where[t] || ['? ' + s.slice(Math.max(0, m.index - 70), m.index).replace(/\s+/g, ' ')])[0] }); } }
  return U.map((u, i) => ({ id: i, ...u, k: kindOf(u.p) })); }
const FORMS = { talk: [['one breath', 42], ['a question, the reason inside it', 24], ['plain, no joke at all', 18], ['two sentences, the second as long as the first', 12], ['free', 4]], tag: [['a tag without a verb', 34], ['how it is used, kept or sold', 26], ['one whole sentence with a because, which, who, if or when in it', 26], ['two sentences', 9], ['free', 5]], told: [['one breath', 38], ['only what happened, no joke', 22], ['a reaction, as said aloud', 18], ['two sentences, the second as long as the first', 16], ['free', 6]], riddle: [['one long courteous sentence', 50], ['two sentences', 35], ['ends in a question', 15]] };
const draw = k => { let n = require('crypto').randomInt(FORMS[k].reduce((a, f) => a + f[1], 0)); return FORMS[k].find(f => (n -= f[1]) < 0)[0]; };
module.exports = { measure, off, never, texts, kindOf, WANT };
if (require.main === module) { const a = process.argv[2];
  if (a === 'deal') { const U = texts().map(u => ({ ...u, form: draw(u.k) })); fs.writeFileSync(process.argv[3] || 'voice.json', JSON.stringify(U)); console.log(U.length + ' texts dealt'); }
  else { const L = a ? (j => Array.isArray(j) ? j : Object.values(j).map(t => ({ t, k: process.argv[3] || 'told' })))(JSON.parse(fs.readFileSync(a, 'utf8'))) : texts(), by = {}; L.forEach(u => { const k = a ? u.k : `${u.f} ${u.k}`; (by[k] = by[k] || []).push(u); }); let wrong = 0;
    for (const k in by) { if (by[k].length < 25) continue; const m = measure(by[k].map(u => u.t)), o = off(by[k][0].k, m).concat(m.first); wrong += o.length; console.log(`${k} (${by[k].length}): ${o.length ? '\n  ' + o.join('\n  ') : 'fine'}`); }
    const bad = L.map(u => [u, never(u.t)]).filter(x => x[1].length); bad.slice(0, 40).forEach(([u, w]) => console.log(`${w.join(', ')}: ${u.t.slice(0, 110)}`)); if (bad.length > 40) console.log(`and ${bad.length - 40} more`); process.exit(wrong + bad.length ? 1 : 0); } }
