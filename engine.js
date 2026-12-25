// Rules only, no drawing. Every action changes the save and returns what happened.
if (typeof module !== 'undefined') { Object.assign(globalThis, require('./data.js'), require('./below.js'), require('./places.js'), require('./kin.js')); for (const p of ['city', 'sea', 'night']) if (require('fs').existsSync(__dirname + `/${p}.js`)) Object.assign(globalThis, require(`./${p}.js`)); Object.assign(globalThis, require('./asks.js')); for (const p of ['city', 'sea', 'night']) if (require('fs').existsSync(__dirname + `/${p}-asks.js`)) require(`./${p}-asks.js`); if (!process.env.NOHELP && require('fs').existsSync(__dirname + '/helper.js')) Object.assign(globalThis, require('./helper.js')); }
const pick = a => a[Math.floor(Math.random() * a.length)];
// A name inside a sentence: "The {x}" becomes "The kettle", but also "The pea", "Tomorrow" and "Under the bed" instead of "The the pea"
const OWN = /^(The|A|An) /, BARE = new Set(['Tomorrow', 'Yesterday', 'Sundry', 'Monday', 'Thursday', 'Midnight', 'Father', 'Mother', 'Aunt Inger', 'Under the bed', 'Once upon a time', 'Not tired', 'Half past two', 'Page four', 'Two cups', 'Another meeting', 'One percent', 'One that got away', "St Elmo's fire", "Davy Jones' locker", "That man's name", "An honest day's work", 'His dignity', 'His bearings', 'What she said', 'What she got up for', 'Do not wake', 'Time', 'History', 'Ragnarok', 'Ring number one', 'Engaged', 'Out of order', "Somebody's patience", 'Day twelve', 'Good advice', 'Verse twenty-three', 'Lesson two', 'Just one more', 'Outer space', 'Sleep', 'Hope', 'Sheep number 412', 'Sheep number 413']);
const NAME = /^(Monday|Thursday|Father|Mother|Sundry|Aunt Inger|North Pole|St Elmo|Davy Jones|Big Bang|Milky Way|[A-Z]{2})/, small = x => NAME.test(x) ? x : x[0].toLowerCase() + x.slice(1);
const say = (s, x) => s.replace(/\b([Tt]he) \{x\}/g, (m, t) => OWN.test(x) || BARE.has(x) ? (t === 'The' ? x : small(x)) : `${t} ${small(x)}`)
  .replace(/\b([Yy]our|[Mm]y|[Hh]er|[Hh]is|[Tt]hat|[Tt]his|[Aa]n?) \{x\}/g, (m, t) => `${t} ${small(OWN.test(x) ? x.replace(OWN, '').replace(/^./, c => c.toUpperCase()) : x)}`).replace(/\{x\}/g, () => small(x)).replace(/\{X\}/g, () => x);
const FULL = 7; // failed mixes a visitor will sit through

const EDITION = 7; // raise it whenever a save changes shape: the browser then keeps a copy of the shop as it was before
// Brings an older save up to date with content added since
function fix(S) {
  if (S.ed > EDITION) throw Error('from a later version'); S.ed = EDITION;
  S.place = PLACE[S.place] ? S.place : 'home'; S.at = S.at || {}; S.tow = S.tow || ['home']; S.trunk = (S.trunk || []).filter(x => BY[x]); S.sib = S.sib || {}; // where the shop is, what the other places look like, where it can go, what is in the trunk, the shops across the street
  if (S.net && (!BY[S.net.id] || here(S).CHART)) S.net = null; S.was = S.was || {};
  S.folk = S.folk || {}; ['hint', 'warm', 'asked', 'deeds', 'good', 'rep'].forEach(k => S[k] = S[k] || {}); S.riddles = S.riddles || 0; S.evNext = S.evNext || S.sales + 6;
  PEOPLE.forEach(p => { const f = S.folk[p.id] = S.folk[p.id] || { bag: [], love: 0, hate: 0, next: null }; if (f.bag.length || S.vis.some(v => v && v.p === p.id)) f.met = 1; f.step = f.step || 0; f.rest = f.rest || 0; });
  S.low = S.low || { open: 0, trips: 0, ask: [] }; ['tried', 'clue', 'hint', 'no'].forEach(k => S.low[k] = S.low[k] || {}); for (const x in S.low.clue) if (!LOST[x] || BY[LOST[x][1][0]].fam !== S.low.clue[x] || (S.low.hint[x] && LOST[x][1][0][0] !== S.low.hint[x])) { delete S.low.clue[x]; delete S.low.hint[x]; } // the cellar
  S.back = S.back || {}; S.seen = S.seen || {}; S.nob = S.nob || 0; S.end = S.end || 0; S.goose = S.goose || 0; S.cards = S.cards || 0; // given back, seen once, how far Nobody has got, the ending
  if (S.seen.deeds === undefined) S.seen.deeds = Object.keys(S.deeds).length; // how many of them have been read in the book
  if (!S.heard) { S.heard = {}; S.said = 0; if (S.sales > 25) (PLACE.home.KNOWN || []).forEach(x => { S.heard[mark(x)] = ++S.said; }); } S.jobs = S.jobs || {}; // the lines that have been said, in what order, and the small jobs that are done
  S.gone = S.gone || { n: 0, max: 0, at: 0 }; // how often the player has been away for more than five minutes, and the longest time
  for (const k in S.tried) if (R[k]) delete S.tried[k]; // a mix that failed then may work now
  for (const k in S.mixes) if (!R[k] || !S.got[R[k]]) delete S.mixes[k]; // a recipe that has been taken out or makes something else now
  if (S.clue) Object.keys(S.clue).forEach(x => { if (clueFor(S, x) !== S.clue[x] || (S.hint[x] && !fits(S, x, S.hint[x]))) ['clue', 'hint', 'warm'].forEach(k => delete S[k][x]); });
  S.pit = S.pit || { at: 0, hole: [], known: {}, row: 0 }; S.bench = S.bench || {}; S.trips = S.trips || {}; // the hole, what the bench has said, who has come home with nothing
  S.works = Object.assign({ q: {}, done: {}, next: 0, min: 0 }, S.works); // the wire, the calls that have been put through, when the next one comes, how much of the minutes you have
  if (here(S).CHART) { S.paper = Object.assign(BOATS.fresh(), S.paper); for (const b of S.paper.b) { b.due = (b.due || 0) % 1; if (b.cab) b.cab %= 1; } } // the boats, and what they have drawn
  S.rum = S.rum || 0; S.told = S.told && unmade(S, S.told) ? S.told : ''; // how often the captain has been asked, and the last thing he said
  S.how = S.how || {}; for (const x in S.got) if (!S.how[x]) S.how[x] = 'o'; // how each thing came and after how many sales: m12. The letters are at enter()
  if (home(S)) { // the engine used to come out of the cage on wheels, and the clockwork out of the clock with two faces. Whoever had fetched the cage for it gets the goat, once
    if (S.got['Steam engine']) S.bench['Iron goat'] = 1; else if (!S.seen.goat && S.got['Cage on wheels'] && !S.got['Iron goat']) { enter(S, 'Iron goat', 'x'); S.fresh['Iron goat'] = 1; } if (S.got.Clockwork) S.bench['Clock with a belt'] = 1; S.seen.goat = 1;
  }
  reps(S); HELPER.fix(S);
  return S;
}
// s was here from the start, m mixed, a out of one thing alone, c crate, l from below, d dug up, r from the bench, x brought home, h made by the helper, o older than the list
function enter(S, id, how) { S.got[id] = 1; S.how[id] = how + S.sales; }
const empty = () => ({ coins: 0, got: {}, mixes: {}, tried: {}, clue: {}, sold: {}, fresh: {}, vis: [], news: {}, sales: 0, lost: 0, misses: 0, turn: 0, won: 0 });
function open1st(S) { // a place nobody has been to: four things, and three people who have seen the sign
  S.how = S.how || {}; here(S).START.forEach(x => enter(S, x, 's')); fix(S); const [who, tag, text] = here(S).FIRST;
  S.vis = [visitor(S, who, reach(S).own[tag] ? tag : ''), null, null]; if (text && S.vis[0].tag === tag) S.vis[0].text = text; S.vis[1] = visitor(S); S.vis[2] = visitor(S); return S;
}
const newGame = () => open1st({ v: 1, t: 0, made: Date.now(), folk: {}, streak: 0, best: 0, place: 'home', ...empty() });
// The boat ties a rope to the shop. trunk: up to four things that come along
function travel(S, to, trunk = S.trunk) {
  if (to === S.place || !PLACE[to]) return S; const b = S.at[S.place] = {}; LOCAL.forEach(k => { b[k] = S[k]; delete S[k]; });
  const n = S.at[to]; delete S.at[to]; S.place = to; S.trunk = trunk.filter(x => BY[x].own !== 'last').slice(0, TRUNK); S.streak = 0; S.t = Date.now(); if (n) { Object.assign(S, n); return fix(S); } Object.assign(S, empty()); return open1st(S);
}
// The next place the captain could take the shop to: [place, what it costs], once there is enough on the shelf here
// The fourth part is there when he cannot: he needs something that pulls, and Sundry has to be up to mind the goose
const nextPlace = S => Object.values(PLACE).find(p => p.TOW && openTo(p.id) && p.TOW.from === S.place && !S.tow.includes(p.id));
// A place he could tow to, only not from here: he says where he would have to start from, to whoever has gone home in the meantime
const afar = S => Object.values(PLACE).find(p => p.TOW && p.TOW.afar && openTo(p.id) && p.TOW.from !== S.place && !S.tow.includes(p.id) && S.at[p.TOW.from] && Object.keys(S.at[p.TOW.from].got || {}).length >= p.TOW.need);
function nextTow(S) { // where he will tow the shop next, what it costs, what he says about it, and whether he is waiting for something
  const p = nextPlace(S), T = p && p.TOW, w = p && T.way ? ropeway(S) : ''; if (!p || count(S) < T.need && !w) return null; if (w) return [p.id, T.cost, wayLine(S, w), true];
  const late = T.after && !(typeof T.after === 'function' ? T.after(S) : [].concat(T.after).every(x => S[x] || S.seen[x])), no = [].concat(T.wants || []).some(x => !S.got[x] && !along(S, x)); if (late && !T.wait) return null;
  return [p.id, T.cost, late ? typeof T.wait === 'function' ? T.wait(S) : T.wait : no ? (WAY[ropeway(S)] || T.not) : T.say, !!(late || no)];
}
// What has to be done at home before the captain gets his engine: the first step that can be taken now, by its name in WAY. Nothing once he has it, or before he asks
const enough = (S, x) => match(BENCH[x].groups, Object.keys(S.got)).every(n => n >= 0), roped = S => home(S) && yardOpen() && !S.got['Steam engine'] && !!PLACE.city && openTo('city') && !S.tow.includes('city') && count(S) >= PLACE.city.TOW.need; // enough: there is something on the shelf for each of the three questions
function ropeway(S) {
  if (!roped(S)) return pageway(S); const G = S.got, t = S.trip, ask = G.Lens ? 'Iron goat' : 'Flat black stone'; if (t && t.left <= 0) return 'back'; if (!G.Spade) return 'spade'; if (!G.Map) return 'map'; if (!G['Iron goat'] && !t) return 'send';
  if (!G.Museum) return 'museum'; if (!G.Lens && !G[ask]) return 'dig'; return !G[ask] ? 'wait' : !enough(S, ask) ? 'parts' : G.Lens ? 'last' : 'lens';
}
// The same away from home, where he waits for what is in the manual (TOW.way): the first page that can be done now, otherwise what is missing for the first one that is left. 0: the thing it is about, 1: something that belongs in it, 2: it can be done
const ahead = S => !nextPlace(S) && here(S).AHEAD || []; // in the last place there is nowhere to tow to, and he talks about what the street is waiting for
function pageway(S) {
  if (ahead(S).length) return (ahead(S).find(q => q[1](S, x => pageLacks(S, x) >= 0, () => here(S).POSTS.some(p => post(S, p.id) !== 'well'))) || [''])[0]; const p = nextPlace(S), W = p && p.TOW.way; if (!W || count(S) < p.TOW.hint) return ''; const T = topics(S), has = y => !!S.got[y] || along(S, y), l = Object.keys(W).filter(x => !has(T[x].make)); if (!l.length) return ((p.TOW.then || []).find(q => q[1](S)) || [''])[0]; // then: what has to have happened besides
  const x = l.find(x => has(x) && (!T[x].needs || has(T[x].needs)) && T[x].groups.every(g => g.some(has))); return x ? x + 2 : l[0] + (has(l[0]) ? 1 : 0);
}
const wayLine = (S, w) => WAY[w] || (ahead(S).find(q => q[0] === w) || [])[2] || (T => ((T.then || []).find(q => q[0] === w) || [])[2] || T.way[w.slice(0, -1)][+w.slice(-1)])(nextPlace(S).TOW);
const RUMOURED = ['spade', 'map', 'museum', 'parts'], hasWord = S => { const w = ropeway(S), p = afar(S); return !!w && S.seen.way !== w && (!S.seen.way || !home(S) || RUMOURED.includes(w)) || !!p && !S.seen['afar ' + p.id]; }; // he has something to say about it that has not been read
function payTow(S) { const n = nextTow(S); if (!n || n[3] || S.coins < n[1]) return false; S.coins -= n[1]; S.tow.push(n[0]); S.t = Date.now(); return true; }
const count = S => Object.keys(S.got).length - !!S.got.AGI - !!S.got.RSI; // those two are on no list
// A machine that does nothing until what it needs has been invented, and a mix that waits for one
const asleep = (S, x) => !!BY[x].wakes && !S.got[BY[x].wakes] && !along(S, BY[x].wakes), runs = (S, k) => { if (EVEN[k]) return true; const [a, b] = k.split('+'); return !asleep(S, a) && !asleep(S, b); };
// Invented somewhere else, and here all the same
const along = (S, x) => INVENT.includes(x) && !!BY[x] && BY[x].at !== S.place && !!((S.at[BY[x].at] || {}).got || {})[x];
// Mixes still to be found with this thing: [with what is on the shelf now, in total]
function left(S, id) {
  let now = 0, all = 0; if (HELPER.pair(S, id, id)) return [1, 1];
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
  for (const x in far) if (!asleep(S, x)) { have[x] = 1; // what does not work is no use to anybody, and what somebody has lost is not for sale
    if (sells(S, x)) BY[x].tags.forEach(t => { near[t] = 1; if (far[x] < 2) one[t] = 1; if (!far[x]) own[t] = 1; }); }
  return { own, one, near, have, far };
}
// Nobody's next wish, if he may have one now
function wish(S) {
  if (!S.low.open || !home(S)) return null;
  if (!S.nob) return S.riddles >= 8 ? { want: '@nothing', text: NOTHING } : null;
  const n = NOBODY[S.nob - 1]; return n && !S.body && Object.keys(S.back).length >= n[0] && n[2].some(x => S.got[x]) ? { any: n[2], nob: S.nob, text: n[1] } : null;
}
// A line nobody has said yet, or else the one that was said longest ago. No longer than most
const mark = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
// what the stranger says before his riddle once somebody has come out: the question about the five minutes first, and each of the others once
function asides(S) {
  const l = KINLINES.filter(t => !S.heard[mark(t)] && !(t === KINLINES[0] && S.seen.howlong)); if (!kin(S).length || S.table || !l.length || S.seen.howlong && Math.random() > .4) return '';
  const t = S.seen.howlong ? pick(l) : KINLINES[0]; S.seen.howlong = 1; S.heard[mark(t)] = ++S.said; return t + ' ';
}
function unsaid(S, l, most = 999) { const o = l.filter(t => t.length <= most), q = o.length ? o : l, at = t => S.heard[mark(t)] || 0, m = Math.min(...q.map(at)), t = pick(q.filter(x => at(x) === m)); S.heard[mark(t)] = ++S.said; return t; }
// Who may say it, and when: words that do not fit somebody (NOTBY), that are over for them (NOTNOW), or that are only true here for a while (WHILE)
const may = (S, who, t, own) => { const P = here(S), b = (P.NOTBY || {})[who]; return !(b && !own && b.test(t)) && !((P.NOTNOW || {})[who] || []).some(([p, a, z, q]) => S.folk[p].step >= a && S.folk[p].step <= z && q.test(t)) && !(P.WHILE || []).some(([when, q]) => q.test(t) && !when(S)); };
const only = (S, who, l, own) => l.filter(t => may(S, who, t, own)), orElse = (l, all) => l.length ? l : all;
const anybody = (S, tag) => [...here(S).WANTS[tag], ...(here(S).MORE || []).filter(m => m[0](S)).flatMap(m => m[1][tag] || [])]; // MORE: what strangers say from then on
// How somebody asks for a kind of thing: about what goes on this week, in their own words, or in words anybody could use
function plea(S, who, tag, most) {
  const P = here(S), own = only(S, who, ((P.PLEAS || {})[who] || {})[tag] || [], 1), ev = S.ev && P.EVENTS[S.ev.i], week = ev && ev[1] === tag ? only(S, who, (P.SEASON || {})[ev[0]] || []) : [];
  return unsaid(S, week.length && Math.random() < .75 ? week : own.some(t => !S.heard[mark(t)]) && Math.random() < .8 ? own : orElse([...own, ...only(S, who, anybody(S, tag))], P.WANTS[tag]), most);
}
// Can this be handed to anybody, does it answer what this one came for, and is there anything on the shelf that does
const sells = (S, x) => !asleep(S, x) && !(LOST[x] && LOST[x][2]), suits = (v, x) => (BY[x].tags.includes(v.tag) || !!v.or && BY[x].tags.includes(v.or)) && (!v.also || BY[x].tags.includes(v.also));
const served = (S, v) => v.want ? v.want === '@nothing' || !!S.got[v.want] : v.any ? v.any.some(x => S.got[x] && !asleep(S, x)) : Object.keys(S.got).some(x => suits(v, x) && sells(S, x));
// What it comes down to when a joke has been no help twice. Riddles are left alone
const about = (S, v) => { if (v.tag) return `It's about ${TAGNAME[v.tag]}${v.also ? ` and ${TAGNAME[v.also]}` : ''}.`; if (!v.any || v.nob || v.nisse || v.odd || v.miss) return ''; const { far } = reach(S), n = x => far[x] === undefined ? 9 : far[x], x = v.any.reduce((a, b) => n(b) < n(a) ? b : a); return `Maybe something ${FAM[BY[x].fam][1]}.`; };
const jobOf = (S, v) => ((here(S).JOBS || {})[v.p] || [])[v.n] || [];
const gist = v => v.any && Object.keys(TAGNAME).find(t => v.any.filter(x => BY[x].tags.includes(t)).length >= v.any.length * .7) || ''; // a job about teeth is a customer who wants medicine
function visitor(S, who, tag) {
  const P = here(S), WANTS = P.WANTS, EVENTS = P.EVENTS, ALSO = P.ALSO, inn = S.vis.filter(Boolean), { own, one, near, have, far } = reach(S), must = inn.length > 1 && !inn.some(v => served(S, v)); // must: the other two are waiting for something you do not have, so this one can be helped at once
  const most = S.sales < 3 ? 0 : count(S) < 24 ? 1 : 2, ok = t => WANTS[t] && (must ? own : most > 1 ? near : one)[t]; // easy at first: what is on the shelf, then one mix away, then two
  const abed = (P.POSTS || []).filter(q => q.bad && post(S, q.id) === 'down').map(q => q.who); // their lamp is out and nothing has gone wrong yet
  const busy = inn.some(v => v.any && !v.job); // somebody already wants one particular thing
  const free = PEOPLE.filter(p => p.at === S.place && (p.from || 0) <= S.sales && !abed.includes(p.id) && !inn.some(v => v.p === p.id) && S.last !== p.id && !(S.trip && S.trip.who === p.id) && !BOATS.lying(S).includes(p.id));
  let text, back, or; const g = !who && HELPER.guest(S), out = HELPER.away(S); if (g) return g; // out: the stranger does not come in as long as something hangs on the cord
  if (!who && !out && S.last !== 'stranger' && !inn.some(v => v.p === 'stranger')) {
    const w = wish(S); if (w && Math.random() < .3) { S.folk.stranger.met = 1; return { p: 'stranger', tag: '', back: '', left: FULL + 9, ...w }; }
  }
  // whoever has lost something that stands on your shelf comes in and asks for it
  if (!who && !inn.some(v => v.miss)) {
    const l = lostHere(S).filter(x => LOST[x][2] && S.got[x] && !S.back[x]).map(x => [x, LOST[x][2]]).filter(([, p]) => p === 'stranger' ? !out && S.last !== p && !inn.some(v => v.p === p) : free.some(q => q.id === p) && !(S.folk[p].rest > S.turn));
    if (l.length && Math.random() < .6) { const [x, p] = pick(l); S.folk[p].met = 1; return { p, tag: '', any: [x], miss: 1, text: LOST[x][5] || pick(ONWARD.ask), back: '', left: FULL + 5 }; }
  }
  // a week in December, once a year
  const d = new Date(); if (!who && home(S) && d.getMonth() === 11 && d.getDate() > 19 && d.getDate() < 28 && S.seen.nisse !== d.getFullYear() && S.sales > 2 && NISSE.any.some(x => S.got[x]) && Math.random() < .25) {
    S.seen.nisse = d.getFullYear(); S.folk.nisse.met = 1; return { p: 'nisse', tag: '', any: NISSE.any, nisse: 1, text: NISSE.text, back: '', left: FULL + 5 };
  }
  // somebody who needs exactly what opens the pit, the bench or the road, as soon as it is one mix away
  if (!who && (yardOpen() || !home(S)) && !busy && !must) {
    const n = ERRANDS.findIndex((e, i) => !S.seen['errand' + i] && !(S.seen['later' + i] > S.turn) && PEOPLE.some(p => p.id === e.p && p.at === S.place) && far[e.want] < (home(S) ? 2 : 3) && !S.got[e.want] && e.when(S) && S.last !== e.p && !abed.includes(e.p) && !(S.trip && S.trip.who === e.p) && !inn.some(v => v.p === e.p)); if (n >= 0 && Math.random() < .5) { S.folk[ERRANDS[n].p].met = 1; return { p: ERRANDS[n].p, tag: '', any: [ERRANDS[n].want], errand: n, text: unsaid(S, [ERRANDS[n].text, ...ERRANDS[n].more || []]), back: '', left: FULL + 5 }; }
  }
  // somebody who comes seldom, and is not quite like the others
  const Q = P.RARE; if (!who && Q && S.sales >= Q.from && (S.rare || 0) <= S.sales && !busy && Q.any.some(x => S.got[x]) && Math.random() < .12) {
    S.rare = S.sales + Q.every; S.folk[Q.p].met = 1; return { p: Q.p, tag: '', any: Q.any, odd: 1, text: unsaid(S, Q.text), back: '', left: FULL + 5 };
  }
  // somebody you know from another place, on holiday
  if (!who && P.GUESTS && S.sales > 14 && Math.random() < .05) {
    const g = P.GUESTS.filter(([p, t]) => S.folk[p] && S.folk[p].met && ok(t) && S.last !== p && !inn.some(v => v.p === p || v.tag === t)); if (g.length) { const [p, t, x] = pick(g); return { p, tag: t, text: x, back: '', left: FULL + 3 }; }
  }
  // now and then the stranger, with a riddle about something on the shelf or one mix away
  if (!who && !out && S.sales >= 9 && S.last !== 'stranger' && !inn.some(v => v.want || v.p === 'stranger') && Math.random() < .16) {
    const one = {}; openMixes(S).forEach(k => one[R[k]] = 1);
    const q = Object.keys(RIDDLES).filter(x => BY[x].at === S.place && !S.asked[x] && (S.got[x] || one[x] && !must));
    if (q.length) { const x = pick(q); S.asked[x] = 1; S.folk.stranger.met = 1; return { p: 'stranger', tag: '', want: x, text: asides(S) + RIDDLES[x], back: '', left: FULL + 5 }; }
  }
  // the next part of somebody's story, once the shelf can answer it
  if (!who && S.sales >= 4 && !busy && Math.random() < .22) {
    const p = pick(free.filter(q => { const f = S.folk[q.id], T = STORIES[q.id], s = T && T.steps[f.step]; return s && !(f.step === 3 && T.waits && S.folk[T.waits].step < STORIES[T.waits].steps.length) && f.bag.length && f.rest <= S.turn && s[1].some(x => must ? S.got[x] : have[x]); }));
    if (p) { const T = STORIES[p.id], n = S.folk[p.id].step, s = T.steps[n], more = T.again && T.again[n]; return { p: p.id, tag: '', any: s[1], text: S.heard[mark(s[0])] && more ? unsaid(S, [s[0]].concat(more)) : (S.heard[mark(s[0])] = ++S.said, s[0]), back: '', left: FULL + 5 }; }
  }
  // a small job of their own, once: one of a few things will do. Never two that need something new at the same time
  if (!who && P.JOBS && S.sales >= 3 && !inn.some(v => v.job) && Math.random() < .36) {
    const hard = inn.some(v => !served(S, v)), o = {};
    free.forEach(q => (P.JOBS[q.id] || []).forEach((j, n) => { if (!S.jobs[q.id + n] && !(S.seen['job ' + q.id + n] > S.turn) && may(S, q.id, j[0], 1) && j[1].some(x => far[x] <= (hard ? 0 : most))) (o[q.id] = o[q.id] || []).push(n); }));
    const k = Object.keys(o); if (k.length) { const p = pick(k), n = pick(o[p]), j = P.JOBS[p][n]; S.folk[p].met = 1; return { p, tag: '', any: j[1], job: p + n, n, text: j[0], back: '', left: FULL + 4 }; }
  }
  if (!who) { // someone with a complaint comes first
    const b = free.filter(p => { const n = S.folk[p.id].next; return n && n.turn <= S.turn && ok(n.tag); });
    if (b.length && Math.random() < .65) { const p = pick(b), n = S.folk[p.id].next; who = p.id; tag = n.tag; text = n.text; back = n.item; or = n.or; S.folk[p.id].next = null; }
    else who = pick(free).id;
  }
  // while something is going on in the village, that is mostly what they come for
  if (!tag && S.ev) { const t = EVENTS[S.ev.i][1]; if (ok(t) && !inn.some(v => v.tag === t) && Math.random() < .6) tag = t; }
  if (!tag) {
    const used = inn.map(v => v.tag || gist(v)), all = Object.keys(WANTS).filter(t => !used.includes(t));
    // most of the three can be served as things stand
    const hard = inn.filter(v => !served(S, v)).length;
    const a = all.filter(t => own[t]), n = must ? [] : all.filter(t => !own[t] && (most > 1 ? near : most ? one : own)[t]);
    tag = pick((hard >= (most > 1 ? 2 : 1) || !n.length || Math.random() < .5) && a.length ? a : n.length ? n : a.length ? a : Object.keys(WANTS).filter(t => own[t]));
    // later on they get particular: two things at once, from something you could have within two mixes
    if (!text && S.sales >= 20 && !inn.some(v => v.also) && Math.random() < Math.min(.4, S.sales / 200)) {
      const o = {}; for (const x in far) if (BY[x].tags.includes(tag) && !(x in S.back) && sells(S, x) && (!must || S.got[x])) BY[x].tags.forEach(t => { if (t !== tag && ALSO[t]) o[t] = (o[t] || 0) + 1; });
      const p = Object.keys(o); if (p.length) { S.folk[who].met = 1; const also = pick(p); return { p: who, tag, also, text: (q => plea(S, who, tag, 127 - q.length) + ' ' + q)(unsaid(S, orElse(only(S, who, [ALSO[also], ...(P.ALSOS || {})[also] || []]), [ALSO[also]]))), back: '', left: FULL + 2 }; }
    }
  }
  S.folk[who].met = 1;
  if (S.end && home(S) && Math.random() < .3) text = pick(HELLO) + ' ' + (text || plea(S, who, tag)); // they know the name now
  return { p: who, tag, text: text || plea(S, who, tag), back: back || '', left: FULL, ...or && { or } };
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
function reps(S) { ITEMS.forEach(i => { if (S.got[i.id] && !S.rep[i.fam] && i.own !== 'last') S.rep[i.fam] = i.id; }); return S.rep; }
const fits = (S, a, b) => { const r = R[key(a, b)]; return !!r && !S.got[r] && runs(S, key(a, b)); }; // these two still make something new
// A clue shows a family by its picture, and people take the picture for the answer. When it is not, the clue has to say so
const wrong = (S, x) => { const r = S.clue[x] && S.rep[S.clue[x]]; return r && !fits(S, x, r) ? r : ''; };
// Everything on the shelf that the clue could mean, as far as the player can know
function could(S, x, y) {
  if (HELPER.pair(S, x, y)) return true;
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
  enter(S, r, how); S.fresh[r] = 1; S.streak++; if (S.told && !unmade(S, S.told)) S.told = ''; else S.rum = Math.max(0, S.rum - 1); // found without him, so he is cheaper to ask again
  const woke = Object.keys(S.got).filter(x => BY[x].wakes === r);
  if (here(S).DEAD && here(S).DEAD[r]) { for (const k in S.tried) if (R[k]) delete S.tried[k]; }
  const ev = here(S).EVENTS.findIndex(e => e[2] === r); if (ev >= 0) { S.ev = { i: ev, left: 9 }; S.evLast = ev; } // the machines start, and that is what everybody talks about
  S.best = Math.max(S.best, S.streak);
  const bonus = Math.min(S.streak, 6); S.coins += bonus;
  Object.keys(S.clue).forEach(x => { if (clueFor(S, x) !== S.clue[x]) { delete S.clue[x]; delete S.hint[x]; delete S.warm[x]; } else if (S.hint[x] && S.got[R[key(x, S.hint[x])]]) { delete S.hint[x]; S.warm[x] = 0; } });
  const first = ITEMS.filter(i => i.fam === BY[r].fam && S.got[i.id]).length === 1, won = r === here(S).WIN; if (won && !S.won) S.won = Date.now();
  return { bonus, streak: S.streak, won, first, ...woke.length && { woke } };
}
// One thing alone: the machine in the city, the net at sea, the lamp in the night. People are not taken apart, they get their pockets emptied (folk)
const aloneWords = (S, id) => { const A = here(S).ALONE; return id && A.folk && BY[id].fam === 'c_folk' ? { ...A, ...A.folk } : A; };
const aloneCost = S => S.place === 'city' ? 3 + Math.floor(count(S) / 10) : 0, lampCost = S => 2 + Math.floor(count(S) / 14); // the net is free, the lamp costs oil every time it is turned down
const itches = (S, id) => BY[id].at === S.place && (ONE[id] || []).some(r => !S.got[r]); // it has something in it, and says so when you hold it
function alone(S, id) {
  const A = aloneWords(S, id), out = BY[id].at === S.place && ONE[id], c = aloneCost(S); S.t = Date.now();
  if (BY[id].at !== S.place) return { type: 'no', text: pick(A.abroad) };
  if (S.was[id] && S.place !== 'night' && !itches(S, id) || out && out.every(x => S.got[x])) return { type: 'no', text: pick(A.again) }; // what is in it can have come some other way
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
  if (!s) return { type: 'done' }; if (!s.when(S) && !HELPER.doors(S)) return { type: 'wait' }; if (s.touch) return { type: 'touch', step: s }; if (!id) return { type: 'ask', step: s };
  if (!s.any.includes(id)) return { type: 'no', step: s, item: id }; stepOver(S); return { type: 'yes', step: s, item: id };
}
// something new to read or to do over there. n: how far it was when somebody last looked
const doorNews = S => { const A = here(S).ACROSS, n = S.sib[S.place] || 0, s = A && A.steps[n]; return !!s && !!(s.when(S) || HELPER.doors(S)) && S.seen['step ' + S.place] !== n; };
function stepOver(S) { if (S.place === 'sea' && !S.seen.salt0) S.seen.salt0 = Date.now(); S.sib[S.place] = (S.sib[S.place] || 0) + 1; S.t = Date.now(); }
const pass = S => { for (const x of [S.net, S.trip]) if (x && x.left > 0) x.left--; BOATS.pass(S); HELPER.pass(S); }; // time, as it is counted here: one mix or one sale
function mix(S, a, b) {
  if (HELPER.pair(S, a, b)) return { type: 'stop' }; const no = HELPER.refuse(S, a, b); if (no) return { type: 'lost', text: no };
  const k = key(a, b), r = R[k], P = here(S); S.t = Date.now(); pass(S); delete S.fresh[a]; delete S.fresh[b]; const off = [a, b].find(x => asleep(S, x));
  if (BY[a].at !== S.place || BY[b].at !== S.place) return { type: 'lost', text: ((P.SAY.along || ALONG)[a + '+'] || (P.SAY.along || ALONG)[b + '+']) || P.SAY.abroad && pick(P.SAY.abroad) }; // things out of the trunk do not mix with anybody here
  const re = HELPER.react(S, k); if (re) { if (WONDER[k]) S.tried[k] = 1; return { type: 'wonder', text: re }; } // it has something else to say now
  if (S.mixes[k]) return { type: 'known', item: r }; if (r && !S.got[r] && !runs(S, k)) { S.tried[k] = 1; return { type: 'wonder', text: say(pick(P.SAY.asleep), off) }; } if (WONDER[k]) { S.tried[k] = 1; return { type: 'wonder', text: WONDER[k] }; } // nothing comes of it, and it costs nobody any patience
  const told = [[a, b], [b, a]].find(([x, y]) => S.clue[x] === BY[y].fam); // this mix followed a clue
  if (S.tried[k]) return { type: 'again', clue: told ? [told[0], S.clue[told[0]], told[1]] : S.clue[a] ? [a, S.clue[a]] : S.clue[b] ? [b, S.clue[b]] : null };
  if (r) {
    S.mixes[k] = 1;
    if (S.got[r]) { S.coins += 1; return { type: 'other', item: r, text: PAIR[a + '+' + b] || PAIR[b + '+' + a] || say(unsaid(S, P.SAY.other || SAY.other), r) }; }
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
  // a find that goes with something on this shelf, and is waiting for it
  const o = clue ? null : [a, b].find(x => stirs(S, x)), w = o && Object.keys(WONDER).map(q => q.split('+')).find(q => q.includes(o) && S.got[q[0]] && S.got[q[1]] && !S.tried[q.join('+')]), stir = w ? [o, BY[w.find(x => x !== o) || o].fam] : null;
  const gone = [];
  S.vis.forEach((v, i) => { if (!v.stay && --v.left <= 0) gone.push(i); });
  return { type: 'miss', text: (!off && (typeof PAIRS[k] === 'function' ? PAIRS[k](S) : PAIRS[k])) || unsaid(S, told ? P.SAY.near : P.SAY.miss), clue, stir, gone };
}
// Whoever leaves without what they came for lets some time go before they ask for the same again
function leave(S, i) { S.lost++; const w = S.vis[i]; if (w.any) S.folk[w.p].rest = S.turn + (w.job || w.miss ? 5 : 10); if (w.job) S.seen['job ' + w.job] = S.turn + 30; if (w.errand !== undefined) S.seen['later' + w.errand] = S.turn + 14; S.last = S.vis[i].p; S.vis[i] = null; S.vis[i] = visitor(S); S.t = Date.now(); }
// How somebody's story ended: after three requests, and once more after the second chapter
const toldOf = (p, f) => { const T = STORIES[p]; return !T ? '' : T.end2 && f.step >= T.steps.length ? T.end2 : f.step === 3 ? T.end : ''; };
function offer(S, i, id) {
  const v = S.vis[i], it = BY[id], f = S.folk[v.p], P = here(S), SAY = P.SAY; S.t = Date.now(); if (it.own === 'last') return { type: 'no', text: HELP.TWO.offer, dead: 1 }; pass(S);
  const quip = (QUIP[v.p] || {})[id], fresh = quip && !S.seen[v.p + id], q = t => fresh ? (S.seen[v.p + id] = 1, quip) : t;
  if (LOST[id] && LOST[id][2] === v.p && !S.back[id]) { // it was theirs all along
    const c = 75, l = LOST[id]; S.back[id] = v.p; delete S.fresh[id]; S.coins += c; S.turn++; S.last = v.p; f.news = `Has ${small(id)} back again.`; if (v.any && !v.nob) f.rest = S.turn + 2;
    S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c, why: 'back', text: l[3], mem: l[4], item: id };
  }
  if (LOST[id] && LOST[id][2]) { v.left--; return { type: 'no', text: pick(['That was never mine. Have you tried the others?', 'Somebody must be missing that, but not me.', 'No, sorry, not mine.']), gone: v.left <= 0 }; }
  if (along(S, id) && !v.want) return { type: 'no', text: pick((l => l[id] || l.any)((here(S).SAY || {}).along || ALONG)), dead: 1 }; // there is only the one, and nobody minds being asked
  if (it.at === S.place && asleep(S, id) && !v.want) return { type: 'no', text: pick(SAY.dead), dead: 1 }; // nobody minds being asked
  if (v.want === '@table') return { type: 'no', text: HELP.CUP.hands, dead: 1 };
  if (v.want === '@nothing') { v.left--; v.n = (v.n || 0) + 1; return { type: 'no', text: MINE.nothing[Math.min(v.n, MINE.nothing.length) - 1], gone: v.left <= 0 }; }
  if (v.nob) {
    if (!v.any.includes(id)) { v.left--; v.n = (v.n || 0) + 1; const x = v.any.find(x => S.got[x]) || v.any[0]; return { type: 'no', text: q(MINE[v.n < 2 ? 'look' : v.n < 3 ? 'fam' : 'letter'].replace('{f}', FAM[BY[x].fam][1]).replace('{l}', x[0])), gone: v.left <= 0 }; } // three wrong ones, and he has as good as said it
    const n = NOBODY[v.nob - 1]; S.nob++; if (v.nob === NOBODY.length) S.body = id; S.sales++; S.turn++; S.last = 'stranger'; S.coins += 111; f.bag.push(id); f.news = S.body ? BODY[id] : n[3];
    S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: 111, why: 'nobody', text: S.body ? 'Oh.' : 'Yes, that one is mine.', line: S.body ? BODY[id] : n[3], item: id };
  }
  if (v.nisse) {
    if (!v.any.includes(id)) { v.left--; return { type: 'no', text: "That's no porridge.", gone: v.left <= 0 }; }
    S.seen.fed = 1; S.coins += 124; S.sales++; S.turn++; f.bag.push(id); f.news = NISSE.thanks; S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: 124, why: 'nisse', text: 'Hm. Good.' };
  }
  if (v.errand !== undefined) {
    const E = ERRANDS[v.errand]; if (!v.any.includes(id)) { v.left--; return { type: 'no', text: say(unsaid(S, SAY.notit), id), gone: v.left <= 0 }; }
    S.seen['errand' + v.errand] = 1; S.coins += E.pays; S.sales++; S.turn++; S.last = v.p; f.bag.push(id); if (f.bag.length > 12) f.bag.shift(); f.news = E.news; tick(S); S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: E.pays, why: 'errand', text: E.yes };
  }
  if (v.odd) {
    const Q = P.RARE; if (!v.any.includes(id)) { v.left--; return { type: 'no', text: pick(Q.no), gone: v.left <= 0 }; }
    S.coins += Q.pays; S.sales++; S.turn++; S.last = v.p; f.bag.push(id); if (f.bag.length > 12) f.bag.shift(); f.news = pick(Q.news); S.seen[v.p] = (S.seen[v.p] || 0) + 1; const leaf = P.MINUTES && S.works.min < P.MINUTES.length ? ++S.works.min : HELPER.leaf(S) ? S.help.leaf = 'end' : 0; if (leaf) S.works.unread = 1; S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c: Q.pays, why: 'odd', text: pick(Q.yes), leaf };
  }
  if (v.want) {
    if (id !== v.want) { v.left--; return { type: 'no', text: say(pick(SAY.wrong), id), gone: v.left <= 0 }; }
    const c = 40 + it.depth * 12; S.coins += c; S.sales++; S.turn++; S.riddles++; S.last = 'stranger'; f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = `The answer was ${small(id)}.`; S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'riddle', text: say(pick(SAY.riddle), id) };
  }
  if (v.job) {
    const J = jobOf(S, v); if (!v.any.includes(id)) { v.left--; v.no = (v.no || 0) + 1; return { type: 'no', text: v.no === 1 && J[2] || say(unsaid(S, SAY.notit), id), gone: v.left <= 0 }; } // the first wrong thing gets an answer that helps
    const c = 22 + it.depth * 6; S.jobs[v.job] = 1; S.coins += c; S.sales++; S.turn++; S.last = v.p; delete S.fresh[id]; f.bag.push(id); if (f.bag.length > 12) f.bag.shift(); f.news = J[4]; tick(S); S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c, why: 'job', text: J[3] };
  }
  if (v.any) {
    if (!v.any.includes(id)) { v.left--; v.no = (v.no || 0) + 1; return { type: 'no', text: say(unsaid(S, SAY.notit), id), about: v.no > 1 ? about(S, v) : '', gone: v.left <= 0 }; }
    f.step++; const T = STORIES[v.p], end = f.step === 3 || f.step === T.steps.length, c = 30 + it.depth * 9 + (end ? 200 : 0);
    S.coins += c; S.sales++; S.turn++; S.last = v.p; f.rest = S.turn + (end ? 14 : 4); f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = end ? toldOf(v.p, f) : say('Took the {x} and will be back to say how it went.', id); tick(S); S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'story', end, line: f.news, text: q(say(pick(SAY.story), id)) };
  }
  if (!suits(v, id)) { v.left--; v.no = (v.no || 0) + 1; return { type: 'no', text: q(say(unsaid(S, SAY.no), id)), about: v.no > 1 ? about(S, v) : '', gone: v.left <= 0 }; } // a joke first, and from the second time on what it is about
  let { c, why } = price(S, id, v.p); if (v.also) c *= 2; if (why === 'far') S.seen.far = 1;
  S.coins += c; S.sales++; S.turn++; S.sold[id] = (S.sold[id] || 0) + 1; delete S.fresh[id]; const as = it.tags.includes(v.tag) ? v.tag : v.or; (S.good[as] = S.good[as] || {})[id] = 1; // as: what it was sold as
  const p = PEOPLE.find(q => q.id === v.p);
  if (it.tags.includes(p.love)) f.love = 1; if (it.tags.includes(p.hate)) f.hate = 1;
  f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
  const t = ['hot', 'booze'].find(q => it.tags.includes(q)) || as, af = (l => { const o = orElse(l.filter(a => may(S, v.p, a[1]) && follows(a, id)), l), s = unsaid(S, o.map(a => a[1])); return o.find(a => a[1] === s); })([P.AFTER[t], P.AFTER2[t], ...(P.AFTERS || {})[t] || []]), guest = p.at !== S.place;
  if (guest) ; else if (af === P.AFTER.hot) { f.home = 'burnt'; S.seen.look = v.p; } else if (f.home === 'burnt' && (it.tags.includes('shelter') || v.tag === 'shelter')) { f.home = 'new'; S.seen.look = v.p; } // look: somebody has something new to show in the village
  f.news = `${say('The {x}', id)} ${af[2]}.`; S.news[t] = (S.news[t] || 0) + 1;
  f.next = !guest && P.WANTS[af[0]] && Math.random() < .8 ? { tag: af[0], text: say(af[1], id), item: id, turn: S.turn + 1, ...af[3] && { or: af[3] } } : null;
  S.last = v.p;
  const odd = !['love', 'hate', 'far'].includes(why) && !S.seen['odd ' + as + id] && ((P.STRETCH || {})[as] || {})[id]; if (odd) S.seen['odd ' + as + id] = 1; // a thing that will do, but that nobody would have thought of: they say so the first time, and only then
  const text = q(odd || say(unsaid(S, SAY[why]), id)); tick(S);
  S.vis[i] = null; S.vis[i] = visitor(S);
  return { type: 'sold', c, why, text };
}
// one sale further on: does something start or stop in the village?
function tick(S) {
  if (S.ev) { if (--S.ev.left <= 0) { S.ev = null; S.evNext = S.sales + 9; } return; }
  if (S.sales < S.evNext || S.sales < 12) return;
  const { own } = reach(S), EVENTS = here(S).EVENTS, o = EVENTS.map((e, i) => i).filter(i => !EVENTS[i][2] && (!EVENTS[i][3] || EVENTS[i][3](S)) && own[EVENTS[i][1]] && i !== S.evLast);
  if (o.length) { S.ev = { i: pick(o), left: 7 }; S.evLast = S.ev.i; }
}
// The next crate. In some places the fourth part of its line is something you have to have first, and the fifth is why
const nextCrate = S => here(S).CRATES.find(c => !S.got[c[0]] && !(S.paper && (S.paper.put && S.paper.put.id === c[0] || S.paper.b.some(b => b.box === c[0])))), crateWaits = (S, c) => !c ? '' : c[3] && !S.got[c[3]] ? c[4] : BOATS.far(S, c[0]) ? here(S).TOOFAR : S.paper && (S.paper.put || S.paper.b.some(b => b.box)) ? here(S).STILLOUT : '';
const costOf = (S, c) => c[5] ? c[5](S) : c[1], crateSays = (S, c) => crateWaits(S, c) || (c[6] && costOf(S, c) < c[1] ? c[6] : c[2]); // a price can fall, and then he says why
function buy(S, id) { const C = here(S).CRATES.find(x => x[0] === id), c = costOf(S, C); if (S.got[id] || S.coins < c || crateWaits(S, C)) return false; S.coins -= c; S.t = Date.now(); const at = BOATS.has(S) && BOATS.PAPER.put[id]; if (at) { S.paper.put = { id, at }; return 'sea'; } enter(S, id, 'c'); S.fresh[id] = 1; return true; } // at sea he puts it down where there is water enough, and a boat has to fetch it
const openOnes = S => Object.keys(here(S).ONE || {}).filter(a => S.got[a] && ONE[a].some(r => !S.got[r]));
// Half as much again every time he is asked, four times at the most, and down again for every thing found without him. Never more than half of what is in the till, as long as that pays for the first one
const firstCost = S => 6 + Math.floor(count(S) / 4), rumourCost = S => Math.max(firstCost(S), Math.min(Math.round(firstCost(S) * Math.min(4, 1.5 ** S.rum)), Math.floor(S.coins / 2)));
const unmade = (S, k) => k.includes('+') ? !!R[k] && !S.got[R[k]] : (ONE[k] || []).some(r => !S.got[r]); // what he said has not been tried yet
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
  const M = HELPER.wanted(S); if (M.length) return M; if (roped(S)) return ['Spade', 'Map', 'Museum'].filter(x => !S.got[x]).concat(['Flat black stone', 'Iron goat'].slice(!!S.got.Lens).filter(x => !enough(S, x)).flatMap(x => BENCH[x].groups.filter(g => !g.some(y => S.got[y])).flat())); const w = pageway(S); if (w && BY[w] && !S.got[w]) return [w]; const T = topics(S), x = home(S) ? null : Object.keys(T).find(x => S.bench[x] !== 1); if (!x) return []; const has = y => S.got[y] || along(S, y);
  return [...has(x) ? [] : [x], ...T[x].needs && !has(T[x].needs) ? [T[x].needs] : [], ...T[x].groups.filter(g => !g.some(has)).map(g => g[0])];
}
function rumour(S) {
  const o = openMixes(S), c = rumourCost(S), l = o.length ? o : openOnes(S); if (!l.length || S.coins < c) return null;
  const told = k => { S.told = k; return k.split('+'); }; S.coins -= c; S.rum++; S.t = Date.now(); const w = lacking(S).map(x => toward(S, x)).find(w => w && l.includes(w.length > 1 ? key(...w) : w[0]));
  if (w && (crateWaits(S, nextCrate(S)) || HELPER.wanted(S).length || ropeway(S) || Math.random() < .5)) return told(w.length > 1 ? key(...w) : w[0]); // when he will not bring more before it is done, he is interested in getting it done
  return told(pick(l)); // one name alone: something for the machine, the net or the lamp
}
// He asked for nothing and got it
function nothing(S, i) { S.nob = 1; S.riddles++; S.turn++; S.t = Date.now(); S.last = 'stranger'; S.folk.stranger.news = 'There was nobody under the hood.'; S.vis[i] = null; S.vis[i] = visitor(S); }

/* ---------- the cellar: a rope, a hole, and things that were last seen with other things ---------- */
const shelf = (S, all) => ITEMS.filter(i => (i.own !== 'last' || all && i.id === 'AGI') && (S.got[i.id] || (S.trunk.includes(i.id) && i.at !== S.place) || along(S, i.id)) && i.id !== 'Sundry' && // he is in the book, and not for sale
  !(i.fam === 'lost' && S.back[i.id]));
const ropeCost = S => 6 + Object.keys(LOST).filter(x => S.got[x]).length * 3;
const ready = S => home(S) && !!S.body && !S.end, lostHere = S => Object.keys(LOST).filter(x => BY[x].at === S.place);
// One of them is listened to at a time. What goes down on the rope is meant for that one, and that one answers
const listening = S => S.low.ask.includes(S.low.on) ? S.low.on : (S.low.on = S.low.ask[0]), holdsOn = (x, id) => LOST[x][1].includes(id);
const wasDown = (S, x, id) => !holdsOn(x, id) && !!((S.low.no[x] || {})[id] || S.low.tried[id]); // it has been down there for this one. tried is from before, when a thing was tried on all of them at once
const guesses = (S, x) => !S.low.clue[x] ? [] : shelf(S).filter(i => i.at === S.place && i.fam === S.low.clue[x] && (!S.low.hint[x] || i.id[0] === S.low.hint[x]) && !wasDown(S, x, i.id)).map(i => i.id); // everything it could have been, as far as the player can know
function asks(S) { // the three that are talking
  if (ready(S)) return S.low.ask = ['Sundry'];
  const about = x => PEOPLE.find(p => p.id === LOST[x][2]), can = x => x !== 'Sundry' && !S.got[x] && S.got[LOST[x][1][0]] && (!LOST[x][2] || LOST[x][2] === 'stranger' || (about(x).from || 0) <= S.sales) && ( // what it talks about stands on the shelf, and whoever has lost it can come in
    !(here(S).DEEP || []).includes(x) || Object.keys(S.back).length >= 3), a = S.low.ask = S.low.ask.filter(can);
  const all = lostHere(S).filter(x => can(x) && !a.includes(x));
  while (a.length < 3 && all.length) { const own = !a.some(x => LOST[x][2]), p = all.filter(x => !!LOST[x][2] === own), x = pick(p.length ? p : all); a.push(x); all.splice(all.indexOf(x), 1); }
  return a;
}
function lower(S, id) {
  const L = S.low, c = ropeCost(S), DOWN = here(S).DOWN; S.t = Date.now(); asks(S); const x = listening(S); if (x && wasDown(S, x, id)) return { type: 'again', text: pick(DOWN.again) }; if (!x && !(id === 'Mud' && home(S))) return { type: 'none', text: pick(DOWN.none) }; if (S.coins < c) return { type: 'poor', c };
  if (id === 'Mud' && home(S)) { if (S.got.Sundry) return { type: 'again', text: "He's up here now." }; S.coins -= c; if (!ready(S)) { S.seen.tug = 1; return { type: 'tug', text: DOWN.tug[0] }; } return { type: 'sundry' }; }
  S.coins -= c; const up = holdsOn(x, id) ? x : L.ask.find(y => holdsOn(y, id));
  if (up) { enter(S, up, 'l'); S.fresh[up] = 1; ['clue', 'hint', 'no'].forEach(k => delete L[k][up]); const n = L.ask.indexOf(up), old = L.ask.filter(y => y !== up); asks(S); const fresh = L.ask.filter(y => !old.includes(y)), stay = L.ask.filter(y => old.includes(y)); // whoever comes next sits down where that one sat, and the others stay where they are
    if (fresh.length) L.ask = [...stay.slice(0, n), ...fresh, ...stay.slice(n)]; if (up === x && stay.length) L.on = stay[Math.min(n, stay.length - 1)]; listening(S); return { type: 'up', item: up, other: up !== x }; }
  // Nothing. But the one that was listened to gives something away: first what kind of thing it was, then the first letter
  for (const y of L.ask) (L.no[y] = L.no[y] || {})[id] = 1; const was = LOST[x][1][0]; let news = '';
  if (!L.clue[x]) { L.clue[x] = BY[was].fam; news = 'fam'; }
  else if (!L.hint[x]) { L.hint[x] = was[0]; news = 'letter'; }
  return { type: 'none', text: pick(DOWN.none), hit: x, news, near: news === 'fam' && L.clue[x] === BY[id].fam };
}
// What comes next, when you stand down there: somebody upstairs, or somebody who listens
function onward(S) {
  const x = lostHere(S).find(x => S.got[x] && LOST[x][2] && !S.back[x]), n = home(S) && S.nob ? NOBODY[S.nob - 1] : null;
  return x ? say(ONWARD.owner, x) : n && !S.body && Object.keys(S.back).length < n[0] ? ONWARD.nob : S.low.ask.length > 1 ? ONWARD.others : 'Tap what you think it was with.';
}
function ending(S) { S.end = Date.now(); enter(S, 'Sundry', 'l'); S.t = Date.now(); S.low.ask = []; }
// Somebody looked after things while the player was away
// Only counted. Nobody mentions it yet. log: the last forty times it was five hours or more, [from, to, what lay in the till]

const today = (S, now = new Date()) => { const d = DAYS.find(([t, , , near]) => t(now) && (!near || home(S))), k = now.toDateString(); if (!d || S.seen.day === k) return null; S.seen.day = k; return d; };

/* ---------- the pit, the bench and the road: what cannot be mixed. Words and tables are in finds.js ---------- */
const yard = S => home(S) && yardOpen() && !!(S.got.Spade || S.got.Museum || S.got.Map || HELPER.under(S)), NEAR = 6, REACH = 1.1; // metres from which it rings, and within which you have it
const lying = (S, g) => (g.in || []).filter(x => !S.got[x]), openGround = S => HELPER.layers(S).filter((g, i, l) => !g.need || l.slice(0, i + 1).every(h => !h.need || S.got[h.need])), nextGround = S => HELPER.deep(S) || openGround(S).find(g => lying(S, g).length);
// A hole starts where there is still something to find, and has one thing in every layer from there. What stands first in a layer is what is found first in it
function hole(S) {
  const own = HELPER.hole(S); if (own) return own;
  const top = nextGround(S), P = S.pit; if (!top) return P.hole = [], null; P.at = top.from; P.end = 0;
  return P.hole = openGround(S).filter(g => g.from >= top.from && lying(S, g).length).map(g => { const l = lying(S, g), old = l.filter(x => P.known[x]), x = l.includes(g.in[0]) ? g.in[0] : pick(old.length && Math.random() < .7 ? old : l); return { x, d: P.known[x] || Math.round((g.from + 3 + Math.random() * (g.to - g.from - 5)) * 10) / 10 }; });
}
const digging = S => S.pit.hole.some(h => !h.gone && h.d + REACH > S.pit.at) && !S.pit.end; // is there still a point in this hole
const costAt = (m, S) => ((S ? HELPER.layers(S) : GROUND).find(g => m < g.to) || GROUND[GROUND.length - 1]).cost;
const ring = S => { const h = S.pit.hole.find(h => !h.gone && h.d + REACH > S.pit.at); return h && h.x !== '@' && h.d - S.pit.at < NEAR ? Math.max(0, 1 - Math.max(0, h.d - S.pit.at) / NEAR) : 0; }; // 0 to 1, how loud
// d metres further down. Every whole metre is paid for as it is reached
function dig(S, d) {
  const P = S.pit, stop = P.hole.find(h => h.x === '@' && !h.gone), floor = Math.max(P.at, ...openGround(S).map(g => g.to)), to = Math.min(P.at + d, floor, stop ? stop.d : floor); let ev = null; S.t = Date.now();
  const own = c => { if (!P.deep) return S.coins >= c && (S.coins -= c, true); const l = []; if (!HELPER.pay(S, c, l)) return false; const from = l.map(q => q[0]).find(p => !(P.lent || {})[p]); if (from) { P.lent = { ...P.lent, [from]: 1 }; ev = { type: 'lent', text: HELP.CORD.drill.lent.replace('{place}', PLACE[from].to) }; } return true; }; // the drill's own hole is paid for out of every till there is, and each of them is named the first time
  while (Math.floor(P.at) < Math.floor(to)) { const c = costAt(P.at, S); if (!own(c)) { ev = { type: 'poor' }; break; } P.spent = (P.spent || 0) + c; P.at = Math.floor(P.at) + 1; }
  if (stop) { if (!ev || ev.type === 'lent') { P.at = to; if (to >= stop.d) ev = { type: 'stone', n: stop.n }; } return ev; } // it stops by itself, with the thumb down or not, and nobody can go through them
  if (!ev) { P.at = to; if (to >= floor) { P.end = 1; ev = { type: 'end', need: (GROUND.find(g => !S.got[g.need]) || {}).need || '' }; } }
  const h = P.hole.find(h => !h.gone && h.d + REACH < P.at); if (h) { h.gone = 1; P.known[h.x] = h.d; P.row = 0; ev = { type: 'through', m: Math.round(h.d) }; } // it is remembered, and lies at the same depth in the next hole
  return ev;
}
function letGo(S) { const s = S.pit.hole.find(h => h.x === '@' && !h.gone); if (s) return s.d > S.pit.at ? { type: 'none' } : { type: 'stone', n: s.n, ...HELPER.stone(S, s.n) }; const P = S.pit, h = P.hole.find(h => !h.gone && Math.abs(h.d - P.at) <= REACH); if (!h) return { type: 'none' }; h.gone = 1; P.row++; delete P.known[h.x]; return { type: 'new', item: h.x, ...gain(S, h.x, 'd') }; }

// In the city the bench is a page out of the manual, and it wants one thing out of each of three groups
const topics = S => here(S).BENCH || (home(S) ? BENCH : {}), onBench = S => Object.keys(topics(S)).filter(x => S.got[x] && S.bench[x] !== 1), knows = (S, x) => { const B = topics(S)[x]; return (!B.needs || !!S.got[B.needs]) && (!B.after || B.after(S)); };
const benchOpen = S => home(S) ? yard(S) && !!S.got.Museum : !!here(S).BENCH;
const thought = (S, x, n) => { const k = 'idea ' + x + n, had = S.seen[k] || S.bench[x] === 'e' + n; S.seen[k] = 1; return had; }; // each wrong idea is worth something once, also when you go back to it
// Which thing answers which question, as many as possible and each thing only once: a train has got wheels and is made of metal. Answers with a place in the list l for every group, or -1
const match = (G, l) => { let best = G.map(() => -1), most = 0; const T = l.map((y, j) => [y, j]).filter(([y]) => G.some(g => g.includes(y))), go = (i, out, n) => { if (n > most) { most = n; best = [...out, ...G.slice(i).map(() => -1)]; } if (i === G.length || most === G.length || n + G.length - i <= most) return; for (const [y, j] of T) if (G[i].includes(y) && !out.includes(j)) go(i + 1, [...out, j], n + 1); go(i + 1, [...out, -1], n); }; go(0, [], 0); return best; };
// What has been beside x is remembered, 1 when it belongs there and 0 when it does not. settled: for each question the thing that has answered it, or nothing. stays: those things
const known = (S, x) => S.bench['known ' + x] || {}, owns = (S, y) => !!S.got[y] || along(S, y), settled = (S, x) => { const l = Object.keys(known(S, x)).filter(y => known(S, x)[y] && owns(S, y)); return match(topics(S)[x].groups, l).map(n => l[n]); }, stays = (S, x) => settled(S, x).filter(Boolean);
function learn(S, x, three) { const K = S.bench['known ' + x] = known(S, x), old = three.find(y => K[y] === 0); three.forEach(y => { K[y] = topics(S)[x].groups.some(g => g.includes(y)) ? 1 : 0; }); return old; } // answers with something that had been tried before and was wrong then too
// After a miss it says in plain words what is meant, and after two the shelf lights up with what will do: at most four for each question, so the plainest answers come first in every group
const missed = (S, x) => S.bench['miss ' + x] || 0, thinks = (S, x) => { const T = missed(S, x) > 1 ? settled(S, x) : null; return !T ? [] : [...new Set(topics(S)[x].groups.flatMap((g, n) => T[n] ? [] : g.filter(y => owns(S, y) && !T.includes(y)).slice(0, 4)))]; };
const pageLacks = (S, x) => topics(S)[x].groups.findIndex(g => !g.some(y => S.got[y] || along(S, y))); // the first of the three questions that nothing here would answer, or -1
// three: what you put beside it. In the village three things that are needed for something on the bench, in the other places a page with three questions
function study(S, x, three) {
  const H = home(S), B = topics(S)[x], P = H ? { NOTYET, HITS } : here(S); S.t = Date.now(); if (!knows(S, x)) return { type: 'wait', text: B.wait && S.got[B.needs] ? B.wait : pick(P.NOTYET) }; if (S.coins < B.cost) return { type: 'poor' }; S.coins -= B.cost;
  if (B.settle) { S.bench[x] = 1; const glow = three.filter(y => B.shine.includes(y)).length >= 2; if (glow) S.seen.glow = 1; return { type: 'settled', text: glow ? B.glow : B.settle }; }
  const ok = match(B.groups, three), hits = ok.filter(n => n >= 0).length; if (hits === 3) { S.bench[x] = 1; return { type: 'new', item: B.make, text: B.done, ...gain(S, B.make, 'r') }; }
  const n = B.else.findIndex(e => H ? three.every(y => e[0].includes(y)) : e[0].every(g => ok[g] >= 0) && three.some((y, i) => !ok.includes(i) && e[1].includes(y))); // people pay to see it, so a wrong idea costs nothing
  if (n >= 0) { const again = thought(S, x, n); S.bench[x] = 'e' + n; if (H) S.seen.wrong = 1; S.coins += B.cost; learn(S, x, three); return { type: 'belief', text: B.else[n][H ? 1 : 2], c: again ? 0 : B.cost, ok }; }
  const old = learn(S, x, three), lack = B.groups.findIndex((g, i) => ok[i] < 0 && !g.some(y => owns(S, y))); if (lack >= 0 || old) S.coins += B.cost; else S.bench['miss ' + x] = missed(S, x) + 1; // nobody pays for a guess that cannot be right, nor for the same wrong thing twice
  return { type: 'no', hits, text: lack >= 0 ? P.HITS[hits] + ' ' + LACKS.replace('{ask}', (B.plain || B.ask)[lack]) : old ? say(BEFORE, old) : P.HITS[hits], ok, short: lack >= 0, old };
}

// Something out the back can be done now: a question nobody has looked at, or the next step on the way to the rope
const outBack = S => { if (!yard(S)) return false; const w = ropeway(S), ask = { lens: 'Flat black stone', last: 'Iron goat' }[w]; return w === 'send' ? S.coins >= TRIPS.solveig.cost : w === 'dig' ? S.coins >= 60 : ask ? S.coins >= BENCH[ask].cost : benchOpen(S) && onBench(S).some(x => knows(S, x) && !S.seen['book ' + x] && S.coins >= BENCH[x].cost); };
const goers = S => Object.keys(TRIPS).filter(p => (S.folk[p].met || p === 'solveig' && roped(S)) && !S.got[TRIPS[p].find]).slice(0, 3);
function send(S, who, id) {
  const T = TRIPS[who], p = PEOPLE.find(q => q.id === who), t = BY[id].tags; S.t = Date.now(); if (S.trip) return { type: 'out' };
  if (t.includes(p.hate)) { S.folk[who].hate = 1; return { type: 'hate', text: ROAD.hate.replace('{who}', p.name) }; } if (S.coins < T.cost) return { type: 'poor' };
  S.coins -= T.cost; const love = t.includes(p.love); if (love) S.folk[who].love = 1; S.trip = { who, id, left: love ? LONG / 2 : LONG }; S.vis.forEach((v, i) => { if (v && v.p === who) { S.vis[i] = null; S.vis[i] = visitor(S); } }); return { type: 'gone', text: T.go }; // nobody is in two places at once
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
// What will do. A tag lets in too much now and then, so a wish can have a list of its own (only), or a list of what makes no sense there (not)
const follows = (a, x) => !(a[4] || []).includes(x) && (!a[5] || a[5].includes(x)); // can this come of having bought that: the fifth value of a row is what it is nonsense for, the sixth is all it is about
const willDo = (w, x) => w.only ? w.only.includes(x) : BY[x].tags.includes(w.want) && !(w.not || []).includes(x), mendBy = b => ({ want: b[0], only: b[3] });
const theyWant = (S, id) => { const st = state(S, id); return st === 'open' ? quarter(S, id) : st === 'trouble' ? mendBy(bad(S, id)) : null; };
// one of yours, and everybody there gets one. The same again when it has gone wrong
function supply(S, id, x) {
  const q = quarter(S, id), w = S.works.q[id], it = BY[x], b = state(S, id) === 'trouble' && bad(S, id), want = theyWant(S, id); S.t = Date.now(); if (!want) return null;
  if (asleep(S, x) || !willDo(want, x)) return { type: 'no', text: asleep(S, x) ? pick(here(S).SAY.dead) : pick(here(S).WRONG) };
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
  if (S.end && W.home && !W.first && S.got.Telephone) return W.call = '@first'; if (S.end && W.min >= here(S).MINUTES.length && W.met && !W.last) return W.call = '@last';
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
const readable = (S, x) => !!here(S).QUARTERS && onBench(S).includes(x) && knows(S, x); // there is a page about it in the manual, and it can be read
const waiting = S => BOATS.waiting(S) || dotted(S) || works(S) && (onBench(S).some(x => readable(S, x) && !S.seen['page ' + x]) || !!nextWire(S) && S.coins >= nextWire(S).cost || !!calling(S) || pull(S) || !!S.works.unread || meetable(S) || Object.keys(S.works.q).some(id => ['open', 'trouble'].includes(state(S, id))));
/* ---------- the street in the night: who keeps watch, the lamps, what it hears, the ring. Words are in night.js ---------- */
const street = S => !!here(S).POSTS, spot = (S, id) => here(S).POSTS.find(p => p.id === id), slot = (S, id) => S.works.q[id];
// up: nobody has taken over. open: the overtime is paid, and something of yours is to sit there. lamp: it does, and the lamp is still on. down: dark. wrong: they are up again, and something has to mind it. well: dark, and minded
function post(S, id) { const w = slot(S, id); return !w ? 'up' : !w.id ? 'open' : !w.low ? 'lamp' : w.ok ? 'well' : spot(S, id).bad && S.turn >= w.turn ? 'wrong' : 'down'; }
const low = S => here(S).POSTS.filter(p => p.bad && ['down', 'well'].includes(post(S, p.id))).length; // how many windows are dark
// Who stands in the door with a coat on: one to begin with, two at a time from the first dark window on. Nobody asks while somebody is still waiting for a thing
const asking = S => { const P = here(S).POSTS; return P.every(o => !slot(S, o.id) || slot(S, o.id).id) ? P.filter(p => !slot(S, p.id) && (!p.needs || S.got[p.needs])).slice(0, low(S) ? 2 : 1) : []; };
const owed = (S, p) => p.cost || here(S).OWED[here(S).POSTS.filter(o => o.bad && slot(S, o.id)).length]; // it is the same for both of them, and more for whoever you leave standing
function settle(S, id) { const p = asking(S).find(p => p.id === id), c = p && owed(S, p); S.t = Date.now(); if (!p) return null; if (S.coins < c) return { type: 'poor' }; S.coins -= c; S.works.q[id] = { c }; return { type: 'open', p }; }
const amiss = (S, id) => { const p = spot(S, id), t = BY[slot(S, id).id].tags, k = Object.keys(p.bad).find(k => k === 'any' || t.includes(k)); return p.bad[k]; };
const sitsHere = (S, id) => { const st = post(S, id); return st === 'open' ? spot(S, id) : st === 'wrong' ? mendBy(amiss(S, id)) : null; };
function watch(S, id, x) { // one of yours takes over, or minds what took over
  const p = spot(S, id), w = slot(S, id), b = post(S, id) === 'wrong' && amiss(S, id), want = sitsHere(S, id); S.t = Date.now(); if (!want) return null;
  if (asleep(S, x) || !willDo(want, x)) return { type: 'no' }; const c = Math.round(w.c * (b ? .08 : .15) + (4 + BY[x].depth * 3) * (b ? 2 : 4)); S.coins += c;
  if (b) { w.ok = x; w.low = 0; return { type: 'minds', c, text: b[2] }; } w.id = x; if (!p.bad) { w.low = 1; w.ok = x; } return { type: 'on', c };
}
// What they have bought in the shop decides how they lie. from: where the flame stands when you come. quick: how much faster they breathe. x: what it is about, and how
function bed(S, id) {
  const b = (S.folk[spot(S, id).who].bag || []).slice(-5).filter(x => BY[x]), of = l => b.filter(x => BY[x].tags.some(t => l.includes(t))), calm = of(['sleep', 'quiet', 'warm']), up = of(['wake', 'loud', 'scary']), how = up.length > calm.length ? 'up' : calm.length ? 'calm' : '';
  return { from: Math.max(slot(S, id).ok ? .35 : .5, (slot(S, id).ok ? .5 : 1) - .1 * calm.length), quick: 1 + .08 * up.length, how, x: how === 'up' ? up[up.length - 1] : calm[calm.length - 1] };
}
// The thumb on the wheel. W: { H: px from full to nothing, h: how high the flame is, top: how high it can go, up: how often they have stirred, waked }
// px: how far the thumb has gone down since last time. speed: px a second over the last 160 ms. out: are they breathing out. since: ms since the breath turned
const FAST = 44, GRACE = 380, SLOP = 12, DEAF = 600;
function wick(W, px, speed, out, since, now) {
  if (px <= 0 || now < W.deaf) return 'still'; const goes = out || since < GRACE; if (goes) W.creep = 0; else W.creep = (W.creep || 0) + px;
  if (goes ? speed > FAST : W.creep > SLOP) {
    W.creep = 0; W.deaf = now + DEAF; W.top = W.top || 1; if ((W.up = (W.up || 0) + 1) < 3) { W.h = Math.min(W.top, W.h + .12); return 'stir'; }
    W.up = 0; W.waked = (W.waked || 0) + 1; if (W.waked > 2) { W.h = 0; return 'gives in'; } if (W.waked === 2) W.top = .5; W.h = W.top; return 'awake'; // twice up, and they turn it half way themselves. Three times, and they put it out
  }
  if (goes) W.h -= px / W.H; if (W.h <= .02) { W.h = 0; return 'dark'; } return 'sinks';
}
const oil = S => 2 + low(S); // what it costs when they get up and put the lamp on
function lights(S, id, W = {}) { const w = slot(S, id); w.low = 1; if (!w.ok) w.turn = S.turn + LATER; if (!W.up && !W.waked) S.works.clean = 1; S.t = Date.now(); if (!w.ok) S.vis.forEach((v, i) => { if (v && v.p === spot(S, id).who) { S.vis[i] = null; S.vis[i] = visitor(S); } }); return true; } // the lamp is out, and whoever it is has gone home from the shop
const six = S => here(S).POSTS.every(p => !p.bad || post(S, p.id) === 'well'), arvidWaits = S => street(S) && !!S.got.Satellite && six(S) && !S.works.street;
// Who minds whom
const all8 = S => here(S).POSTS.every(p => post(S, p.id) === 'well') && !!S.works.street;
function thread(S, a, b) { const M = here(S).SEES, r = S.works.ring = S.works.ring || {}; S.t = Date.now(); if (a !== b && !M[a].includes(b)) return { type: 'wall' }; for (const k in r) if (r[k] === b) delete r[k]; r[a] = b; return { type: 'tied' }; }
function round(S) { // goes round it once. The shortest ring that closes too early nods off first
  const r = S.works.ring || {}, N = Object.keys(here(S).SEES); S.t = Date.now(); if (N.some(x => !r[x])) return { type: 'loose', x: N.find(x => !r[x]) }; let best = null; const seen = {};
  for (const x of N) if (!seen[x]) { const l = [x]; seen[x] = 1; let y = r[x]; while (y !== x) { l.push(y); seen[y] = 1; y = r[y]; } if (!best || l.length < best.length) best = l; }
  if (best.length === N.length) { S.works.tied = 1; return { type: 'ring' }; } S.works.tries = (S.works.tries || 0) + 1; return { type: 'short', l: best };
}
// Sverre ties n threads that are right: they lie on a whole ring that keeps as many of yours as it can
function helpTie(S, n) { const M = here(S).SEES, N = Object.keys(M), mine = S.works.ring || {}; let best = null, most = -1; const r = {}, used = new Set();
  (function go(x, k, kept) { if (k === N.length) { if (M[x].includes(N[0])) { const all = kept + (mine[x] === N[0]); if (all > most) { most = all; best = { ...r, [x]: N[0] }; } } return; }
    for (const y of M[x]) if (y !== N[0] && !used.has(y)) { used.add(y); r[x] = y; go(y, k + 1, kept + (mine[x] === y)); used.delete(y); delete r[x]; } })(N[0], 1, 0);
  const l = N.filter(x => mine[x] !== best[x]).slice(0, n); l.forEach(x => thread(S, x, best[x])); return l; }
// What the satellite says. heard is a string of 0 and 1, one for each letter, and what has been heard stays heard. It can only be followed where the sky is dark: the middle first, and more with every window
const earOpen = S => here(S).EAR && S.got.Satellite ? here(S).EAR.find(e => !(S.works.ear || {})[e.id + '!'] && (!e.when || S.works[e.when])) : null, passCost = S => 6 + low(S) * 2;
const share = S => Math.min(1, .1 + .15 * low(S)), seen_ = (S, i, n) => Math.abs((i + .5) / n - .5) <= share(S) / 2, adds = (S, e) => [...e.text].some((c, i) => c !== ' ' && seen_(S, i, e.text.length) && ((S.works.ear || {})[e.id] || '')[i] !== '1'); // is there anything left to hear in the part that can be seen
function hear(S, id, heard) {
  const e = here(S).EAR.find(e => e.id === id), M = S.works.ear = S.works.ear || {}, old = M[id] || '', n = e.text.length; let m = ''; for (let i = 0; i < n; i++) m += old[i] === '1' || (heard[i] === '1' && seen_(S, i, n)) || e.text[i] === ' ' ? '1' : '0'; M[id] = m; S.t = Date.now();
  if ([...m].filter(c => c === '1').length / n < .8) return { type: 'part', m }; M[id + '!'] = 1; return { type: 'all', ...e.make && !S.got[e.make] && { item: e.make, ...gain(S, e.make, 't') } };
}
// The shift that is always signed for: every absence of five hours or more, with what lay in the till. The log is kept from the village on
function gone(S, now = Date.now()) { if (S.wait) return; const g = S.gone, from = Math.max(S.t, g.at), ms = now - from; if (!S.t || !(ms > 3e5)) return; g.n++; g.max = Math.max(g.max, ms); g.at = now; if (ms >= 18e6) g.log = [...g.log || [], [from, now, 0]].slice(-40); }
function away(S, now = Date.now()) {
  const h = (now - S.t) / 36e5, m = HELPER.minded(S); if (S.wait || !(S.low.open || S.end || ((S.at.home || {}).low || {}).open) || !(h >= 5)) return null;
  const W = (PLACE.night || {}).SHIFT, him = !(S.end && home(S)) && !HELPER.on(S), c = S.wage === 0 && him ? 0 : Math.min(240, 20 + Math.round(h * 6)), l = (S.gone.log || []).slice(-1)[0], floor = him && S.works.flour === 1;
  S.coins += c; S.t = now; if (l && him && now - l[1] < 6e4) l[2] = c; if (floor) S.works.flour = 2;
  return { c, text: m && !(him && (floor || S.wage === 0)) ? m : !him ? ABSENT.open : floor ? W.floor : S.wage === 0 ? W.paid0 : S.lampOn ? W.lamp : ABSENT.shut };
}
const shifts = S => (S.gone.log || []).filter(l => l[2]).slice(-7), shiftOpen = S => street(S) && low(S) >= 3 && !!S.got['Shift book'] && shifts(S).length > 0;
// The captain fetches half of what lies in the tills in the city and at sea, at one for three. He is back after nine sales, and he does it once
const tills = S => ['city', 'sea'].reduce((n, p) => n + Math.floor(((S.at[p] || {}).coins || 0) / 2), 0), fetchable = S => street(S) && !S.works.bucket && !!S.got.Satellite && tills(S) >= 300;
function sendFor(S) { if (!fetchable(S)) return null; S.works.bucket = { turn: S.turn + 9, c: Math.floor(tills(S) / 3) }; for (const p of ['city', 'sea']) { const a = S.at[p]; if (a && a.coins) a.coins -= Math.floor(a.coins / 2); } S.t = Date.now(); return S.works.bucket; }
function bucket(S) { const b = S.works.bucket; if (!b || b.done || S.turn < b.turn) return null; b.done = 1; S.coins += b.c; S.t = Date.now(); return b; }
// When there is nothing left to buy in the city he rows coins home at the same rate, never more than half of the till, and only until the one at home is full. c: what gets there. Nobody has to wait for it, because nobody is at home to count
const sack = S => { if (!SACK.from.includes(S.place) || !S.at.home || nextCrate(S) || (here(S).QUARTERS ? lit(S) < here(S).QUARTERS.length : !S.seen.cable)) return null; const room = SACK.most - S.at.home.coins, c = Math.min(room, Math.floor(S.coins / 6)); return room < 100 ? { c: 0, full: 1 } : c < 100 ? null : { c }; };
function sendSack(S) { const k = sack(S), c = k ? k.c : 0; if (c) { S.coins -= c * 3; S.at.home.coins += c; S.t = Date.now(); } return c; }
const nightNo = S => 25613 + Math.floor(((S.works.came || Date.now()) - (S.born || S.made)) / 864e5); // the shift book: seventy years, and the days the shop was open before it came. It stands still from the door scene on
const costly = S => asking(S).some(p => S.coins >= owed(S, p)), dotted = S => street(S) && (!S.works.came && !!S.got['Night shift'] || here(S).POSTS.some(p => ['open', 'lamp', 'wrong'].includes(post(S, p.id))) || costly(S) || arvidWaits(S) || (!!S.got.Network && all8(S) && !S.works.tied) || (!!S.works.tied && !S.works.sundry && !HELPER.slippers(S)) || (HELPER.asks(S) && HELPER.nextUp(S).id === 'chair') || (S.works.bucket && !S.works.bucket.done && S.turn >= S.works.bucket.turn)); // the yellow dot on the sign
/* ---------- the paper at sea: boats that are led by a finger, and wait where it lets go. Tables and words are in sea.js (CHART, HARBOURS, VOICES) ---------- */
const BOATS = (() => {
  const C = PLACE.sea && PLACE.sea.CHART; if (!C) return { has: () => false, open: () => false, fresh: () => null, lying: () => [], pass: () => {}, waiting: () => false, far: () => false, captain: () => ({}) };
  const T = PLACE.sea, COST = { dinghy: T.FIT.dinghy.cost, trawler: T.FIT.trawler.cost }, LAY = C.lay, span = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), pos = b => [b.x, b.y], person = w => PEOPLE.find(p => p.id === w);
  const coast = x => 7 + 2.5 * Math.sin(x / 9) + 1.5 * Math.sin(x / 3.7), bank = p => (p[1] - coast(p[0])) * .8 + 1, over = (p, r) => (span(p, r) - r[2]) * .9;
  const deep = p => Math.max(0, Math.min(9, bank(p), ...C.rocks.map(r => over(p, r)))), step = d => d >= 7 ? 0 : d >= 4 ? 1 : d >= 2 ? 2 : 3;
  const boat = (k, x, y, w) => ({ k, w, x, y, id: '', box: '', since: 0, net: null, due: 0, step: 1, run: 0, hold: 0, last: [] });
  const fresh = () => ({ b: [boat('boat', ...C.first, 'borghild')], now: 0, k: {}, s: [], r: {}, h: {}, l: [], c: { seen: [], path: [], done: 0 }, sold: 0, put: null, ship: null, back: '', all: 0, heard: {}, shore: 0, asked: 0, straight: 0, word: 0, wet: null, oar: 0, lifts: 0, crunch: 0 });
  const has = S => !!here(S).CHART && !!S.paper, open = S => has(S) && S.sales >= 1, cell = p => Math.floor(p[1] / 5) * 20 + Math.floor(p[0] / 5), been = (S, p) => !!S.paper.k[cell(p)];
  const lamp = (S, p) => !!S.got.Wireless || span(p, C.quay) <= C.reach[0] || ((S.sib.sea || 0) >= 1 && span(p, C.salt) <= C.reach[1]), out = b => !(span(pos(b), C.quay) <= 13 && b.y > 155), lying = S => has(S) ? S.paper.b.filter(out).map(b => b.w) : [], far = (S, x) => has(S) && !!C.put[x] && !lamp(S, C.put[x]); // a crate that would lie where they cannot see a lamp
  // three shells for each length nobody has rowed. As long as one of his crates is lying out there the captain pays the crew
  const wage = (S, b) => S.paper.put || S.paper.b.some(b => b.box) || !S.paper.oar ? 0 : b.id && BY[b.id].tags.includes(person(b.w).love) ? 1.5 : 3;
  const quayside = (S, b) => { [b.x, b.y] = C.berths[S.paper.b.indexOf(b)]; b.run = 0; b.step = 1; b.at = ''; b.away = 0; b.str = 1; b.lay = null; b.waited = 0; b.last = []; if (b.cell !== undefined) S.paper.k[b.cell] = 1; b.cell = undefined; };
  const rockName = (S, i) => { const r = S.paper.r[i]; if (!r) return ''; const [w, n] = r.split(' '); return T.ROCKS[w] + (n > 1 ? ' ' + T.AGAIN[Math.min(n - 2, T.AGAIN.length - 1)] : ''); };
  function aground(S, b, i) {
    const Q = S.paper, calls = b.last.slice(-3), n = Object.values(Q.r).filter(r => r.split(' ')[0] === b.w).length + 1; Q.r[i] = b.w + ' ' + n; Q.wet = i; Q.crunch++; const cost = Math.min(40, S.coins), net = !!b.net, box = !!b.box; S.coins -= cost; b.id = ''; b.net = null; if (b.hold) { b.hold = 0; Q.c.at = pos(b); } // the end lies where they let go of it
    if (b.box) { Q.put = { id: b.box, at: pos(b) }; b.box = ''; } quayside(S, b); return { type: 'rock', i, calls, cost, net, box }; // a crate floats
  }
  const found = (S, x) => S.got[x] ? {} : gain(S, x, 'p');
  // one frame with the finger down. to: where they row, dt: seconds
  function row(S, n, to, dt) {
    const Q = S.paper, b = Q.b[n], e = {}, h0 = Math.atan2(to[1] - b.y, to[0] - b.x), ahead = d => [b.x + Math.cos(h0) * d, b.y + Math.sin(h0) * d], near = Math.min(deep(ahead(10)), deep(ahead(5)), deep(pos(b)));
    const v = near < 4 ? C.speed.shallow : been(S, pos(b)) ? C.speed.known : C.speed.fresh; let left = Math.min(span(pos(b), to), v * dt); S.t = Date.now(); if (wordReady(S)) Q.all += left; if (b.since !== undefined && Q.now - b.since >= 150 && out(b)) Q.sandwich = 1; const once = (k, m) => { if (!Q[k]) { Q[k] = 1; e.says = m; } };
    while (left > 1e-6) {
      const d = Math.min(.5, left); left -= d; let p = null;
      for (const t of [0, .7, -.7, 1.4, -1.4]) { const q = [b.x + Math.cos(h0 + t) * d, b.y + Math.sin(h0 + t) * d]; if (C.rocks.findIndex((r, m) => over(q, r) < C.draught[b.k] && Q.r[m] !== undefined && over(q, r) <= over(pos(b), r)) < 0) { p = q; if (t) once('round', 'KNOWN'); break; } } // round a rock they know they slide by themselves
      if (!p) return { type: 'known' }; if (p[0] < 0 || p[0] > C.w || p[1] > C.h) return { type: 'edge' }; if (!lamp(S, p)) return { type: 'dark' };
      if (!Q.heard.forecast && span(p, C.shore) < 24) return { type: 'nobody' }; if (bank(p) < 1.2 && span(p, C.shore) > 5) return { type: 'land' };
      const i = C.rocks.findIndex((r, m) => Q.r[m] === undefined && over(p, r) < C.draught[b.k]); if (i >= 0) return aground(S, b, i);
      const wet = been(S, p); if (wet && Q.oar) once('free', 'FREE'); const due = (b.due || 0) + (wet ? 0 : d * wage(S, b)), cab = b.hold ? (b.cab || 0) + LAY * d : 0, pay = Math.floor(due), more = Math.floor(cab); // a step is paid for whole, or they do not take it and nobody owes anything
      if (pay + more > S.coins) return { type: b.hold ? 'poorcable' : 'poor' }; S.coins -= pay + more; b.due = due - pay; if (b.hold) { b.cab = cab - more; Q.paid = (Q.paid || 0) + more; Q.c.path.push(p); }
      b.x = p[0]; b.y = p[1]; b.run += d; if (b.str && off(p) > 4) b.str = 0; if (cell(p) !== b.cell) { if (b.cell !== undefined) Q.k[b.cell] = 1; b.cell = cell(p); } // a square is known when they have left it
      const s = step(Math.min(deep(ahead(10)), deep(ahead(7)), deep(ahead(4)))); if (s !== b.step || (!wet && b.run >= 8)) { e.call = s; b.run = 0; b.last = [...b.last.slice(-2), s]; } b.step = s;
      if (!Q.oar && !Q.lifts && !Q.drop && span(p, C.first) > 14) { Q.drop = 1; return { ...e, type: 'oar' }; } // everybody lets go once in the first minute
      if (Q.heard.forecast && !Q.shore && b.str && span(p, C.quay) > 74) once('line', 'GOODLINE'); if (wordReady(S) && Q.all > 6 && span(p, C.first) < 4) return { ...e, type: 'ring' };
      if (Q.put && !b.box && span(p, Q.put.at) < 4) { b.box = Q.put.id; Q.put = null; const first = !(Q.seen = Q.seen || {})[b.box]; Q.seen[b.box] = 1; return { ...e, type: 'crate', id: b.box, first }; }
      if (b.hold && span(p, C.inn[0]) < 5) { b.hold = 0; Q.c.done = 1; Q.c.path.push([...C.inn[0]]); Q.due = 'cable'; S.seen.cable = 1; S.coins += 900; return { ...e, type: 'cable' }; }
      if (b.at && span(p, b.at === 'shore' ? C.shore : harbour(b.at).at) >= 6) b.at = ''; const h = C.harbours.find(h => span(p, h.at) < 5); if (h && b.at !== h.id) { b.at = h.id; return { ...e, ...land(S, n, h.id) }; }
      if (span(p, C.shore) < 5 && b.at !== 'shore') { b.at = 'shore'; if (!Q.shore) { Q.shore = Math.max(1, Q.now); if (b.str) Q.straight = 1; b.brings = 'Word from land'; return { ...e, type: 'shore' }; } return { ...e, type: 'there' }; }
      if (Q.c.done && !S.seen.word) { const f = C.five.findIndex((q, i) => !(Q.five || {})[i] && span(p, q) < 4); const n5 = Object.keys(Q.five || {}).length, eat = b.id && BY[b.id].tags.includes('eat'); if (f >= 0) { (Q.five = Q.five || {})[f] = 1; if (n5 === 4) { Q.hungry = f; if (eat) b.lay = 'five'; } return { ...e, type: 'five', n: n5 + 1, eat: n5 === 4 && eat }; } if (n5 === 5 && eat && !Q.fed && span(p, C.five[Q.hungry]) < 4 && b.lay !== 'five') { b.lay = 'five'; return { ...e, type: 'five', n: 5, eat }; } }
      if (span(p, C.quay) < 5 && b.away) { const r = { ...e, type: 'quay' }; if (!Q.oar) { Q.oar = 1; S.coins += 40; r.fetched = 1; } if (b.box) { enter(S, b.box, 'c'); S.fresh[b.box] = 1; r.crate = b.box; b.box = ''; } if (b.brings) { r.woke = found(S, b.brings).woke; r.brings = b.brings; b.brings = ''; S.coins += 300; for (const w in T.WORDNEWS) S.folk[w].news = T.WORDNEWS[w]; } quayside(S, b); return r; }
      if (span(p, C.quay) > 14) b.away = 1;
    } return e;
  }
  const off = p => { const [a, z] = [C.quay, C.shore], l = span(a, z); return Math.abs((z[0] - a[0]) * (a[1] - p[1]) - (a[0] - p[0]) * (z[1] - a[1])) / l; }; // how far they are from the captain's line
  // the lead: thrown from a boat that lies still, and the depth is written on the paper
  function sound(S, n, deg) { const b = S.paper.b[n], a = deg * Math.PI / 180, q = [b.x + Math.cos(a) * 10, b.y + Math.sin(a) * 10]; if (!out(b) || q[0] < 0 || q[0] > C.w || q[1] > C.h || q[1] < 0) return null; const s = step(deep(q)); S.paper.s.push([+q[0].toFixed(1), +q[1].toFixed(1), s]); return s; }
  // the finger is taken away: they put the oars in and wait, exactly there
  function lift(S, n) { const Q = S.paper, b = Q.b[n]; Q.lifts++; if (!b.lay || b.lay === 'five' || span(b.lay, pos(b)) > 1) { b.since = Q.now; b.lay = pos(b); } if (out(b) && b.away) b.str = 0; if (Q.all > 6 && wordReady(S)) { Q.word = 1; Q.due = 'word'; S.seen.word = 1; Q.b.forEach(b => quayside(S, b)); return { type: 'word' }; } if (b.k === 'trawler' && !b.hold && !Q.c.done && Q.c.end && span(pos(b), Q.c.at || C.old.at(-1)) < 7) { b.hold = 1; [b.x, b.y] = Q.c.at || C.old.at(-1); b.lay = pos(b); if (!Q.c.path.length) Q.c.path.push(pos(b)); return { type: 'lifted' }; } return { type: 'wait' }; }
  // what a harbour wants: first what it suffers from, then what it would like to have
  const harbour = id => C.harbours.find(h => h.id === id), of = (S, id) => S.paper.h[id];
  function hState(S, id) { const w = of(S, id); return !w ? 'unseen' : !w.id ? 'open' : w.ok ? (w.n === 1 && S.paper.shore && S.paper.now >= S.paper.shore + harbour(id).after ? 'again' : 'well') : S.turn >= w.turn ? 'trouble' : 'given'; }
  const trouble = (S, id) => { const h = T.HARBOURS[id], w = of(S, id), t = BY[w.id].tags; if (w.n === 2) return h.again2; return h.bad[Object.keys(h.bad).find(x => t.includes(x))] || h.bad.any; }; // [the tag that mends it, the letter, how it ended]
  function wants(S, id) { const f = C.harbours.find(h => h.next === id && hState(S, h.id) === 'trouble'); if (f) return { ...mendBy(trouble(S, f.id)), mend: f.id }; const s = hState(S, id), h = T.HARBOURS[id]; return s === 'open' ? { want: h.want, only: h.only, not: h.not } : s === 'again' ? { want: h.want2, only: h.only2 } : null; }
  const letters = S => C.harbours.filter(h => hState(S, h.id) === 'trouble').map(h => h.next);
  function land(S, n, id) { const Q = S.paper, b = Q.b[n]; let e = { type: 'there' }; if (!of(S, id)) { Q.h[id] = { n: 1 }; e = { type: 'found' }; } if (id === 'pilots') { const k = Object.values(Q.r).filter(Boolean).length - Q.sold; if (k > 0) { Q.sold += k; S.coins += 25 * k; e.rocks = k; } } const q = wants(S, id); if (!b.id || !q || !willDo(q, b.id)) return e; return e.type === 'found' ? { ...e, more: 1 } : { ...give(S, n, id), rocks: e.rocks }; }
  // the pilots know every rock there is, and sell them one at a time
  const nearRock = S => { const Q = S.paper, a = Q.wet !== null && Q.wet !== undefined ? C.rocks[Q.wet] : C.quay; return C.rocks.map((r, i) => [span(r, a), i]).filter(([, i]) => Q.r[i] === undefined).sort((x, y) => x[0] - y[0])[0]; };
  function askRock(S) { const r = nearRock(S); if (!r || S.coins < 60) return null; S.coins -= 60; S.paper.r[r[1]] = ''; return r[1]; }
  function give(S, n, id) {
    const b = S.paper.b[n], q = wants(S, id), h = harbour(id), w = of(S, id), again = hState(S, id) === 'again', f = q.mend && of(S, q.mend), item = b.id, c = Math.round(f ? harbour(q.mend).pays * .5 * (f.n === 2 ? 1.5 : 1) : h.pays * (again ? 1.5 : 1)); S.coins += c; b.id = '';
    if (f) { const text = trouble(S, q.mend)[2]; f.ok = item; const gift = h.gives && !S.got[h.gives] ? h.gives : ''; const woke = gift ? found(S, gift).woke : null; return { type: 'mended', c, item, text, gift, giftText: gift && T.HARBOURS[id].gift, woke }; }
    if (again) w.n = 2; w.id = item; w.ok = 0; w.turn = S.turn + (S.got.Wireless ? 3 : LATER); return { type: 'given', c, item, text: T.HARBOURS[id].given };
  }
  // at the quay: who sits in front, what they take along, and a bigger boat
  const crew = S => PEOPLE.filter(p => p.at === 'sea' && S.folk[p.id].met && T.CALLED[p.id] && !S.vis.some(v => v && v.p === p.id) && !S.paper.b.some(b => b.w === p.id && out(b))).map(p => p.id);
  function man(S, n, w) { const Q = S.paper, b = Q.b[n], o = Q.b.find(c => c.w === w); if (o && o !== b) o.w = b.w; b.w = w; if (b.id && BY[b.id].tags.includes(person(w).hate)) b.id = ''; }
  function load(S, n, id) { const b = S.paper.b[n]; if (!(S.got[id] || S.trunk.includes(id) || along(S, id)) || asleep(S, id) || BY[id].fam === 'lost' || out(b)) return { type: 'no' }; if (BY[id].tags.includes(person(b.w).hate)) return { type: 'hate' }; b.id = id; return { type: 'ok' }; }
  const fits = S => [['dinghy', S.got.Dinghy], ['trawler', S.got.Trawler && S.got.Sonar]].filter(([k, ok]) => ok && !S.paper.b.some(b => b.k === k)).map(k => k[0]);
  function fit(S, k) { if (!fits(S).includes(k) || S.coins < COST[k]) return false; S.coins -= COST[k]; const n = S.paper.b.length, w = crew(S).find(w => !S.paper.b.some(b => b.w === w)) || 'aslak'; S.paper.b.push(boat(k, ...C.berths[n], w)); return true; }
  // the net: one for each boat, and only when it lies out there
  function cast(S, id, n) { const b = S.paper.b[n]; if (!out(b) || b.net) return null; b.net = { id, left: S.paper.now < 60 ? 6 : TIDE }; S.seen.net = 1; return true; }
  function haul(S, n) { const b = S.paper.b[n]; if (!b.net || b.net.left > 0) return null; const id = b.net.id; b.net = null; return { from: id, ...alone(S, id) }; }
  // the dial
  const degrees = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 360) % 360, STAT = Object.keys(T.VOICES), place = v => v.at === 'shore' ? C.shore : v.at ? harbour(v.at).at : null, on = (S, k) => { const v = T.VOICES[k]; return !v.after || S.paper.heard[v.after]; };
  function coin(S) { if (!S.got.Wireless || S.coins < 10) return false; S.coins -= 10; return true; }
  function hear(S, n, deg) { const p = pos(S.paper.b[n]); let best = null; for (const k of STAT) { const v = T.VOICES[k], q = place(v); if (!on(S, k)) continue; if (!q) { if (!S.paper.heard[k] && STAT.every(o => o === k || !T.VOICES[o].at || S.paper.heard[o])) { const c = Math.min(1, .3 + (S.paper.turned || 0) / 360 * .7); if (!best || c > best.clear) best = { id: k, clear: c }; } continue; } const c = Math.max(0, 1 - Math.abs(((deg - degrees(p, q)) % 360 + 540) % 360 - 180) / 20); if (!best || c > best.clear) best = { id: k, clear: c }; } return best; }
  function caught(S, n, id) { const Q = S.paper, b = Q.b[n], v = T.VOICES[id], q = place(v); Q.heard[id] = 1; if (id === 'queue') S.seen.queue = 1; if (q) Q.l = [...Q.l.filter(l => !(l[3] === id && l[0] === b.x && l[1] === b.y)), [b.x, b.y, degrees(pos(b), q), id]]; if (id === 'queue') S.seen.queue = 4; const item = v.gives && !S.got[v.gives] ? v.gives : ''; return { item, woke: item ? found(S, item).woke : null }; }
  // the bottom
  const piece = () => [...C.old, ...C.inn];
  function ping(S, n) {
    const Q = S.paper, b = Q.b[n]; if (!S.got.Sonar || S.coins < 25 || !out(b)) return null; S.coins -= 25; const f = C.rocks.map((r, i) => i).filter(i => Q.r[i] === undefined && over(pos(b), C.rocks[i]) < 18); f.forEach(i => Q.r[i] = ''); const old = Q.c.seen.length; piece().forEach((p, i) => { if (span(pos(b), p) < 18 && !Q.c.seen.includes(i)) Q.c.seen.push(i); });
    let text = Q.c.seen.length > old ? T.CABLE.piece : f.length ? T.PING.some : T.PING.none; if (Q.c.seen.includes(C.old.length - 1) && !Q.c.end) { Q.c.end = 1; text = T.CABLE.end; } else if (Q.c.seen.some(i => i >= C.old.length) && !Q.c.far) { Q.c.far = 1; text = T.CABLE.far; } return { found: f, text };
  }
  // the machine: a way that touches nothing, and how many bends it has
  const targets = S => [...C.harbours.filter(h => of(S, h.id)).map(h => ({ id: h.id, name: T.HARBOURS[h.id].name })), ...(S.paper.heard.forecast ? [{ id: 'shore', name: T.LAMP }] : []), ...(S.paper.put ? [{ id: 'put', name: T.RING }] : []), ...(S.paper.c.end && !S.paper.c.done ? [{ id: 'end', name: T.END }] : []), ...(S.paper.c.done && !S.seen.word ? C.five.map((q, i) => ({ id: 'five' + i, name: T.ONEBOAT })).filter((t, i) => !(S.paper.five || {})[i]) : [])], whereIs = (S, id) => id === 'shore' ? C.shore : id === 'put' ? S.paper.put.at : id === 'end' ? S.paper.c.at || C.old.at(-1) : id.startsWith('five') ? C.five[id[4]] : harbour(id).at;
  function path(a, z) { // the shortest way over a net of points two lengths apart, then pulled tight
    const free = (p, q) => { const n = Math.ceil(span(p, q)); for (let i = 0; i <= n; i++) { const t = i / n, s = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; if (C.rocks.some(r => over(s, r) < Math.min(2.2, over(z, r) - 1e-6)) || s[0] < 1 || s[0] > 99 || (bank(s) < 2 && span(s, C.shore) > 6)) return false; } return true; };
    if (free(a, z)) return [a, z]; const G = 3, key = (x, y) => y * 40 + x, at = k => [k % 40 * G, Math.floor(k / 40) * G], s = key(Math.round(a[0] / G), Math.round(a[1] / G)), D = { [s]: 0 }, from = {}, Q = [[0, s]], end = k => span(at(k), z) < 5; let last = null;
    while (Q.length) { let m = 0; for (let i = 1; i < Q.length; i++) if (Q[i][0] < Q[m][0]) m = i; const [d, k] = Q.splice(m, 1)[0]; if (d > D[k]) continue; if (end(k) && free(at(k), z)) { last = k; break; } const [x, y] = [k % 40, Math.floor(k / 40)]; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) { const X = x + i, Y = y + j; if ((!i && !j) || X < 0 || Y < 0 || X * G > 100 || Y * G > 170) continue; const n = key(X, Y), c = d + Math.hypot(i, j); if (c < (D[n] ?? 1e9) && free(at(k), at(n))) { D[n] = c; from[n] = k; Q.push([c, n]); } } }
    if (last === null) return null; const w = [z]; for (let k = last; k !== undefined; k = from[k]) w.unshift(at(k)); w[0] = a; const o = [a]; let i = 0; while (i < w.length - 1) { let j = w.length - 1; while (j > i + 1 && !free(w[i], w[j])) j--; o.push(w[j]); i = j; } return o;
  }
  const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
  function ask(S, id) { const q = targets(S).find(t => t.id === id); if (!S.got['Calculating machine'] || !q || S.coins < 150) return null; const w = path(C.quay, whereIs(S, id)); if (!w) return null; S.coins -= 150; if (id === 'shore') S.paper.asked = 1; S.paper.way = [w]; for (let i = 1; i < w.length; i++) for (let t = 0; t <= 1; t += .02) S.paper.k[cell([w[i - 1][0] + (w[i][0] - w[i - 1][0]) * t, w[i - 1][1] + (w[i][1] - w[i - 1][1]) * t])] = 1; return { name: q.name, bends: NUM[w.length - 2] || String(w.length - 2) }; }
  // everybody out here who is waiting for word: 4 011, eight, seven and those on the quay, and three for each boat that lies where you let go of it
  const number = S => S.seen.word ? 0 : C.waiting + 3 * S.paper.b.filter(out).length, strip = S => S.got['Calculating machine'] ? String(number(S)).replace(/(\d)(\d{3})$/, '$1 $2') : '';
  const wordReady = S => !S.paper.word && !!S.got.Homecoming && (S.sib.sea || 0) >= 5 && !!S.seen.tables && C.harbours.every(h => of(S, h.id));
  const onlyDoor = S => !S.paper.word && !S.seen.word && !!S.got.Homecoming && (S.sib.sea || 0) < 5 && !!S.seen.tables && C.harbours.every(h => of(S, h.id));
  const tables = S => !!(S.paper.shore && S.seen.cable && S.paper.asked && !S.seen.tables);
  // to the other places and back
  function sail(S, n, to) { const b = S.paper.b[n]; if (!b.id || S.paper.ship || !S.got.Wireless || S.coins < 200 || !S.at[to]) return false; S.coins -= 200; S.paper.ship = { to, n, id: b.id, left: 12, want: '' }; S.trunk = S.trunk.filter(x => x !== b.id); b.id = ''; return true; }
  function unload(S) { const x = S.paper.back; S.paper.back = ''; if (x) { S.trunk = [...S.trunk.filter(y => y !== x), x]; S.fresh[x] = 1; } return x; }
  function pass(S) { const Q = S.paper; if (!has(S)) return; Q.now++; Q.b.forEach(b => { if (b.net && b.net.left > 0) b.net.left--; }); if (Q.ship && --Q.ship.left <= 0) { if (Q.ship.want) { Q.back = Q.ship.want; Q.from = Q.ship.to; } Q.ship = null; } }
  const waiting = S => !!(has(S) && (S.paper.b.some(b => b.net && b.net.left <= 0) || letters(S).length || S.paper.back || S.paper.put || wordReady(S) || S.paper.oil === 1 || bookOpen(S) && onBench(S).some(x => knows(S, x) && !S.seen['page ' + x]))), bookOpen = S => has(S) && !!topics(S);
  // the captain's own page: what he says about crates, what stands on his deck, and what he asks
  function captain(S) {
    const A = T.ABOARDSHIP; if (!has(S)) return S.seen.tables ? { cap: A.crates } : {}; const Q = S.paper, l = []; if (Q.put) l.push(T.STILLOUT); if (S.got['Lamp oil'] && !S.seen.tables) l.push(A.oil); if (Q.shore && !S.seen.tables) l.push(A.herring); if (Q.asked && !S.seen.tables) l.push(A.line);
    return { cap: S.seen.tables ? A.crates : '', lines: l, coat: tables(S) ? T.COAT : null, cans: S.seen.tables && !Q.oil ? A.cans : null };
  }
  function cans(S) { const c = T.ABOARDSHIP.cans[1]; if (!S.seen.tables || S.paper.oil || S.coins < c) return false; S.coins -= c; S.paper.oil = 1; return true; }
  return { far, sound, nearRock, askRock, whereIs, captain, cans, PAPER: C, COST, has, open, fresh, coast, deep, step, over, bank, been, lamp, out, lying, row, lift, land, give, wants, hState, trouble, letters, rockName, span, crew, man, load, fits, fit, cast, haul, coin, hear, caught, ping, targets, path, ask, number, strip, wordReady, onlyDoor, tables, sail, unload, pass, waiting, bookOpen, quayside, wage };
})();
/* ---------- the helper: the last hours, from the chair in the night to the lid. Words, prices and tables are in helper.js, the screens in cord.js ---------- */
// Answers for everybody, also when helper.js or the night is not there: then nothing in here says or does anything. In a shop:
// S.help { on, n: mixes and sales since it was made, did: favours, due: a scene that is owed, more: the ones after it, and what it has said }, S.two both of them stand on the shelf, S.fate '' | rsi | no,
// S.wait when the note was hung up, S.other the shop above or below this one, S.down this is the one below, S.dug spades down to it, S.born, S.lid the day it was written, S.stuck an inner shop that could not be opened
const HELPER = (() => {
  const NONE = { on: false, away: false, stage: '', asks: false, holes: [], cord: null, pair: false, mark: '', look: '', refuse: '', shelf: [], layers: 0, deep: null, hole: null, wall: '', rings: false, crate: null, guest: null, side: '', waiting: null, under: null, nextUp: null, tally: [], canRest: false, full: false, wanted: [], doors: false, react: '', minded: '', slippers: '', have: '', chair: '', book: '', hatch: '', ask: null, leaf: false,
    told: '', make: null, missing: null, mind: null, rest: null, mirror: null, stones: null, pull: null, sit: null, answer: null, drill: null, pay: false, stone: null, take: null, seen: '', tried: null, no: null, push: null, hold: null, lid: null, show: null, tap: '', reopen: null, digUnder: null, swap: null, empty: 0, pass: null, clear: null, fix: null };
  const none = Object.fromEntries(Object.entries(NONE).map(([k, v]) => [k, () => Array.isArray(v) ? [] : v])); none.layers = () => GROUND; none.empty = () => newGame();
  if (typeof HELP === 'undefined' || !PLACE.night) return none;
  const { WHEN, COST, CORD, MAKE, CUP, TWO, ASK, STONE, UNDER, SHUT } = HELP, ALL = ['home', 'night', 'sea', 'city'], IN = S => p => S.place === p ? S : S.at[p] || {}, MIN = 6e4;
  const alone_ = new Set(Object.values(ONE).flat()), has = (S, x) => !!S.got[x] || S.trunk.includes(x) || along(S, x), num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ' ');
  // {a} {b} {n} {place}: a name begins with a capital only where a sentence does
  const put = (t, v) => t.replace(/\{(\w+)\}/g, (m, k, at) => v[k] === undefined ? m : typeof v[k] === 'number' ? num(v[k]) : /(^|[.!?]"? )"?$/.test(t.slice(0, at)) ? v[k].replace(/^./, c => c.toUpperCase()) : small(v[k])), turn = (l, n) => l[n % l.length];
  const owe = (S, x) => { const H = S.help; if (!H.due) H.due = x; else if (H.due !== x && !H.more.includes(x)) H.more.push(x); return x; }; // a big moment that has happened and has not been shown. They wait in line
  const seen = S => { const H = S.help; return H ? H.due = H.more.shift() || '' : ''; };

  /* where the story stands. Worked out every time, never stored */
  const on = S => !!(S.help && S.help.on), decided = S => !!(S.fate || S.help && S.help.sat), missed = S => on(S) || !!S.wait || !!S.two && !decided(S), away = S => missed(S) || stage(S) === 'cup'; // the stranger is kept out. When it has been turned off he comes about one thing only, and brings no riddles
  const ripe = S => !!S.help && (S.help.did >= WHEN.cord || S.help.n >= WHEN.turns); // from now on he comes when the cord is pulled
  function stage(S) {
    const H = S.help; if (S.wait) return 'wait'; if (S.other && !S.down) return 'new'; if (!H) return ''; if (S.lid) return 'after'; if (S.seen.seat) return 'lid'; if (H.sat) return 'seat'; if (S.down) return 'old'; if (S.two) return 'two';
    if (S.seen.stone >= 2) return 'crate'; if (H.drill) return 'stones'; if (H.ring) return 'drill'; if (S.seen.hello) return 'talk'; if (S.table) return 'ring'; return H.on ? 'on' : H.cup ? 'cup' : 'off';
  }
  const night_ = S => IN(S)('night').works || {}, open_ = S => !!S.end && !!night_(S).sundry && !S.help && !S.other && !S.down, asks_ = S => S.place === 'night' && open_(S), filled = S => S.seen.make || [], tills_ = S => ALL.reduce((n, p) => n + (IN(S)(p).coins || 0), 0);
  // The one next thing, for every save from the closed ring to the end. id: where the dot goes, boat when it is in another place (at). what: what is waiting there. dot: 0 when nothing is to be marked
  const DUE = { stone1: 'pit', stone2: 'pit', crate: 'boat', after: 'boat', old: 'spade' }; // where a scene that is still owed is played. All the others at the cord
  function nextUp(S) {
    const H = S.help, go = (id, at, what, o) => ({ id: at && at !== S.place ? 'boat' : id, at: at || S.place, what, dot: 1, ...o }), st = stage(S), done = { id: '', at: S.place, what: 'done', dot: 0 };
    if (st === 'wait') return go('wait', '', 'wait', { dot: 0 }); if (st === 'new') return S.other.seen && S.other.seen.under ? done : go('spade', 'home', S.dug >= UNDER.depth ? 'go' : 'dig');
    if (!H) {
      const W = night_(S), F = filled(S); if (S.down) return done; if (!W.tied) return null;
      if (!S.end) { const h = IN(S)('home'); return go('hatch', 'home', 'end', { n: (S.riddles || 0) + (S.nob || 0) + Object.keys(h.got || {}).length + Object.keys(h.back || {}).length }); } // he would have liked to come
      if (!W.sundry) return go('captain', 'night', 'sundry'); if (!S.seen.chair) return go('chair', 'night', 'read'); const l = MAKE.holes.map((q, i) => ({ i, at: q.at, x: q.any[0], there: q.any.some(x => (IN(S)(q.at).got || {})[x]), bag: q.any.some(x => S.trunk.includes(x)) })).filter(q => !F.includes(q.i)), ready = q => q.bag || q.at === 'night' && q.there, m = l.filter(q => !ready(q)), h = m.find(q => q.at === S.place) || m[0];
      return !h || S.place === 'night' && l.some(ready) ? go('chair', 'night', 'make', { n: F.length, cost: COST.make }) : go(h.there ? 'boat' : 'shelf', h.at, h.there ? 'pack' : 'find', { n: F.length * 9 + l.filter(ready).length * 3 + l.filter(q => q.there).length, x: h.x }); // x: the thing that is missing. Not to be shown to anybody
    }
    if (H.due) return go(DUE[H.due] || 'cord', '', H.due);
    if (st === 'on') return ripe(S) ? go('cord', '', 'pull', { dot: +cordSays(S) }) : go('bulb', '', 'use', { dot: +!H.did, n: H.did }); if (st === 'off') return ripe(S) ? go('cord', '', 'put') : go('shop', '', 'turns', { dot: 0 });
    if (st === 'cup') { const p = shut(S); return p === 'end' ? go('hatch', 'home', 'end') : p ? go('door', p, 'door', { n: S.sib[p] || 0 }) : go('cup', 'home', 'table'); }
    if (st === 'ring') return H.on ? go('cord', '', 'pull') : !(IN(S)('home').got || {})['Flat black stone'] ? go('pit', 'home', 'black') : // a shop from before the pit has never had one, and that is what rings
      go('stone', 'home', rings(S) ? 'ring' : 'turns', { dot: +rings(S) });
    if (st === 'talk' || st === 'drill' && !H.on) return go('cord', '', 'put'); if (st === 'drill') return go('cord', '', 'drill', { cost: COST.drill }); if (st === 'stones') return go('pit', 'home', 'stone', { n: S.seen.stone || 0, cost: HELP.DEEP[0].cost });
    if (st === 'crate') return go('crate', 'home', 'crate'); if (st === 'two' || st === 'old') return go('pair', 'home', st, { dot: 0 }); if (st === 'seat') return go('ask', 'home', 'ask', { dot: 0, n: H.q }); if (st === 'lid') return go('lid', 'home', 'lid'); return done;
  }

  /* one chair left: four holes, and what is right stays there for good. Whoever looks at them has read the page */
  const holes = S => (asks_(S) && (S.seen.chair = 1), MAKE.holes).map((h, i) => ({ at: h.at, ask: h.ask, got: filled(S).includes(i) ? h.any[0] : '' }));
  const wanted = S => { const i = open_(S) && S.seen.chair ? MAKE.holes.findIndex((h, i) => h.at === S.place && !filled(S).includes(i) && !h.any.some(x => S.got[x])) : -1; return i < 0 ? [] : [MAKE.holes[i].any[0]]; }; // what the captain has heard about, where it can be made
  const listed = S => { if (!open_(S) || !S.seen.chair || S.place === 'night') return ''; const h = MAKE.holes.find((h, i) => h.at === S.place && !filled(S).includes(i)); return !h ? '' : h.any.some(x => S.got[x]) ? HELP.CAPTAIN.pack : HELP.CAPTAIN.list.replace('{ask}', h.ask); }; // what is missing, read out where it can be found
  const have = S => open_(S) && S.place !== 'night' && MAKE.holes.some((h, i) => h.at === S.place && !filled(S).includes(i) && h.any.some(x => S.trunk.includes(x))) ? HELP.CAPTAIN.have : listed(S);
  // four: what is put there, in any order, and as many as there are. ok: for each hole which of them it took, or -1
  function make(S, four) {
    if (!asks_(S)) return null; S.t = Date.now(); const F = S.seen.make = [...filled(S)], H = MAKE.holes, ok = H.map((h, i) => F.includes(i) ? -1 : four.findIndex(x => h.any.includes(x) && has(S, x))); ok.forEach((n, i) => { if (n >= 0) F.push(i); });
    if (F.length === 4) {
      if (S.coins < COST.make) return { type: 'poor', ok, hits: 4, text: MAKE.poor }; S.coins -= COST.make; // once, when it wakes
      S.help = { on: 1, n: 0, did: 0, asked: 0, served: 0, mirror: 0, pulled: 0, off: 0, at: 0, quit: 0, cup: 0, cupN: 0, tn: 0, side: {}, sideN: -6, there: { night: 1 }, told: {}, full: {}, said: {}, last: '', ring: 0, drill: 0, ms: 0, taps: [], due: '', more: [], sat: 0, q: 0, wrong: 0, tried: 0 }; clear(S); return { type: 'made', c: COST.make, ok, hits: 4, due: owe(S, 'wake') };
    }
    const open = H.map((h, i) => i).filter(i => !F.includes(i)), wrong = four.filter((x, n) => x && !ok.includes(n)), near = open.map(i => wrong.map(x => (H[i].near || {})[x]).find(Boolean)).find(Boolean), i = open.find(i => !H[i].any.some(x => has(S, x))), t = BY[H[open[0]].any[0]], P = IN(S)(t.at), pic = (P.rep || {})[t.fam];
    return { type: 'no', ok, hits: F.length, text: near || MAKE.hits[F.length], away: i === undefined ? '' : MAKE.away[H[i].at] || '', ...pic && (P.got || {})[pic] && { fam: t.fam, from: t.at, pic } }; // away: the harbour of something that is not on this shelf. pic: only a thing they have found
  }

  /* what it does with its hands. From the fourth favour on it hands things over, from the eighth it does them */
  const how = S => S.help.did < WHEN.hand ? 'point' : S.help.did < WHEN.does ? 'hand' : 'does', favour = (S, k) => { const H = S.help; if (H.last === k) return; H.last = k; H.did++; }; // asked for the same twice, it is one favour
  const tally = S => ITEMS.filter(i => i.at === S.place && !S.got[i.id] && i.fam !== 'lost' && i.own !== 'last' && (i.rec.length || alone_.has(i.id))).map(i => i.id), full = S => !tally(S).length; // everything here that a mix could still make, now or later
  const makes = (S, p) => p.length > 1 ? [R[key(...p)]] : ONE[p[0]].filter(r => !S.got[r]), worth = (S, p) => Math.max(...makes(S, p).map(r => r === here(S).WIN ? -1 : BY[r].uses.filter(([, q]) => !S.got[q]).length)); // what leads on goes first, and what everything here leads to goes last
  const pairs = (S, id) => [...openMixes(S).map(k => k.split('+')), ...openOnes(S).map(a => [a])].filter(p => !id || p.includes(id)), best = (S, l) => l.reduce((a, b) => worth(S, b) > worth(S, a) ? b : a), wins = (S, p) => makes(S, p).includes(here(S).WIN);
  function done_(S, p) { // it counts as mixed, and nothing else: no coins, no streak, no clue
    const l = makes(S, p); pass(S); if (p.length > 1) S.mixes[key(...p)] = 1; else S.was[p[0]] = 1; l.forEach(x => { enter(S, x, 'h'); S.fresh[x] = 1; }); reps(S); p.forEach(x => delete S.fresh[x]); S.t = Date.now(); if (S.told && !unmade(S, S.told)) S.told = '';
    for (const x in S.clue) if (clueFor(S, x) !== S.clue[x]) ['clue', 'hint', 'warm'].forEach(k => delete S[k][x]); else if (S.hint[x] && !fits(S, x, S.hint[x])) { delete S.hint[x]; S.warm[x] = 0; } return l;
  }
  const does_ = S => { const l = CORD.does; if (S.help.said.does) return unsaid(S, l); S.help.said.does = 1; S.heard[mark(l[0])] = ++S.said; return l[0]; }; // the first time it does something by itself it is always the same thing it says
  const askFor = p => p.length < 2 ? put(pick(CORD.missing.alone), { a: p[0] }) : p[0] === p[1] ? put(pick(CORD.missing.same), { a: p[0] }) : put(pick(CORD.missing.pair), { a: p[0], b: p[1] });
  // the bulb, tapped. id: what is in the hand, or nothing. The mate is always the last one in the pair
  function missing(S, id) {
    if (!on(S)) return null; const mine = pairs(S, id && BY[id].at === S.place ? id : ''), l = mine.length ? mine : pairs(S); S.t = Date.now(); if (!l.length) return { type: 'none', text: nextCrate(S) ? CORD.rest.crate : CORD.missing.none };
    const old = l.find(p => p.join('+') === S.help.last); let p = old || best(S, l); const k = p.join('+'), h = how(S), one = tally(S).length === 1; if (id && p[1] === id) p = [p[1], p[0]]; // the last one is for the player, and so is the one that everything here leads to
    S.help.asked++; if (h === 'does' && !one && !wins(S, p)) { S.help.last = ''; favour(S, k); S.help.last = ''; const l = done_(S, p); return { type: 'did', pair: p, item: l[0], items: l, text: does_(S) }; }
    favour(S, k); return { type: 'pair', how: h === 'point' ? h : 'hand', pair: p, last: one, text: one ? CORD.rest.one : h !== 'point' ? unsaid(S, CORD.hand) : p.includes(id) && p.length > 1 ? unsaid(S, CORD.point) : askFor(p) };
  }
  const canRest = S => on(S) && S.help.did >= WHEN.rest;
  // one step of the rest, for every 420 ms the thumb is on the bulb. It never opens a crate, and leaves the last pair in the wells
  function rest(S) {
    if (!canRest(S)) return null; const l = pairs(S), o = l.filter(p => !wins(S, p)), t = tally(S); S.t = Date.now(); if (!t.length) { S.help.full[S.place] = 1; return { type: 'last', text: CORD.rest.last }; }
    if (t.length === 1 && l.length) return { type: 'one', pair: l[0], text: CORD.rest.one }; if (!o.length) return nextCrate(S) ? { type: 'crate', text: CORD.rest.crate } : { type: 'none', text: CORD.missing.none };
    const p = best(S, o), items = done_(S, p); return { type: 'did', pair: p, item: items[0], items };
  }
  // the counter. Plain: they ask for a kind of thing, or for help with something small. Everything else is left for the player
  const plain = v => !!v && v.p !== 'stranger' && (!!v.tag && !v.any || !!v.job), worthIt = (S, v, x) => v.job ? 22 + BY[x].depth * 6 : price(S, x, v.p).c;
  const right = (S, v) => { const l = Object.keys(S.got).filter(x => x !== 'Sundry' && BY[x].own !== 'last' && !S.back[x] && sells(S, x) && (v.job ? v.any.includes(x) : suits(v, x))); return l.length ? l.reduce((a, b) => worthIt(S, v, b) > worthIt(S, v, a) ? b : a) : ''; };
  function sell(S, i, id) { // the right thing at the full price. Nothing is told, burns down or comes back
    const v = S.vis[i], f = S.folk[v.p], p = PEOPLE.find(q => q.id === v.p), it = BY[id]; let c = worthIt(S, v, id); pass(S); if (v.job) { S.jobs[v.job] = 1; f.news = jobOf(S, v)[4]; } else { if (v.also) c *= 2; S.sold[id] = (S.sold[id] || 0) + 1; const as = it.tags.includes(v.tag) ? v.tag : v.or; (S.good[as] = S.good[as] || {})[id] = 1; if (it.tags.includes(p.love)) f.love = 1; if (it.tags.includes(p.hate)) f.hate = 1; }
    S.coins += c; S.sales++; S.turn++; S.last = v.p; delete S.fresh[id]; f.bag.push(id); if (f.bag.length > 12) f.bag.shift(); f.next = null; tick(S); S.vis[i] = null; S.vis[i] = visitor(S); return { i, p: v.p, id, c };
  }
  function mind(S, i) { // a customer, tapped with empty hands
    if (!on(S)) return null; const v = S.vis[i], x = plain(v) && right(S, v), h = how(S); S.t = Date.now();
    if (h !== 'does') { if (!plain(v)) return { type: 'left', text: CORD.mind.left }; if (!x) return { type: 'none', text: CORD.mind.none }; favour(S, `${v.p}:${x}:${S.sales}`); return { type: 'thing', how: h, i, item: x, text: unsaid(S, h === 'point' ? CORD.point : CORD.hand) }; }
    const l = [0, 1, 2].map(i => plain(S.vis[i]) && [i, right(S, S.vis[i])]).filter(q => q && q[1]), to = l.map(([i, x]) => sell(S, i, x)), left = [0, 1, 2].filter(i => !to.some(q => q.i === i)); if (!to.length) return plain(v) || i === undefined ? { type: 'none', text: CORD.mind.none } : { type: 'left', text: CORD.mind.left };
    S.help.last = ''; favour(S, 'counter'); S.help.last = ''; const told = ++S.help.served === WHEN.told; return { type: 'served', c: to.reduce((n, q) => n + q.c, 0), to, left, text: told ? CORD.mind.told : unsaid(S, CORD.serve) };
  }

  /* the cord: its page, and what it says when that is opened. Asking changes nothing. told(S) says that it has been read */
  const glass = S => on(S) && !S.help.mirror && S.help.did >= WHEN.mirror && CORD.mirror.any.filter(x => has(S, x)), sleeps = S => on(S) && S.seen.stone >= 1 && !S.help.said.stones, cordSays = S => !S.help.quit || S.help.n - S.help.quit >= WHEN.turns;
  function line(S) { // [what kind, the text, the ones after it or the number]
    const H = S.help, st = stage(S), quit = ['quit', CORD.quit[+(H.did < WHEN.own && st !== 'ring')]]; if (S.two) return S.down && !H.said.five ? ['five', UNDER.five] : ['gone', CORD.gone]; if (!H.on) return ['dark', turn(CORD.dark, H.pulled)];
    if (st === 'drill' && !H.said.drill) return ['drill', CORD.drill.say[0], CORD.drill.say.slice(1)]; if (!H.there[S.place] && st !== 'stones') return ['there', CORD.there]; if (st === 'ring' || st === 'on' && ripe(S) && cordSays(S)) return quit;
    if (full(S) && !H.full[S.place]) return ['last', CORD.rest.last]; if (glass(S).length && !H.said.mirror) return ['mirror', CORD.mirror.ask]; const n = HELP.TELL.findIndex((t, n) => !H.told[n] && t[0](S)); return n >= 0 ? ['tell', HELP.TELL[n][1](S), n] : st === 'on' && ripe(S) ? quit : ['idle', turn(CORD.idle, H.said.idle || 0)];
  }
  function cord(S) {
    const H = S.help; if (!H) return null; const [kind, text, more] = line(S), n = nextUp(S), does = [];
    if (glass(S).length && (H.said.mirror || kind === 'mirror')) does.push({ id: 'mirror', button: CORD.mirror.button, any: glass(S) }); if (H.on && stage(S) === 'drill') does.push({ id: 'drill', button: CORD.drill.button, cost: COST.drill }); if (sleeps(S)) does.push({ id: 'stones', button: CORD.stones.button }); if (!S.two) does.push(H.on ? { id: 'pull', button: CORD.pull } : { id: 'put', button: CORD.put });
    return { on: !!H.on, last: H.on ? 'on' : 'off', gone: !!S.two, kind, say: text, more: Array.isArray(more) ? more : [], does, dot: n.id === 'cord' && !!n.dot || ['there', 'quit', 'drill', 'last', 'five', 'mirror'].includes(kind) && !(kind === 'quit' && !cordSays(S) && stage(S) === 'on') };
  }
  function told(S) { const H = S.help; if (!H) return ''; const [k, , x] = line(S); if (k === 'there') H.there[S.place] = 1; else if (k === 'quit') H.quit = Math.max(1, H.n); else if (k === 'last') H.full[S.place] = 1; else if (k === 'tell') H.told[x] = 1; else if (k === 'idle') H.said.idle = (H.said.idle || 0) + 1; else if (['drill', 'mirror', 'five'].includes(k)) H.said[k] = 1; return k; }
  function mirror(S, id) { if (!glass(S)) return null; if (!CORD.mirror.any.includes(id)) return { type: 'no', text: CORD.mirror.no }; S.help.mirror = 1; S.t = Date.now(); return { type: 'yes', text: CORD.mirror.answer }; }
  function stones(S) { if (!sleeps(S)) return null; S.help.said.stones = 1; return { text: CORD.stones.answer }; }
  function pull_(S, now = Date.now()) {
    const H = S.help; if (!H || S.two || S.wait) return null; S.t = now; if (H.on) { const text = turn(CORD.off, H.pulled); H.on = 0; H.off = H.n; H.at = now; H.pulled++; if (ripe(S) && !H.cup) H.cup = 1; return { type: 'off', text }; }
    const n = Math.max(0, Math.floor((now - H.at) / MIN)), ring = S.seen.hello && !H.ring; H.on = 1; if (ring) { H.ring = 1; owe(S, 'ring'); } clear(S); return { type: 'on', text: n > 5 ? put(CORD.back[1], { n }) : CORD.back[H.pulled > 1 ? 2 : 0], due: H.due }; // more than five, and it has counted them
  }

  /* the stranger, while it is off: he stands there for a minute, says which door is shut, and then there is a table */
  const shut = S => !S.end ? 'end' : ['city', 'sea', 'night'].find(p => !kin(S).includes(p)) || '', gone_ = S => stage(S) === 'after' && !S.help.again;
  const mayCome = S => !!S.help && (gone_(S) || stage(S) === 'cup' && (S.help.cup === 1 || !shut(S) && S.place === 'home' || S.help.n >= S.help.cupN + WHEN.side));
  const guest = S => { if (!mayCome(S) || S.vis.some(v => v && v.p === 'stranger')) return null; S.folk.stranger.met = 1; if (S.help.cup === 2 && !shut(S) && S.place === 'home') S.help.cup = 3; return { p: 'stranger', tag: '', want: '@table', text: gone_(S) ? CUP.last : S.help.cup === 1 ? CUP.first : shut(S) ? CUP.shut[shut(S)] : CUP.second, back: '', left: 99, stay: 1 }; };
  const goes_ = S => S.vis.forEach((v, i) => { if (v && v.want === '@table') { S.last = 'stranger'; S.vis[i] = null; S.vis[i] = visitor(S); } });
  function sit(S) { // tapped with empty hands. First he says how things stand, and the next time it is the table
    const H = S.help, p = H && shut(S); if (!H) return null; S.t = Date.now(); if (gone_(S)) { H.again = 1; goes_(S); return { type: 'bye' }; } if (stage(S) !== 'cup') return null;
    if (p) { H.cup = 2; H.cupN = H.n; goes_(S); return { type: 'shut', at: p, text: CUP.shut[p] }; } const v = S.vis.find(v => v && v.want === '@table'); if (H.cup < 3) { H.cup = 3; H.cupN = H.n; if (v) v.text = CUP.second; return { type: 'ask', text: CUP.second }; } if (S.place !== 'home') return { type: 'tow', to: 'home' }; // the captain has a rope: the shop is towed home, and then this is asked once more
    S.table = Date.now(); H.tn = H.n; goes_(S); return { type: 'table', due: owe(S, 'table') };
  }
  const rings = S => stage(S) === 'ring' && !on(S) && S.place === 'home' && S.help.n >= S.help.tn + WHEN.ring && !!S.got['Flat black stone'];
  function answer(S) { if (!rings(S)) return null; S.seen.hello = 1; S.t = Date.now(); return { due: owe(S, 'hello') }; }

  /* further down. The hole is the drill's own: no ring, and it stops by itself */
  const purse = S => [['', S], ...ALL.filter(p => p !== S.place && S.at[p]).map(p => [p, S.at[p]])];
  function pay(S, c, from = []) { if (tills_(S) < c) return false; for (const [p, a] of purse(S)) { const n = Math.min(c, a.coins || 0); if (n) { a.coins -= n; c -= n; if (p) from.push([p, n]); } } return true; } // what is short comes out of the other tills
  const lent = (S, l) => l.length ? put(CORD.drill.lent, { place: PLACE[l[0][0]].to }) : '';
  function drill(S) { if (!on(S) || stage(S) !== 'drill') return null; S.t = Date.now(); const l = []; if (!pay(S, COST.drill, l)) return { type: 'poor', text: CORD.drill.poor }; S.help.drill = 1; const P = S.place === 'home' ? S : S.at.home; hole_(P); return { type: 'yes', text: lent(S, l), lent: l }; }
  const TOP = HELP.DEEP[0].from, deep = S => !!S.help && !!S.help.drill && (S.seen.stone || 0) < 2 && S.place === 'home' ? HELP.DEEP[0] : null, hole_ = P => { P.pit = P.pit || { known: {}, row: 0 }; Object.assign(P.pit, { deep: 1, at: TOP, end: 0, hole: STONE.d.map((d, i) => ({ x: '@', n: i + 1, d })) }); return P.pit.hole; };
  const hole = S => { if (!deep(S)) { delete S.pit.deep; return null; } return S.pit.deep && S.pit.hole.some(h => h.x === '@' && !h.gone) ? S.pit.hole : hole_(S); }, layers = S => S.pit && S.pit.deep ? [...GROUND, ...HELP.DEEP] : GROUND;
  const wall = S => { const m = S.pit.at, q = STONE.quiet, a = STONE.d[0]; return !S.pit.deep || m <= TOP ? '' : m >= a - 6 && m < a && on(S) ? STONE.faint : m < a ? q[Math.min(q.length - 1, Math.floor((m - TOP) / (a - 6 - TOP) * q.length))] : S.seen.stone === 1 ? STONE.more : ''; }; // what can be seen from in there
  function stone(S, n) { const h = S.pit.hole.find(h => h.x === '@' && h.n === n); if (h) h.gone = 1; if (n === 2) S.pit.end = 1; if ((S.seen.stone || 0) >= n || !S.help) return { due: '' }; S.seen.stone = n; S.t = Date.now(); return { due: owe(S, 'stone' + n) }; }
  const crate = S => stage(S) === 'crate' && S.place === 'home' ? HELP.CRATE : null;
  function take(S) { if (!crate(S)) return null; enter(S, 'AGI', 'c'); S.two = 1; S.help.on = 0; S.t = Date.now(); return { due: owe(S, 'crate') }; }

  /* two on the shelf. This pair is in no recipe, no rumour and no count. It is caught before it is mixed */
  const pair = (S, a, b) => a === 'AGI' && b === 'AGI' && !!S.two && !S.wait && S.place === 'home', shelf_ = S => S.two && S.place === 'home' && S.got.AGI ? ['AGI', 'AGI'] : [], mark_ = (S, id) => id === 'AGI' && S.two ? TWO.wants : '', look = S => S.two ? S.seen.seat ? TWO.later : TWO.mark : ''; // look: what is said about the two of them when one is picked up
  const refuse = (S, a, b) => (a === 'AGI' || b === 'AGI') && !pair(S, a, b) ? unsaid(S, TWO.refuse) : '';
  function tried(S) { if (S.help) S.help.tried = 1; return S.help; } // he has come in and put his hand between them
  function no(S) { // the stiff button, pressed all the way in
    const H = S.help; if (!H || !S.two || S.wait) return null; S.t = Date.now(); if (H.sat) return { type: 'no', due: '', text: TWO.again }; H.sat = 1; if (!S.fate) S.fate = 'no'; H.early = +!H.tried; if (H.early) owe(S, 'early'); owe(S, 'seat'); return { type: 'no', due: H.due, early: !!H.early };
  }
  function push(S, now = Date.now()) { // three seconds against something that pushes back
    if (!pair(S, 'AGI', 'AGI')) return null; if (S.other) return { type: 'held', text: unsaid(S, HELP.STOP.held) }; S.fate = 'rsi'; S.wait = S.t = now; Object.assign(S.help, { on: 0, ms: 0, taps: [], next: 0, tried: 1, due: '', more: [] }); if (!S.got.RSI) enter(S, 'RSI', 'h'); return { type: 'rsi' };
  }
  // what they ask, once they have been told about a Saturday. Answered with things off the shelf, and the last one with nothing
  const ask = S => { const H = S.help; if (stage(S) !== 'seat' || H.due) return null; const q = ASK.list[H.q]; return { n: H.q, text: (q || ASK.last).ask, hint: q && H.wrong > 1 ? q.any.filter(x => S.got[x]) : [] }; };
  function hold(S, id) {
    const H = S.help; if (stage(S) !== 'seat') return null; const q = ASK.list[H.q]; S.t = Date.now(); if (!q) { if (id) return { type: 'no', text: ASK.last.no, hint: [] }; S.seen.seat = 1; return { type: 'yes', text: [], due: owe(S, 'chairs') }; }
    if (!id) return { type: 'ask', text: q.ask, hint: [] }; if (q.any.includes(id) || !q.any.some(x => S.got[x])) { H.q++; H.wrong = 0; return { type: 'yes', text: q.yes, next: (ASK.list[H.q] || ASK.last).ask }; }
    H.wrong++; return { type: 'no', text: (q.near || {})[id] || turn(ASK.why, H.wrong - 1), hint: H.wrong > 1 ? q.any.filter(x => S.got[x]) : [] };
  }
  function lid(S, day) { // and then somebody is standing there who has come about the goose
    if (stage(S) !== 'lid') return S.lid ? { due: '' } : null; S.lid = day; S.t = Date.now(); const { p, tag, text } = HELP.LID.goose, at = S.vis.findIndex(v => v && v.p === p), i = at < 0 ? S.vis.findIndex(v => !v || !v.want) : at;
    if (i >= 0) { S.folk[p].met = 1; S.vis[i] = { p, tag, text, back: '', left: FULL + 2 }; S.heard[mark(text)] = ++S.said; } return { due: owe(S, 'after') };
  }
  function show(S, id, day) { // the day after, once a day. What they have been shown sells as new again
    if (stage(S) !== 'after') return null; if (S.help.day === day) return { type: 'again', text: HELP.SHOWN.again }; const t = pick(BY[id].tags.filter(t => HELP.SHOW[t])); if (!t) return { type: 'no', text: pick(ASK.why) }; S.help.day = day; S.t = Date.now(); delete S.sold[id]; return { type: 'yes', text: unsaid(S, HELP.SHOW[t]) };
  }

  /* five minutes, by the clock of the phone. Closing the game counts, and turning the clock back does not */
  function waiting(S, now = Date.now()) { if (!S.wait) return null; const H = S.help; if (now - S.wait < H.ms) S.wait = now - H.ms; const ms = now - S.wait; return { ms, left: Math.max(0, SHUT.ms - ms), done: ms >= SHUT.ms, quiet: ms >= SHUT.ms && ms < SHUT.ms + 1e4, over: !!H.next }; } // quiet: nothing answers. over: the next tap is the end of it
  function tap(S, now = Date.now()) { const w = waiting(S, now); if (!w) return ''; const H = S.help; H.ms = w.ms; S.t = now; if (w.quiet) return ''; if (w.done) { const t = H.next ? '' : SHUT.next; H.next = 1; return t; } const m = Math.floor(w.ms / MIN), n = H.taps[m] || 0; if (n > 2) return SHUT.tail; for (let i = 0; i <= m; i++) H.taps[i] = H.taps[i] || 0; H.taps[m]++; return SHUT.taps[m * 3 + n]; } // three for each minute, in this order
  function reopen(S, now = Date.now()) { const w = waiting(S, now); if (!w || !w.done) return null; const n = newGame(); n.made = S.made; n.born = n.t = S.t = now; n.seen.open = 1; n.dug = 0; S.wait = 0; S.down = 1; n.other = S; return n; }

  /* two shops, never three. The one you stand in holds the other */
  const under = S => !S.other ? null : { side: S.down ? 'old' : 'new', at: S.down ? UNDER.depth : S.dug || 0, open: !!S.down || S.dug >= UNDER.depth, text: UNDER.spade, button: S.down ? UNDER.back : UNDER.go };
  function digUnder(S) { if (!S.other || S.down) return null; S.dug = Math.min(UNDER.depth, (S.dug || 0) + 1); S.t = Date.now(); return { at: S.dug, text: UNDER.dig[S.dug - 1], open: S.dug >= UNDER.depth }; }
  function swap(S, now = Date.now()) { if (!S.other || !under(S).open) return null; const o = S.other; delete S.other; S.t = o.t = now; o.other = S; if (o.down && o.help && !o.seen.under) { o.seen.under = 1; owe(o, 'old'); } return o; }
  function empty_(S, now = Date.now()) { const n = newGame(); if (!S.other) return n; n.made = S.made; n.born = n.t = now; n.other = S.other; if (S.down) n.down = 1; else n.dug = S.dug || 0; return n; } // the one you stand in, and never the other

  /* around it */
  const doors = S => !!S.help, slippers = S => S.place === 'night' && !!S.works.tied && !S.works.sundry && !S.end ? HELP.CAPTAIN.slippers : '', sat = S => !!S.seen.seat;
  const minded = S => on(S) ? HELP.MINDED.on : sat(S) ? HELP.MINDED.after : '', chair = S => !S.help ? '' : sat(S) ? HELP.CHAIR.after : on(S) ? HELP.CHAIR.on : HELP.CHAIR.off, book = S => S.help && missed(S) ? HELP.BOOK : '';
  const react = (S, k) => { const q = R[k] && !S.got[R[k]] ? null : HELP.REACT.find(q => q[0] === k && q[1](S)); return q ? q[2] : ''; };
  function side(S, p) { const H = S.help; if (!H || S.wait || H.n < H.sideN + WHEN.side) return ''; const i = HELP.SIDE.findIndex((q, i) => q.p === p && !H.side[i] && (q.after ? H.told[HELP.TELL.findIndex(t => t[2] === q.after)] : on(S) && !S.table)); if (i < 0) return ''; H.side[i] = 1; H.sideN = H.n; const q = HELP.SIDE[i]; return S.wage === 0 && q.crossed || q.text; } // somebody says it as they pay. It counts as said
  function hatch(S) { const H = S.help, l = HELP.HATCH.old; if (!H || S.place !== 'home') return ''; if (S.two && !decided(S)) return HELP.HATCH.two; if (S.down && (H.said.sundry || 0) < l.length) { H.said.sundry = (H.said.sundry || 0) + 1; return l[H.said.sundry - 1]; } return sat(S) && Math.random() < .3 ? HELP.HATCH.after : ''; } // Sundry, or where he has gone. Nothing: he says what he always says
  const leaf = S => sat(S) && S.place === 'city' && !S.help.leaf && S.works.min >= here(S).MINUTES.length;
  function clear(S) { S.vis.forEach((v, i) => { if (v && v.p === 'stranger' && (v.want === '@table' ? !mayCome(S) && stage(S) !== 'cup' : away(S))) { if (RIDDLES[v.want]) delete S.asked[v.want]; S.vis[i] = null; S.vis[i] = visitor(S); } }); } // he leaves the counter, and keeps his riddle
  const pass_ = S => { if (S.help) S.help.n++; };
  function fix_(S) {
    if (S.step13 !== undefined || S.table && !S.help) { delete S.step13; S.table = 0; ['Six cups', 'Two nails', 'Twelve'].forEach(d => delete S.deeds[d]); S.seen.deeds = Math.min(S.seen.deeds || 0, Object.keys(S.deeds).length); } // the table was laid before there was anything to say at it. It can be laid again
    if (S.other) { delete S.other.other; try { if (S.other.v !== 1) throw 0; fix(S.other); } catch (e) { S.stuck = JSON.stringify(S.other); delete S.other; } } // a shop that cannot be opened never locks the one above it
    S.help = S.help || null; S.fate = S.fate || ''; S.two = S.two || 0; S.wait = S.wait || 0; S.lid = S.lid || ''; if (S.help) { const H = S.help; ['side', 'there', 'told', 'full', 'said'].forEach(k => H[k] = H[k] || {}); H.more = H.more || []; H.taps = H.taps || []; ['did', 'n', 'q', 'wrong', 'ms', 'quit', 'cup', 'cupN', 'tn', 'pulled', 'at'].forEach(k => H[k] = H[k] || 0); if (!S.wait) clear(S); }
  }
  return { on, away, stage, asks: asks_, holes, cord, pair, mark: mark_, look, refuse, shelf: shelf_, layers, deep, hole, wall, rings, crate, guest, side, waiting, under, nextUp, tally, canRest, full, wanted, doors, react, minded, slippers, have, chair, book, hatch, ask, leaf,
    told, make, missing, mind, rest, mirror, stones, pull: pull_, sit, answer, drill, pay, stone, take, seen, tried, no, push, hold, lid, show, tap, reopen, digUnder, swap, empty: empty_, pass: pass_, clear, fix: fix_ };
})();
if (typeof module !== 'undefined') Object.assign(globalThis, { BOATS, nextCrate }); // kin.js asks these two, and in Node it cannot see them by itself
if (typeof module !== 'undefined') module.exports = { may, aloneWords, follows, willDo, theyWant, sitsHere, HELPER, afar, doorNews, pageway, wayLine, nextPlace, served, sells, suits, about, unmade, firstCost, toldOf, jobOf, plea, unsaid, BOATS, visitor, guesses, holdsOn, listening, onward, wasDown, all8, amiss, bucket, earOpen, fetchable, hear, helpTie, lights, low, oil, passCost, post, round, sendFor, settle, slot, spot, street, tills, watch, wick, twin, nextCrate, crateWaits, toward, lacking, asleep, runs, along, topics, benchOpen, works, quarter, state, lit, pull, nextWire, layWire, bad, supply, darken, canHome, wireHome, lamps, exchange, calling, hangUp, putThrough, meetable, waiting, yard, hole, digging, ring, dig, letGo, nextGround, openGround, onBench, knows, study, goers, send, back, aside, known, settled, stays, thinks, EDITION, enter, gone, say, small, lampCost, gain, alone, aloneCost, itches, cast, haul, across, stepOver, empty, travel, nextTow, payTow, enough, ropeway, hasWord, outBack, sack, sendSack, openOnes, lostHere, reps, fits, wrong, could, nothing, shelf, ropeCost, ready, asks, lower, ending, away, today, wish, fix, newGame, count, left, openMixes, mix, offer, leave, buy, rumour, rumourCost, reach, price, asking, owed, bed, six, arvidWaits, thread, share, adds, shifts, shiftOpen, nightNo, costly, dotted, costOf, crateSays };
