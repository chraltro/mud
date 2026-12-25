// Whole conversations, the way they are met at the counter: what somebody asks for, what you hand over, what they say to it, and what they come back with.
//   node tools/talk.js              looks for exchanges where the answer cannot follow from what was asked and given, in every place. check.js runs it too
//   node tools/talk.js home 40      prints 40 of them, drawn at random, to be read aloud. sea trouble 20: only one purpose. "night Spell": only one thing
// Every line in the game has been read on its own and found fine. What was wrong was the line before it, so this is how they are to be read.
const E = require('../engine.js');
const HID = ['hot', 'booze'], all = P => [...Object.entries(P.WANTS).flatMap(([t, l]) => l.map(x => [t, x])), ...(P.MORE || []).flatMap(m => Object.entries(m[1]).flatMap(([t, l]) => l.map(x => [t, x]))), ...Object.entries(P.PLEAS || {}).flatMap(([w, o]) => Object.entries(o).flatMap(([t, l]) => l.map(x => [t, x, w]))), ...Object.entries(P.SEASON || {}).flatMap(([e, l]) => l.map(x => [(P.EVENTS.find(v => v[0] === e) || [])[1], x, 0, e]))];
const rows = (P, t) => [(P.AFTER || {})[t], (P.AFTER2 || {})[t], ...((P.AFTERS || {})[t] || [])].filter(Boolean), sold = (p, t) => ITEMS.filter(i => i.at === p && i.tags.includes(t) && !(LOST[i.id] && LOST[i.id][2]));
// Words that only fit when you did not ask for it, or that say something about the thing. The lines in SAY are drawn blind, so none of them may stand there
const BLIND = /\b(new to me|only in stories|where on earth|(was|were)n't expecting|hadn't expected|never have thought|silly idea|made that up|how stupid|of course|who'd have thought|surpris|never (seen|heard of)|smells?|tastes?|heavy|half this size|pillow|on my arm|in my pocket|my own bag|wrap it|what it's for)\b/i;
function faults() {
  const bad = [];
  for (const p in PLACE) { const P = PLACE[p];
    for (const k of ['ok', 'first', 'far', 'love', 'hate']) P.SAY[k].forEach(t => { const m = t.match(BLIND); if (m) bad.push(`${p}, SAY.${k} is drawn blind and says "${m[0]}": ${t}`); }); if (P.SAY.first.some(t => !/double/i.test(t)) || P.SAY.far.some(t => !/four times/i.test(t)) || P.SAY.hate.some(t => !/half/i.test(t))) bad.push(`${p}: they have to say what they pay`);
    for (const t in P.STRETCH || {}) for (const x in P.STRETCH[t]) { const i = BY[x]; if (!i || i.at !== p || !i.tags.includes(t)) bad.push(`${p}, STRETCH.${t}: ${x} is not sold for that`); if (P.STRETCH[t][x].length > 100) bad.push(`STRETCH.${t}.${x}: too long`); }
    for (const t of [...Object.keys(P.WANTS), ...HID]) { const l = sold(p, t).map(i => i.id); if (!l.length) continue; if (!HID.includes(t) && l.length < 4) bad.push(`${p}: only ${l.length} things are ${t}`);
      rows(P, t).forEach(a => [...(a[4] || []), ...(a[5] || [])].forEach(x => { if (!l.includes(x)) bad.push(`${p}, after ${t}: ${x} is not sold for that, "${a[1]}"`); })); l.forEach(x => { const n = rows(P, t).filter(a => E.follows(a, x)).length; if (n < 2) bad.push(`${p}: only ${n} things can come of ${x} as ${t}`); }); }
  }
  return bad;
}
// Everything a sale can lead to, for one thing and one request
const pick = l => l[Math.floor(Math.random() * l.length)];
function talk(p, only) {
  const P = PLACE[p], G = E.newGame(), who = pick(PEOPLE.filter(q => q.at === p && STORIES[q.id])).id; if (p !== 'home') E.travel(G, p);
  const l = all(P).filter(([t, x, w]) => P.WANTS[t] && (!w || w === who) && (w || E.may(G, who, x)) && (!only || t === only || BY[only] && BY[only].tags.includes(t))), [t, ask, w, week] = pick(l), x = BY[only] ? BY[only] : pick(sold(p, t)); const hid = HID.find(h => x.tags.includes(h) && rows(P, h).length) || t, r = rows(P, hid).filter(a => E.follows(a, x.id) && E.may(G, who, a[1])), a = pick(r), odd = ((P.STRETCH || {})[t] || {})[x.id];
  const S = pick([0, 1]), say = s => E.say(s, x.id);
  if (!a) return talk(p, only); return `${PEOPLE.find(q => q.id === who).name}${week ? ` (${week})` : ''}: ${ask}\n   You: ${x.id}.\n   ${odd ? '*' : ' '}They: ${say(odd || pick(P.SAY[S ? 'first' : 'ok']))}\n    Later, about ${TAGNAME[a[0]]}: ${say(a[1])}\n    In the book: ${say('The {x}')} ${a[2]}.`;
}
if (require.main === module) {
  const [p, a, b] = process.argv.slice(2); if (!p) { const bad = faults(); console.log(bad.join('\n') || 'The answers follow from what was asked and given.'); process.exit(bad.length ? 1 : 0); }
  const n = +b || +a || 20, only = a && !+a ? a : ''; for (let i = 0; i < n; i++) console.log(talk(p, only) + '\n');
}
module.exports = { faults, talk, rows, sold, all };
