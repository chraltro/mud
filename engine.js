// Rules only, no drawing. Every action changes the save and returns what happened.
if (typeof module !== 'undefined') Object.assign(globalThis, require('./data.js'), require('./below.js'));
const pick = a => a[Math.floor(Math.random() * a.length)];
const say = (s, x) => s.replace(/\{x\}/g, x.toLowerCase()).replace(/\{X\}/g, x);
const FULL = 7; // failed mixes a visitor will sit through

// Brings an older save up to date with content added since
function fix(S) {
  S.folk = S.folk || {}; ['hint', 'warm', 'asked', 'deeds', 'good', 'rep'].forEach(k => S[k] = S[k] || {}); S.riddles = S.riddles || 0; S.evNext = S.evNext || S.sales + 6;
  PEOPLE.forEach(p => { const f = S.folk[p.id] = S.folk[p.id] || { bag: [], love: 0, hate: 0, next: null }; if (f.bag.length || S.vis.some(v => v && v.p === p.id)) f.met = 1; f.step = f.step || 0; f.rest = f.rest || 0; });
  S.low = S.low || { open: 0, trips: 0, ask: [] }; ['tried', 'clue', 'hint', 'warm'].forEach(k => S.low[k] = S.low[k] || {}); // the cellar
  S.back = S.back || {}; S.seen = S.seen || {}; S.nob = S.nob || 0; S.end = S.end || 0; S.goose = S.goose || 0; S.cards = S.cards || 0; // given back, seen once, how far Nobody has got, the ending
  for (const k in S.tried) if (R[k]) delete S.tried[k]; // a mix that failed then may work now
  for (const k in S.mixes) if (!R[k] || !S.got[R[k]]) delete S.mixes[k]; // a recipe that has been taken out or makes something else now
  if (S.clue) Object.keys(S.clue).forEach(x => { if (clueFor(S, x) !== S.clue[x] || (S.hint[x] && !fits(S, x, S.hint[x]))) ['clue', 'hint', 'warm'].forEach(k => delete S[k][x]); });
  reps(S);
  return S;
}
function newGame() {
  const S = { v: 1, t: 0, made: Date.now(), coins: 0, got: {}, mixes: {}, tried: {}, clue: {}, sold: {}, fresh: {}, folk: {}, vis: [], streak: 0, best: 0, news: {}, sales: 0, lost: 0, misses: 0, turn: 0, won: 0 };
  START.forEach(x => S.got[x] = 1);
  fix(S);
  S.vis = [visitor(S, 'anton', 'build'), null, null];
  S.vis[1] = visitor(S); S.vis[2] = visitor(S);
  return S;
}
const count = S => Object.keys(S.got).length;
// Mixes still to be found with this thing: [with what is on the shelf now, in total]
function left(S, id) {
  let now = 0, all = 0;
  BY[id].uses.forEach(([o, r]) => { if (!S.got[r]) { all++; if (S.got[o]) now++; } });
  return [now, all];
}
function openMixes(S) { return Object.keys(R).filter(k => { const [a, b] = k.split('+'); return S.got[a] && S.got[b] && !S.got[R[k]]; }); }
// How far away things are, counted in mixes: 0 on the shelf, 1, or 2. Nothing further is ever asked for.
// own, one, near: the tags that can be served with 0, up to 1 and up to 2 mixes. have: the things themselves
function reach(S) {
  const far = {}, own = {}, one = {}, near = {}, have = {}; for (const x in S.got) far[x] = 0;
  for (const k in R) { const [a, b] = k.split('+'); if (far[a] === 0 && far[b] === 0 && far[R[k]] === undefined) far[R[k]] = 1; }
  for (const k in R) { const [a, b] = k.split('+'), x = far[a], y = far[b]; if (far[R[k]] === undefined && ((x === 0 && y === 1) || (x === 1 && y === 0) || (x === 1 && a === b))) far[R[k]] = 2; }
  for (const x in far) { have[x] = 1; BY[x].tags.forEach(t => { near[t] = 1; if (far[x] < 2) one[t] = 1; if (!far[x]) own[t] = 1; }); }
  return { own, one, near, have, far };
}
// Nobody's next wish, if he may have one now
function wish(S) {
  if (!S.low.open) return null;
  if (!S.nob) return S.riddles >= 8 ? { want: '@nothing', text: NOTHING } : null;
  const n = NOBODY[S.nob - 1]; return n && !S.body && Object.keys(S.back).length >= n[0] && n[2].some(x => S.got[x]) ? { any: n[2], nob: S.nob, text: n[1] } : null;
}
function visitor(S, who, tag) {
  const here = S.vis.filter(Boolean), { own, one, near, have, far } = reach(S);
  const most = S.sales < 3 ? 0 : count(S) < 24 ? 1 : 2, ok = t => WANTS[t] && (most > 1 ? near : one)[t]; // easy at first: what is on the shelf, then one mix away, then two
  const free = PEOPLE.filter(p => (p.from || 0) <= S.sales && !here.some(v => v.p === p.id) && S.last !== p.id);
  let text, back;
  if (!who && S.last !== 'stranger' && !here.some(v => v.p === 'stranger')) {
    const w = wish(S); if (w && Math.random() < .3) { S.folk.stranger.met = 1; return { p: 'stranger', tag: '', back: '', left: FULL + 9, ...w }; }
  }
  // a week in December, once a year
  const d = new Date(); if (!who && d.getMonth() === 11 && d.getDate() > 19 && d.getDate() < 28 && S.seen.nisse !== d.getFullYear() && S.sales > 2 && NISSE.any.some(x => S.got[x]) && Math.random() < .25) {
    S.seen.nisse = d.getFullYear(); S.folk.nisse.met = 1; return { p: 'nisse', tag: '', any: NISSE.any, nisse: 1, text: NISSE.text, back: '', left: FULL + 5 };
  }
  // now and then the stranger, with a riddle about something on the shelf or one mix away
  if (!who && S.sales >= 9 && S.last !== 'stranger' && !here.some(v => v.want) && Math.random() < .16) {
    const one = {}; openMixes(S).forEach(k => one[R[k]] = 1);
    const q = Object.keys(RIDDLES).filter(x => !S.asked[x] && (S.got[x] || one[x]));
    if (q.length) { const x = pick(q); S.asked[x] = 1; S.folk.stranger.met = 1; return { p: 'stranger', tag: '', want: x, text: RIDDLES[x], back: '', left: FULL + 5 }; }
  }
  // the next part of somebody's story, once the shelf can answer it
  if (!who && S.sales >= 4 && !here.some(v => v.any) && Math.random() < .22) {
    const p = pick(free.filter(q => { const f = S.folk[q.id], s = STORIES[q.id].steps[f.step]; return s && f.bag.length && f.rest <= S.turn && s[1].some(x => have[x]); }));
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
  if (!tag && S.ev) { const t = EVENTS[S.ev.i][1]; if (ok(t) && !here.some(v => v.tag === t) && Math.random() < .6) tag = t; }
  if (!tag) {
    const used = here.map(v => v.tag), all = Object.keys(WANTS).filter(t => !used.includes(t));
    // most of the three can be served as things stand
    const hard = here.filter(v => v.tag && !own[v.tag]).length;
    const a = all.filter(t => own[t]), n = all.filter(t => !own[t] && (most > 1 ? near : most ? one : own)[t]);
    tag = pick((hard >= (most > 1 ? 2 : 1) || !n.length || Math.random() < .5) && a.length ? a : n.length ? n : a.length ? a : Object.keys(WANTS).filter(t => own[t]));
    // later on they get particular: two things at once, from something you could have within two mixes
    if (!text && S.sales >= 20 && !here.some(v => v.also) && Math.random() < Math.min(.4, S.sales / 200)) {
      const o = {}; for (const x in far) if (BY[x].tags.includes(tag) && !(x in S.back)) BY[x].tags.forEach(t => { if (t !== tag && ALSO[t]) o[t] = (o[t] || 0) + 1; });
      const p = Object.keys(o); if (p.length) { S.folk[who].met = 1; const also = pick(p); return { p: who, tag, also, text: pick(WANTS[tag]) + ' ' + ALSO[also], back: '', left: FULL + 2 }; }
    }
  }
  S.folk[who].met = 1;
  if (S.end && Math.random() < .3) text = pick(HELLO) + ' ' + (text || pick(WANTS[tag])); // they know the name now
  return { p: who, tag, text: text || pick(WANTS[tag]), back: back || '', left: FULL };
}
function price(S, id, pid) {
  const it = BY[id], p = PEOPLE.find(q => q.id === pid), n = S.sold[id] || 0;
  let c = 4 + it.depth * 3, why = 'ok';
  if (!n) { c *= 2; why = 'first'; } else if (n > 1) c /= Math.min(n, 4);
  if (it.tags.includes(p.love)) { c *= 2; why = 'love'; }
  if (it.tags.includes(p.hate)) { c /= 2; why = 'hate'; }
  if (S.ev && it.tags.includes(EVENTS[S.ev.i][1])) c *= 2;
  return { c: Math.max(1, Math.round(c)), why };
}
// The first thing found of a family is its picture
function reps(S) { ITEMS.forEach(i => { if (S.got[i.id] && !S.rep[i.fam]) S.rep[i.fam] = i.id; }); return S.rep; }
const fits = (S, a, b) => { const r = R[key(a, b)]; return !!r && !S.got[r]; }; // these two still make something new
// A clue shows a family by its picture, and people take the picture for the answer. When it is not, the clue has to say so
const wrong = (S, x) => { const r = S.clue[x] && S.rep[S.clue[x]]; return r && !fits(S, x, r) ? r : ''; };
// Everything on the shelf that the clue could mean, as far as the player can know
function could(S, x, y) {
  const h = S.hint[x], k = key(x, y); if (!S.clue[x] || BY[y].fam !== S.clue[x] || S.tried[k] || S.mixes[k] || wrong(S, x) === y || !left(S, y)[1]) return false;
  return !h || (h === x ? y === x : y !== x && y[0] === h[0]);
}
function clueFor(S, id) {
  const o = BY[id].uses.filter(([x, r]) => S.got[x] && !S.got[r]);
  if (!o.length) return null;
  if (S.clue[id] && o.some(([x]) => BY[x].fam === S.clue[id])) return S.clue[id];
  return BY[o[0][0]].fam;
}
function mix(S, a, b) {
  const k = key(a, b), r = R[k]; S.t = Date.now(); delete S.fresh[a]; delete S.fresh[b];
  if (S.mixes[k]) return { type: 'known', item: r };
  const told = [[a, b], [b, a]].find(([x, y]) => S.clue[x] === BY[y].fam); // this mix followed a clue
  if (S.tried[k]) return { type: 'again', clue: told ? [told[0], S.clue[told[0]], told[1]] : S.clue[a] ? [a, S.clue[a]] : S.clue[b] ? [b, S.clue[b]] : null };
  if (r) {
    S.mixes[k] = 1;
    if (S.got[r]) { S.coins += 1; return { type: 'other', item: r, text: PAIR[a + '+' + b] || PAIR[b + '+' + a] }; }
    S.got[r] = 1; S.fresh[r] = 1; S.streak++; S.best = Math.max(S.best, S.streak);
    const bonus = Math.min(S.streak, 6); S.coins += bonus;
    Object.keys(S.clue).forEach(x => { if (clueFor(S, x) !== S.clue[x]) { delete S.clue[x]; delete S.hint[x]; delete S.warm[x]; } else if (S.hint[x] && S.got[R[key(x, S.hint[x])]]) { delete S.hint[x]; S.warm[x] = 0; } });
    const first = ITEMS.filter(i => i.fam === BY[r].fam && S.got[i.id]).length === 1;
    const won = r === "Philosopher's stone"; if (won && !S.won) S.won = Date.now();
    return { type: 'new', item: r, bonus, streak: S.streak, won, first };
  }
  if (BY[a].fam === 'lost' || BY[b].fam === 'lost') return { type: 'lost' }; // other people's things are left alone, at no cost
  S.tried[k] = 1; S.streak = 0; S.misses++;
  // twice in the right family and still wrong: the clue gives up its first letter
  let sharper = null;
  for (const [x, y] of [[a, b], [b, a]]) if (!sharper && S.clue[x] === BY[y].fam && !S.hint[x] && (S.warm[x] = (S.warm[x] || 0) + 1) >= 2) {
    const o = BY[x].uses.find(([p, r]) => S.got[p] && !S.got[r] && BY[p].fam === S.clue[x]); if (o) { S.hint[x] = o[0]; sharper = [x, S.clue[x]]; }
  }
  // the thing without a clue speaks first, so every miss adds something
  const order = S.clue[a] && !S.clue[b] ? [b, a] : [a, b]; let clue = null;
  if (sharper) clue = sharper; else for (const x of order) { const c = clueFor(S, x); if (c) { S.clue[x] = c; clue = [x, c]; break; } }
  if (told && !sharper) clue = [told[0], S.clue[told[0]], told[1]]; // the answer is about the clue that was followed
  const gone = [];
  S.vis.forEach((v, i) => { if (--v.left <= 0) gone.push(i); });
  return { type: 'miss', text: PAIRS[k] || pick(told ? SAY.near : SAY.miss), clue, gone };
}
function leave(S, i) { S.lost++; if (S.vis[i].any) S.folk[S.vis[i].p].rest = S.turn + 5; S.last = S.vis[i].p; S.vis[i] = null; S.vis[i] = visitor(S); S.t = Date.now(); }
function offer(S, i, id) {
  const v = S.vis[i], it = BY[id], f = S.folk[v.p]; S.t = Date.now();
  const quip = (QUIP[v.p] || {})[id], fresh = quip && !S.seen[v.p + id], q = t => fresh ? (S.seen[v.p + id] = 1, quip) : t;
  if (LOST[id] && LOST[id][2] === v.p && !S.back[id]) { // it was theirs all along
    const c = 75, l = LOST[id]; S.back[id] = v.p; delete S.fresh[id]; S.coins += c; S.turn++; S.last = v.p; f.news = `Has ${id.toLowerCase()} back.`; if (v.any && !v.nob) f.rest = S.turn + 2;
    S.vis[i] = null; S.vis[i] = visitor(S); return { type: 'sold', c, why: 'back', text: l[3], mem: l[4], item: id };
  }
  if (LOST[id] && LOST[id][2]) { v.left--; return { type: 'no', text: pick(['That is not mine. I would remember.', 'Somebody is missing that. It is not me.', 'No. But I know the feeling.']), gone: v.left <= 0 }; }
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
  if (v.want) {
    if (id !== v.want) { v.left--; return { type: 'no', text: say(pick(SAY.wrong), id), gone: v.left <= 0 }; }
    const c = 40 + it.depth * 12; S.coins += c; S.sales++; S.turn++; S.riddles++; S.last = 'stranger'; f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = `The answer was ${id.toLowerCase()}.`; S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'riddle', text: say(pick(SAY.riddle), id) };
  }
  if (v.any) {
    if (!v.any.includes(id)) { v.left--; return { type: 'no', text: say(pick(SAY.notit), id), gone: v.left <= 0 }; }
    f.step++; const end = f.step >= 3, c = 30 + it.depth * 9 + (end ? 200 : 0);
    S.coins += c; S.sales++; S.turn++; S.last = v.p; f.rest = S.turn + 4; f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
    f.news = end ? STORIES[v.p].end : `Got ${id.toLowerCase()}. Will be back about it.`; tick(S); S.vis[i] = null; S.vis[i] = visitor(S);
    return { type: 'sold', c, why: 'story', end, text: q(say(pick(SAY.story), id)) };
  }
  if (!it.tags.includes(v.tag) || (v.also && !it.tags.includes(v.also))) { v.left--; return { type: 'no', text: q(say(pick(SAY.no), id)), gone: v.left <= 0 }; }
  let { c, why } = price(S, id, v.p); if (v.also) c *= 2;
  S.coins += c; S.sales++; S.turn++; S.sold[id] = (S.sold[id] || 0) + 1; delete S.fresh[id]; (S.good[v.tag] = S.good[v.tag] || {})[id] = 1;
  const p = PEOPLE.find(q => q.id === v.p);
  if (it.tags.includes(p.love)) f.love = 1; if (it.tags.includes(p.hate)) f.hate = 1;
  f.bag.push(id); if (f.bag.length > 12) f.bag.shift();
  const t = ['hot', 'booze'].find(q => it.tags.includes(q)) || v.tag, af = Math.random() < .5 ? AFTER2[t] : AFTER[t];
  if (af === AFTER.hot) f.home = 'burnt'; else if (f.home === 'burnt' && it.tags.includes('shelter')) f.home = 'new';
  f.news = `The ${id.toLowerCase()} ${af[2]}.`; S.news[t] = (S.news[t] || 0) + 1;
  f.next = Math.random() < .8 ? { tag: af[0], text: say(af[1], id), item: id, turn: S.turn + 1 } : null;
  S.last = v.p;
  const text = q(say(pick(SAY[why]), id)); tick(S);
  S.vis[i] = null; S.vis[i] = visitor(S);
  return { type: 'sold', c, why, text };
}
// one sale further on: does something start or stop in the village?
function tick(S) {
  if (S.ev) { if (--S.ev.left <= 0) { S.ev = null; S.evNext = S.sales + 9; } return; }
  if (S.sales < S.evNext || S.sales < 12) return;
  const { own } = reach(S), o = EVENTS.map((e, i) => i).filter(i => own[EVENTS[i][1]] && i !== S.evLast);
  if (o.length) { S.ev = { i: pick(o), left: 7 }; S.evLast = S.ev.i; }
}
function buy(S, id) { const c = CRATES.find(x => x[0] === id)[1]; if (S.got[id] || S.coins < c) return false; S.coins -= c; S.got[id] = 1; S.fresh[id] = 1; S.t = Date.now(); return true; }
const rumourCost = S => 6 + Math.floor(count(S) / 4);
function rumour(S) {
  const o = openMixes(S), c = rumourCost(S); if (!o.length || S.coins < c) return null;
  S.coins -= c; S.t = Date.now(); return pick(o).split('+');
}
// He asked for nothing and got it
function nothing(S, i) { S.nob = 1; S.riddles++; S.turn++; S.t = Date.now(); S.last = 'stranger'; S.folk.stranger.news = 'There was nobody under the hood.'; S.vis[i] = null; S.vis[i] = visitor(S); }

/* ---------- the cellar: a rope, a hole, and things that were last seen with other things ---------- */
const shelf = S => ITEMS.filter(i => S.got[i.id] && i.id !== 'Sundry' && // he is in the book, and not for sale
  !(i.fam === 'lost' && S.back[i.id]));
const ropeCost = S => 6 + Object.keys(LOST).filter(x => S.got[x]).length * 3;
const ready = S => !!S.body && !S.end;
function asks(S) { // the three that are talking
  if (ready(S)) return S.low.ask = ['Sundry'];
  const can = x => x !== 'Sundry' && !S.got[x] && LOST[x][1].some(b => S.got[b]) && (!DEEP.includes(x) || Object.keys(S.back).length >= 3), a = S.low.ask = S.low.ask.filter(can);
  const all = Object.keys(LOST).filter(x => can(x) && !a.includes(x));
  while (a.length < 3 && all.length) { const own = !a.some(x => LOST[x][2]), p = all.filter(x => !!LOST[x][2] === own), x = pick(p.length ? p : all); a.push(x); all.splice(all.indexOf(x), 1); }
  return a;
}
function lower(S, id) {
  const L = S.low, c = ropeCost(S); S.t = Date.now(); if (L.tried[id]) return { type: 'again', text: pick(DOWN.again) }; if (S.coins < c) return { type: 'poor' };
  if (id === 'Mud') { if (S.got.Sundry) return { type: 'again', text: 'He is up here now.' }; S.coins -= c; if (!ready(S)) { S.seen.tug = 1; return { type: 'tug', text: DOWN.tug[0] }; } return { type: 'sundry' }; }
  S.coins -= c; const x = Object.keys(LOST).find(x => !S.got[x] && LOST[x][1].includes(id));
  if (x) { S.got[x] = 1; S.fresh[x] = 1; ['clue', 'hint', 'warm'].forEach(k => delete L[k][x]); asks(S); return { type: 'up', item: x }; }
  // Nothing. But one of the voices gives something away: first what kind of thing it was last with, later the first letter
  L.tried[id] = 1; const fam = BY[id].fam, a = asks(S).filter(x => LOST[x]), bait = x => LOST[x][1].find(b => S.got[b]); let hit = null;
  for (const x of a) if (!hit && L.clue[x] === fam && !L.hint[x] && (L.warm[x] = (L.warm[x] || 0) + 1) >= 2) { L.hint[x] = LOST[x][1].find(b => S.got[b] && BY[b].fam === fam)[0]; hit = x; }
  if (!hit) { const n = a.filter(x => !L.clue[x]); hit = n.find(x => LOST[x][1].some(b => S.got[b] && BY[b].fam === fam)) || n[0]; if (hit) L.clue[hit] = BY[LOST[hit][1].find(b => S.got[b] && BY[b].fam === fam) || bait(hit)].fam; }
  return { type: 'none', text: pick(DOWN.none), hit };
}
function ending(S) { S.end = Date.now(); S.got.Sundry = 1; S.t = Date.now(); S.low.ask = []; }
// Somebody looked after things while the player was away
function away(S, now = Date.now()) { const h = (now - S.t) / 36e5; if (!S.low.open || !(h >= 5)) return null; const c = Math.min(240, 20 + Math.round(h * 6)); S.coins += c; S.t = now; return { c, text: S.end ? ABSENT.open : ABSENT.shut }; }
const today = (S, now = new Date()) => { const d = DAYS.find(([t]) => t(now)), k = now.toDateString(); if (!d || S.seen.day === k) return null; S.seen.day = k; return d; };
if (typeof module !== 'undefined') module.exports = { reps, fits, wrong, could, nothing, shelf, ropeCost, ready, asks, lower, ending, away, today, wish,  fix, newGame, count, left, openMixes, mix, offer, leave, buy, rumour, rumourCost, reach, price };
