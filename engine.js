// Rules only, no drawing. Every action changes the save and returns what happened.
if (typeof module !== 'undefined') { Object.assign(globalThis, require('./data.js'), require('./below.js'), require('./places.js'), require('./kin.js')); for (const p of ['city', 'sea', 'night']) if (require('fs').existsSync(__dirname + `/${p}.js`)) Object.assign(globalThis, require(`./${p}.js`)); Object.assign(globalThis, require('./finds.js')); }
const pick = a => a[Math.floor(Math.random() * a.length)];
// A name inside a sentence: "The {x}" becomes "The kettle", but also "The pea", "Tomorrow" and "Under the bed" instead of "The the pea"
const OWN = /^(The|A|An) /, BARE = new Set(['Tomorrow', 'Yesterday', 'Sundry', 'Monday', 'Thursday', 'Midnight', 'Father', 'Mother', 'Aunt Inger', 'Under the bed', 'Once upon a time', 'Not tired', 'Half past two', 'Page four', 'Two cups', 'Another meeting', 'One percent', 'One that got away', "St Elmo's fire", "Davy Jones' locker", "That man's name", "An honest day's work", 'His dignity', 'His bearings', 'What she said', 'What she got up for']);
const NAME = /^(Monday|Thursday|Father|Mother|Sundry|Aunt Inger|North Pole|St Elmo|Davy Jones|Big Bang|Milky Way|[A-Z]{2})/, small = x => NAME.test(x) ? x : x[0].toLowerCase() + x.slice(1);
const say = (s, x) => s.replace(/\b([Tt]he) \{x\}/g, (m, t) => OWN.test(x) || BARE.has(x) ? (t === 'The' ? x : small(x)) : `${t} ${small(x)}`)
  .replace(/\b([Yy]our|[Mm]y|[Hh]er|[Hh]is|[Tt]hat|[Tt]his|[Aa]n?) \{x\}/g, (m, t) => `${t} ${small(OWN.test(x) ? x.replace(OWN, '').replace(/^./, c => c.toUpperCase()) : x)}`).replace(/\{x\}/g, () => small(x)).replace(/\{X\}/g, () => x);
const FULL = 7; // failed mixes a visitor will sit through

const EDITION = 4; // raise it whenever a save changes shape: the browser then keeps a copy of the shop as it was before
// Brings an older save up to date with content added since
function fix(S) {
  if (S.ed > EDITION) throw Error('from a later version'); S.ed = EDITION;
  S.place = PLACE[S.place] ? S.place : 'home'; S.at = S.at || {}; S.tow = S.tow || ['home']; S.trunk = (S.trunk || []).filter(x => BY[x]); S.sib = S.sib || {}; // where the shop is, what the other places look like, where it can go, what is in the trunk, the shops across the street
  if (S.net && !BY[S.net.id]) S.net = null; S.was = S.was || {};
  S.folk = S.folk || {}; ['hint', 'warm', 'asked', 'deeds', 'good', 'rep'].forEach(k => S[k] = S[k] || {}); S.riddles = S.riddles || 0; S.evNext = S.evNext || S.sales + 6;
  PEOPLE.forEach(p => { const f = S.folk[p.id] = S.folk[p.id] || { bag: [], love: 0, hate: 0, next: null }; if (f.bag.length || S.vis.some(v => v && v.p === p.id)) f.met = 1; f.step = f.step || 0; f.rest = f.rest || 0; });
  S.low = S.low || { open: 0, trips: 0, ask: [] }; ['tried', 'clue', 'hint', 'warm'].forEach(k => S.low[k] = S.low[k] || {}); // the cellar
  S.back = S.back || {}; S.seen = S.seen || {}; S.nob = S.nob || 0; S.end = S.end || 0; S.goose = S.goose || 0; S.cards = S.cards || 0; // given back, seen once, how far Nobody has got, the ending
  if (S.seen.deeds === undefined) S.seen.deeds = Object.keys(S.deeds).length; // how many of them have been read in the book
  S.gone = S.gone || { n: 0, max: 0, at: 0 }; // how often the player has been away for more than five minutes, and the longest time
  for (const k in S.tried) if (R[k]) delete S.tried[k]; // a mix that failed then may work now
  for (const k in S.mixes) if (!R[k] || !S.got[R[k]]) delete S.mixes[k]; // a recipe that has been taken out or makes something else now
  if (S.clue) Object.keys(S.clue).forEach(x => { if (clueFor(S, x) !== S.clue[x] || (S.hint[x] && !fits(S, x, S.hint[x]))) ['clue', 'hint', 'warm'].forEach(k => delete S[k][x]); });
  S.pit = S.pit || { at: 0, hole: [], known: {}, row: 0 }; S.bench = S.bench || {}; S.trips = S.trips || {}; // the hole, what the bench has said, who has come home with nothing
  S.works = Object.assign({ q: {}, done: {}, next: 0, min: 0 }, S.works); // the wire, the calls that have been put through, when the next one comes, how much of the minutes you have
  S.how = S.how || {}; for (const x in S.got) if (!S.how[x]) S.how[x] = 'o'; // how each thing came and after how many sales: m12. The letters are at enter()
  reps(S);
  return S;
}
// s was here from the start, m mixed, a out of one thing alone, c crate, l from below, d dug up, r from the bench, x brought home, o older than the list
function enter(S, id, how) { S.got[id] = 1; S.how[id] = how + S.sales; }
const empty = () => ({ coins: 0, got: {}, mixes: {}, tried: {}, clue: {}, sold: {}, fresh: {}, vis: [], news: {}, sales: 0, lost: 0, misses: 0, turn: 0, won: 0 });
function open1st(S) { // a place nobody has been to: four things, and three people who have seen the sign
  S.how = S.how || {}; here(S).START.forEach(x => enter(S, x, 's')); fix(S); const [who, tag] = here(S).FIRST;
  S.vis = [visitor(S, who, reach(S).own[tag] ? tag : ''), null, null]; S.vis[1] = visitor(S); S.vis[2] = visitor(S); return S;
}
const newGame = () => open1st({ v: 1, t: 0, made: Date.now(), folk: {}, streak: 0, best: 0, place: 'home', ...empty() });
// The boat ties a rope to the shop. trunk: up to four things that come along
function travel(S, to, trunk = S.trunk) {
  if (to === S.place || !PLACE[to]) return S; const b = S.at[S.place] = {}; LOCAL.forEach(k => { b[k] = S[k]; delete S[k]; });
  const n = S.at[to]; delete S.at[to]; S.place = to; S.trunk = trunk.slice(0, TRUNK); S.streak = 0; S.t = Date.now(); if (n) { Object.assign(S, n); return fix(S); } Object.assign(S, empty()); return open1st(S);
}
// The next place the captain could take the shop to: [place, what it costs], once there is enough on the shelf here
// The fourth part is there when he cannot: he needs something that pulls, and Sundry has to be up to mind the goose
function nextTow(S) { const p = Object.values(PLACE).find(p => p.TOW && openTo(p.id) && p.TOW.from === S.place && !S.tow.includes(p.id)), T = p && p.TOW; if (!p || count(S) < T.need || (T.after && !S[T.after])) return null; return [p.id, T.cost, T.wants && !S.got[T.wants] ? T.not : T.say, T.wants && !S.got[T.wants]]; }
function payTow(S) { const n = nextTow(S); if (!n || n[3] || S.coins < n[1]) return false; S.coins -= n[1]; S.tow.push(n[0]); S.t = Date.now(); return true; }
const count = S => Object.keys(S.got).length;
// A machine that does nothing until what it needs has been invented, and a mix that waits for one
const asleep = (S, x) => !!BY[x].wakes && !S.got[BY[x].wakes] && !along(S, BY[x].wakes), runs = (S, k) => { if (EVEN[k]) return true; const [a, b] = k.split('+'); return !asleep(S, a) && !asleep(S, b); };
// Invented somewhere else, and here all the same
const along = (S, x) => INVENT.includes(x) && !!BY[x] && BY[x].at !== S.place && !!((S.at[BY[x].at] || {}).got || {})[x];
// Mixes still to be found with this thing: [with what is on the shelf now, in total]
function left(S, id) {
  let now = 0, all = 0;
  if (BY[id].at !== S.place) return [0, 0]; // from somewhere else
  BY[id].uses.forEach(([o, r]) => { if (!S.got[r]) { all++; if (S.got[o] && runs(S, key(id, o))) now++; } }); (ONE[id] || []).forEach(r => { if (!S.got[r]) { all++; now++; } });
  return [now, all];
}
// how many things on the shelf would make x say something. x is not finished while there are any
const stirs = (S, x) => BY[x].own ? Object.keys(WONDER).filter(k => { const [a, b] = k.split('+'); return (a === x || b === x) && S.got[a] && S.got[b] && !S.tried[k]; }).length : 0;
function openMixes(S) { return Object.keys(R).filter(k => { const [a, b] = k.split('+'); return S.got[a] && S.got[b] && !S.got[R[k]] && runs(S, k); }); }
// How far away things are, counted in mixes: 0 on the shelf, 1, or 2. Nothing further is ever asked for.
// own, one, near: the tags that can be served with 0, up to 1 and up to 2 mixes. have: the things themselves
function reach(S) {
  const far = {}, own = {}, one = {}, near = {}, have = {}; for (const x in S.got) far[x] = 0;
  for (const k in R) { const [a, b] = k.split('+'); if (far[a] === 0 && far[b] === 0 && far[R[k]] === undefined && runs(S, k)) far[R[k]] = 1; }
  for (const a in here(S).ONE) if (far[a] === 0) ONE[a].forEach(r => { if (far[r] === undefined) far[r] = 1; });
  for (const k in R) { const [a, b] = k.split('+'), x = far[a], y = far[b]; if (far[R[k]] === undefined && ((x === 0 && y === 1) || (x === 1 && y === 0) || (x === 1 && a === b)) && runs(S, k)) far[R[k]] = 2; }
  for (const a in here(S).ONE) if (far[a] === 1) ONE[a].forEach(r => { if (far[r] === undefined) far[r] = 2; });
  for (const x in far) if (!asleep(S, x)) { have[x] = 1; // what does not work is no use to anybody
    BY[x].tags.forEach(t => { near[t] = 1; if (far[x] < 2) one[t] = 1; if (!far[x]) own[t] = 1; }); }
  return { own, one, near, have, far };
}
// Nobody's next wish, if he may have one now
function wish(S) {
  if (!S.low.open || !home(S)) return null;
  if (!S.nob) return S.riddles >= 8 ? { want: '@nothing', text: NOTHING } : null;
  const n = NOBODY[S.nob - 1]; return n && !S.body && Object.keys(S.back).length >= n[0] && n[2].some(x => S.got[x]) ? { any: n[2], nob: S.nob, text: n[1] } : null;
}
function visitor(S, who, tag) {
  const P = here(S), WANTS = P.WANTS, EVENTS = P.EVENTS, ALSO = P.ALSO, inn = S.vis.filter(Boolean), { own, one, near, have, far } = reach(S);
  const most = S.sales < 3 ? 0 : count(S) < 24 ? 1 : 2, ok = t => WANTS[t] && (most > 1 ? near : one)[t]; // easy at first: what is on the shelf, then one mix away, then two
  const free = PEOPLE.filter(p => p.at === S.place && (p.from || 0) <= S.sales && !inn.some(v => v.p === p.id) && S.last !== p.id);
  let text, back;
  if (!who && S.last !== 'stranger' && !inn.some(v => v.p === 'stranger')) {
    const w = wish(S); if (w && Math.random() < .3) { S.folk.stranger.met = 1; return { p: 'stranger', tag: '', back: '', left: FULL + 9, ...w }; }
  }
  // a week in December, once a year
  const d = new Date(); if (!who && home(S) && d.getMonth() === 11 && d.getDate() > 19 && d.getDate() < 28 && S.seen.nisse !== d.getFullYear() && S.sales > 2 && NISSE.any.some(x => S.got[x]) && Math.random() < .25) {
    S.seen.nisse = d.getFullYear(); S.folk.nisse.met = 1; return { p: 'nisse', tag: '', any: NISSE.any, nisse: 1, text: NISSE.text, back: '', left: FULL + 5 };
  }
  // somebody who needs exactly what opens the pit, the bench or the road, as soon as it is one mix away
  if (!who && (yardOpen() || !home(S)) && !inn.some(v => v.any)) {
    const n = ERRANDS.findIndex((e, i) => !S.seen['errand' + i] && PEOPLE.some(p => p.id === e.p && p.at === S.place) && far[e.want] < (home(S) ? 2 : 3) && !S.got[e.want] && e.when(S) && S.last !== e.p && !inn.some(v => v.p === e.p)); if (n >= 0 && Math.random() < .5) { S.folk[ERRANDS[n].p].met = 1; return { p: ERRANDS[n].p, tag: '', any: [ERRANDS[n].want], errand: n, text: ERRANDS[n].text, back: '', left: FULL + 5 }; }
  }
  // somebody who comes seldom, and is not quite like the others
  const Q = P.RARE; if (!who && Q && S.sales >= Q.from && (S.rare || 0) <= S.sales && !inn.some(v => v.any) && Q.any.some(x => S.got[x]) && Math.random() < .12) {
    S.rare = S.sales + Q.every; S.folk[Q.p].met = 1; return { p: Q.p, tag: '', any: Q.any, odd: 1, text: pick(Q.text), back: '', left: FULL + 5 };
  }
  // somebody you know from another place, on holiday
  if (!who && P.GUESTS && S.sales > 14 && Math.random() < .05) {
    const g = P.GUESTS.filter(([p, t]) => S.folk[p] && S.folk[p].met && ok(t) && S.last !== p && !inn.some(v => v.p === p || v.tag === t)); if (g.length) { const [p, t, x] = pick(g); return { p, tag: t, text: x, back: '', left: FULL + 3 }; }
  }
  // now and then the stranger, with a riddle about something on the shelf or one mix away
  if (!who && S.sales >= 9 && S.last !== 'stranger' && !inn.some(v => v.want) && Math.random() < .16) {
    const one = {}; openMixes(S).forEach(k => one[R[k]] = 1);
    const q = Object.keys(RIDDLES).filter(x => BY[x].at === S.place && !S.asked[x] && (S.got[x] || one[x]));
    if (q.length) { const x = pick(q); S.asked[x] = 1; S.folk.stranger.met = 1; return { p: 'stranger', tag: '', want: x, text: (kin(S).length && !S.table && Math.random() < .4 ? pick(KINLINES) + ' ' : '') + RIDDLES[x], back: '', left: FULL + 5 }; }
  }
  // the next part of somebody's story, once the shelf can answer it
  if (!who && S.sales >= 4 && !inn.some(v => v.any) && Math.random() < .22) {
    const p = pick(free.filter(q => { const f = S.folk[q.id], s = STORIES[q.id] && STORIES[q.id].steps[f.step]; return s && f.bag.length && f.rest <= S.turn && s[1].some(x => have[x]); }));
    if (p) { const s = STORIES[p.id].steps[S.folk[p.id].step]; return { p: p.id, tag: '', any: s[1], text: s[0], back: '', left: FULL + 5 }; }
  }
  if (!who) { // someone with a complaint comes first
    const b = free.filter(p => { const n = S.folk[p.id].next; return n && n.turn <= S.turn && ok(n.tag); });
    if (b.length && Math.random() < .75) { const p = pick(b), n = S.folk[p.id].next; who = p.id; tag = n.tag; text = n.text; back = n.item; S.folk[p.id].next = null; }
    else { // whoever is missing something you have found drops by more often
      const m = free.filter(p => Object.keys(LOST).some(x => LOST[x][2] === p.id && S.got[x] && !S.back[x]));
      who = pick(m.length && Math.random() < .3 ? m : free).id;
    }
  }
  // while something is going on in the village, that is mostly what they come for
  if (!tag && S.ev) { const t = EVENTS[S.ev.i][1]; if (ok(t) && !inn.some(v => v.tag === t) && Math.random() < .6) tag = t; }
  if (!tag) {
    const used = inn.map(v => v.tag), all = Object.keys(WANTS).filter(t => !used.includes(t));
    // most of the three can be served as things stand
    const hard = inn.filter(v => v.tag && !own[v.tag]).length;
    const a = all.filter(t => own[t]), n = all.filter(t => !own[t] && (most > 1 ? near : most ? one : own)[t]);
    tag = pick((hard >= (most > 1 ? 2 : 1) || !n.length || Math.random() < .5) && a.length ? a : n.length ? n : a.length ? a : Object.keys(WANTS).filter(t => own[t]));
    // later on they get particular: two things at once, from something you could have within two mixes
    if (!text && S.sales >= 20 && !inn.some(v => v.also) && Math.random() < Math.min(.4, S.sales / 200)) {
      const o = {}; for (const x in far) if (BY[x].tags.includes(tag) && !(x in S.back) && !asleep(S, x)) BY[x].tags.forEach(t => { if (t !== tag && ALSO[t]) o[t] = (o[t] || 0) + 1; });
      const p = Object.keys(o); if (p.length) { S.folk[who].met = 1; const also = pick(p); return { p: who, tag, also, text: pick(WANTS[tag]) + ' ' + ALSO[also], back: '', left: FULL + 2 }; }
    }
  }
  S.folk[who].met = 1;
  if (S.end && home(S) && Math.random() < .3) text = pick(HELLO) + ' ' + (text || pick(WANTS[tag])); // they know the name now
  return { p: who, tag, text: text || pick(WANTS[tag]), back: back || '', left: FULL };
}
function price(S, id, pid) {
  const it = BY[id], p = PEOPLE.find(q => q.id === pid), n = S.sold[id] || 0, far = it.at !== S.place;
  let c = 4 + it.depth * 3, why = 'ok';
  if (!n) { c *= far ? 4 : 2; why = far ? 'far' : 'first'; } else if (n > 1) c /= Math.min(n, 4);
  if (it.tags.includes(p.love)) { c *= 2; why = 'love'; }
  if (it.tags.includes(p.hate)) { c /= 2; why = 'hate'; }
  if (S.ev && it.tags.includes(here(S).EVENTS[S.ev.i][1])) c *= 2;
  return { c: Math.max(1, Math.round(c)), why };
}
// The first thing found of a family is its picture
function reps(S) { ITEMS.forEach(i => { if (S.got[i.id] && !S.rep[i.fam]) S.rep[i.fam] = i.id; }); return S.rep; }
const fits = (S, a, b) => { const r = R[key(a, b)]; return !!r && !S.got[r] && runs(S, key(a, b)); }; // these two still make something new
// A clue shows a family by its picture, and people take the picture for the answer. When it is not, the clue has to say so
const wrong = (S, x) => { const r = S.clue[x] && S.rep[S.clue[x]]; return r && !fits(S, x, r) ? r : ''; };
// Everything on the shelf that the clue could mean, as far as the player can know
function could(S, x, y) {
  const h = S.hint[x], k = key(x, y); if (!S.clue[x] || BY[y].fam !== S.clue[x] || S.tried[k] || S.mixes[k] || wrong(S, x) === y || !left(S, y)[1]) return false;
  return !h || (h === x ? y === x : y !== x && y[0] === h[0]);
}
function clueFor(S, id) {
  const o = BY[id].uses.filter(([x, r]) => S.got[x] && !S.got[r] && runs(S, key(id, x)));
  if (!o.length) return null;
  if (S.clue[id] && o.some(([x]) => BY[x].fam === S.clue[id])) return S.clue[id];
  return BY[o[0][0]].fam;
}
// Something new on the shelf: a streak that grows, clues that have done their work, and whether it is the first of its kind
function gain(S, r, how = 'm') {
  enter(S, r, how); S.fresh[r] = 1; S.streak++; const woke = Object.keys(S.got).filter(x => BY[x].wakes === r);
  if (here(S).DEAD && here(S).DEAD[r]) { for (const k in S.tried) if (R[k]) delete S.tried[k]; }
  const ev = here(S).EVENTS.findIndex(e => e[2] === r); if (ev >= 0) { S.ev = { i: ev, left: 9 }; S.evLast = ev; } // the machines start, and that is what everybody talks about
  S.best = Math.max(S.best, S.streak);
  const bonus = Math.min(S.streak, 6); S.coins += bonus;
  Object.keys(S.clue).forEach(x => { if (clueFor(S, x) !== S.clue[x]) { delete S.clue[x]; delete S.hint[x]; delete S.warm[x]; } else if (S.hint[x] && S.got[R[key(x, S.hint[x])]]) { delete S.hint[x]; S.warm[x] = 0; } });
  const first = ITEMS.filter(i => i.fam === BY[r].fam && S.got[i.id]).length === 1, won = r === here(S).WIN; if (won && !S.won) S.won = Date.now();
  return { bonus, streak: S.streak, won, first, ...woke.length && { woke } };
}
// One thing alone: the machine in the city, the net at sea, the lamp in the night
const aloneCost = S => S.place === 'city' ? 3 + Math.floor(count(S) / 10) : 0, lampCost = S => 2 + Math.floor(count(S) / 14); // the net is free, the lamp costs oil every time it is turned down
const itches = (S, id) => BY[id].at === S.place && (ONE[id] || []).some(r => !S.got[r]); // it has something in it, and says so when you hold it
function alone(S, id) {
  const A = here(S).ALONE, out = BY[id].at === S.place && ONE[id], c = aloneCost(S); S.t = Date.now();
  if (BY[id].at !== S.place) return { type: 'no', text: pick(A.abroad) };
  if (S.was[id] && S.place !== 'night' && !itches(S, id)) return { type: 'no', text: pick(A.again) };
  if (S.coins < c) return { type: 'poor', text: A.poor };
  S.coins -= c; S.was[id] = 1; if (!out) return { type: 'none', text: pick(A.none) };
  const items = out.filter(x => !S.got[x]); return { type: 'new', items, all: out, ...items.map(x => gain(S, x, 'a')).reduce((a, b) => ({ bonus: a.bonus + b.bonus, streak: b.streak, won: a.won || b.won, first: a.first || b.first }), { bonus: 0, streak: 0 }) };
}
const TIDE = 9; // mixes and sales until the tide has turned
function cast(S, id) { if (S.net) return false; S.net = { id, left: TIDE }; S.t = Date.now(); return true; }
function haul(S) { if (!S.net || S.net.left > 0) return null; const id = S.net.id; S.net = null; return { from: id, ...alone(S, id) }; }
// The closed shop across the street. id: what is left on the doorstep, or nothing
function across(S, id) {
  const A = here(S).ACROSS, n = S.sib[S.place] || 0, s = A && A.steps[n]; S.t = Date.now(); if (!A) return null;
  if (!s) return { type: 'done' }; if (!s.when(S)) return { type: 'wait' }; if (s.touch) return { type: 'touch', step: s }; if (!id) return { type: 'ask', step: s };
  if (!s.any.includes(id)) return { type: 'no', step: s, item: id }; stepOver(S); return { type: 'yes', step: s, item: id };
}
function stepOver(S) { S.sib[S.place] = (S.sib[S.place] || 0) + 1; S.t = Date.now(); }
const pass = S => { for (const x of [S.net, S.trip]) if (x && x.left > 0) x.left--; }; // time, as it is counted here: one mix or one sale
function mix(S, a, b) {
  const k = key(a, b), r = R[k], P = here(S); S.t = Date.now(); pass(S); delete S.fresh[a]; delete S.fresh[b]; const off = [a, b].find(x => asleep(S, x));
  if (BY[a].at !== S.place || BY[b].at !== S.place) return { type: 'lost', text: P.SAY.abroad && pick(P.SAY.abroad) }; // things out of the trunk do not mix with anybody here
  if (S.mixes[k]) return { type: 'known', item: r }; if (r && !S.got[r] && !runs(S, k)) { S.tried[k] = 1; return { type: 'wonder', text: say(pick(P.SAY.asleep), off) }; } if (WONDER[k]) { S.tried[k] = 1; return { type: 'wonder', text: WONDER[k] }; } // nothing comes of it, and it costs nobody any patience
  const told = [[a, b], [b, a]].find(([x, y]) => S.clue[x] === BY[y].fam); // this mix followed a clue
  if (S.tried[k]) return { type: 'again', clue: told ? [told[0], S.clue[told[0]], told[1]] : S.clue[a] ? [a, S.clue[a]] : S.clue[b] ? [b, S.clue[b]] : null };
  if (r) {
    S.mixes[k] = 1;
    if (S.got[r]) { S.coins += 1; return { type: 'other', item: r, text: PAIR[a + '+' + b] || PAIR[b + '+' + a] }; }
    return { type: 'new', item: r, ...gain(S, r) };
  }
  if (BY[a].fam === 'lost' || BY[b].fam === 'lost') return { type: 'lost' }; // other people's things are left alone, at no cost
  S.tried[k] = 1; S.streak = 0; S.misses++;
  // twice in the right family and still wrong: the clue gives up its first letter
  let sharper = null;
  for (const [x, y] of [[a, b], [b, a]]) if (!sharper && S.clue[x] === BY[y].fam && !S.hint[x] && (S.warm[x] = (S.warm[x] || 0) + 1) >= 2) {
    const o = BY[x].uses.find(([p, r]) => S.got[p] && !S.got[r] && BY[p].fam === S.clue[x] && runs(S, key(x, p))); if (o) { S.hint[x] = o[0]; sharper = [x, S.clue[x]]; }
  }
  // the thing without a clue speaks first, so every miss adds something
  const order = S.clue[a] && !S.clue[b] ? [b, a] : [a, b]; let clue = null;
  if (sharper) clue = sharper; else for (const x of order) { const c = clueFor(S, x); if (c) { S.clue[x] = c; clue = [x, c]; break; } }
  if (told && !sharper) clue = [told[0], S.clue[told[0]], told[1]]; // the answer is about the clue that was followed
  const gone = [];
  S.vis.forEach((v, i) => { if (--v.left <= 0) gone.push(i); });
  return { type: 'miss', text: (!off && PAIRS[k]) || pick(told ? P.SAY.near : P.SAY.miss), clue, gone };
}
function leave(S, i) { S.lost++; if (S.vis[i].any) S.folk[S.vis[i].p].rest = S.turn + 5; S.last = S.vis[i].p; S.vis[i] = null; S.vis[i] = visitor(S); S.t = Date.now(); }
function offer(S, i, id) {
  const v = S.vis[i], it = BY[id], f = S.folk[v.p], P = here(S), SAY = P.SAY; S.t = Date.now(); pass(S);
  const quip = (QUIP[v.p] || {})[id], fresh = quip && !S.seen[v.p + id], q = t => fresh ? (S.seen[v.p + id] = 1, quip) : t;
  if (LOST[id] && LOST[id][2] === v.p && !S.back[id]) { // it was theirs all along
    const c = 75, l = LOST[id]; S.back[id] = v.p; delete S.fresh[id]; S.coins += c; S.turn++; S.last = v.p; f.news = `Has ${small(id)} back.`; if (v.any && !v.nob) f.rest = S.turn + 2;
    S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c, why: 'back', text: l[3], mem: l[4], item: id };
  }
  if (LOST[id] && LOST[id][2]) { v.left--; return { type: 'no', text: pick(['That is not mine. I would remember.', 'Somebody is missing that. It is not me.', 'No. But I know the feeling.']), gone: v.left <= 0 }; }
  if (it.at === S.place && asleep(S, id) && !v.want) return { type: 'no', text: pick(SAY.dead), dead: 1 }; // nobody minds being asked
  if (v.want === '@nothing') { v.left--; return { type: 'no', text: pick(MINE.nothing), gone: v.left <= 0 }; }
  if (v.nob) {
    if (!v.any.includes(id)) { v.left--; return { type: 'no', text: q(pick(['That is for somebody.', 'Somebody else would like that.', 'Look me up. I am all over your book.'])), gone: v.left <= 0 }; }
    const n = NOBODY[v.nob - 1]; S.nob++; if (v.nob === NOBODY.length) S.body = id; S.sales++; S.turn++; S.last = 'stranger'; S.coins += 111; f.bag.push(id); f.news = S.body ? BODY[id] : n[3];
    S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: 111, why: 'nobody', text: S.body ? 'Oh.' : 'Yes. That is mine.', line: S.body ? BODY[id] : n[3], item: id };
  }
  if (v.nisse) {
    if (!v.any.includes(id)) { v.left--; return { type: 'no', text: 'That is no porridge.', gone: v.left <= 0 }; }
    S.seen.fed = 1; S.coins += 124; S.sales++; S.turn++; f.bag.push(id); f.news = NISSE.thanks; S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: 124, why: 'nisse', text: 'Hm. Good.' };
  }
  if (v.errand !== undefined) {
    const E = ERRANDS[v.errand]; if (!v.any.includes(id)) { v.left--; return { type: 'no', text: say(pick(SAY.notit), id), gone: v.left <= 0 }; }
    S.seen['errand' + v.errand] = 1; S.coins += E.pays; S.sales++; S.turn++; S.last = v.p; f.bag.push(id); if (f.bag.length > 12) f.bag.shift(); f.news = E.news; tick(S); S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: E.pays, why: 'errand', text: E.yes };
  }
  if (v.odd) {
    const Q = P.RARE; if (!v.any.includes(id)) { v.left--; return { type: 'no', text: pick(Q.no), gone: v.left <= 0 }; }
    S.coins += Q.pays; S.sales++; S.turn++; S.last = v.p; f.bag.push(id); if (f.bag.length > 12) f.bag.shift(); f.news = pick(Q.news); S.seen[v.p] = (S.seen[v.p] || 0) + 1; const leaf = P.MINUTES && S.works.min < P.MINUTES.length ? ++S.works.min : 0; if (leaf) S.works.unread = 1; S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: Q.pays, why: 'odd', text: pick(Q.yes), leaf };
  }
  if (v.want) {
    if (id !== v.want) { v.left--; return { type: 'no', text: say(pick(SAY.wrong), id), gone: v.left <= 0 }; }
    const c = 40 + it.depth * 12; S.coins += c; S.sales++; S.turn++; S.riddles++; S.last = 'stranger'; f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = `The answer was ${small(id)}.`; S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'riddle', text: say(pick(SAY.riddle), id) };
  }
  if (v.any) {
    if (!v.any.includes(id)) { v.left--; return { type: 'no', text: say(pick(SAY.notit), id), gone: v.left <= 0 }; }
    f.step++; const end = f.step >= 3, c = 30 + it.depth * 9 + (end ? 200 : 0);
    S.coins += c; S.sales++; S.turn++; S.last = v.p; f.rest = S.turn + 4; f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = end ? STORIES[v.p].end : `Got ${small(id)}. Will be back about it.`; tick(S); S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'story', end, text: q(say(pick(SAY.story), id)) };
  }
  if (!it.tags.includes(v.tag) || (v.also && !it.tags.includes(v.also))) { v.left--; return { type: 'no', text: q(say(pick(SAY.no), id)), gone: v.left <= 0 }; }
  let { c, why } = price(S, id, v.p); if (v.also) c *= 2;
  S.coins += c; S.sales++; S.turn++; S.sold[id] = (S.sold[id] || 0) + 1; delete S.fresh[id]; (S.good[v.tag] = S.good[v.tag] || {})[id] = 1;
  const p = PEOPLE.find(q => q.id === v.p);
  if (it.tags.includes(p.love)) f.love = 1; if (it.tags.includes(p.hate)) f.hate = 1;
  f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
  const t = ['hot', 'booze'].find(q => it.tags.includes(q)) || v.tag, af = Math.random() < .5 ? P.AFTER2[t] : P.AFTER[t], guest = p.at !== S.place;
  if (guest) ; else if (af === P.AFTER.hot) f.home = 'burnt'; else if (f.home === 'burnt' && it.tags.includes('shelter')) f.home = 'new';
  f.news = `${say('The {x}', id)} ${af[2]}.`; S.news[t] = (S.news[t] || 0) + 1;
  f.next = !guest && P.WANTS[af[0]] && Math.random() < .8 ? { tag: af[0], text: say(af[1], id), item: id, turn: S.turn + 1 } : null;
  S.last = v.p;
  const text = q(say(pick(why === 'first' && !it.depth ? SAY.plain : SAY[why]), id)); tick(S);
  S.vis[i] = null; S.vis[i] = visitor(S);
  return { type: 'sold', c, why, text };
}
// one sale further on: does something start or stop in the village?
function tick(S) {
  if (S.ev) { if (--S.ev.left <= 0) { S.ev = null; S.evNext = S.sales + 9; } return; }
  if (S.sales < S.evNext || S.sales < 12) return;
  const { own } = reach(S), EVENTS = here(S).EVENTS, o = EVENTS.map((e, i) => i).filter(i => !EVENTS[i][2] && own[EVENTS[i][1]] && i !== S.evLast);
  if (o.length) { S.ev = { i: pick(o), left: 7 }; S.evLast = S.ev.i; }
}
// The next crate. In some places the fourth part of its line is something you have to have first, and the fifth is why
const nextCrate = S => here(S).CRATES.find(c => !S.got[c[0]]), crateWaits = (S, c) => c && c[3] && !S.got[c[3]] ? c[4] : '';
function buy(S, id) { const C = here(S).CRATES.find(x => x[0] === id), c = C[1]; if (S.got[id] || S.coins < c || crateWaits(S, C)) return false; S.coins -= c; enter(S, id, 'c'); S.fresh[id] = 1; S.t = Date.now(); return true; }
const openOnes = S => Object.keys(here(S).ONE || {}).filter(a => S.got[a] && ONE[a].some(r => !S.got[r]));
const rumourCost = S => 6 + Math.floor(count(S) / 4);
// The next mix on the shortest way to a thing, from what is on the shelf: [a, b], or [a] for one thing alone
function toward(S, want) {
  const c = {}, how = {}, put = (x, n, w) => { if (c[x] === undefined || n < c[x]) { c[x] = n; how[x] = w; ch = 1; } }; let ch = 1; for (const x in S.got) c[x] = 0;
  while (ch) { ch = 0; for (const k in R) { const [a, b] = k.split('+'); if (c[a] !== undefined && c[b] !== undefined && runs(S, k)) put(R[k], 1 + c[a] + (a === b ? 0 : c[b]), [a, b]); } for (const a in ONE) if (c[a] !== undefined) ONE[a].forEach(x => put(x, 1 + c[a], [a])); }
  if (!c[want]) return null; let w = how[want]; for (let n = 0; n < 40; n++) { const m = w.find(x => c[x]); if (!m) return w; w = how[m]; } return null;
}
// What you have at home and could not explain has a name here. Said once, when you find it
function twin(S, id) { const t = (here(S).TWINS || {})[id]; if (!t || S.seen['twin ' + id] || !((S.at.home || {}).got || {})[t[0]]) return ''; S.seen['twin ' + id] = 1; return t[1]; }
// What the page in the manual still wants that is not on the shelf
function lacking(S) {
  const T = topics(S), x = home(S) ? null : Object.keys(T).find(x => S.bench[x] !== 1); if (!x) return []; const has = y => S.got[y] || along(S, y);
  return [...has(x) ? [] : [x], ...T[x].needs && !has(T[x].needs) ? [T[x].needs] : [], ...T[x].groups.filter(g => !g.some(has)).map(g => g[0])];
}
function rumour(S) {
  const o = openMixes(S), c = rumourCost(S), l = o.length ? o : openOnes(S); if (!l.length || S.coins < c) return null;
  S.coins -= c; S.t = Date.now(); const w = lacking(S).map(x => toward(S, x)).find(w => w && l.includes(w.length > 1 ? key(...w) : w[0]));
  if (w && (crateWaits(S, nextCrate(S)) || Math.random() < .5)) return w; // when he will not bring more before it is done, he is interested in getting it done
  return pick(l).split('+'); // one name alone: something for the machine, the net or the lamp
}
// He asked for nothing and got it
function nothing(S, i) { S.nob = 1; S.riddles++; S.turn++; S.t = Date.now(); S.last = 'stranger'; S.folk.stranger.news = 'There was nobody under the hood.'; S.vis[i] = null; S.vis[i] = visitor(S); }

/* ---------- the cellar: a rope, a hole, and things that were last seen with other things ---------- */
const shelf = S => ITEMS.filter(i => (S.got[i.id] || (S.trunk.includes(i.id) && i.at !== S.place) || along(S, i.id)) && i.id !== 'Sundry' && // he is in the book, and not for sale
  !(i.fam === 'lost' && S.back[i.id]));
const ropeCost = S => 6 + Object.keys(LOST).filter(x => S.got[x]).length * 3;
const ready = S => home(S) && !!S.body && !S.end, lostHere = S => Object.keys(LOST).filter(x => BY[x].at === S.place);
function asks(S) { // the three that are talking
  if (ready(S)) return S.low.ask = ['Sundry'];
  const can = x => x !== 'Sundry' && !S.got[x] && LOST[x][1].some(b => S.got[b]) && (!(here(S).DEEP || []).includes(x) || Object.keys(S.back).length >= 3), a = S.low.ask = S.low.ask.filter(can);
  const all = lostHere(S).filter(x => can(x) && !a.includes(x));
  while (a.length < 3 && all.length) { const own = !a.some(x => LOST[x][2]), p = all.filter(x => !!LOST[x][2] === own), x = pick(p.length ? p : all); a.push(x); all.splice(all.indexOf(x), 1); }
  return a;
}
function lower(S, id) {
  const L = S.low, c = ropeCost(S), DOWN = here(S).DOWN; S.t = Date.now(); if (L.tried[id]) return { type: 'again', text: pick(DOWN.again) }; if (S.coins < c) return { type: 'poor' };
  if (id === 'Mud' && home(S)) { if (S.got.Sundry) return { type: 'again', text: 'He is up here now.' }; S.coins -= c; if (!ready(S)) { S.seen.tug = 1; return { type: 'tug', text: DOWN.tug[0] }; } return { type: 'sundry' }; }
  S.coins -= c; const x = lostHere(S).find(x => !S.got[x] && LOST[x][1].includes(id));
  if (x) { enter(S, x, 'l'); S.fresh[x] = 1; ['clue', 'hint', 'warm'].forEach(k => delete L[k][x]); asks(S); return { type: 'up', item: x }; }
  // Nothing. But one of the voices gives something away: first what kind of thing it was last with, later the first letter
  L.tried[id] = 1; const fam = BY[id].fam, a = asks(S).filter(x => LOST[x]), bait = x => LOST[x][1].find(b => S.got[b]); let hit = null;
  for (const x of a) if (!hit && L.clue[x] === fam && !L.hint[x] && (L.warm[x] = (L.warm[x] || 0) + 1) >= 2) { L.hint[x] = LOST[x][1].find(b => S.got[b] && BY[b].fam === fam)[0]; hit = x; }
  if (!hit) { const n = a.filter(x => !L.clue[x]); hit = n.find(x => LOST[x][1].some(b => S.got[b] && BY[b].fam === fam)) || n[0]; if (hit) L.clue[hit] = BY[LOST[hit][1].find(b => S.got[b] && BY[b].fam === fam) || bait(hit)].fam; }
  return { type: 'none', text: pick(DOWN.none), hit };
}
function ending(S) { S.end = Date.now(); enter(S, 'Sundry', 'l'); S.t = Date.now(); S.low.ask = []; }
// Somebody looked after things while the player was away
// Only counted. Nobody mentions it yet. log: the last forty times it was five hours or more, [from, to, what lay in the till]
function gone(S, now = Date.now()) { const g = S.gone, from = Math.max(S.t, g.at), ms = now - from; if (!S.t || !(ms > 3e5)) return; g.n++; g.max = Math.max(g.max, ms); g.at = now; if (ms >= 18e6) g.log = [...g.log || [], [from, now, 0]].slice(-40); }
function away(S, now = Date.now()) { const h = (now - S.t) / 36e5; if (!(S.low.open || S.end) || !(h >= 5)) return null; const c = Math.min(240, 20 + Math.round(h * 6)), l = (S.gone.log || []).at(-1); S.coins += c; S.t = now; if (l && now - l[1] < 6e4) l[2] = c; return { c, text: S.end && home(S) ? ABSENT.open : ABSENT.shut }; }
const today = (S, now = new Date()) => { const d = DAYS.find(([t]) => t(now)), k = now.toDateString(); if (!d || S.seen.day === k) return null; S.seen.day = k; return d; };

/* ---------- the pit, the bench and the road: what cannot be mixed. Words and tables are in finds.js ---------- */
const yard = S => home(S) && yardOpen() && !!(S.got.Spade || S.got.Museum || S.got.Map), NEAR = 6, REACH = 1.1; // metres from which it rings, and within which you have it
const lying = (S, g) => g.in.filter(x => !S.got[x]), openGround = S => GROUND.filter(g => S.got[g.need]), nextGround = S => openGround(S).find(g => lying(S, g).length);
// A hole starts where there is still something to find, and has one thing in every layer from there. The first one always has the same
function hole(S) {
  const top = nextGround(S), P = S.pit; if (!top) return P.hole = [], null; P.at = top.from; P.end = 0;
  return P.hole = openGround(S).filter(g => g.from >= top.from && lying(S, g).length).map(g => { const l = lying(S, g), old = l.filter(x => P.known[x]), x = S.got['Glass pear'] ? pick(old.length && Math.random() < .7 ? old : l) : g.from ? pick(l) : 'Glass pear'; return { x, d: P.known[x] || Math.round((g.from + 3 + Math.random() * (g.to - g.from - 5)) * 10) / 10 }; });
}
const digging = S => S.pit.hole.some(h => !h.gone && h.d + REACH > S.pit.at) && !S.pit.end; // is there still a point in this hole
const costAt = m => (GROUND.find(g => m < g.to) || GROUND[GROUND.length - 1]).cost;
const ring = S => { const h = S.pit.hole.find(h => !h.gone && h.d + REACH > S.pit.at); return h && h.d - S.pit.at < NEAR ? Math.max(0, 1 - Math.max(0, h.d - S.pit.at) / NEAR) : 0; }; // 0 to 1, how loud
// d metres further down. Every whole metre is paid for as it is reached
function dig(S, d) {
  const P = S.pit, floor = Math.max(...openGround(S).map(g => g.to)), to = Math.min(P.at + d, floor); let ev = null; S.t = Date.now();
  while (Math.floor(P.at) < Math.floor(to)) { const c = costAt(P.at); if (S.coins < c) { ev = { type: 'poor' }; break; } S.coins -= c; P.spent = (P.spent || 0) + c; P.at = Math.floor(P.at) + 1; }
  if (!ev) { P.at = to; if (to >= floor) { P.end = 1; ev = { type: 'end', need: (GROUND.find(g => !S.got[g.need]) || {}).need || '' }; } }
  const h = P.hole.find(h => !h.gone && h.d + REACH < P.at); if (h) { h.gone = 1; P.known[h.x] = h.d; P.row = 0; ev = { type: 'through', m: Math.round(h.d) }; } // it is remembered, and lies at the same depth in the next hole
  return ev;
}
function letGo(S) { const P = S.pit, h = P.hole.find(h => !h.gone && Math.abs(h.d - P.at) <= REACH); if (!h) return { type: 'none' }; h.gone = 1; P.row++; delete P.known[h.x]; return { type: 'new', item: h.x, ...gain(S, h.x, 'd') }; }

// In the city the bench is a page out of the manual, and it wants one thing out of each of three groups
const topics = S => here(S).BENCH || (home(S) ? BENCH : {}), onBench = S => Object.keys(topics(S)).filter(x => S.got[x] && S.bench[x] !== 1), knows = (S, x) => !topics(S)[x].needs || !!S.got[topics(S)[x].needs];
const benchOpen = S => home(S) ? yard(S) && !!S.got.Museum : !!here(S).BENCH;
function page(S, x, three) { // three things against a page with holes in it
  const B = topics(S)[x], P = here(S); S.t = Date.now(); if (!knows(S, x)) return { type: 'wait', text: pick(P.NOTYET) }; if (S.coins < B.cost) return { type: 'poor' }; S.coins -= B.cost;
  const ok = B.groups.map(g => three.findIndex(y => g.includes(y))), hits = ok.filter(n => n >= 0).length; if (hits === 3) { S.bench[x] = 1; return { type: 'new', item: B.make, text: B.done, ...gain(S, B.make, 'r') }; }
  const n = B.else.findIndex(e => e[0].every(g => ok[g] >= 0) && three.some((y, i) => !ok.includes(i) && e[1].includes(y))); if (n >= 0) { const again = S.bench[x] === 'e' + n; S.bench[x] = 'e' + n; if (!again) S.coins += B.cost; return { type: 'belief', text: B.else[n][2], c: again ? 0 : B.cost, ok }; }
  const g = B.groups.find((g, i) => ok[i] < 0), t = g.find(y => S.got[y]) || g[0]; return { type: 'no', hits, text: P.HITS[hits], fam: BY[t].fam, ok };
}
// three: what you put beside it
function study(S, x, three) {
  if (!home(S)) return page(S, x, three); const B = BENCH[x]; S.t = Date.now(); if (!knows(S, x)) return { type: 'wait', text: pick(NOTYET) }; if (S.coins < B.cost) return { type: 'poor' }; S.coins -= B.cost;
  if (B.settle) { S.bench[x] = 1; const glow = three.filter(y => B.shine.includes(y)).length >= 2; if (glow) S.seen.glow = 1; return { type: 'settled', text: glow ? B.glow : B.settle }; }
  const hits = three.filter(y => B.right.includes(y)); if (hits.length === 3) { S.bench[x] = 1; return { type: 'new', item: B.make, text: B.done, ...gain(S, B.make, 'r') }; }
  const n = B.else.findIndex(e => three.every(y => e[0].includes(y))); if (n >= 0) { const again = S.bench[x] === 'e' + n; S.bench[x] = 'e' + n; S.seen.wrong = 1; if (!again) S.coins += B.cost; return { type: 'belief', text: B.else[n][1], c: again ? 0 : B.cost }; } // people pay to see it
  const more = B.right.find(y => S.got[y] && !three.includes(y)); return { type: 'no', hits: hits.length, text: HITS[hits.length], fam: more && BY[more].fam };
}

const goers = S => Object.keys(TRIPS).filter(p => S.folk[p].met && !S.got[TRIPS[p].find]).slice(0, 3);
function send(S, who, id) {
  const T = TRIPS[who], p = PEOPLE.find(q => q.id === who), t = BY[id].tags; S.t = Date.now(); if (S.trip) return { type: 'out' };
  if (t.includes(p.hate)) { S.folk[who].hate = 1; return { type: 'hate', text: ROAD.hate.replace('{who}', p.name) }; } if (S.coins < T.cost) return { type: 'poor' };
  S.coins -= T.cost; const love = t.includes(p.love); if (love) S.folk[who].love = 1; S.trip = { who, id, left: love ? LONG / 2 : LONG }; return { type: 'gone', text: T.go };
}
function back(S) {
  const t = S.trip; if (!t || t.left > 0) return null; const T = TRIPS[t.who]; S.trip = null; S.t = Date.now();
  if (!BY[t.id].tags.includes(T.tag)) { S.trips[t.who] = 1; return { type: 'none', who: t.who, text: T.no }; } delete S.trips[t.who]; return { type: 'new', who: t.who, item: T.find, text: T.back, ...gain(S, T.find, 'x') };
}
const aside = (S, who) => yard(S) && ASIDES.find(a => a[2] === who && !S.seen[a[0]] && a[1](S)) || null; // said once, by that person, when they have just bought something

/* ---------- the works: the wire, the exchange and the minutes. Words are in city.js ---------- */
const works = S => !!here(S).QUARTERS, quarter = (S, id) => here(S).QUARTERS.find(q => q.id === id), LATER = 6; // sales until the letter comes
// How far each part of the city is: dark, open (there is a wire, and they want something), given, trouble (there is a letter), well
function state(S, id) { const w = S.works.q[id]; return !w ? 'dark' : !w.id ? 'open' : w.ok ? 'well' : S.turn >= w.turn ? 'trouble' : 'given'; }
const lit = S => Object.keys(S.works.q).length, pull = S => lit(S) >= 4 && !S.works.wheel && !S.works.dark; // four of them pull at the wheel, and somebody has to decide
const nextWire = S => S.got.Wire && !pull(S) ? here(S).QUARTERS.find(q => !S.works.q[q.id]) : null;
function layWire(S) { const q = nextWire(S); S.t = Date.now(); if (!q) return null; if (S.coins < q.cost) return { type: 'poor' }; S.coins -= q.cost; S.works.q[q.id] = {}; return { type: 'lit', q }; }
const bad = (S, id) => { const q = quarter(S, id), t = BY[S.works.q[id].id].tags, k = q.bad && Object.keys(q.bad).find(k => k === 'any' || t.includes(k)); return k && q.bad[k]; };
// one of yours, and everybody there gets one. The same again when it has gone wrong
function supply(S, id, x) {
  const q = quarter(S, id), w = S.works.q[id], st = state(S, id), it = BY[x], b = st === 'trouble' && bad(S, id), want = st === 'open' ? q.want : b && b[0]; S.t = Date.now(); if (!want) return null;
  if (asleep(S, x) || !it.tags.includes(want)) return { type: 'no', text: asleep(S, x) ? pick(here(S).SAY.dead) : pick(here(S).WRONG) };
  const c = Math.round(q.cost * (b ? .15 : .3) + (4 + it.depth * 3) * (b ? 3 : 6)); S.coins += c; if (b) { w.ok = x; w.end = Object.keys(q.bad).find(k => q.bad[k] === b); return { type: 'well', c, text: b[2] }; }
  w.id = x; w.turn = S.turn + LATER; if (!q.bad) w.ok = x; return { type: 'given', c, q };
}
function darken(S, id) { const P = here(S).PULL; S.t = Date.now(); if (id === 'wheel') { if (S.coins < P.wheel) return { type: 'poor' }; S.coins -= P.wheel; S.works.wheel = 1; S.works.dark = ''; return { type: 'wheel', text: P.bigger }; } S.works.dark = id; return { type: 'dark', text: P.off[id] }; }
const canHome = S => !!here(S).HOME && !S.works.home && !!S.got.Wire && lit(S) >= 3;
function wireHome(S) { if (!canHome(S) || S.coins < here(S).HOME.cost) return false; S.coins -= here(S).HOME.cost; S.works.home = 1; S.seen.earrings = 1; S.t = Date.now(); return true; }
// Who can be reached: everybody you have met here, and everybody at home once there is a wire
const lamps = S => PEOPLE.filter(p => STORIES[p.id] && S.folk[p.id].met && (p.at === S.place || (p.at === 'home' && S.works.home && here(S).CALLS.some(c => c.from === p.id || c.ok[p.id])))).map(p => p.id);
const exchange = S => !!here(S).CALLS && !!S.got.Switchboard;
function calling(S) { // the lamp that is lit now, or nothing
  const W = S.works; if (!exchange(S)) return null; if (W.call) return W.call; if (S.turn < W.next) return null;
  if (W.home && !W.first && S.got.Telephone) return W.call = '@first'; if (W.min >= here(S).MINUTES.length && W.met && !W.last) return W.call = '@last';
  const l = lamps(S), C = here(S).CALLS.filter(c => !W.done[c.id] && l.includes(c.from) && Object.keys(c.ok).some(p => p === 'any' || p === 'nobody' || l.includes(p))), c = C.find(c => c.make && !S.got[c.make]) || C[0]; if (!c) return null; W.wrong = 0; return W.call = c.id; // first whoever leaves something behind
}
function hangUp(S) { const W = S.works; W.call = null; W.wrong = 0; W.next = S.turn + 3; S.t = Date.now(); }
function putThrough(S, who) {
  const W = S.works, c = here(S).CALLS.find(c => c.id === W.call); S.t = Date.now(); if (!c) return null; if (who === c.from) return { type: 'self' };
  const t = c.ok[who] || (who !== 'nobody' && c.ok.any); if (who === 'nobody') W.none = 1; if (!t) { if (who !== 'nobody') W.wrong = (W.wrong || 0) + 1; return { type: 'no', text: who === 'nobody' ? here(S).NOBODY : c.no[who] || pick(here(S).NOTTHEM), hint: W.wrong > 1 ? c.hint : '' }; }
  W.done[c.id] = who; hangUp(S); const pays = 60 + Object.keys(W.done).length * 15; S.coins += pays; const x = c.make && !S.got[c.make] ? c.make : ''; return { type: 'yes', text: t, c: pays, item: x, ...x && gain(S, x, 't') };
}
const meetable = S => !!here(S).MEETING && !S.works.met && state(S, 'hall') === 'well';
// Something is waiting on that page: a dot on the sign says so
const waiting = S => works(S) && (!!calling(S) || pull(S) || !!S.works.unread || meetable(S) || Object.keys(S.works.q).some(id => ['open', 'trouble'].includes(state(S, id))));
if (typeof module !== 'undefined') module.exports = { twin, nextCrate, crateWaits, toward, lacking, asleep, runs, along, topics, benchOpen, works, quarter, state, lit, pull, nextWire, layWire, bad, supply, darken, canHome, wireHome, lamps, exchange, calling, hangUp, putThrough, meetable, waiting, yard, hole, digging, ring, dig, letGo, nextGround, openGround, onBench, knows, study, goers, send, back, aside, EDITION, enter, gone, say, small, lampCost, gain, alone, aloneCost, itches, cast, haul, across, stepOver, empty, travel, nextTow, payTow, openOnes, lostHere, reps, fits, wrong, could, nothing, shelf, ropeCost, ready, asks, lower, ending, away, today, wish,  fix, visitor, newGame, count, left, openMixes, mix, offer, leave, buy, rumour, rumourCost, reach, price };
